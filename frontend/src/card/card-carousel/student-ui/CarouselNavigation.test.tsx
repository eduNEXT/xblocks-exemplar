import {
  fireEvent,
  render,
  screen,
} from '@opencraft/xblock-react-utils/testing';
import { OverflowScrollContext } from '@openedx/paragon';
import { IntlProvider } from 'react-intl';
import { describe, it, expect, vi } from 'vitest';
import CarouselNavigation from './CarouselNavigation';
import CarouselCardCountContext from './CarouselCardCountContext';

const CARD_WIDTH = 400;
const TRACK_WIDTH = 400;

/** Builds a track element with fake layout, since jsdom does not compute any. */
function createTrack(cardCount: number) {
  const track = document.createElement('div');
  for (let i = 0; i < cardCount; i++) {
    const item = document.createElement('div');
    item.className = 'pgn__overflow-scroll-item';
    Object.defineProperty(item, 'offsetLeft', { value: i * CARD_WIDTH });
    track.appendChild(item);
  }
  let scrollLeft = 0;
  Object.defineProperties(track, {
    scrollLeft: {
      get: () => scrollLeft,
      set: (value: number) => {
        scrollLeft = value;
      },
    },
    scrollWidth: { get: () => track.children.length * CARD_WIDTH },
    clientWidth: { value: TRACK_WIDTH },
  });
  track.scrollTo = vi.fn() as unknown as typeof track.scrollTo;
  return track;
}

interface RenderOptions {
  cardCount?: number;
  isScrolledToStart?: boolean;
  isScrolledToEnd?: boolean;
  /** Renders inside an IntlProvider with this locale's catalog. */
  translations?: { locale: string; messages: Record<string, string> };
}

function renderNavigation({
  cardCount = 3,
  isScrolledToStart = true,
  isScrolledToEnd = false,
  translations,
}: RenderOptions = {}) {
  const track = createTrack(cardCount);
  const scrollToPrevious = vi.fn();
  const scrollToNext = vi.fn();
  const navigation = (count: number) => (
    <OverflowScrollContext.Provider
      value={{
        overflowRef: track,
        isScrolledToStart,
        isScrolledToEnd,
        scrollToPrevious,
        scrollToNext,
      }}
    >
      <CarouselCardCountContext.Provider value={count}>
        <CarouselNavigation />
      </CarouselCardCountContext.Provider>
    </OverflowScrollContext.Provider>
  );
  const ui = (count: number) =>
    translations ? (
      <IntlProvider
        locale={translations.locale}
        messages={translations.messages}
      >
        {navigation(count)}
      </IntlProvider>
    ) : (
      navigation(count)
    );
  const result = render(ui(cardCount));
  return {
    ...result,
    track,
    rerenderWithCount: (count: number) => result.rerender(ui(count)),
  };
}

/** Simulates the track coming to rest at the given scroll position. */
function settleAt(track: HTMLElement, scrollLeft: number) {
  track.scrollLeft = scrollLeft;
  fireEvent.scroll(track);
  fireEvent(track, new Event('scrollend'));
}

const getDots = () =>
  screen.getAllByRole('button', { name: /^Go to card \d+ of \d+$/ });

