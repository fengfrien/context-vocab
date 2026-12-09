# ContextVocab

> Read it. Keep it. Recall it.

ContextVocab is a local-first vocabulary notebook for English technical
readers. Instead of memorizing isolated dictionary definitions, you save an
unfamiliar word together with the sentence that gave it meaning, write your own
explanation, and later recall the word from its original context.

[Open the live demo](https://fengfrien.github.io/context-vocab/)

## Why ContextVocab?

Technical reading is full of words that are easy to recognize in a sentence but
hard to remember in isolation. ContextVocab preserves the surrounding context
and turns it into a review prompt: the target word is hidden, and you first try
to recall it before revealing the answer.

## Features

- Paste English text and select unfamiliar words from a reading view.
- Automatically capture the sentence containing the selected word.
- Save a required personal meaning and an optional note for every word.
- Search, edit, and delete saved vocabulary cards.
- Review words through context-first recall rather than multiple-choice
  recognition.
- Schedule remembered cards using lightweight 1, 3, 7, and 14-day intervals.
- Show learning statistics, recall rate, and the next scheduled review.
- Provide an interactive first-visit tutorial and a manual tutorial replay.
- Export and import versioned JSON backups.
- Keep notebook data in the browser with no account or cloud dependency.
- Work across desktop and mobile-sized layouts.

## Quick Start

### Use the hosted version

Visit [fengfrien.github.io/context-vocab](https://fengfrien.github.io/context-vocab/).
No installation or account is required.

### Run locally

```bash
git clone https://github.com/fengfrien/context-vocab.git
cd context-vocab
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in a modern browser.

The project is built with plain HTML, CSS, and JavaScript. There is no package
installation, build step, or backend service.

## How It Works

1. Paste a paragraph from a README, documentation page, or technical article.
2. Start reading and click a word that you want to keep.
3. Check the captured sentence and write the word's meaning in your own words.
4. Save the card to the notebook.
5. Start a review session and recall the hidden word from its context.
6. Reveal the answer, then mark whether you remembered or forgot it.

Remembered cards advance through 1, 3, 7, and 14-day intervals. Forgot cards
return later in the current review session. This scheduler is intentionally
lightweight rather than a complete adaptive spaced-repetition system.

## Your Data

ContextVocab stores notebook, tutorial, and learning-statistics data under
versioned keys in browser `localStorage`. The app does not use an account,
server, tracking service, or automatic dictionary API.

Create a JSON backup from the notebook before clearing browser data or moving
to another device. Importing a backup merges valid cards into the current
notebook and skips duplicates instead of replacing existing data.

## Tech Stack

| Area | Implementation |
| --- | --- |
| Interface | Semantic HTML and responsive CSS |
| Behavior | Vanilla JavaScript |
| Persistence | Browser `localStorage` |
| Backup | Versioned JSON export and import |
| Deployment | GitHub Pages |
| Dependencies | None |

## Project Structure

| File | Purpose |
| --- | --- |
| `index.html` | Application structure, reading view, dialogs, and About content |
| `styles.css` | Responsive visual design and interaction states |
| `app.js` | Word capture, storage, notebook management, review, backup, and tutorial logic |
| `SPEC.md` | Product goals, feature milestones, data model, and review rules |
| `testing_log.md` | Automated and manual verification results |
| `LEARNING_REFLECTION.md` | Reflection on the design and development process |
| `AI_STATEMENT.md` | Scope and verification of AI-assisted development |

## Quality Checks

The current version has been checked with:

- JavaScript syntax validation using `node --check app.js`.
- HTML structure and element-ID validation.
- Browser flows covering capture, save, search, edit, delete, review, export,
  import, tutorial, and About behavior.
- Desktop and 390 × 844 mobile layout checks.
- Verification of the GitHub Pages production deployment.

See [testing_log.md](testing_log.md) for the detailed test record.

## AI Assistance

The author used OpenAI Codex to assist with implementation, debugging, testing,
documentation, and deployment. Product decisions, review of behavior, visual
validation, and final acceptance remained the author's responsibility. See
[AI_STATEMENT.md](AI_STATEMENT.md) for details.

## Author

**冯哲瀚 (Feng Zhehan)**  
Software Engineering, School of Computer Science, Chengdu University

GitHub: [@fengfrien](https://github.com/fengfrien)
