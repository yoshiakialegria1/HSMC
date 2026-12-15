# HSMC
High School Master Curriculum - A structured learning system covering all major high school subjects, from beginner level to advanced level. This can serve as your personal self-study curriculum, whether you're starting from scratch or reviewing everything from Grades 7–12.

## How it works

1. **Landing page** (`index.html`) – choose a grade level (7–12) and one or more subjects.
2. **Lessons** (`learn.html`) – read the lessons for your choice and tick off what you've learned.
3. **Test exam** (`exam.html`) – answer multiple-choice questions, then see your overall score, a score per subject, which lessons to review, and how you compare with past attempts.

No build step or server is needed: open `index.html` in a browser. Progress and results are saved in the browser's local storage.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `learn.html`, `exam.html` | Page structure (HTML) |
| `css/styles.css` | All styling |
| `js/data.js` | Grades, subjects, lessons and exam questions |
| `js/app.js` | Shared helpers (saved state, scoring levels) |
| `js/landing.js`, `js/learn.js`, `js/exam.js` | Behaviour for each page |

To add or edit content, change `js/data.js`.
