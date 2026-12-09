# ContextVocab Testing Log

## Version 3.0

- Test date: 2026-12-09
- Environment: macOS, Google Chrome, local server at `http://localhost:8000`
- Production target: `https://fengfrien.github.io/context-vocab/`
- Deployment commit: `c97dbb7`
- Test method: syntax checks, HTML structure checks, and Playwright browser flows

## Automated checks

| ID | Test | Expected | Actual | Result |
|---|---|---|---|---|
| V3-01 | Run `node --check app.js` | No syntax errors | No errors | Pass |
| V3-02 | Parse `index.html` and check IDs | No duplicate or missing required IDs | No duplicates or missing IDs | Pass |
| V3-03 | Open a fresh page | Tutorial does not auto-open; first-visit prompt is visible | Prompt displayed, no forced tour | Pass |
| V3-04 | Click Load example | Reading textarea receives the sample paragraph | 229 characters loaded | Pass |
| V3-05 | Open About | How to use panel opens | Panel visible | Pass |
| V3-06 | Switch to Design decisions | Design panel opens | Panel visible | Pass |
| V3-07 | Switch to Learning stats | Statistics panel opens | Panel visible | Pass |
| V3-08 | Save with empty meaning | Card is blocked with an error | Error displayed, no card saved | Pass |
| V3-09 | Save a valid word | Card is added to the notebook | Card displayed, count increased | Pass |
| V3-10 | Search for a missing term | No-results state appears | No-results message displayed | Pass |
| V3-11 | Search for a saved word | Matching card remains visible | Card displayed | Pass |
| V3-12 | Edit a saved meaning | New meaning replaces the old one | Updated meaning visible | Pass |
| V3-13 | Export JSON | A dated JSON file downloads | `contextvocab-2026-12-09.json` downloaded | Pass |
| V3-14 | Import the export into empty storage | One card is ready and imports | `Ready: 1`; card restored | Pass |
| V3-15 | Choose Forgot once | Card returns in the same session | Review dialog remained active | Pass |
| V3-16 | Choose Remembered after retry | Session completes and stats update | 2 reviews, 50% remembered | Pass |
| V3-17 | Delete an imported card | Card is removed after confirmation | Empty state displayed | Pass |
| V3-18 | Reload after Remembered | Button changes to Review ahead | Next review: tomorrow | Pass |
| V3-19 | Open Review ahead | Review dialog starts without a due card | Review dialog visible | Pass |
| V3-20 | Test 390×844 viewport | No horizontal overflow; About and Tutorial remain available | No overflow; both controls visible | Pass |
| V3-21 | Run the complete Version 3 flow on the public URL | Local and production behavior match | Same flow passed with no runtime errors | Pass |
| V3-22 | Open the three submission Markdown files | Public pages return HTTP 200 | All three files available | Pass |

## Earlier regression checks retained

| Area | Check | Result |
|---|---|---|
| Sentence extraction | Statement, question, abbreviation, filename, and multiple sentences | Pass |
| Review spacing | Remembered intervals of 1, 3, 7, and 14 days | Pass |
| Forgot scheduling | Streak resets and card is due immediately | Pass |
| Import validation | Missing meaning and invalid dates are rejected | Pass |
| Safe rendering | Imported HTML-like text remains plain text | Pass |
| GitHub Pages | Public URL and required assets return HTTP 200 | Pass |

## Defects found during development

| Defect | Cause | Fix |
|---|---|---|
| Start reading had no visible response | Initial implementation depended on form submit | Added a direct button click handler and cache-versioned assets |
| Review blank appeared at the end of the sentence | `split` removed the matched word from the result | Added a capture group so the word is replaced in place |
| Tutorial card was clipped on mobile | Entrance animation overwrote the centering transform | Added position-specific animation keyframes |

## Tests still required before final submission

- Ask 2–3 first-time users to complete the tour without guidance.
- Record where users hesitate or misunderstand an English instruction.
- Test with five to ten words from a new technical README.
- Revise the English copy based on observed user behavior, not assumptions.

