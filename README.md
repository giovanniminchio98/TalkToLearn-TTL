# Talk to Learn

Learn a language with cards and your voice. No typing, no account, no API keys.

| From | To | Levels |
| --- | --- | --- |
| English | Finnish, French, Russian | A1 to B2 |
| Italian | English (for adults: everyday life and friends first, then work, money, housing) | A1 to B2 |
| Italian | Finnish | A1 (basic: everyday situations, chatting with friends) |

- **Cards**: tap to see the translation, hear it, say it. Known cards return after 1, 3, 7, 16, then 35 days.
- **Speak**: say a sentence, see what was heard and a score out of 100. Skip a hard one to get an easier one.
- **Read**: read a short text aloud, sentence by sentence, with a score for each.

## Run

```sh
npm start   # http://localhost:8080 (needs Python 3)
npm test    # needs Node 22
```

There is no build step. The microphone needs `https` or `localhost`.

To publish on GitHub Pages: **Settings → Pages → Deploy from a branch**, choose the branch and `/ (root)`.

## Speech

Listening and voices come from the browser (Web Speech API). Use Chrome, Edge or Safari; elsewhere the
app falls back to rating yourself. The browser may send audio to its maker's speech service. The score
compares the recognised text with the expected text: it measures whether you were understood, not phonetics.

## Add content

Edit `content/from-english.js` or `content/from-italian.js`. One row is one card, columns separated by `|`.
`(notes)` are shown but not spoken, and ` / ` separates accepted alternatives. Run `npm test` afterwards:
it catches missing columns and duplicate cards. Changing a target text resets the learner's progress on that card.

The font is [Onest](fonts/LICENSE-Onest.txt), under the SIL Open Font License.
