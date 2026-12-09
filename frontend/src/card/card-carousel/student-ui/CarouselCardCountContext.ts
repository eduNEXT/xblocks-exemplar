import { createContext } from 'react';

/**
 * Number of cards in the carousel.
 *
 * Paragon renders `CardCarouselControls` without props, so the card count
 * reaches the carousel navigation through this context instead.
 */
const CarouselCardCountContext = createContext(0);

export default CarouselCardCountContext;
