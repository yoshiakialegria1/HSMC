# HSMC
High School Master Curriculum - A structured learning system covering all major high school subjects, from beginner level to advanced level. This can serve as your personal self-study curriculum, whether you're starting from scratch or reviewing everything from Grades 7–12.

## Subjects

**Junior High School (Grades 7–10)** – Filipino, English, Mathematics, Science, Araling Panlipunan, Edukasyon sa Pagpapakatao and MAPEH.

**Senior High School (Grades 11–12)** – the Grade 7–10 subjects are hidden. Learners see three groups:

- **Core (minor) subjects**, taken by every strand.
  - Grade 11: Oral Communication; Reading and Writing Skills; Komunikasyon at Pananaliksik; Pagbasa at Pagsusuri; General Mathematics; Statistics and Probability; Earth and Life Science; Personal Development; Understanding Culture, Society and Politics; Physical Education and Health.
  - Grade 12: Physical Science; Introduction to the Philosophy of the Human Person; 21st Century Literature; Media and Information Literacy; Contemporary Philippine Arts from the Regions; Physical Education and Health.
- **Applied subjects**, also taken by every strand: Practical Research; Empowerment Technologies and Entrepreneurship; and in Grade 12, English for Academic and Professional Purposes and Filipino sa Piling Larang.
- **Strand subjects:**

| Strand | Strand subjects |
| --- | --- |
| STEM | Pre-Calculus and Basic Calculus, General Biology, General Chemistry, General Physics, Disaster Readiness and Risk Reduction |
| ABM | Accounting (FABM), Business Math and Finance, Management and Marketing, Applied Economics |
| HUMSS | Social Sciences (DISS and DIASS), Creative Writing and Nonfiction, World Religions and Trends, Philippine Politics and Governance |
| GAS | Disaster Readiness and Risk Reduction, Applied Economics, Management and Marketing, Social Sciences, Creative Writing and Nonfiction |
| TVL | Computer Systems Servicing, Computer Programming, Cookery and Bread & Pastry |

In total: 42 subjects and 542 lessons, each with 4 exam questions. The Senior High core subjects reuse the Grade 11–12 lessons stored in the Grade 7–10 subject files (see `js/data/shs-core.js`). Filipino, Araling Panlipunan and Edukasyon sa Pagpapakatao are written in Filipino; the others are in English.

## How it works

1. **Landing page** (`index.html`) – choose a grade level, a strand (Senior High only) and one or more subjects.
2. **Lessons** (`learn.html`) – each lesson has a step-by-step explanation, worked examples, words to know and key points to remember. Each subject opens with **tips** — a table of clues that tell you which lesson a problem or text belongs to, plus study tips — and every lesson shows its own tips on how to spot it. Each lesson ends with **Check yourself**, a practice quiz of the lesson's own questions with instant feedback and explanations. A **search box** finds any lesson of your grade by word. Tick off what you've learned, write **your own notes** under any lesson, **save** a lesson for later, or **print** it as a handout with its questions, answer key and your notes.
3. **Flashcards** (`cards.html`) – the “Words to know” of every lesson as flip cards. Mark each one “I know this” or “Still learning”, shuffle, or show the meaning first. Keys: Space flips, ← → move.
4. **Test exam** (`exam.html`) – test your own subjects or all subjects of your grade, as a quick check or the full exam. Add a **time limit** (one minute for each question) if you want to practice under pressure. Then see your overall score, a score per subject, an explanation for every answer, which lessons to study next, and how you compare with past attempts.
5. **Review my mistakes** – the site remembers each question you miss, in exams and in Check yourself. Review them ten at a time; a question leaves the list once you answer it right.

**Your progress** on the home page shows your study streak (days in a row), lessons learned, lessons practiced and exams taken, with a button to continue the last lesson you opened. **Study next** lists the lessons where you missed the most questions.

**Moving to another device:** progress is saved only in the browser you use. **Download my progress** on the home page saves it as a file, and **Load a progress file** brings it back in another browser or on another computer. Loading replaces the progress already there, so the page shows both and asks first.

**Dark mode:** use the Dark mode / Light mode button in the header. Until you choose, the site follows your device's setting, and your choice is remembered on every page.

No build step or server is needed: open `index.html` in a browser. Progress and results are saved in the browser's local storage.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `learn.html`, `cards.html`, `exam.html` | Page structure (HTML) |
| `css/styles.css` | All styling |
| `js/data/core.js` | Subject registry, strands and the documented data format |
| `js/data/<subject>.js` | Lessons and exam questions for one subject, Grades 7–12 |
| `js/data/<subject>-more.js` | Additional lessons for that subject |
| `js/data/more3-*.js` | The newest lessons, grouped by subject area, with their tips |
| `js/data/shs-core.js`, `shs-core-*.js` | Senior High core (minor) subjects, EAPP, Filipino sa Piling Larang and their extra lessons |
| `js/data/shs-<strand>.js` | Senior High strand and applied subjects |
| `js/data/extras-*.js` | Subject and lesson tips (`addExtras`, loaded by `learn.html`) |
| `js/app.js` | Shared helpers (saved state, scoring levels, practice quizzes, missed questions, lesson links) |
| `js/theme.js` | Light and dark mode switch (loaded in `<head>` so the page never flashes the wrong theme) |
| `js/landing.js`, `js/learn.js`, `js/cards.js`, `js/exam.js` | Behavior for each page |

To edit content, change the file in `js/data/`. To add a subject, add a file there and a matching `<script>` tag in the four HTML pages.

## Content note

Topics follow the DepEd K to 12 curriculum guides and learning competencies. The lesson text and questions are original drafts that have not been reviewed by a teacher; check them against official modules before relying on them.