describe('CarouselNavigation', () => {
  it('renders previous and next arrows around one dot per card', () => {
    renderNavigation({ cardCount: 5 });

    const buttons = screen.getAllByRole('button');
    expect(buttons[0]).toHaveAccessibleName('Previous card');
    expect(buttons[buttons.length - 1]).toHaveAccessibleName('Next card');
    expect(getDots()).toHaveLength(5);
    expect(
      screen.getByRole('navigation', { name: 'Choose a card' }),
    ).toBeInTheDocument();
  });

  it('highlights the first card dot initially', () => {
    renderNavigation();

    const dots = getDots();
    expect(dots[0]).toHaveAttribute('aria-current', 'true');
    expect(dots[1]).not.toHaveAttribute('aria-current');
    expect(dots[2]).not.toHaveAttribute('aria-current');
  });

  it('updates the dots when cards are added or removed', () => {
    const { rerenderWithCount } = renderNavigation({ cardCount: 3 });

    rerenderWithCount(5);
    expect(getDots()).toHaveLength(5);

    rerenderWithCount(2);
    expect(getDots()).toHaveLength(2);
  });

  it('scrolls to the card and highlights its dot when a dot is clicked', () => {
    const { track } = renderNavigation({ cardCount: 3 });

    fireEvent.click(screen.getByRole('button', { name: 'Go to card 3 of 3' }));

    expect(track.scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ left: 2 * CARD_WIDTH }),
    );
    expect(getDots()[2]).toHaveAttribute('aria-current', 'true');
    expect(getDots()[0]).not.toHaveAttribute('aria-current');
  });

  it('highlights the dot of the card the track settles on after scrolling', () => {
    const { track } = renderNavigation({ cardCount: 3 });

    settleAt(track, CARD_WIDTH);

    expect(getDots()[1]).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('status')).toHaveTextContent('Card 2 of 3');
  });

  it('moves the arrows to the card next to the one in view', () => {
    const { track } = renderNavigation({
      isScrolledToStart: false,
      isScrolledToEnd: false,
    });
    settleAt(track, CARD_WIDTH);

    fireEvent.click(screen.getByRole('button', { name: 'Next card' }));
    expect(track.scrollTo).toHaveBeenLastCalledWith(
      expect.objectContaining({ left: 2 * CARD_WIDTH }),
    );
    expect(getDots()[2]).toHaveAttribute('aria-current', 'true');

    settleAt(track, 2 * CARD_WIDTH);
    fireEvent.click(screen.getByRole('button', { name: 'Previous card' }));
    expect(track.scrollTo).toHaveBeenLastCalledWith(
      expect.objectContaining({ left: CARD_WIDTH }),
    );
    expect(getDots()[1]).toHaveAttribute('aria-current', 'true');
  });

  it('goes back one card with Previous after jumping with a dot', () => {
    const { track } = renderNavigation({
      isScrolledToStart: false,
      isScrolledToEnd: false,
    });

    fireEvent.click(screen.getByRole('button', { name: 'Go to card 3 of 3' }));
    // Browsers can settle a fraction of a pixel short of the card's start.
    settleAt(track, 2 * CARD_WIDTH - 0.4);
    fireEvent.click(screen.getByRole('button', { name: 'Previous card' }));

    expect(track.scrollTo).toHaveBeenLastCalledWith(
      expect.objectContaining({ left: CARD_WIDTH }),
    );
  });

  it('disables the arrow that points past either end', () => {
    renderNavigation({ isScrolledToStart: true, isScrolledToEnd: false });

    expect(
      screen.getByRole('button', { name: 'Previous card' }),
    ).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next card' })).toBeEnabled();
  });

  it('renders nothing when there is only one card', () => {
    const { container } = renderNavigation({ cardCount: 1 });

    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when every card is already visible', () => {
    const { container } = renderNavigation({
      isScrolledToStart: true,
      isScrolledToEnd: true,
    });

    expect(container).toBeEmptyDOMElement();
  });

  it('shows the control labels and announcement from the active locale', () => {
    const { track } = renderNavigation({
      cardCount: 2,
      isScrolledToStart: false,
      translations: {
        locale: 'es',
        messages: {
          'cardCarousel.navigation.previousCard': 'Tarjeta anterior',
          'cardCarousel.navigation.nextCard': 'Tarjeta siguiente',
          'cardCarousel.navigation.chooseCard': 'Elige una tarjeta',
          'cardCarousel.navigation.goToCard':
            'Ir a la tarjeta {position} de {total}',
          'cardCarousel.navigation.currentCard':
            'Tarjeta {position} de {total}',
        },
      },
    });

    expect(
      screen.getByRole('button', { name: 'Tarjeta anterior' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Tarjeta siguiente' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: 'Elige una tarjeta' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Ir a la tarjeta 2 de 2' }),
    ).toBeInTheDocument();

    settleAt(track, CARD_WIDTH);
    expect(screen.getByRole('status')).toHaveTextContent('Tarjeta 2 de 2');
  });
});
