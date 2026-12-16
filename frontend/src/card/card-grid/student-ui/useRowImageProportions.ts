import { useLayoutEffect, type RefObject } from 'react';
import type { CardData } from '@/card/common/types';

const CARD_HEIGHT_TO_WIDTH = 2;
const MIN_IMAGE_HEIGHT_TO_WIDTH = 0.5;

function paddingHeight(element: Element) {
  const style = getComputedStyle(element);
  return (
    (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0)
  );
}

function naturalHeight(element: Element | null) {
  if (!element) return 0;
  return (
    paddingHeight(element) +
    Array.from(element.children).reduce((height, child) => {
      const style = getComputedStyle(child);
      if (style.display === 'none') return height;
      return (
        height +
        child.getBoundingClientRect().height +
        (parseFloat(style.marginTop) || 0) +
        (parseFloat(style.marginBottom) || 0)
      );
    }, 0)
  );
}

export function useRowImageProportions(
  rowRef: RefObject<HTMLDivElement | null>,
  enabled: boolean,
  cards: readonly CardData[],
) {
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!enabled || !row) return;
    const styledCards = new Set<HTMLElement>();

    const update = () => {
      const groups = new Map<
        number,
        Array<{
          card: HTMLElement;
          text: number;
          secondary: number;
          width: number;
          sized: boolean;
          fraction: number;
        }>
      >();
      for (const column of row.querySelectorAll<HTMLElement>(
        '.card-grid-card-column',
      )) {
        const card = column.querySelector<HTMLElement>('.complex-card');
        if (!card) continue;
        const { width } = card.getBoundingClientRect();
        if (width <= 0) continue;
        const body = card.querySelector('.complex-card-body');
        const content = body?.querySelector('.complex-card-body-content');
        const text =
          content && body
            ? content.getBoundingClientRect().height + paddingHeight(body)
            : naturalHeight(body);
        const sized = card.classList.contains('complex-card--sized-image');
        // A portrait source must not dictate the card's overall height.
        const secondary = sized
          ? width * MIN_IMAGE_HEIGHT_TO_WIDTH
          : naturalHeight(card.querySelector('.content-highlight, .rich-list'));
        // Group by the current visual row, including after responsive reflow.
        const top = Math.round(column.getBoundingClientRect().top * 64) / 64;
        const group = groups.get(top) ?? [];
        const fraction = card.classList.contains(
          'complex-card--image-two-thirds',
        )
          ? 2 / 3
          : 1 / 3;
        group.push({ card, text, secondary, width, sized, fraction });
        groups.set(top, group);
      }

      for (const group of groups.values()) {
        if (!group.some((item) => item.sized)) continue;
        const textHeight = Math.max(...group.map((item) => item.text));
        const secondaryHeight = Math.max(
          ...group.map((item) => item.secondary),
        );
        const referenceHeight =
          Math.max(...group.map((item) => item.width)) * CARD_HEIGHT_TO_WIDTH;
        const proportionalHeight = Math.max(
          ...group
            .filter((item) => item.sized)
            .map((item) => item.text / (1 - item.fraction)),
        );
        const contentHeight = textHeight + secondaryHeight;
        const otherContentHeight =
          textHeight +
          Math.max(
            0,
            ...group
              .filter((item) => !item.sized)
              .map((item) => item.secondary),
          );
        // Short rows shrink to fit their selected proportions. Once that would
        // exceed the reference frame, retain the bounded text-first layout.
        const needsExtraRoom =
          proportionalHeight > referenceHeight ||
          contentHeight > referenceHeight;
        const requiredHeight = needsExtraRoom
          ? Math.max(referenceHeight, contentHeight)
          : Math.max(proportionalHeight, otherContentHeight);
        const rowHeight = Math.ceil(requiredHeight * 64) / 64;
        for (const { card, text, width, sized, fraction } of group) {
          if (!sized) continue;
          const panelHeight = Math.max(
            0,
            Math.min(
              rowHeight * fraction,
              rowHeight - text,
              width * CARD_HEIGHT_TO_WIDTH * fraction,
            ),
          );
          if (
            Math.abs((parseFloat(card.style.minHeight) || 0) - rowHeight) > 0.01
          ) {
            card.style.minHeight = `${rowHeight}px`;
          }
          card.style.setProperty('--card-image-height', `${panelHeight}px`);
          styledCards.add(card);
        }
      }
    };

    const observer = new ResizeObserver(update);
    observer.observe(row);
    // Observe natural content, not stretched bodies or image panels.
    for (const element of row.querySelectorAll(
      '.complex-card-body-content, .complex-card-body > :not(.complex-card-body-content), .content-highlight > *, .rich-list > *',
    ))
      observer.observe(element);
    update();
    return () => {
      observer.disconnect();
      for (const card of styledCards) {
        card.style.removeProperty('min-height');
        card.style.removeProperty('--card-image-height');
      }
    };
  }, [rowRef, enabled, cards]);
}
