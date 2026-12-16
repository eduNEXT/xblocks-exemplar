import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  COLOR_PALETTES,
  DEFAULT_COLOUR_PALETTE_ID,
  findColourPalette,
  paletteClass,
  resolveColourPalette,
} from './palettes';

// Vitest runs with `root: 'src'` and the package directory as cwd, and the jsdom
// environment gives `import.meta.url` no `file:` scheme, so resolve from cwd.
const palettesScss = readFileSync(
  resolve(process.cwd(), 'src/unfolding-scenario-block/palettes.scss'),
  'utf8',
);

describe('palette registry', () => {
  it('ships the three palettes from the design, in order', () => {
    expect(COLOR_PALETTES).toEqual([
      { id: 'primary-navy', label: 'Navy' },
      { id: 'primary-blue', label: 'Blue' },
      { id: 'primary-lake', label: 'Lake' },
    ]);
  });

  it('holds no colour values of its own', () => {
    // Colours belong to palettes.scss; the registry is ids and labels only.
    expect(palettesScss).toContain(
      '--unfolding-scenario-color-background-main-navy',
    );
    for (const palette of COLOR_PALETTES) {
      expect(Object.keys(palette).sort()).toEqual(['id', 'label']);
    }
  });
});

describe('paletteClass', () => {
  it('turns a shipped id into its class', () => {
    expect(paletteClass('primary-lake')).toBe('us-palette-primary-lake');
  });

  it.each(['', null, undefined, 'primary-retired'])(
    'falls back to the default palette for %s',
    (id) => {
      expect(paletteClass(id)).toBe('us-palette-primary-navy');
      expect(resolveColourPalette(id).id).toBe(DEFAULT_COLOUR_PALETTE_ID);
      expect(findColourPalette(id)).toBeUndefined();
    },
  );

  it('keeps the default palette among the shipped ones', () => {
    expect(findColourPalette(DEFAULT_COLOUR_PALETTE_ID)).toBeDefined();
  });
});

/**
 * The class name is the contract between `palettes.ts` and `palettes.scss`: an id
 * with no CSS block silently does nothing, and a CSS block with no id is dead
 * weight. Both directions are checked here, and the backend's
 * `ColourVariantId` literal is checked against the same file in `test_types.py`.
 */
describe('palettes.scss contract', () => {
  const classNames = new Set(
    [...palettesScss.matchAll(/\.us-palette-([a-z0-9-]+)/g)].map(
      (match) => match[1],
    ),
  );

  it('defines a class for every registered palette', () => {
    expect([...classNames].sort()).toEqual(
      COLOR_PALETTES.map((palette) => palette.id).sort(),
    );
  });

  it.each(COLOR_PALETTES.map((palette) => palette.id))(
    'sets the block colour variables for %s',
    (id) => {
      const block = palettesScss.slice(
        palettesScss.indexOf(`.us-palette-${id}`),
      );
      const declarations = block.slice(0, block.indexOf('\n}'));

      for (const property of [
        '--unfolding-scenario-color-bg-main',
        '--unfolding-scenario-color-bg-emphasis',
        '--unfolding-scenario-color-txt-content',
      ]) {
        expect(declarations).toContain(property);
      }
    },
  );
});
