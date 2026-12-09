# ContextVocab

## Goal

Help English technical readers save unfamiliar words from real reading
contexts and review them through context-first recall.

## Core flow

1. Paste English text.
2. Start reading.
3. Click a word.
4. Edit the captured context sentence.
5. Write a personal meaning.
6. Save the card.
7. Review with the target word blanked out.

## Fixed decisions

- Plain HTML, CSS, and JavaScript
- Browser `localStorage` only
- No account or cloud sync
- No automatic dictionary API
- No audio or pronunciation
- No full spaced-repetition algorithm

## Milestone 1: Interface skeleton

Build the static page, paste area, reading view, sample notebook cards,
and review entry point.

Not included in this milestone:

- Word selection
- Saved cards
- `localStorage`
- Review scheduling
- JSON export

## Milestone 2: Click a word and capture context

- Render words in the reading view as selectable controls.
- Highlight the selected word.
- Extract the sentence containing that word.
- Show the captured word and sentence in an editable capture panel.
- Close the panel with the close button or the Escape key.

Not included in this milestone:

- Saving the captured word
- Personal meanings
- Updating notebook statistics

## Milestone 3: Save words locally

- Add an optional note and a required personal meaning.
- Validate the captured context and meaning before saving.
- Prevent exact duplicate word-and-context pairs.
- Store cards under the versioned `contextVocab.notebook.v1` key.
- Render saved cards and notebook statistics from stored data.
- Persist cards across browser refreshes.

Not included in this milestone:

- Editing or deleting saved cards
- Search
- Review mode
- JSON export

## Milestone 4: Manage saved words

- Search cards by word, context, meaning, or note.
- Show a distinct no-results state.
- Edit a card's context, meaning, and note in a modal editor.
- Validate required fields and prevent duplicate edits.
- Delete a card after explicit confirmation.
- Keep notebook counts based on all saved cards while search filters the list.

Not included in this milestone:

- Review mode
- Scheduling controls
- JSON export

## Milestone 5: Context-first review

- Start a session with cards whose `dueAt` time has passed.
- Replace every occurrence of the target word in the context with a blank.
- Keep the word, meaning, and note hidden until the user reveals the answer.
- Mark recalled cards through the intervals 1, 3, 7, and 14 days.
- Return forgotten cards to the end of the current queue.
- Show a completion summary with remembered, forgotten, and total review counts.
- Support the Escape key to end a session and 1/2 shortcuts after revealing.

Not included in this milestone:

- Automatic pronunciation or audio
- Full adaptive SRS
- JSON export

## Milestone 6: JSON backup and restore

- Export every saved card in a versioned ContextVocab JSON envelope.
- Download the backup as `contextvocab-YYYY-MM-DD.json`.
- Validate imported app name, version, schema, field lengths, and dates.
- Preview ready, duplicate, and invalid card counts before writing.
- Merge valid cards without overwriting existing cards.
- Skip duplicates both against the notebook and inside the import file.
- Reassign colliding IDs and show skipped-card details.
- Keep imported text safe by rendering it through `textContent`.

Not included in this milestone:

- Replace-all import
- Cloud backup
- Cross-device automatic sync

## Milestone 7: Beginner onboarding

- Show a context-aware seven-step tour on the first visit in version 2.
- Spotlight the relevant interface element and move the guide card away from it.
- Advance automatically after starting reading, capturing a word, and saving a card.
- Keep the tour non-modal so the user can operate the highlighted interface.
- Store completed or skipped state locally and allow replay from the Tutorial button.
- Support Back, Next, Finish, Skip, Escape, scrolling, and responsive card placement.

Not included in this milestone:

- Account-based onboarding
- Personalized language or difficulty selection
- Multi-page instructional documentation inside the app

## Milestone 8: Version 3 guidance and learning visibility

- Add an About dialog with How to use, Design decisions, and Learning stats panels.
- Start with an empty reading textarea and provide an explicit Load example action.
- Offer the tutorial through a first-visit prompt and manual Tutorial trigger.
- Track cumulative reviewed, remembered, forgotten, and study-day data separately.
- Show next-review timing and allow Review ahead when no card is due.
- Preserve the existing notebook key and migrate tutorial completion from Version 2.
- Add testing, reflection, and AI-use documentation for submission.

Not included in this milestone:

- Cloud-synced learning analytics
- Personalized difficulty or proficiency scoring
- Native mobile applications

## Card model

```js
{
  id: "uuid",
  word: "deprecated",
  normalizedWord: "deprecated",
  context: "This function is deprecated and will be removed.",
  meaning: "No longer recommended for use.",
  note: "",
  createdAt: "2026-12-09T10:42:00.000Z",
  dueAt: "2026-12-10T10:42:00.000Z",
  streak: 0,
  reviewCount: 0
}
```

## Review rules

- The first review screen must not reveal the word, meaning, or note.
- Forgot cards reappear later in the current session.
- Remembered cards advance through the intervals 1, 3, 7, and 14 days.
- This is a lightweight scheduler, not a complete SRS algorithm.

