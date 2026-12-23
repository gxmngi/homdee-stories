# Interaction checks

Use [visual review](../.agents/skills/homdee-visual-review/SKILL.md) for capture setup. Check keyboard and touch separately. Include hover, focus, activation and pending states on light and dark surfaces.

| Surface  | Exercise                                                                                                     | Regression                                                      |
| -------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------- |
| Header   | Tab to skip link, Enter focuses main. Escape closes menu and restores focus.                                 | Hidden links receive focus                                      |
| Search   | Try ส้ม, ดอกไม้, nonsense and clear inside a category and saved stories. Follow a matching heading and return. | Lost filters or focus                                           |
| Story    | Compare image and title links. Save, reload and remove the last item.                                        | Saving navigates or empty state traps the reader                |
| Sound    | Delay autoplay, deny playback, mute, reload, hide tab.                                                       | Menu starts blocked music or mute is forgotten                  |
| Poll     | Start empty, select, switch, tap again. Photos appear beside choices or below on phones.                     | Moving targets or persistent vote                               |
| Passport | Four tones, relevant article, restart, PNG and cancelled share                                               | Native sharing required to keep a copy                          |
| Workshop | Check page and API locally while paused                                                                      | Registration exposed or simulation presented as an actual event |
