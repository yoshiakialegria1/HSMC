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
5. **Accounts** (`account.html`, `scores.html`) – once you turn them on, students can sign in so that their exam scores are saved online, and the teacher can see every student's scores. See [Student accounts and scores](#student-accounts-and-scores).
6. **Review my mistakes** – the site remembers each question you miss, in exams and in Check yourself. Review them ten at a time; a question leaves the list once you answer it right.

**Your progress** on the home page shows your study streak (days in a row), lessons learned, lessons practiced and exams taken, with a button to continue the last lesson you opened. **Study next** lists the lessons where you missed the most questions.

**Moving to another device:** progress is saved only in the browser you use (with an account, exam scores are also saved online). **Download my progress** on the home page saves it as a file, and **Load a progress file** brings it back in another browser or on another computer. Loading replaces the progress already there, so the page shows both and asks first.

**Dark mode:** use the Dark mode / Light mode button in the header. Until you choose, the site follows your device's setting, and your choice is remembered on every page.

No build step or server is needed: open `index.html` in a browser. Progress and results are saved in the browser's local storage. With accounts on, exam scores are saved online too.

## Student accounts and scores

Accounts are **off** until you connect HSMC to a free [Firebase](https://firebase.google.com) project of your own. Until then the site works without them. Firebase is Google's service for signing people in and storing data online; its free Spark plan needs no payment details.

### Turn accounts on

Do these steps once. Firebase changes its menus from time to time, so a name may differ a little from what you see here.

1. **Create a project.** Open [console.firebase.google.com](https://console.firebase.google.com), sign in with your Google account and create a project, for example `hsmc`. You can leave Google Analytics off.
2. **Copy two values.** On the project's overview page click the **Web** icon (`</>`), type a nickname and click **Register app**. Firebase shows some code: copy its `apiKey` and `projectId` into `js/config.js`. You can find them again in **Project settings**, under **Your apps**.
3. **Turn on sign-in.** Go to **Security > Authentication** and click **Get started**. In the **Sign-in method** tab, turn on **Email/Password** and save.
4. **Create the database.** Go to **Databases & Storage > Firestore** and click **Create database**. Choose the **Standard edition**, keep the name `(default)`, and pick a location near your students (`asia-southeast1` is Singapore). The location can't be changed later. If it asks for a starting mode, choose **production mode**.
5. **Publish the rules.** In Firestore's **Rules** tab, delete what is there, paste everything from [`firestore.rules`](firestore.rules) and click **Publish**. Don't skip this step: these rules keep each student's scores private.
6. **Make yourself the teacher.** Open HSMC, click **Sign in** and create your own account. On your account page open **Are you the teacher?** and copy your account ID. Back in Firestore's **Data** tab, click **Start collection** and name it `teachers`. Paste your account ID as the **Document ID**, add a field called `name` with your name, and save. Open your account page again: **Student scores** is now at the top.

If a step was missed, the sign-in or account page says which one to check.

### Who can see what

- **Students** see only their own scores. They can't change or delete a saved score, see other students, or make themselves a teacher.
- **Teachers** see every student's name and exam scores. Only someone with access to your Firebase project can add a teacher.
- **Visitors who aren't signed in** see nothing. They can still study and take exams, and their scores stay in their browser.

### Good to know

- **What goes online:** each student's name and email, and for each exam its date, grade, strand, subjects and scores. Lessons learned, practice, flashcards and notes stay in the browser.
- **No internet:** a score is kept in the browser and sent the next time the student opens HSMC while signed in.
- **Shared computers:** each account has its own progress in the browser. Students should sign out when they finish.
- **Not for official grades:** exams are checked in the student's browser, so someone who can program could send a false score.
- **Privacy:** most of your students are minors. Ask their parents or guardians first, and follow the Data Privacy Act of 2012 (RA 10173). To remove a student, delete their account in **Authentication > Users**, and their documents in the `students` and `scores` collections.
- **Anyone can sign up:** whoever opens your site can create an account. Delete the ones you don't know in **Authentication > Users**.
- **Free limits:** the database allows 50,000 reads and 20,000 writes a day, and 100 new accounts an hour from one internet connection. If a whole school signs up on the same Wi-Fi, spread it out.
- **The two values in `js/config.js` aren't secret.** [Google says](https://firebase.google.com/docs/projects/api-keys) Firebase keys are fine to include in code, because the rules protect the data. GitHub may still warn you that a Google API key is public.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `learn.html`, `cards.html`, `exam.html`, `account.html`, `scores.html` | Page structure (HTML) |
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
| `js/landing.js`, `js/learn.js`, `js/cards.js`, `js/exam.js`, `js/account.js`, `js/scores.js` | Behavior for each page |
| `js/config.js` | The Firebase project to use for accounts (blank = accounts off) |
| `js/firebase.js` | Accounts and online scores: signing in, saving scores, reading them back |
| `firestore.rules` | Who may read and save what in the database. Paste it into Firebase again after any change |

To edit content, change the file in `js/data/`. To add a subject, add a file there and a matching `<script>` tag in every page except `account.html`.

## Content note

Topics follow the DepEd K to 12 curriculum guides and learning competencies. The lesson text and questions are original drafts that have not been reviewed by a teacher; check them against official modules before relying on them.
