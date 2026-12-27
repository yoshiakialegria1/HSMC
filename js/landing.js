/* Landing page: choose a grade level, a strand (Senior High only) and subjects. */

(function () {
  const form = document.getElementById("setup-form");
  const message = document.getElementById("form-message");
  const strandStep = document.getElementById("strand-step");
  const subjectBox = document.getElementById("subject-options");
  const subjectHint = document.getElementById("subject-hint");
  const saved = getPrefs();

  let grade = saved ? saved.grade : null;
  let strand = saved ? saved.strand : null;
  const chosen = new Set(saved ? saved.subjects : []);

  /* Step 1: grade chips, grouped into Junior and Senior High */
  GRADES.forEach(g => {
    document.getElementById(isSenior(g) ? "senior-grades" : "junior-grades").append(
      el("label", { class: "choice" },
        el("input", { type: "radio", name: "grade", value: g, checked: g === grade }),
        el("span", { class: "face" }, "Grade " + g)));
  });

  /* Step 2 (Senior High only): strand cards */
  STRANDS.forEach(s => {
    document.getElementById("strand-options").append(
      el("label", { class: "choice card" },
        el("input", { type: "radio", name: "strand", value: s.id, checked: s.id === strand }),
        el("span", { class: "face" }, s.name, el("span", { class: "desc" }, s.desc))));
  });

  function subjectCard(subject) {
    return el("label", { class: "choice card" },
      el("input", { type: "checkbox", name: "subject", value: subject.id, checked: chosen.has(subject.id) }),
      el("span", { class: "face" },
        el("span", { class: "icon", "aria-hidden": "true" }, subject.icon),
        subject.name,
        el("span", { class: "desc" }, subject.desc)));
  }

  function subjectGroup(title, subjects) {
    if (!subjects.length) return null;
    return [el("h3", { class: "group-label" }, title), el("div", { class: "card-grid" }, subjects.map(subjectCard))];
  }

  /* Step 3: subjects offered for the chosen grade and strand */
  function renderSubjects() {
    const senior = grade !== null && isSenior(grade);
    strandStep.hidden = !senior;
    document.getElementById("subject-step-num").textContent = senior ? "3" : "2";
    subjectBox.replaceChildren();

    if (grade === null) {
      subjectHint.textContent = "Choose a grade level first.";
      return;
    }
    if (senior && !strand) {
      subjectHint.textContent = "Choose a strand to see its subjects.";
      return;
    }

    const offered = subjectsFor(grade, senior ? strand : null);
    const selectAll = el("button", { type: "button", class: "link-btn" }, "Select all");
    selectAll.addEventListener("click", () => {
      offered.forEach(s => chosen.add(s.id));
      renderSubjects();
    });
    subjectHint.replaceChildren("Select one or more. ", selectAll);

    if (senior) {
      const strandName = STRANDS.find(s => s.id === strand).name;
      const core = offered.filter(s => s.kind === "core");
      const applied = offered.filter(s => s.kind !== "core" && !s.strands);
      const specialized = offered.filter(s => s.strands);
      subjectBox.append(...[
        subjectGroup("Core subjects (minor subjects)", core),
        subjectGroup("Applied subjects", applied),
        subjectGroup(strandName + " strand subjects", specialized)
      ].flat().filter(Boolean));
    } else {
      subjectBox.append(el("div", { class: "card-grid" }, offered.map(subjectCard)));
    }
  }

  form.addEventListener("change", event => {
    message.textContent = "";
    const input = event.target;
    if (input.name === "grade") {
      grade = Number(input.value);
      renderSubjects();
    } else if (input.name === "strand") {
      strand = input.value;
      renderSubjects();
    } else if (input.name === "subject") {
      if (input.checked) chosen.add(input.value); else chosen.delete(input.value);
    }
  });

  /* Save the choice and report whether it was complete. */
  function saveChoice() {
    if (grade === null) {
      message.textContent = "Please choose a grade level.";
      return false;
    }
    const senior = isSenior(grade);
    if (senior && !strand) {
      message.textContent = "Please choose a strand.";
      return false;
    }
    const subjects = subjectsFor(grade, senior ? strand : null).map(s => s.id).filter(id => chosen.has(id));
    if (!subjects.length) {
      message.textContent = "Please choose at least one subject.";
      return false;
    }
    Store.write("prefs", { grade, strand: senior ? strand : null, subjects });
    return true;
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (saveChoice()) window.location.href = "learn.html";
  });
  document.getElementById("go-exam").addEventListener("click", () => {
    if (saveChoice()) window.location.href = "exam.html";
  });

  renderSubjects();

  /* Progress so far: study streak, lessons learned, practice done, and where to pick up. */
  (function showProgress() {
    const learnedCount = Object.keys(Store.read("learned", {})).length;
    const practiceCount = Object.keys(Store.read("practice", {})).length;
    const examCount = Store.read("results", []).length;
    const streak = studyStreak();
    const last = Store.read("last", null);
    if (!learnedCount && !practiceCount && !examCount && !last) return;

    const stat = (value, label) => el("div", { class: "stat" }, el("strong", null, String(value)), el("span", null, label));
    const panel = document.getElementById("progress-panel");
    panel.hidden = false;
    panel.append(
      el("h2", null, "Your progress"),
      el("div", { class: "stats" },
        stat(streak, streak === 1 ? "day streak" : "days in a row"),
        stat(learnedCount, learnedCount === 1 ? "lesson learned" : "lessons learned"),
        stat(practiceCount, practiceCount === 1 ? "lesson practised" : "lessons practised"),
        stat(examCount, examCount === 1 ? "test exam taken" : "test exams taken")),
      el("p", { class: "hint" }, streak
        ? "Study a little every day to keep your streak going."
        : "Open a lesson or practise today to start a streak."));

    const prefs = getPrefs();
    if (last && prefs && prefs.grade === last.grade && prefs.subjects.includes(last.subject) &&
        CURRICULUM[last.subject][last.grade].lessons[last.index]) {
      panel.append(el("a", { class: "btn primary", href: "learn.html?subject=" + last.subject + "#lesson-" + last.index },
        "Continue: " + subjectName(last.subject) + " — " + last.title));
    }
  })();

  /* Show the most recent exam result, if there is one. */
  const results = Store.read("results", []);
  if (results.length) {
    const last = results[results.length - 1];
    const pct = percent(last.score, last.total);
    const previous = previousResult(results, results.length - 1);
    const subjects = last.subjects.length > 4 ? last.subjects.length + " subjects" : last.subjects.map(subjectName).join(", ");
    const panel = document.getElementById("last-result");
    panel.hidden = false;
    panel.append(
      el("h2", null, "Your last test exam"),
      el("p", null,
        gradeLabel(last.grade, last.strand) + " · " + subjects + " — ",
        el("strong", null, last.score + "/" + last.total + " (" + pct + "%) · " + levelFor(pct).label), " ",
        changeBadge(pct, previous ? percent(previous.score, previous.total) : null)),
      el("a", { class: "btn", href: "exam.html" }, "See your results history"));
  }
})();
