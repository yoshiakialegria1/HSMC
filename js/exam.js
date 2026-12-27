/* Test exam: multiple-choice questions for the chosen grade and subjects,
   scored overall and per subject, with a review and a history of attempts. */

(function () {
  const prefs = requirePrefs();
  if (!prefs) return;

  const intro = document.getElementById("exam-intro");
  const form = document.getElementById("exam-form");
  const questionList = document.getElementById("questions");
  const message = document.getElementById("exam-message");
  const resultsBox = document.getElementById("exam-results");
  const historyBox = document.getElementById("history");
  let exam = [];

  /* Which subjects the exam covers: the learner's own, or every subject of their grade. */
  const scopes = {
    mine: { subjects: prefs.subjects, quickPerSubject: 6 },
    all: { subjects: subjectsFor(prefs.grade, prefs.strand).map(s => s.id), quickPerSubject: 4 }
  };
  let scope = scopes.mine;
  let examSubjects = scope.subjects;

  function poolFor(subjectId) {
    return CURRICULUM[subjectId][prefs.grade].questions;
  }

  function updateIntro() {
    scope = scopes[intro.querySelector("input[name=scope]:checked").value];
    const full = scope.subjects.reduce((n, id) => n + poolFor(id).length, 0);
    const quick = scope.subjects.reduce((n, id) => n + Math.min(scope.quickPerSubject, poolFor(id).length), 0);
    document.getElementById("quick-label").textContent =
      "Quick check — " + quick + " questions, a different mix each time";
    document.getElementById("full-label").textContent = "Full exam — all " + full + " questions";
  }

  document.getElementById("intro-text").textContent =
    gradeLabel(prefs.grade, prefs.strand) + ". Multiple-choice questions, no time limit. " +
    "You'll get a score for each subject, an explanation for every answer and a list of lessons to review.";
  document.getElementById("mine-label").textContent =
    "My subjects (" + scopes.mine.subjects.length + ")" +
    (scopes.mine.subjects.length <= 4 ? " — " + scopes.mine.subjects.map(subjectName).join(", ") : "");
  document.getElementById("all-label").textContent =
    "All subjects for " + gradeLabel(prefs.grade, prefs.strand) + " (" + scopes.all.subjects.length + ")";
  intro.addEventListener("change", updateIntro);
  updateIntro();

  /* Pick up to `limit` questions, taking turns between lessons so every lesson is covered. */
  function pickQuestions(questions, limit) {
    const byLesson = {};
    shuffle(questions).forEach(q => { (byLesson[q[5]] = byLesson[q[5]] || []).push(q); });
    const groups = shuffle(Object.values(byLesson));
    const picked = [];
    while (picked.length < limit && groups.some(group => group.length)) {
      groups.forEach(group => {
        if (group.length && picked.length < limit) picked.push(group.pop());
      });
    }
    return picked;
  }

  function buildExam() {
    const quick = intro.querySelector("input[name=length]:checked").value === "quick";
    const all = [];
    examSubjects = scope.subjects;
    examSubjects.forEach(subjectId => {
      const pool = poolFor(subjectId);
      pickQuestions(pool, quick ? scope.quickPerSubject : pool.length).forEach(q => {
        all.push({
          subjectId,
          text: q[0],
          correct: q[1],
          options: shuffle(q.slice(1, 5)),
          lessonIndex: q[5],
          explanation: q[6]
        });
      });
    });
    return shuffle(all);
  }

  function updateAnswered() {
    const answered = new Set([...form.querySelectorAll("input:checked")].map(i => i.name)).size;
    document.getElementById("answered-text").textContent = answered + " of " + exam.length;
    document.getElementById("answered-bar").style.width = percent(answered, exam.length) + "%";
    return answered;
  }

  function startExam() {
    exam = buildExam();
    questionList.replaceChildren();
    exam.forEach((question, i) => {
      questionList.append(
        el("li", { id: "q" + i },
          el("span", { class: "tag" }, subjectById(question.subjectId).name),
          el("fieldset", null,
            el("legend", null, question.text),
            question.options.map(option =>
              el("label", { class: "option" },
                el("input", { type: "radio", name: "q" + i, value: option }),
                el("span", null, option)))))
      );
    });
    message.textContent = "";
    intro.hidden = true;
    resultsBox.hidden = true;
    historyBox.hidden = true;
    form.hidden = false;
    updateAnswered();
    window.scrollTo(0, 0);
  }

  function gradeExam() {
    const bySubject = {};
    examSubjects.forEach(id => { bySubject[id] = { score: 0, total: 0 }; });
    let score = 0;

    exam.forEach((question, i) => {
      const picked = form.querySelector("input[name=q" + i + "]:checked");
      question.answer = picked ? picked.value : null;
      question.isRight = question.answer === question.correct;
      bySubject[question.subjectId].total++;
      if (question.isRight) {
        bySubject[question.subjectId].score++;
        score++;
      }
    });

    const result = {
      date: new Date().toISOString(),
      grade: prefs.grade,
      strand: prefs.strand,
      subjects: examSubjects,
      score,
      total: exam.length,
      bySubject
    };
    const results = Store.read("results", []);
    results.push(result);
    Store.write("results", results);
    logActivity();

    showResults(result, results);
    showHistory(results);
  }

  function scoreBar(pct) {
    const tone = pct >= 75 ? " good" : pct < 50 ? " bad" : "";
    const fill = el("div", { class: "bar-fill" + tone });
    fill.style.width = pct + "%";
    return el("div", { class: "bar" }, fill);
  }

  /* Compare this exam with the one before it, overall and subject by subject. */
  function comparePanel(result, results) {
    const index = results.length - 1;
    const pct = percent(result.score, result.total);
    const previous = previousResult(results, index);
    const panel = el("section", { class: "panel compare" }, el("h2", null, "Compared with your last exam"));

    if (!previous) {
      panel.append(el("p", { class: "hint" },
        "This is your first test exam for " + gradeLabel(result.grade, result.strand) +
        ". Take another one after studying and your scores will be compared here."));
      return panel;
    }

    const before = percent(previous.score, previous.total);
    const diff = pct - before;
    const sameSet = previous.subjects.join() === result.subjects.join();
    panel.append(
      el("div", { class: "compare-scores" },
        el("div", null, el("span", { class: "label" }, "Last exam"), el("strong", null, before + "%"),
          el("span", { class: "hint" }, new Date(previous.date).toLocaleDateString([], { dateStyle: "medium" }))),
        el("div", { class: "compare-arrow" }, "→"),
        el("div", null, el("span", { class: "label" }, "This exam"), el("strong", null, pct + "%"),
          el("span", { class: "hint" }, "Today")),
        changeBadge(pct, before)),
      el("p", { class: "hint" },
        (diff > 0 ? "You improved by " + diff + " points — keep it up."
          : diff < 0 ? "Your score went down by " + -diff + " points. Review the lessons for the subjects that dropped."
          : "Same score as last time. Review the questions you missed to move up.") +
        (sameSet ? "" : " (Your last exam had a different set of subjects.)")));

    const rows = result.subjects.map(id => {
      const part = result.bySubject[id];
      const now = percent(part.score, part.total);
      const was = previousSubjectScore(results, index, id);
      return el("tr", null,
        el("td", null, subjectName(id)),
        el("td", null, was === null ? "—" : was + "%"),
        el("td", null, now + "%"),
        el("td", null, changeBadge(now, was)));
    });
    panel.append(
      el("div", { class: "table-scroll" },
        el("table", null,
          el("thead", null, el("tr", null,
            ["Subject", "Last time", "This time", "Change"].map(h => el("th", { scope: "col" }, h)))),
          el("tbody", null, rows))));
    return panel;
  }

  function showResults(result, results) {
    const pct = percent(result.score, result.total);
    const level = levelFor(pct);

    const retake = el("button", { type: "button", class: "btn primary" }, "Take another exam");
    retake.addEventListener("click", () => {
      resultsBox.hidden = true;
      intro.hidden = false;
      window.scrollTo(0, 0);
    });

    const summary = el("section", { class: "panel score-card" },
      el("h1", null, "Your results"),
      el("div", { class: "score-big" }, pct + "%"),
      el("p", null, result.score + " of " + result.total + " correct"),
      el("div", { class: "level " + level.tone }, level.label),
      el("p", null, level.advice),
      el("div", { class: "actions" }, retake, el("a", { class: "btn", href: "learn.html" }, "Back to lessons")));

    const breakdown = el("section", { class: "panel" }, el("h2", null, "Score by subject"));
    result.subjects.forEach(id => {
      const part = result.bySubject[id];
      const partPct = percent(part.score, part.total);
      breakdown.append(
        el("div", { class: "breakdown-row" },
          el("div", { class: "progress-label" },
            el("span", null, subjectName(id) + " · " + levelFor(partPct).label),
            el("span", null, part.score + "/" + part.total + " (" + partPct + "%)")),
          scoreBar(partPct)));
    });

    const review = el("section", { class: "panel" }, el("h2", null, "Review your answers"));
    exam.forEach((question, i) => {
      const lesson = CURRICULUM[question.subjectId][result.grade].lessons[question.lessonIndex];
      const item = el("div", { class: "review-item " + (question.isRight ? "right" : "wrong") },
        el("p", { class: "q" }, (i + 1) + ". " + question.text),
        el("p", { class: question.isRight ? "right-text" : "wrong-text" },
          (question.isRight ? "✓ Correct: " : "✗ Your answer: ") + (question.answer || "No answer")));
      if (!question.isRight) {
        item.append(el("p", null, "Correct answer: ", el("strong", null, question.correct)));
      }
      if (question.explanation) {
        item.append(el("p", { class: "explain" }, question.explanation));
      }
      if (!question.isRight) {
        item.append(
          el("p", null, "Review: ",
            el("a", { href: "learn.html?subject=" + question.subjectId + "#lesson-" + question.lessonIndex },
              subjectById(question.subjectId).name + " — " + lesson.title)));
      }
      review.append(item);
    });

    resultsBox.replaceChildren(summary, comparePanel(result, results), breakdown, review);
    form.hidden = true;
    resultsBox.hidden = false;
    window.scrollTo(0, 0);
  }

  function showHistory(results) {
    if (!results.length) return;
    const rows = results.map((r, index) => ({ r, index })).reverse().slice(0, 10).map(({ r, index }) => {
      const pct = percent(r.score, r.total);
      const previous = previousResult(results, index);
      return el("tr", null,
        el("td", null, new Date(r.date).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })),
        el("td", null, gradeLabel(r.grade, r.strand)),
        el("td", null, r.subjects.length > 4 ? r.subjects.length + " subjects" : r.subjects.map(subjectName).join(", ")),
        el("td", null, r.score + "/" + r.total + " (" + pct + "%)"),
        el("td", null, levelFor(pct).label),
        el("td", null, changeBadge(pct, previous ? percent(previous.score, previous.total) : null)));
    });
    historyBox.replaceChildren(
      el("h2", null, "Your past attempts"),
      el("div", { class: "table-scroll" },
        el("table", null,
          el("thead", null, el("tr", null,
            ["Date", "Grade", "Subjects", "Score", "Level", "Change"].map(h => el("th", { scope: "col" }, h)))),
          el("tbody", null, rows))));
    historyBox.hidden = false;
  }

  document.getElementById("start-exam").addEventListener("click", startExam);
  form.addEventListener("change", () => { message.textContent = ""; updateAnswered(); });
  form.addEventListener("submit", event => {
    event.preventDefault();
    const answered = updateAnswered();
    if (answered < exam.length) {
      const firstBlank = exam.findIndex((q, i) => !form.querySelector("input[name=q" + i + "]:checked"));
      message.textContent = "You still have " + (exam.length - answered) + " unanswered question(s).";
      document.getElementById("q" + firstBlank).scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    gradeExam();
  });

  showHistory(Store.read("results", []));
})();
