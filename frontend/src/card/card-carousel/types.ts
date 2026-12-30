/*
 * IMPORTANT:
 * These types should be in sync with the Pydantic Models in src/card_carousel/types.py
 *
 **/
import type { CardData, Orientation } from '../common/types';

export interface Eyebrow {
  text: string;
  icon: string;
}

export interface CarouselCardData extends CardData {
  orientation: Orientation;
  eyebrow?: Eyebrow;
}

/**
 * Model that defines the complete data that's passed to the frontend.
 */
export interface InitData {
  cards: CarouselCardData[];
  displayName: string;
  backgroundColor?: string;
  imagePosition?: 'start' | 'end';
}
