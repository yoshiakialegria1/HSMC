/*
 * HSMC curriculum registry. Load this first, then the subject files in js/data/.
 *
 * registerSubject({ id, name, icon, desc, strands, grades })
 *   grades:  { 7: unit, 8: unit, ... } — only the grades the subject is taught in.
 *   strands: optional list of Senior High strand ids (e.g. ["stem"]). A subject with
 *            strands is offered only to Grade 11–12 learners in one of those strands.
 *            Leave it out for subjects every learner of that grade takes.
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
    strands: subject.strands || null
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

/*
 * In Senior High the Junior High subjects are not offered. Their Grade 11–12 content is
 * the Senior High core curriculum, so it is shown under the Senior High subject names.
 */
const SENIOR_CORE_NAMES = {
  filipino: { 11: "Komunikasyon at Pagbasa", 12: "Pagsulat sa Piling Larang" },
  english: { 11: "Oral Communication and Reading and Writing", 12: "English for Academic and Professional Purposes" },
  math: { 11: "General Mathematics and Statistics", 12: "Introduction to Calculus" },
  science: { 11: "Earth and Life Science", 12: "Physical Science" },
  ap: { 11: "Understanding Culture, Society and Politics", 12: "Philippine Politics and Governance" },
  esp: { 11: "Personal Development", 12: "Philosophy of the Human Person" },
  mapeh: { 11: "PE and Health; Music and Arts", 12: "Contemporary Philippine Arts; PE and Health" }
};

/* The subject's name as learners of this grade know it. */
function subjectLabel(subject, grade) {
  const senior = SENIOR_CORE_NAMES[subject.id];
  return senior && senior[grade] ? senior[grade] : subject.name;
}

function isSenior(grade) {
  return SENIOR_GRADES.includes(grade);
}

/* Subjects offered to a learner in this grade (and, for Senior High, this strand). */
function subjectsFor(grade, strand) {
  return SUBJECTS.filter(subject =>
    CURRICULUM[subject.id][grade] && (!subject.strands || subject.strands.includes(strand)));
}
