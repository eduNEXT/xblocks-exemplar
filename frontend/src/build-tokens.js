import {
  getTokensStudioTransforms,
  initializeStyleDictionary,
} from '@openedx/paragon/tokens/style-dictionary.js';

import * as fs from 'node:fs';
import path, { dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const paragonPackageDir = dirname(
  fileURLToPath(import.meta.resolve('@openedx/paragon/package.json')),
);

const StyleDictionary = await initializeStyleDictionary({
  themes: ['light'],
});

// Common base configuration for building tokens
const baseConfig = {
  include: [
    // Load all core Paragon tokens
    path.resolve(paragonPackageDir, 'tokens/src/core/**/*.json'),
    path.resolve(paragonPackageDir, 'tokens/src/core/**/*.toml'),
    path.resolve(paragonPackageDir, `tokens/src/themes/light/**/*.json`),
    path.resolve(paragonPackageDir, `tokens/src/themes/light/**/*.toml`),
  ],
  // This enables support to using TOML files for tokens
  parsers: ['toml-parser'],
  preprocessors: [
    // Checks for tokens that our tokens reference and annotates them so they
    // are included in the output.
    'pgn-annotate-token-extensions-with-references',
    'tokens-studio',
  ],
  expand: {
    typesMap: (await getTokensStudioTransforms()).expandTypesMap,
  },
  platforms: {
    css: {
      prefix: '',
      transformGroup: 'paragon-css-app',
      buildPath: `./`,
      options: {
        fileHeader: 'customFileHeader',
      },
    },
  },
  log: {
    verbosity: 'verbose',
  },
};

/**
 * Build a JSON file with all the data about tokens for the documentation to use
 */
async function buildDocsJson() {
  const config = {
    ...baseConfig,
    hooks: {
      formats: {
        jsonDocs: ({ dictionary }) => {
          return JSON.stringify(
            dictionary.allTokens.map((token) => ({
              name: token.name,
              value: token.$value,
              type: token.$type,
              originalValue: token?.original?.$value ?? null,
              description: token.$description,
              block: token.filePath.split('/tokens/')[0],
              variant:
                token.filePath
                  .split('/tokens/palettes/')?.[1]
                  ?.replace('.toml', '') ?? null,
            })),
            null,
            2,
          );
        },
      },
    },
    // For the documentation, we read all token files and figure out which block
    // and palette it's for using the path.
    source: [
      `./**/tokens/default.toml`,
      `./**/tokens/default/*.toml`,
      `./**/tokens/palettes/*.toml`,
    ],
    platforms: {
      jsonDocs: {
        transformGroup: 'paragon-css-app',
        buildPath: '../../docs/tokens/',
        files: [
          {
            destination: 'tokens.json',
            format: 'jsonDocs',
            // We only want to document the tokens that we've defined which are
            // marked with `isSource`
            filter: (token) => token.isSource,
          },
        ],
      },
    },
  };
  const sd = new StyleDictionary(config);
  await sd.cleanAllPlatforms();
  await sd.buildAllPlatforms();
}

async function buildPalettes(block) {
  if (block.palettes.length > 0) {
    await Promise.all(
      block.palettes.map(async ({ id }) => {
        const config = getPaletteStyleDictionaryConfig(block, id);
        const sd = new StyleDictionary(config);
        await sd.cleanAllPlatforms();
        await sd.buildAllPlatforms();
      }),
    );
    console.log(block.palettes);
    const indexContents = block.palettes
      .map(({ id, label }) => `@import "./${id}.css"; /* ${label} palette */`)
      .join('\n');
    await fs.promises.writeFile(
      `${block.path}/styles/palettes/index.css`,
      indexContents,
    );
  }
}

async function buildBlock(block) {
  await buildPalettes(block);

  const config = getXBlockStyleDictionaryConfig(block);
  const sd = new StyleDictionary(config);
  await sd.cleanAllPlatforms();
  await sd.buildAllPlatforms();
}

const getXBlockStyleDictionaryConfig = (block) => ({
  ...baseConfig,
  source: [
    `./${block.path}/tokens/default.toml`,
    `./${block.path}/tokens/default/*.toml`,
  ],
  platforms: {
    css: {
      ...baseConfig.platforms.css,
      files: [
        {
          format: 'css/variables',
          destination: `${block.path}/styles/variables.css`,
          filter: 'isSource',
          options: {
            selector: `.xblock-${block.path}`,
            outputReferences: true,
          },
        },
      ],
    },
  },
});

const getPaletteStyleDictionaryConfig = (block, palette) => ({
  ...baseConfig,
  source: [`./${block.path}/tokens/palettes/${palette}.toml`],
  platforms: {
    css: {
      ...baseConfig.platforms.css,
      files: [
        {
          format: 'css/variables',
          destination: `${block.path}/styles/palettes/${palette}.css`,
          filter: 'isSource',
          options: {
            selector: block.paletteSelector(palette),
            outputReferences: true,
          },
        },
      ],
    },
  },
});

async function main() {
  const xBlocksFiles = await Array.fromAsync(
    fs.promises.glob('./**/xblock.json'),
  );
  const xblocks = await Promise.all(
    xBlocksFiles.map(async (configPath) => {
      const pathDir = path.dirname(configPath);
      const blockData = (
        await import(pathToFileURL(path.resolve(configPath)), {
          with: { type: 'json' },
        })
      ).default;
      const palettesConfigPath = path.resolve(pathDir, 'palettes.ts');
      let palettes = [];
      let paletteSelector = (pId) => `.palette-${pId}`;
      if (fs.existsSync(palettesConfigPath)) {
        try {
          const paletteConfig = await import(pathToFileURL(palettesConfigPath));
          palettes = paletteConfig.COLOR_PALETTES;
          paletteSelector = paletteConfig?.paletteSelector ?? paletteSelector;
        } catch (e) {
          console.error(`Error importing palettes for ${pathDir}: ${e}`);
        }
      }
      return {
        path: pathDir,
        palettes,
        paletteSelector,
        ...blockData,
      };
    }),
  );

  await Promise.all(xblocks.map(async (block) => await buildBlock(block)));
  await buildDocsJson();
}

await main();
