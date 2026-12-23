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

/**
 * Estimate content height from stacked children, avoiding a stretched parent.
 * Assumes no collapsed margins or CSS gaps; excludes parent borders and direct
 * text nodes. Children with display:none do not contribute.
 */
function contentHeight(element: Element | null) {
  if (!element) return 0;

  let height = paddingHeight(element);
  for (const child of element.children) {
    const style = getComputedStyle(child);
    if (style.display === 'none') continue;

    height += child.getBoundingClientRect().height;
    height += parseFloat(style.marginTop) || 0;
    height += parseFloat(style.marginBottom) || 0;
  }
  return height;
}

interface CardMeasurement {
  card: HTMLElement;
  width: number;
  textHeight: number;
  /** Width-based image allowance, or measured highlight/list content, in pixels. */
  secondaryHeight: number;
  hasSizedImage: boolean;
  imageFraction: number;
}

/**
 * Group measured cards by column top so rows follow responsive reflow.
 * Cards in a row share the same top, so whole pixels are enough to group them.
 * Non-image cards also contribute content measurements to their row.
 */
function measureRows(container: HTMLElement) {
  const rows = new Map<number, CardMeasurement[]>();

  for (const column of container.querySelectorAll<HTMLElement>(
    '.card-grid-card-column',
  )) {
    const card = column.querySelector<HTMLElement>('.complex-card');
    if (!card) continue;

    const { width } = card.getBoundingClientRect();
    if (width <= 0) continue;

    const body = card.querySelector('.complex-card-body');
    const content = body?.querySelector('.complex-card-body-content');
    const textHeight =
      content && body
        ? content.getBoundingClientRect().height + paddingHeight(body)
        : contentHeight(body);
    const hasSizedImage = card.classList.contains('complex-card--sized-image');
    // Reserve image space independently of the source image's dimensions.
    const secondaryHeight = hasSizedImage
      ? width * MIN_IMAGE_HEIGHT_TO_WIDTH
      : contentHeight(card.querySelector('.content-highlight, .rich-list'));
    const imageFraction = card.classList.contains(
      'complex-card--image-two-thirds',
    )
      ? 2 / 3
      : 1 / 3;

    const top = Math.round(column.getBoundingClientRect().top);
    const row = rows.get(top) ?? [];
    row.push({
      card,
      width,
      textHeight,
      secondaryHeight,
      hasSizedImage,
      imageFraction,
    });
    rows.set(top, row);
  }
  return rows.values();
}

/**
 * Keep brief rows proportional; prioritize content beyond the reference frame.
 * The reference is twice the widest card's width, not a maximum row height.
 */
function calculateRowHeight(row: CardMeasurement[]) {
  let tallestText = 0;
  let tallestSecondary = 0;
  let tallestOtherSecondary = 0;
  let referenceHeight = 0;
  let proportionalHeight = 0;

  for (const item of row) {
    tallestText = Math.max(tallestText, item.textHeight);
    tallestSecondary = Math.max(tallestSecondary, item.secondaryHeight);
    referenceHeight = Math.max(
      referenceHeight,
      item.width * CARD_HEIGHT_TO_WIDTH,
    );

    if (item.hasSizedImage) {
      const heightForImageShare = item.textHeight / (1 - item.imageFraction);
      proportionalHeight = Math.max(proportionalHeight, heightForImageShare);
    } else {
      tallestOtherSecondary = Math.max(
        tallestOtherSecondary,
        item.secondaryHeight,
      );
    }
  }

  const requiredContentHeight = tallestText + tallestSecondary;
  let height: number;
  if (
    proportionalHeight > referenceHeight ||
    requiredContentHeight > referenceHeight
  ) {
    // Dense rows grow for their content, with bounded image space.
    height = Math.max(referenceHeight, requiredContentHeight);
  } else {
    // Brief rows stay compact while respecting each selected image share.
    height = Math.max(proportionalHeight, tallestText + tallestOtherSecondary);
  }
  // Round up so text always fits. Browsers shorten decimals in inline styles, so
  // whole pixels also let us compare this with the height already applied.
  return Math.ceil(height);
}

/**
 * Align vertical Grid image cards within each visual row as content resizes.
 * Image fractions are targets, limited by text space and a width-based cap;
 * source image dimensions do not determine row height.
 */
export function useRowImageProportions(
  rowRef: RefObject<HTMLDivElement | null>,
  enabled: boolean,
  cards: readonly CardData[],
) {
  useLayoutEffect(() => {
    const container = rowRef.current;
    if (!enabled || !container) return;
    const styledCards = new Set<HTMLElement>();

    const update = () => {
      for (const row of measureRows(container)) {
        if (!row.some((item) => item.hasSizedImage)) continue;

        const rowHeight = calculateRowHeight(row);
        for (const {
          card,
          textHeight,
          width,
          hasSizedImage,
          imageFraction,
        } of row) {
          if (!hasSizedImage) continue;

          const selectedImageHeight = rowHeight * imageFraction;
          const availableImageHeight = rowHeight - textHeight;
          const maximumImageHeight =
            width * CARD_HEIGHT_TO_WIDTH * imageFraction;
          const panelHeight = Math.max(
            0,
            Math.min(
              selectedImageHeight,
              availableImageHeight,
              maximumImageHeight,
            ),
          );
          if (parseFloat(card.style.minHeight) !== rowHeight) {
            card.style.minHeight = `${rowHeight}px`;
          }
          card.style.setProperty('--card-image-height', `${panelHeight}px`);
          styledCards.add(card);
        }
      }
    };

    const observer = new ResizeObserver(update);
    observer.observe(container);
    // Observe natural content, not stretched bodies or image panels.
    for (const element of container.querySelectorAll(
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
