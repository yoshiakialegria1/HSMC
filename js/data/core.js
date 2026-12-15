/*
 * HSMC curriculum registry. Load this first, then the subject files in js/data/.
 *
 * registerSubject({ id, name, icon, desc, kind, strands, grades })
 *   grades:  { 7: unit, 8: unit, ... } — only the grades the subject is taught in.
 *   kind:    Senior High only: "core" for the core (minor) subjects every strand takes;
 *            leave it out for applied and strand subjects.
 *   strands: optional list of Senior High strand ids (e.g. ["stem"]). A subject with
 *            strands is offered only to Grade 11–12 learners in one of those strands.
 *            Leave it out for subjects every learner of that grade takes.
 *
 * pickUnit(fromId, grade, lessonIndexes, course)
 *   Builds a unit from some lessons (and their questions) of another subject's unit.
 *
 * extendSubject(id, { 7: { lessons, questions }, ... })
 *   Adds more lessons and questions to a subject that is already registered.
 *   lessonIndex in these questions counts from the first lesson in the same block.
 *
 * Shape of a unit (one grade of one subject):
 *   {
 *     course: "Name of the course for this grade",
 *     lessons: [{
 *       title, summary,
 *       sections: [{ heading, body: ["paragraph", ...], list: ["bullet", ...] }],
 *       examples: [{ title, problem, steps: ["step", ...], answer }],
 *       terms:    [["term", "definition"], ...],
 *       points:   ["key takeaway", ...]
 *     }],
 *     questions: [["question", "correct", "wrong", "wrong", "wrong", lessonIndex, "explanation"], ...]
 *   }
 * The correct answer is always listed first; the exam shuffles the options.
 */

const GRADES = [7, 8, 9, 10, 11, 12];
const SENIOR_GRADES = [11, 12];
const STRANDS = [
  { id: "stem", name: "STEM", desc: "Science, Technology, Engineering and Mathematics" },
  { id: "abm", name: "ABM", desc: "Accountancy, Business and Management" },
  { id: "humss", name: "HUMSS", desc: "Humanities and Social Sciences" },
  { id: "gas", name: "GAS", desc: "General Academic Strand" },
  { id: "tvl", name: "TVL", desc: "Technical-Vocational-Livelihood (ICT and Home Economics)" }
];
const SUBJECTS = [];
const CURRICULUM = {};

function registerSubject(subject) {
  SUBJECTS.push({
    id: subject.id, name: subject.name, icon: subject.icon, desc: subject.desc,
    kind: subject.kind || null, strands: subject.strands || null
  });
  CURRICULUM[subject.id] = subject.grades;
}

function extendSubject(id, grades) {
  Object.keys(grades).forEach(grade => {
    const unit = CURRICULUM[id][grade];
    const offset = unit.lessons.length;
    unit.lessons.push(...grades[grade].lessons);
    grades[grade].questions.forEach(q => {
      unit.questions.push([q[0], q[1], q[2], q[3], q[4], q[5] + offset, q[6]]);
    });
  });
}

function pickUnit(fromId, grade, lessonIndexes, course) {
  const unit = CURRICULUM[fromId][grade];
  const questions = [];
  unit.questions.forEach(q => {
    const position = lessonIndexes.indexOf(q[5]);
    if (position >= 0) questions.push([q[0], q[1], q[2], q[3], q[4], position, q[6]]);
  });
  return { course, lessons: lessonIndexes.map(i => unit.lessons[i]), questions };
}

function isSenior(grade) {
  return SENIOR_GRADES.includes(grade);
}

/* Junior High subjects are those taught in Grades 7–10. */
function isJuniorSubject(subject) {
  return Boolean(CURRICULUM[subject.id][7]);
}

/*
 * Subjects offered to a learner in this grade (and, for Senior High, this strand).
 * Junior High learners never see strand subjects, and Senior High learners never see
 * the Grade 7–10 subjects.
 */
function subjectsFor(grade, strand) {
  return SUBJECTS.filter(subject => {
    if (!CURRICULUM[subject.id][grade]) return false;
    if (isSenior(grade) && isJuniorSubject(subject)) return false;
    return !subject.strands || subject.strands.includes(strand);
  });
}

/*
 * Study tips for each subject and grade, and one activity for each lesson.
 *   addExtras("math", 7, {
 *     tips: { spot: [[clue, lessonIndex, howToTell], ...], study: [tip, ...] },
 *     activities: [ { title, kind, goal, steps: [...], items: [[task, answer], ...], reflection }, ... ]
 *   });
 * activities[i] belongs to lesson i of that subject and grade.
 */
const TIPS = {};
function addExtras(id, grade, extras) {
  const unit = CURRICULUM[id] && CURRICULUM[id][grade];
  if (!unit) throw new Error("addExtras: no unit " + id + " grade " + grade);
  if (extras.tips) (TIPS[id] = TIPS[id] || {})[grade] = extras.tips;
  (extras.activities || []).forEach((activity, i) => {
    if (activity && unit.lessons[i]) unit.lessons[i].activity = activity;
  });
}
