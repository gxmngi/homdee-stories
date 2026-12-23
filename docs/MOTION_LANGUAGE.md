# Choosing motion

[Choreography](MOTION.md) · [States](INTERACTION_PATTERNS.md) · [Tokens](../src/styles/tokens.css) · [CSS](../src/styles/journal.css) · [Motion constants](../src/lib/motion-tokens.ts)

| Intent                | Move                         | Keep stable           | Stress test                                |
| --------------------- | ---------------------------- | --------------------- | ------------------------------------------ |
| Recognize the journal | Scene and intact title lines | Both destinations     | Tap during reload, then enter via fragment |
| Browse scents         | Strip with its labels        | Hovered item          | Tab to a clipped item                      |
| Compare choices       | Selected photos              | Choice targets        | Switch twice during entry and deselect     |
| Answer Quiz           | Crossfade scene              | Question and progress | Slow image and restart                     |
| Read                  | Progress line                | Prose                 | Zoom and reverse scroll                    |

When effects compete, retain the one explaining the action. Under reduced motion show the final state with a visible selection cue. Compare cold entry and return. Record interruption and settling in a clip. Stills cannot establish timing.
