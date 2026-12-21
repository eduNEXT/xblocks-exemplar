# Introduction

The project does some custom processing of tokens using Paragon's token setup.
This file is meant to document how theming works here. .

## Making XBlocks Themable

Each XBlock uses its own set of custom variables to allow customisation without
needing to rebuild the block's theme. Any situation that requires some level of
customizability, particularly fonts, colors, etc. could do with a variable for
customizing it.

Not every bit of CSS needs to be themable; there are structural CSS elements
that there isn't a good reason to make themable. The goal should be to start
with basic Paragon components and classes, and where there is divergence in the
design, override it with custom CSS.

If using the default Paragon classes looks good with the default Paragon styles
and matches the client designs with the client theme, then our work is done. If
it looks good with the default Paragon styles, but doesn't match the client
designs, then we can introduce custom CSS properties / variables so that the
client theme can override the default Paragon styles to match the client
designs.

Every time you introduce a new CSS variable, you should use it without a
fallback in the blocks stylesheet, but introduce a tokenised version of that
variable in the component's `./tokens/default.toml` file. Or if it's a complex
component with a lot of variables, you can instead make `./tokens/default/`
folder and create multiple `.toml` files inside for each sub-component.

When tokens are build into CSS variables, they effectively replace the dots (.)
with dashes (-) so a token like `cover.section.height` becomes
`--cover-section-height` so you can work backwards. However, there are a few
things to keep in mind.

1. Token names can have dashes as well. So you can have
   `cover.image.border-radius`. Why not use `border.radius`? You can but
   `border-radius` in itself is a CSS attribute, so it makes sense to use that.
2. You cannot nest values. For instance you can't have both
   `cover.font-weight` and `cover.font-weight.bold`, `bold`
   nested inside another value. Instead use `cover.font-weight.base` and
   `cover.font-weight.bold`.
3. If you have a variable called `--cover-image-border-radius` you can provide
   it with a value using either `cover.image.border.radius` or
   `cover.image.border-radius`, both will produce the same output variable,
   however, it's important to be consistent, because you can technically declare
   both, and end up with conflicting values.

### Using Sub-Variants

If an XBlock needs theme sub-variants. You can create one `.toml` file for each
sub-variant and place it in the XBlock's `./tokens/variants/` folder.

Inside, each variant toml file declare tokens just like you would in the main
`default` tokens file, but with alternative values.

## How the Theme Token Building Pipeline Works

There are two different token processing configurations used by the project. The
first is used to process the default tokens used by the XBlocks, and the other
is for variants.

The function `getXBlockStyleDictionaryConfig(block)` takes a block name and
generates the config used for building the tokens for that XBlock.

The function `getVariantStyleDictionaryConfig(block, variant)` takes a block and
variant name and generates the config used for building the tokens for that
XBlock's variants.

They both use a base configuration defined in `baseConfig`, and I'll go over the
key sections here:

- hooks: These define functions that can be used in the token processing
  pipeline. The "docs" hook for instance is used to generate documentation for
  the tokens. You could also declare this using `StyleDictionary.registerFormat`
  which is what you might have seen in upstream Paragon code.
- include: This list all the default design tokens that can be referenced by the
  XBlock's tokens. Here we include all the token files from Paragon.
- parsers: Normally tokens are defined in JSON files with deep nesting. This
  allows us to use TOML for tokens which makes token representation much more
  compact, easier to read and write for humans and also supports comments.
- preprocessors: These run over all the tokens to process them and enhance them
  before they move any further. The one relevant for our case is
  `pgn-annotate-token-extensions-with-references`, which is documented
  separately'.
- expand: This is included to match upstream but not really used.
- platforms: Each platform is essentially a build target. For example we have
  the `docs` platform to produce the theme documentation, and we have the `css`
  platform to produce CSS variable output. Likewise, you could configure an
  Android output to get the tokens in a format Android apps can use. Each
  platform has the following key config params:
  - transformGroup: The group of transforms to apply to the tokens. In our case
    the `paragon-css-app` transform group does a few special things, firstly it
    allows color mixing to produce lighter and darker shades, and second it
    allows us to use reference Paragon tokens with a `pgn` prefix without using
    that prefix ourselves.
  - buildPath: This is the base path under which all the files will be output.
  - prefix: This is the prefix for CSS variables. Paragon uses `pgn` and we keep
    it empty.

Now for the XBlock and Variant configs; these expand on the base config by
providing the source paths for the tokens, and configuring where to place the
output files.

### What does the `pgn-annotate-token-extensions-with-references` preprocessor do?

This preprocessor goes through all the tokens and annotates tokens that are
indirectly used, so they can also be included in our CSS output.

When building tokens, you have the option of outputting all the tokens or just
the ones changed by your custom theme. Normally we'll just focus on the ones
that a theme changes to keep the theme small since the other values are already
loaded via the base theme. However, this can cause issues in some cases.

For example `cover.image.border-radius` references
`size.card.image.border-radius` and normally we'd only output the following:

```css
--cover-image-border-radius: var(--pgn-size-card-image-border-radius);
```

However, while `--pgn-size-card-image-border-radius` is used, it isn't defined
in the same file, so the theme can't be used standalone. What this preprocessor
does is, it marks the `--pgn-size-card-image-border-radius` token to also be
included in the output. In fact it goes all the way up so it follows the chain
of values till we reach the base value. So you should see the following output:

```css
--pgn-size-border-radius-base: 0.375rem;
--pgn-size-card-border-radius-base: var(--pgn-size-border-radius-base);
--pgn-size-card-image-border-radius: var(--pgn-size-card-border-radius-base);
--cover-image-border-radius: var(--pgn-size-card-image-border-radius);
```

The chain is now complete, and with our without the base theme, we get a proper
value for `--cover-image-border-radius`.
