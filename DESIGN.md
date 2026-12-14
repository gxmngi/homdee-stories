# Homdee Stories · Design direction

## Direction

Warm editorial photography, tactile materials, quiet ink-blue Thai lettering and a lived-in home. Use the chosen mix at Git revision 6370616 as the baseline for refinement. [Product scope](PRODUCT.md) and [earlier editorial guidance](docs/DESIGN_SYSTEM.md) provide context. Where older examples differ, the following decisions describe the current homepage. Revisit them when the owner changes direction.

## Composition and references

- Keep the overlapping candle, vase, knit and side notes in the opening. Preserve the two-tone Thai title and the two paths into reading and Quiz. On phones check the title above the photograph and leave controls reachable during entry.
- Preserve the lower botanical index, story film, latest articles, Quiz invitation and reader poll. Avoid a separate loading screen, decorative progress readout, generic sales badges and a visible animation toggle.
- The supplied Nestora reference informs still-life composition. Use [Choroo](https://choroo.webflow.io/) for whitespace and stagger, [Aroma Studio](https://aroma-studio.webflow.io/) for light and [Invaro](https://invaro.webflow.io/) for the relationship between notes and image. These references suggest individual techniques. Keep Homdee imagery, language and destinations.

## Working palette and type

- Opening background #F9F6F1, heading ink #192D39, blue #335E77 and opening mist #DFEBF1. The lower journal uses ink #203540 and mist #DCE7EB. Other editorial pages may use the #FCFBF8 canvas. Check computed styles in src/styles/journal.css and src/styles/tokens.css before changing tokens.
- Manrope and Anuphan carry the current masthead and UI. Preserve looped Thai body type, Noto Serif Thai for reading accents and Newsreader for Latin botanical names. Inspect upper and lower marks at all three font scales. Aim for 48 CSS px interactive areas where practical.
- Use a physical source for each scent. Citrus peel and glazed ceramic, jasmine and soft light, grain and late sunlight, fresh mint and water. Keep an uncluttered area near copy. Check [image credits](docs/IMAGE_CREDITS.md) before publishing.

## Motion

A single continuous opening. The image establishes the scene, the Thai title resolves in groups, then supporting text and quiet notes appear. The current sequence settles around 2.3 seconds. Keep the CTA operable throughout. In reduced motion use restrained opacity changes without zoom or travel. Skip redundant transitions on hash links. Keep the lower video controls independent. Compare reloads in the actual viewing browser, including reduced motion and slow image loading. Keep test controls and alternate layouts out of production.
