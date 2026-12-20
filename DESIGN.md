# Homdee Stories · Design direction

## Direction

Warm editorial photography, tactile materials, quiet ink-blue Thai lettering and a lived-in home. Use the chosen mix at Git revision 6370616 as the baseline for refinement. [Product scope](PRODUCT.md) and [earlier editorial guidance](docs/DESIGN_SYSTEM.md) provide context. Where older examples differ, the following decisions describe the current homepage. Revisit them when the owner changes direction.

## Composition and references

- Keep the overlapping candle, vase, knit in the opening. Preserve the two-tone Thai title and the two paths into reading and Quiz. On phones check the title above the photograph and leave controls reachable during entry.
- Preserve the lower botanical index, story film, three additional articles, Quiz invitation and reader poll. Avoid a separate loading screen, decorative progress readout, generic sales badges and a visible animation toggle.
- The supplied Nestora reference informs still-life composition. Use [Choroo](https://choroo.webflow.io/) for whitespace and stagger, [Aroma Studio](https://aroma-studio.webflow.io/) for light and leave the photograph free of panels. These references suggest individual techniques. Keep Homdee imagery, language and destinations.

## Working palette and type

- Use cream #F9F6F1, ink #192D39, sea #335E77 and mist #DFEBF1 across the journal. See [the design system](docs/DESIGN_SYSTEM.md) for implementation and review.
- Manrope and Anuphan carry the current masthead and UI. Preserve looped Thai body type, Noto Serif Thai for page titles and story headings and Newsreader for Latin botanical names. Inspect upper and lower marks at default and 200% browser zoom. Aim for 48 CSS px interactive areas where practical.
- Use a physical source for each scent. Citrus peel and glazed ceramic, jasmine and soft light, grain and late sunlight, fresh mint and water. Keep an uncluttered area near copy. Check [image credits](docs/IMAGE_CREDITS.md) before publishing.

## Motion

A veil of window light clears as the candle settles over 1.65s. Each Thai line rises as a unit over 880ms with a 170ms offset. Keep both actions visible from the first frame. Reduced motion removes entry animations and keeps the featured photographs still. Slide text follows the direction of travel. The counter line shows the current position. Let quiz answers advance immediately and keep the previous photograph until its replacement is ready.

See the [editorial review guide](docs/DESIGN_REVIEW.md) for checks and examples.
