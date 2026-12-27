/* Test exam: multiple-choice questions for the chosen grade and subjects, with an optional time
   limit, scored overall and per subject, with a review and a history of attempts.
   Also "Review my mistakes": questions missed in any exam or practice, until answered correctly. */

(function () {
  const prefs = requirePrefs();
  if (!prefs) return;

  const intro = document.getElementById("exam-intro");
  const form = document.getElementById("exam-form");
  const questionList = document.getElementById("questions");
  const message = document.getElementById("exam-message");
  const reviewBox = document.getElementById("review");
  const resultsBox = document.getElementById("exam-results");
  const historyBox = document.getElementById("history");
  const timeLeft = document.getElementById("time-left");
  const SECONDS_PER_QUESTION = 60;
  const REVIEW_BATCH = 10;
  let exam = [];
  let timer = null;  /* { interval, start, limit } while a timed exam is running, in milliseconds */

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
    const count = intro.querySelector("input[name=length]:checked").value === "quick" ? quick : full;
    document.getElementById("timed-label").textContent =
      "Timed — " + duration(count * SECONDS_PER_QUESTION) + ", 1 minute per question. The exam ends when time runs out.";
  }

  /* 750 → "12 min 30 s" */
  function duration(seconds) {
    const h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60), s = seconds % 60;
    return [h && h + " h", m && m + " min", !h && s && s + " s"].filter(Boolean).join(" ") || "0 s";
  }

  /* 750 → "12:30" */
  function clock(seconds) {
    const h = Math.floor(seconds / 3600), m = Math.floor(seconds % 3600 / 60), s = seconds % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0");
  }

  /* Show only these parts of the page. */
  function show(...parts) {
    [intro, reviewBox, form, resultsBox, historyBox].forEach(part => { part.hidden = !parts.includes(part); });
    window.scrollTo(0, 0);
  }

  function showStart() {
    show(intro);
    offerReview();
    showHistory(Store.read("results", []));
  }

  document.getElementById("intro-text").textContent =
    gradeLabel(prefs.grade, prefs.strand) + ". Multiple-choice questions. " +
    "You'll get a score for each subject, an explanation for every answer and a list of lessons to review.";
  document.getElementById("guest-hint").hidden = !Account.enabled || Boolean(Account.user);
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
      pickQuestions(pool, quick ? scope.quickPerSubject : pool.length)
        .forEach(row => all.push(toQuestion(subjectId, row)));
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
    updateAnswered();
    show(form);
    startTimer(intro.querySelector("input[name=timing]:checked").value === "timed");
  }

  /* The clock counts from the start time, so it stays right even if the tab sleeps. */
  function startTimer(timed) {
    clearInterval(timer && timer.interval);
    timeLeft.hidden = !timed;
    timeLeft.classList.remove("low");
    timer = timed ? { start: Date.now(), limit: exam.length * SECONDS_PER_QUESTION * 1000 } : null;
    if (!timed) return;
    timer.interval = setInterval(tick, 500);
    tick();
  }

  function tick() {
    const left = Math.max(0, Math.ceil((timer.start + timer.limit - Date.now()) / 1000));
    timeLeft.textContent = clock(left) + " left";
    if (left <= 60 && !timeLeft.classList.contains("low")) {
      timeLeft.classList.add("low");
      message.textContent = "One minute left.";
    }
    if (left === 0) gradeExam();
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
    if (timer) {
      clearInterval(timer.interval);
      result.seconds = Math.round(Math.min(Date.now() - timer.start, timer.limit) / 1000);
      result.limit = timer.limit / 1000;
      timer = null;
    }
    if (Account.user) result.unsent = true;  /* until the account has it: see saveStatus */
    const results = Store.read("results", []);
    results.push(result);
    Store.write("results", results);
    recordAnswers(prefs.grade, exam.map(q => ({ subjectId: q.subjectId, text: q.text, right: q.isRight })));
    logActivity();

    showResults(result, results);
    showHistory(results);
  }

  /* Say where this score was saved. A signed-in learner's score is sent to their account now, or later if that fails. */
  function saveStatus(result) {
    if (!Account.enabled) return null;
    const kept = () => Store.read("results", []).find(r => r.date === result.date);
    if (!kept()) return el("p", { class: "form-message" }, "This browser isn't letting HSMC save anything, so this score won't be kept.");
    const status = el("p", { class: "hint", role: "status" });
    if (!Account.user) {
      status.append("This score is saved in this browser only. ",
        el("a", { href: "account.html" }, "Sign in or create an account"), " to keep your scores online.");
      return status;
    }
    status.textContent = "Saving your score to your account…";
    Account.sync().catch(error => error).then(error => {
      const waiting = kept().unsent;
      status.className = waiting ? "form-message" : "notice";
      status.textContent = waiting
        ? "Your score isn't in your account yet. " + error.message + " It's saved in this browser, and HSMC will send it the next time you open it while signed in."
        : "✓ Your score is saved in your account.";
    });
    return status;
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
    retake.addEventListener("click", showStart);

    const blank = exam.filter(q => q.answer === null).length;
    const time = !result.limit ? null : el("p", { class: "hint" }, blank
      ? "Time ran out with " + blank + (blank === 1 ? " question" : " questions") + " unanswered. Blank answers count as wrong."
      : "Time used: " + duration(result.seconds) + " of " + duration(result.limit) + ".");

    const summary = el("section", { class: "panel score-card" },
      el("h1", null, "Your results"),
      el("div", { class: "score-big" }, pct + "%"),
      el("p", null, result.score + " of " + result.total + " correct"),
      time,
      el("div", { class: "level " + level.tone }, level.label),
      el("p", null, level.advice),
      saveStatus(result),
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
            el("a", { href: lessonUrl(question.subjectId, question.lessonIndex) },
              subjectName(question.subjectId) + " — " + lesson.title)));
      }
      review.append(item);
    });

    resultsBox.replaceChildren(...[
      summary, comparePanel(result, results), breakdown, studyNext(), review
    ].filter(Boolean));
    show(resultsBox);
  }

  /* After an exam: the lessons with the most missed questions, and a way to retry those questions. */
  function studyNext() {
    const lessons = lessonsToReview(exam.filter(q => !q.isRight), prefs.grade);
    if (!lessons.length) return null;
    const start = el("button", { type: "button", class: "btn" }, "Review my mistakes");
    start.addEventListener("click", startReview);
    return el("section", { class: "panel study-next" },
      el("h2", null, "Study next"),
      el("p", { class: "hint" }, "Read these lessons again first, then try the questions you missed."),
      lessonLinks(lessons.slice(0, 5)),
      start);
  }

  function missed() {
    return missedQuestions(scopes.all.subjects, prefs.grade);
  }

  /* The panel under the exam options, shown while there are questions to review. */
  function offerReview() {
    const count = missed().length;
    reviewBox.hidden = !count;
    const start = el("button", { type: "button", class: "btn" }, "Review my mistakes");
    start.addEventListener("click", startReview);
    reviewBox.replaceChildren(
      el("h2", null, "Review my mistakes"),
      el("p", null, (count === 1 ? "1 question" : count + " questions") +
        " from your exams and practice still need a correct answer. Try them again: each one leaves this list once you get it right."),
      start);
  }

  function startReview() {
    const batch = missed().slice(0, REVIEW_BATCH);
    if (!batch.length) { showStart(); return; }

    const back = el("button", { type: "button", class: "btn" }, "Back to the test exam");
    back.addEventListener("click", showStart);
    const actions = el("div", { class: "actions" }, back);
    const summary = el("div", { class: "practice-result", "aria-live": "polite" });
    const finish = (score, total) => {
      logActivity();
      const left = missed().length;
      summary.replaceChildren(
        el("p", null, el("strong", null, "You got " + score + " of " + total + " right. "),
          left ? (left === 1 ? "1 question is" : left + " questions are") + " left to review."
            : "That was the last one: no mistakes left to review."));
      if (left) {
        const more = el("button", { type: "button", class: "btn primary" }, "Review " + Math.min(left, REVIEW_BATCH) + " more");
        more.addEventListener("click", startReview);
        actions.prepend(more);
      }
    };
    reviewBox.replaceChildren(
      el("h1", null, "Review my mistakes"),
      el("p", { class: "hint" }, "Pick an answer to see right away whether it's correct, and why. The questions you missed most often come first."),
      quizList(batch, prefs.grade, finish, true),
      summary,
      actions);
    show(reviewBox);
  }

  function showHistory(results) {
    historyBox.hidden = !results.length;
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
  }

  /* Results from the account arrived (exams taken on another computer). */
  document.addEventListener("hsmc-results", () => {
    if (!intro.hidden) showHistory(Store.read("results", []));
  });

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

  /* "Review my mistakes" on the home page links to exam.html#review */
  if (window.location.hash === "#review" && missed().length) startReview();
  else showStart();
})();
