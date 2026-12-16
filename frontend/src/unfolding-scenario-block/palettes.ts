/**
 * Colour palettes authors can choose between.
 *
 * Only ids and labels live here: the colours themselves are CSS classes
 * (`palettes.scss`), so applying a class is the whole mechanism and no design
 * token is duplicated in TypeScript. `us-palette-<id>` is the shared vocabulary
 * between the two.
 *
 * The stored field keeps its original name, `ScenarioData.colorVariant`; the UI
 * calls it a palette.
 */
export interface ColourPalette {
  /** Stored in `ScenarioData.colorVariant`; doubles as the class suffix. */
  id: string;
  /** Human-readable name shown next to the swatch. */
  label: string;
}

export const COLOR_PALETTES: ColourPalette[] = [
  { id: 'primary-navy', label: 'Navy' },
  { id: 'primary-blue', label: 'Blue' },
  { id: 'primary-lake', label: 'Lake' },
];

/**
 * The palette a block uses when none is stored, or the stored one is no longer
 * shipped. Mirrors `DEFAULT_COLOUR_VARIANT` in the backend's `types.py`.
 */
export const DEFAULT_COLOUR_PALETTE_ID = 'primary-navy';

/**
 * The shipped palette for a stored id, or `undefined` when nothing is stored or
 * the id is no longer shipped.
 */
export const findColourPalette = (id: string | null | undefined) =>
  COLOR_PALETTES.find((palette) => palette.id === id);

/**
 * The palette to use for a stored id: the stored one when it is shipped,
 * otherwise the default. A block is never left without a palette.
 */
export const resolveColourPalette = (
  id: string | null | undefined,
): ColourPalette =>
  findColourPalette(id) ??
  (findColourPalette(DEFAULT_COLOUR_PALETTE_ID) as ColourPalette);

/** Class that applies a stored palette, falling back to the default one. */
export const paletteClass = (id: string | null | undefined): string =>
  `us-palette-${resolveColourPalette(id).id}`;

/** Selector for the stored palette, falling back to the default one. */
export const paletteSelector = (id: string | null | undefined): string =>
  `.xblock-unfolding-scenario-wrapper.${paletteClass(id)}, .us-editor .${paletteClass(id)}`;
