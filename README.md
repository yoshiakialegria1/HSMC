# HSMC
High School Master Curriculum - A structured learning system covering all major high school subjects, from beginner level to advanced level. This can serve as your personal self-study curriculum, whether you're starting from scratch or reviewing everything from Grades 7–12.

## Subjects

**Junior High School (Grades 7–10)** – Filipino, English, Mathematics, Science, Araling Panlipunan, Edukasyon sa Pagpapakatao and MAPEH.

**Senior High School (Grades 11–12)** – the Grade 7–10 subjects are hidden. Learners see two applied subjects (Practical Research; Empowerment Technologies and Entrepreneurship) plus the subjects of their strand:

| Strand | Strand subjects |
| --- | --- |
| STEM | Pre-Calculus and Basic Calculus, General Biology, General Chemistry, General Physics, Disaster Readiness and Risk Reduction |
| ABM | Accounting (FABM), Business Math and Finance, Management and Marketing, Applied Economics |
| HUMSS | Social Sciences (DISS and DIASS), Creative Writing and Nonfiction, World Religions and Trends |
| GAS | Disaster Readiness and Risk Reduction, Applied Economics, Management and Marketing, Social Sciences, Creative Writing and Nonfiction |
| TVL | Computer Systems Servicing, Computer Programming, Cookery and Bread & Pastry |

In total: 24 subjects, 330 lessons and 1,320 exam questions. The Grade 7–10 subject files also contain Grade 11–12 lessons; these are kept in the data but not shown. Filipino, Araling Panlipunan and Edukasyon sa Pagpapakatao are written in Filipino; the others are in English.

## How it works

1. **Landing page** (`index.html`) – choose a grade level, a strand (Senior High only) and one or more subjects.
2. **Lessons** (`learn.html`) – each lesson has a step-by-step explanation, worked examples, words to know and key points to remember. Tick off what you've learned.
3. **Test exam** (`exam.html`) – test your own subjects or all subjects of your grade, as a quick check or the full exam. Then see your overall score, a score per subject, an explanation for every answer, which lessons to review, and how you compare with past attempts.

No build step or server is needed: open `index.html` in a browser. Progress and results are saved in the browser's local storage.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `learn.html`, `exam.html` | Page structure (HTML) |
| `css/styles.css` | All styling |
| `js/data/core.js` | Subject registry, strands and the documented data format |
| `js/data/<subject>.js` | Lessons and exam questions for one subject, Grades 7–12 |
| `js/data/<subject>-more.js` | Additional lessons for that subject |
| `js/data/shs-<strand>.js` | Senior High strand and applied subjects |
| `js/app.js` | Shared helpers (saved state, scoring levels) |
| `js/landing.js`, `js/learn.js`, `js/exam.js` | Behaviour for each page |

To edit content, change the file in `js/data/`. To add a subject, add a file there and a matching `<script>` tag in the three HTML pages.

## Content note

Topics follow the DepEd K to 12 curriculum guides and learning competencies. The lesson text and questions are original drafts that have not been reviewed by a teacher; check them against official modules before relying on them.
