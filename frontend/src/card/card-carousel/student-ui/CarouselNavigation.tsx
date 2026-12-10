import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Icon, IconButton, OverflowScrollContext } from '@openedx/paragon';
import { ArrowBack, ArrowForward } from '@openedx/paragon/icons';
import { useIntl } from 'react-intl';
import CarouselCardCountContext from './CarouselCardCountContext';
import messages from './messages';

/** Paragon's class for each scrollable item inside the carousel track. */
const ITEM_SELECTOR = '.pgn__overflow-scroll-item';
/** Fallback delay used to detect the end of scrolling where `scrollend` is unsupported. */
const SCROLL_SETTLE_DELAY_MS = 120;
const supportsScrollEnd = 'onscrollend' in globalThis;

interface OverflowScrollContextValue {
  overflowRef: HTMLElement | null;
  isScrolledToStart: boolean;
  isScrolledToEnd: boolean;
}

const getItems = (track: HTMLElement) =>
  Array.from(track.querySelectorAll<HTMLElement>(ITEM_SELECTOR));

const getScrollBehavior = (): ScrollBehavior =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';

/** Index of the item whose start edge is closest to the track's scroll position. */
const getNearestIndex = (track: HTMLElement) => {
  const items = getItems(track);
  let nearest = 0;
  let smallestDistance = Infinity;
  items.forEach((item, index) => {
    const distance = Math.abs(item.offsetLeft - track.scrollLeft);
    if (distance < smallestDistance) {
      smallestDistance = distance;
      nearest = index;
    }
  });
  return nearest;
};

/**
 * Bottom navigation for the Card Carousel: previous/next arrows with one dot per card.
 *
 * Passed to Paragon's `CardCarousel` through its `CardCarouselControls` prop, which
 * keeps Paragon's track and its start/end detection for disabling the arrows.
 *
 * Arrows and dots both move from the card found at the track's scroll position,
 * not from Paragon's internal index, which can drift by one card after a dot click
 * when card widths are fractional.
 */
function CarouselNavigation() {
  const {
    overflowRef: track,
    isScrolledToStart,
    isScrolledToEnd,
  } = useContext(OverflowScrollContext) as OverflowScrollContextValue;
  const cardCount = useContext(CarouselCardCountContext);

  const [activeIndex, setActiveIndex] = useState(0);
  const intl = useIntl();
  // Card announced to screen readers; formatted at render so it follows the locale.
  const [announcedIndex, setAnnouncedIndex] = useState<number | null>(null);
  // Card selected by a dot click while the track is still scrolling towards it.
  const pendingTargetRef = useRef<number | null>(null);
  const settledIndexRef = useRef(0);
  const previousButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);

  // Keep the highlighted dot in step with the track, whatever moved it
  // (arrows, dots, swipe, wheel or keyboard).
  useEffect(() => {
    if (!track) {
      return undefined;
    }
    let frame = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const onSettle = () => {
      const index = pendingTargetRef.current ?? getNearestIndex(track);
      pendingTargetRef.current = null;
      setActiveIndex(index);
      if (index !== settledIndexRef.current) {
        settledIndexRef.current = index;
        setAnnouncedIndex(index);
      }
    };

    const onScroll = () => {
      if (pendingTargetRef.current === null && !frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          setActiveIndex(getNearestIndex(track));
        });
      }
      if (!supportsScrollEnd) {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(onSettle, SCROLL_SETTLE_DELAY_MS);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('scrollend', onSettle);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('scrollend', onSettle);
    };
  }, [track]);

  // A disabled button drops keyboard focus; hand it to the opposite arrow instead.
  useEffect(() => {
    // The learner view renders inside a shadow root, where `document.activeElement`
    // would be the host element rather than the focused button.
    const root = previousButtonRef.current?.getRootNode() as
      | Document
      | ShadowRoot
      | undefined;
    const activeElement = root?.activeElement;
    if (isScrolledToStart && activeElement === previousButtonRef.current) {
      nextButtonRef.current?.focus();
    } else if (isScrolledToEnd && activeElement === nextButtonRef.current) {
      previousButtonRef.current?.focus();
    }
  }, [isScrolledToStart, isScrolledToEnd]);

  const goToCard = useCallback(
    (index: number) => {
      if (!track) {
        return;
      }
      const item = getItems(track)[index];
      if (!item) {
        return;
      }
      setActiveIndex(index);
      const maxScrollLeft = track.scrollWidth - track.clientWidth;
      const left = Math.min(item.offsetLeft, Math.max(maxScrollLeft, 0));
      if (Math.abs(left - track.scrollLeft) < 1) {
        // The track cannot move (e.g. the card is already visible at the end),
        // so no scroll events will follow to settle this selection.
        pendingTargetRef.current = null;
        return;
      }
      pendingTargetRef.current = index;
      track.scrollTo({ left, behavior: getScrollBehavior() });
    },
    [track],
  );

  // Keep the highlighted dot valid when cards are removed.
  const currentIndex = Math.min(activeIndex, cardCount - 1);
  // Rapid clicks build on the card already being scrolled to.
  const goByOffset = (offset: number) => {
    const fromIndex = pendingTargetRef.current ?? currentIndex;
    goToCard(Math.min(Math.max(fromIndex + offset, 0), cardCount - 1));
  };

  // Same rule as Paragon's default controls: nothing to navigate, nothing to show.
  if (cardCount < 2 || (isScrolledToStart && isScrolledToEnd)) {
    return null;
  }

  return (
    <div className="card-carousel-navigation">
      <IconButton
        ref={previousButtonRef}
        className="card-carousel-navigation__arrow"
        size="sm"
        src={ArrowBack}
        iconAs={Icon}
        alt={intl.formatMessage(messages.previousCard)}
        disabled={isScrolledToStart}
        onClick={() => goByOffset(-1)}
      />
      <nav
        className="card-carousel-navigation__dots"
        aria-label={intl.formatMessage(messages.chooseCard)}
      >
        {Array.from({ length: cardCount }, (_, index) => (
          <button
            key={index}
            type="button"
            className="card-carousel-navigation__dot"
            aria-label={intl.formatMessage(messages.goToCard, {
              position: index + 1,
              total: cardCount,
            })}
            aria-current={index === currentIndex ? 'true' : undefined}
            onClick={() => goToCard(index)}
          />
        ))}
      </nav>
      <IconButton
        ref={nextButtonRef}
        className="card-carousel-navigation__arrow"
        size="sm"
        src={ArrowForward}
        iconAs={Icon}
        alt={intl.formatMessage(messages.nextCard)}
        disabled={isScrolledToEnd}
        onClick={() => goByOffset(1)}
      />
      <p className="sr-only" role="status" aria-live="polite">
        {announcedIndex !== null &&
          intl.formatMessage(messages.currentCard, {
            position: announcedIndex + 1,
            total: cardCount,
          })}
      </p>
    </div>
  );
}

export default CarouselNavigation;
