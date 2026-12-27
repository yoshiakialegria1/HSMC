/* Shared helpers used by every page: saved state and small DOM utilities. */

/* Saved state in this browser. Every key starts with the prefix. */
function createStore(prefix) {
  return {
    read(key, fallback) {
      try {
        const raw = localStorage.getItem(prefix + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    /* Returns false if the browser refuses (e.g. private mode): the site still works for this visit. */
    write(key, value) {
      try {
        localStorage.setItem(prefix + key, JSON.stringify(value));
        return true;
      } catch (e) {
        return false;
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(prefix + key);
      } catch (e) {
        /* nothing stored, nothing to remove */
      }
    }
  };
}

/* What this learner saved. After signing in, js/firebase.js switches to a store of that account's own. */
let Store = createStore("hsmc.");

/*
 * Everything a learner can have saved (the light or dark theme belongs to the device instead).
 * Each item has a check, so a damaged or unrelated progress file can't break the site.
 */
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const SAVED_ITEMS = {
  prefs: isObject, learned: isObject, practice: isObject, missed: isObject, cards: isObject,
  activity: isObject, saved: isObject, last: isObject,
  notes: value => isObject(value) && Object.values(value).every(note => typeof note === "string"),
  results: value => Array.isArray(value) && value.every(r => isObject(r) && Array.isArray(r.subjects))
};

function savedData(store) {
  const data = {};
  Object.keys(SAVED_ITEMS).forEach(key => {
    const value = store.read(key, null);
    if (value !== null) data[key] = value;
  });
  return data;
}

function progressCounts(data) {
  const size = key => Object.keys(data[key] || {}).length;
  return {
    learned: size("learned"), practice: size("practice"), exams: size("results"),
    cards: size("cards"), saved: size("saved"), notes: size("notes")
  };
}

/* "3 lessons learned, 1 test exam", leaving out whatever there is none of. */
function describeProgress(data) {
  const counts = progressCounts(data);
  return [
    [counts.learned, "lesson learned", "lessons learned"],
    [counts.practice, "lesson practiced", "lessons practiced"],
    [counts.exams, "test exam", "test exams"],
    [counts.cards, "flashcard known", "flashcards known"],
    [counts.saved, "saved lesson", "saved lessons"],
    [counts.notes, "note", "notes"]
  ].filter(([n]) => n).map(([n, one, many]) => n + " " + (n === 1 ? one : many)).join(", ") || "no progress yet";
}

/* The learner's choice from the landing page, or null if it is missing or invalid. */
function getPrefs() {
  const prefs = Store.read("prefs", null);
  if (!prefs || !GRADES.includes(prefs.grade) || !Array.isArray(prefs.subjects)) return null;
  let strand = null;
  if (isSenior(prefs.grade)) {
    if (!STRANDS.some(s => s.id === prefs.strand)) return null;
    strand = prefs.strand;
  }
  const subjects = subjectsFor(prefs.grade, strand).map(s => s.id).filter(id => prefs.subjects.includes(id));
  return subjects.length ? { grade: prefs.grade, strand, subjects } : null;
}

/* "Grade 11 STEM" or "Grade 8" */
function gradeLabel(grade, strand) {
  const found = STRANDS.find(s => s.id === strand);
  return "Grade " + grade + (found ? " " + found.name : "");
}

/* Pages that need a choice send the learner back to the landing page without one. */
function requirePrefs() {
  const prefs = getPrefs();
  if (!prefs) window.location.replace("index.html");
  return prefs;
}

function subjectById(id) {
  return SUBJECTS.find(s => s.id === id);
}

/* Display name for a subject id; falls back to the id for subjects that no longer exist. */
function subjectName(id) {
  const subject = subjectById(id);
  return subject ? subject.name : id;
}

function lessonKey(subjectId, grade, index) {
  return subjectId + "-" + grade + "-" + index;
}

/* Study days: a count of study actions per local date, for the streak on the landing page. */
function todayKey(date) {
  const d = date || new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function logActivity() {
  const days = Store.read("activity", {});
  const key = todayKey();
  days[key] = (days[key] || 0) + 1;
  Store.write("activity", days);
}

/* Days in a row with study, counting back from today (or from yesterday if today has none yet). */
function studyStreak() {
  const days = Store.read("activity", {});
  const day = new Date();
  if (!days[todayKey(day)]) day.setDate(day.getDate() - 1);
  let streak = 0;
  while (days[todayKey(day)]) {
    streak++;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

/* A question row from js/data/ as an object, with its options shuffled. */
function toQuestion(subjectId, row) {
  return {
    subjectId,
    text: row[0],
    correct: row[1],
    options: shuffle(row.slice(1, 5)),
    lessonIndex: row[5],
    explanation: row[6]
  };
}

function lessonQuestions(subjectId, grade, index) {
  return CURRICULUM[subjectId][grade].questions
    .filter(row => row[5] === index)
    .map(row => toQuestion(subjectId, row));
}

/*
 * Missed questions: everything answered wrong (or left blank) in an exam or a practice quiz,
 * kept until the learner answers it correctly.
 * Stored as { "math-9": { "question text": times missed } }.
 */
function recordAnswers(grade, answers) {
  const missed = Store.read("missed", {});
  answers.forEach(({ subjectId, text, right }) => {
    const unit = subjectId + "-" + grade;
    const list = missed[unit] || {};
    if (right) delete list[text]; else list[text] = (list[text] || 0) + 1;
    if (Object.keys(list).length) missed[unit] = list; else delete missed[unit];
  });
  Store.write("missed", missed);
}

/* The missed questions of these subjects, most often missed first. */
function missedQuestions(subjectIds, grade) {
  const missed = Store.read("missed", {});
  return subjectIds
    .flatMap(id => {
      const list = missed[id + "-" + grade];
      if (!list) return [];
      return CURRICULUM[id][grade].questions
        .filter(row => list[row[0]])
        .map(row => ({ ...toQuestion(id, row), times: list[row[0]] }));
    })
    .sort((a, b) => b.times - a.times);
}

/*
 * Questions answered one at a time with instant feedback, for the lesson practice and the
 * review of missed questions. Every answer updates the missed questions;
 * onFinish(score, total) runs after the last one. With `showLesson`, each question names its
 * subject and a wrong answer links to the lesson.
 */
function quizList(questions, grade, onFinish, showLesson) {
  let answered = 0, score = 0;
  return el("ol", { class: "practice-list" }, questions.map(question => {
    const feedback = el("p", { class: "practice-feedback", "aria-live": "polite" });
    const buttons = question.options.map(option => {
      const button = el("button", { type: "button", class: "practice-option" }, option);
      button.addEventListener("click", () => {
        const right = option === question.correct;
        buttons.forEach(b => {
          b.disabled = true;
          if (b.textContent === question.correct) b.classList.add("right");
        });
        if (!right) button.classList.add("wrong");
        feedback.replaceChildren(
          el("strong", { class: right ? "right-text" : "wrong-text" },
            right ? "✓ Correct. " : "✗ Not quite. The answer is: " + question.correct.replace(/\.$/, "") + ". "),
          question.explanation || "",
          showLesson && !right
            ? el("a", { class: "reread", href: lessonUrl(question.subjectId, question.lessonIndex) }, "Read the lesson again")
            : "");
        recordAnswers(grade, [{ subjectId: question.subjectId, text: question.text, right }]);
        answered++;
        if (right) score++;
        if (answered === questions.length) onFinish(score, questions.length);
      });
      return button;
    });
    return el("li", null,
      showLesson ? el("span", { class: "tag" }, subjectName(question.subjectId)) : null,
      el("p", { class: "q" }, question.text),
      el("div", { class: "practice-options" }, buttons),
      feedback);
  }));
}

/* Address of a lesson, e.g. learn.html?subject=math#lesson-1 */
function lessonUrl(subjectId, index) {
  return "learn.html?subject=" + subjectId + "#lesson-" + index;
}

/*
 * A list of links to lessons: [{ id, i, title, mark, detail }]. With onOpen(id, i) the lesson
 * opens on the same page instead of loading it again.
 */
function lessonLinks(entries, onOpen) {
  return el("ul", { class: "lesson-links" }, entries.map(({ id, i, title, mark, detail }) => {
    const link = el("a", { href: lessonUrl(id, i) },
      el("span", { class: "result-subject" }, subjectName(id) + " · Lesson " + (i + 1) + (mark || "")),
      el("span", { class: "result-title" }, title),
      detail ? el("span", { class: "result-snippet" }, detail) : null);
    if (onOpen) link.addEventListener("click", event => { event.preventDefault(); onOpen(id, i); });
    return el("li", null, link);
  }));
}

/* The lessons these missed questions come from, most questions first, as entries for lessonLinks. */
function lessonsToReview(questions, grade) {
  const lessons = new Map();
  questions.forEach(({ subjectId, lessonIndex }) => {
    const key = lessonKey(subjectId, grade, lessonIndex);
    if (!lessons.has(key)) {
      lessons.set(key, { id: subjectId, i: lessonIndex, title: CURRICULUM[subjectId][grade].lessons[lessonIndex].title, count: 0 });
    }
    lessons.get(key).count++;
  });
  return [...lessons.values()]
    .sort((a, b) => b.count - a.count)
    .map(entry => ({ ...entry, detail: entry.count + (entry.count === 1 ? " question" : " questions") + " to review" }));
}

/* Create an element: el("p", { class: "hint" }, "text", childNode, ...) */
function el(tag, attrs, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs || {})) {
    if (value === false || value == null) continue;
    node.setAttribute(name, value === true ? "" : value);
  }
  for (const child of children.flat(Infinity)) {
    if (child != null) node.append(child);
  }
  return node;
}

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function percent(part, total) {
  return total ? Math.round((part / total) * 100) : 0;
}

/* The exam taken before results[index] by the same grade and strand,
   preferring one with exactly the same subjects. */
function previousResult(results, index) {
  const current = results[index];
  const earlier = results.slice(0, index).reverse()
    .filter(r => r.grade === current.grade && r.strand == current.strand);
  return earlier.find(r => r.subjects.join() === current.subjects.join()) || earlier[0] || null;
}

/* The last score for one subject before results[index], or null. */
function previousSubjectScore(results, index, subjectId) {
  const current = results[index];
  for (let i = index - 1; i >= 0; i--) {
    const r = results[i];
    const part = r.bySubject && r.bySubject[subjectId];
    if (r.grade === current.grade && part && part.total) return percent(part.score, part.total);
  }
  return null;
}

/* A small badge such as "▲ 12 pts", "▼ 5 pts" or "= same". */
function changeBadge(now, before) {
  if (before === null || before === undefined) return el("span", { class: "change new" }, "First try");
  const diff = now - before;
  if (diff > 0) return el("span", { class: "change up" }, "▲ " + diff + " pts");
  if (diff < 0) return el("span", { class: "change down" }, "▼ " + -diff + " pts");
  return el("span", { class: "change same" }, "= Same");
}

/* Turn a percentage score into a mastery level. */
function levelFor(pct) {
  if (pct >= 90) return { label: "Mastered", tone: "good", advice: "Excellent — you know this material well. Try the next grade level or add another subject." };
  if (pct >= 75) return { label: "Proficient", tone: "good", advice: "Good work. Review the questions you missed to close the last gaps." };
  if (pct >= 50) return { label: "Developing", tone: "", advice: "You're getting there. Re-read the lessons linked below, then retake the exam." };
  return { label: "Needs review", tone: "bad", advice: "Go back through the lessons for the topics below before trying again." };
}
