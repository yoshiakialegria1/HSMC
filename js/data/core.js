/*
 * HSMC curriculum registry. Load this first, then one file per subject
 * (js/data/<subject>.js). Each subject file calls registerSubject().
 *
 * Shape of a subject:
 *   { id, name, icon, desc, grades: { 7: unit, 8: unit, ... 12: unit } }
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
const SUBJECTS = [];
const CURRICULUM = {};

function registerSubject(subject) {
  SUBJECTS.push({ id: subject.id, name: subject.name, icon: subject.icon, desc: subject.desc });
  CURRICULUM[subject.id] = subject.grades;
}
