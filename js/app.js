/* Shared helpers used by every page: saved state and small DOM utilities. */

const Store = {
  read(key, fallback) {
    try {
      const raw = localStorage.getItem("hsmc." + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  },
  write(key, value) {
    try {
      localStorage.setItem("hsmc." + key, JSON.stringify(value));
    } catch (e) {
      /* storage unavailable (e.g. private mode): the site still works for this visit */
    }
  }
};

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

/* Questions of one lesson, as exam-style objects with shuffled options. */
function lessonQuestions(subjectId, grade, index) {
  return CURRICULUM[subjectId][grade].questions
    .filter(q => q[5] === index)
    .map(q => ({ text: q[0], correct: q[1], options: shuffle(q.slice(1, 5)), explanation: q[6] }));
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
