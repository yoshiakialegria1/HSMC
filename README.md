# HSMC
High School Master Curriculum - A structured learning system covering all major high school subjects, from beginner level to advanced level. This can serve as your personal self-study curriculum, whether you're starting from scratch or reviewing everything from Grades 7–12.

## Subjects

Filipino, English, Mathematics, Science, Araling Panlipunan, Edukasyon sa Pagpapakatao and MAPEH, for Grades 7–12, following the Philippine K to 12 subjects. Filipino, Araling Panlipunan and Edukasyon sa Pagpapakatao are written in Filipino; the others are in English.

## How it works

1. **Landing page** (`index.html`) – choose a grade level (7–12) and one or more subjects.
2. **Lessons** (`learn.html`) – each lesson has a step-by-step explanation, worked examples, words to know and key points to remember. Tick off what you've learned.
3. **Test exam** (`exam.html`) – take a quick check or the full exam, then see your overall score, a score per subject, an explanation for every answer, which lessons to review, and how you compare with past attempts.

No build step or server is needed: open `index.html` in a browser. Progress and results are saved in the browser's local storage.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `learn.html`, `exam.html` | Page structure (HTML) |
| `css/styles.css` | All styling |
| `js/data/core.js` | Subject registry and the documented data format |
| `js/data/<subject>.js` | Lessons and exam questions for one subject |
| `js/app.js` | Shared helpers (saved state, scoring levels) |
| `js/landing.js`, `js/learn.js`, `js/exam.js` | Behaviour for each page |

To edit content, change the subject's file in `js/data/`. To add a subject, add a file there and a matching `<script>` tag in the three HTML pages.
