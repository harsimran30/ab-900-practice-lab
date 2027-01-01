# AB-900 Practice Lab

[Open Study](https://harsimran30.github.io/ab-900-practice-lab/) · [Exam style](https://harsimran30.github.io/ab-900-practice-lab/exam-style/) · [Review today](https://harsimran30.github.io/ab-900-practice-lab/index.html#review) · [Flashcards](https://harsimran30.github.io/ab-900-practice-lab/flashcards/) · [Compare](https://harsimran30.github.io/ab-900-practice-lab/compare/) · [Official practice](https://harsimran30.github.io/ab-900-practice-lab/official-practice.html)

Independent study app for **Microsoft AB-900: Microsoft 365 Copilot and Agent Administration Fundamentals**. All 152 questions are original practice scenarios. They are not Microsoft items, recalled questions or a prediction of the exam. Not affiliated with Microsoft.

## Exam and coverage

Checked January 1, 2027. No exam date was supplied. The [certification page](https://learn.microsoft.com/en-us/credentials/certifications/copilot-and-agent-administration-fundamentals/) and [English study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-900) list October 14, 2026. No later skills change was listed. Recheck the guide when booking, especially for localized exams.

Microsoft allows **45 minutes** for this Fundamentals exam (65 minutes of seat time). Microsoft Learn isn't available during it. Microsoft describes multiple choice and other interactive formats in its [general exam experience](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience), but the exact AB-900 count, formats, mix and difficulty are unknown. The general 40–60 range is not an AB-900 guarantee. This lab uses two separate 40-question forms as its weighted mocks, not a third draw from Study.

| Domain | Microsoft weight | Study | Form 1 | Form 2 | Single / choose two across all banks | Flashcards | Review pairs |
|---|---:|---:|---:|---:|---:|---:|---:|
| Microsoft 365 core features and objects | 30–35% | 24 | 13 | 13 | 46 / 4 | 31 | 12 |
| Data protection and governance | 35–40% | 27 | 15 | 15 | 55 / 2 | 37 | 14 |
| Copilot and agent administration | 25–30% | 21 | 12 | 12 | 42 / 3 | 25 | 8 |
| **Total** | | **72** | **40** | **40** | **143 / 9** | **93** | **34** |

The three banks share no questions. Each form is 32.5% core, 37.5% governance and 30% administration by question count. Study has 70 single-answer and 2 choose-two questions; Form 1 has 37 and 3; Form 2 has 36 and 4.

| Objective | Study | Each form | Flashcards | Review pairs |
|---|---:|---:|---:|---:|
| Core Microsoft 365 objects | 9 | 5 | 11 | 4 |
| Security principles | 6 | 4 | 9 | 3 |
| Core security features | 9 | 4 | 11 | 5 |
| Microsoft Purview | 8 | 4 | 10 | 4 |
| Copilot data security | 6 | 4 | 10 | 4 |
| Protection and governance risks | 8 | 4 | 10 | 4 |
| SharePoint oversharing | 5 | 3 | 7 | 2 |
| Copilot and agent capabilities | 8 | 4 | 8 | 2 |
| Copilot administration | 6 | 4 | 8 | 3 |
| Agent administration | 7 | 4 | 9 | 3 |

**Scoring:** Microsoft reports a scaled pass mark of 700, not necessarily 70%. Its [scoring guide](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) describes partial credit for most multi-part items and no guessing penalty. Here every question counts. One point per correct selection, zero for a wrong or missing selection. One correct choice of two earns one point. Percentages are practice points only.

## How to study

1. In **Study**, filter by domain and objective. Say what would rule out the closest alternative before selecting **Check**. The first scored answer stays on record even after **Try again**. **Show answer** is unscored. Flag uncertain items and revisit them in Results.
2. Use **Compare** for 13 side-by-side contrasts and **Flashcards** for searchable examples. For instance, if *old links must stop working*, use [restricted access control](https://learn.microsoft.com/en-us/sharepoint/restricted-access-control). It requires both normal permission and allowed group membership. [Restricted Content Discovery](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery) limits discovery but leaves direct access intact.
3. Do **Review today** each day. Study misses enter the queue automatically. Distinguish guesses from confident answers. Predict before revealing, then rate yourself. Up to five cards per local calendar day; missed and guessed reviews are due tomorrow, confident ones after 3, 7, 14 and then 30 days. The first delayed check uses a different situation. Its self-rating stays separate from reading the explanation.
4. Practice **Form 1** with feedback. Keep **Form 2 unseen** for a timed run near the exam. The clock runs while closed. Reopen Exam style in the same browser to resume. Submit or let time expire to see answers. A confirmed new run replaces only that form's last result.
5. Use **Official practice** for Microsoft's separate assessment, linked only. **Tutor prompt** copies the question, choices, objective and sources for manual discussion. It requests an independent solution and a defensible alternative. It includes the key only after review. Nothing is sent; if copying fails, select the displayed text.

Product terminology changes independently of the exam. See [names that have changed](https://harsimran30.github.io/ab-900-practice-lab/compare/#names), including the transition from classic DSPM for AI to unified DSPM. Microsoft also [announced a January 25, 2027 retirement for legacy Power Platform scheduled prompts](https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts), not a retirement of scheduling. Check current tenant licensing and feature availability before applying guidance at work.

## Running and extending the lab

GitHub Pages serves the root of `main`. For local use, serve the repository with a static HTTP server, for example `python -m http.server 8000` and open `http://localhost:8000/`. No build, account, backend or analytics. Saved work uses browser local storage under `ab900-` keys. It does not sync between origins, profiles or devices. The manifest requests a regular browser window to avoid a separate storage context.

- Add a question to `study-questions.js` or the appropriate `exam-style/form-*.js` array. Use a permanent unique `id`, an objective from `objectives.js`, `single` or `multi`, an array of `stem` paragraphs, `ask`, `[choice, explanation]` pairs, zero-based `key` indexes, verbatim `read.clues` with interpretations, `read.rule`, and `refs` from `sources.js`. Set `card` for Study or `form` for a timed bank. Keep options in their published order because saved picks are indexes. Recheck domain weights, key positions and uniqueness.
- Add a library entry under its objective in `flashcards/cards.js` with a unique `id`, `title`, `explanation`, `example` and `source`. For daily review, add a pair to `review-cards.js`: `prediction`, `why`, `instead`, plus a different `transfer`, `check`, `changed`, with ID, title, skill and source. Additional sources go in `also`. Comparison rows in `compare/tables.js` include a source key after the row name.
- Never reuse or renumber IDs. Counts and filters derive from data. Bump `?v=` for changed assets on all referring pages and in the manifest. `brand/icon.svg` uses the stacked-card design with Oswald lettering converted to outlines; regenerate the PNG, phone, maskable, ICO and preview variants together. Button icons live in `icons.css`.
- Run `node --test "tests/*.test.cjs"` with modern Node. Validate source support, have another solver check new questions without the key, and exercise the live project paths at phone width before release.
