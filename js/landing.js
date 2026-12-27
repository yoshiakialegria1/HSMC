/* Landing page: progress so far, choosing a grade level, a strand (Senior High only) and subjects,
   and a backup of everything saved in this browser. */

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

  /* What a set of saved data holds. Used for this browser and for a progress file. */
  function progressCounts(data) {
    const size = key => Object.keys(data[key] || {}).length;
    return { learned: size("learned"), practice: size("practice"), exams: (data.results || []).length, notes: size("notes") };
  }

  /* Progress so far: study streak, lessons learned, practice done, and where to pick up. */
  (function showProgress() {
    const counts = progressCounts({
      learned: Store.read("learned", {}), practice: Store.read("practice", {}), results: Store.read("results", [])
    });
    const streak = studyStreak();
    const last = Store.read("last", null);
    if (!counts.learned && !counts.practice && !counts.exams && !last) return;

    const stat = (value, label) => el("div", { class: "stat" }, el("strong", null, String(value)), el("span", null, label));
    const panel = document.getElementById("progress-panel");
    panel.hidden = false;
    panel.append(
      el("h2", null, "Your progress"),
      el("div", { class: "stats" },
        stat(streak, streak === 1 ? "day streak" : "days in a row"),
        stat(counts.learned, counts.learned === 1 ? "lesson learned" : "lessons learned"),
        stat(counts.practice, counts.practice === 1 ? "lesson practiced" : "lessons practiced"),
        stat(counts.exams, counts.exams === 1 ? "test exam taken" : "test exams taken")),
      el("p", { class: "hint" }, streak
        ? "Study a little every day to keep your streak going."
        : "Open a lesson or practice today to start a streak."));

    if (last && saved && saved.grade === last.grade && saved.subjects.includes(last.subject) &&
        CURRICULUM[last.subject][last.grade].lessons[last.index]) {
      panel.append(el("a", { class: "btn primary", href: lessonUrl(last.subject, last.index) },
        "Continue: " + subjectName(last.subject) + " — " + last.title));
    }
  })();

  /* Study next: the lessons with the most questions still answered wrong. */
  (function showStudyNext() {
    if (!saved) return;
    const missed = missedQuestions(subjectsFor(saved.grade, saved.strand).map(s => s.id), saved.grade);
    if (!missed.length) return;
    const panel = document.getElementById("study-next");
    panel.hidden = false;
    panel.append(
      el("h2", null, "Study next"),
      el("p", { class: "hint" }, "You missed the most questions from these lessons. Read them again, then retry the questions."),
      lessonLinks(lessonsToReview(missed, saved.grade).slice(0, 3)),
      el("a", { class: "btn", href: "exam.html#review" }, "Review my mistakes (" + missed.length + ")"));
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

  /*
   * Backup: everything saved in this browser (except the light or dark theme) as one file.
   * Each saved item has a check, so a damaged or unrelated file can't break the site.
   */
  const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
  const SAVED_ITEMS = {
    prefs: isObject, learned: isObject, practice: isObject, missed: isObject, cards: isObject,
    activity: isObject, saved: isObject, last: isObject,
    notes: value => isObject(value) && Object.values(value).every(note => typeof note === "string"),
    results: value => Array.isArray(value) && value.every(r => isObject(r) && Array.isArray(r.subjects))
  };
  const fileInput = document.getElementById("progress-file");
  const backupMessage = document.getElementById("backup-message");

  function savedData() {
    const data = {};
    Object.keys(SAVED_ITEMS).forEach(key => {
      const value = Store.read(key, null);
      if (value !== null) data[key] = value;
    });
    return data;
  }

  function describe(data) {
    const counts = progressCounts(data);
    const part = (n, one, many) => n + " " + (n === 1 ? one : many);
    return [
      part(counts.learned, "lesson learned", "lessons learned"),
      part(counts.practice, "lesson practiced", "lessons practiced"),
      part(counts.exams, "test exam", "test exams"),
      part(counts.notes, "note", "notes")
    ].join(", ");
  }

  function downloadProgress() {
    const file = new Blob([JSON.stringify({ app: "hsmc", saved: new Date().toISOString(), data: savedData() }, null, 1)],
      { type: "application/json" });
    const link = el("a", { href: URL.createObjectURL(file), download: "hsmc-progress-" + todayKey() + ".json" });
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    backupMessage.replaceChildren(el("p", { class: "hint" },
      "Saved as " + link.getAttribute("download") + " in your downloads. Keep it somewhere safe."));
  }

  /* The data in a progress file, or null if it isn't one. */
  function readBackup(text) {
    try {
      const { app, data } = JSON.parse(text);
      const valid = app === "hsmc" && isObject(data) &&
        Object.keys(SAVED_ITEMS).every(key => !(key in data) || SAVED_ITEMS[key](data[key]));
      return valid ? data : null;
    } catch (e) {
      return null;
    }
  }

  /* Loading replaces what is saved here, so show both sides and ask first. */
  function confirmLoad(fileName, data) {
    const replace = el("button", { type: "button", class: "btn primary" }, "Replace my progress");
    const cancel = el("button", { type: "button", class: "btn" }, "Cancel");
    replace.addEventListener("click", () => {
      Object.keys(SAVED_ITEMS).forEach(key => { if (key in data) Store.write(key, data[key]); else Store.remove(key); });
      window.location.href = "index.html?loaded=1";
    });
    cancel.addEventListener("click", () => backupMessage.replaceChildren());
    backupMessage.replaceChildren(el("div", { class: "confirm" },
      el("p", null, el("strong", null, "Load " + fileName + "?"), " This replaces the progress saved in this browser."),
      el("ul", null,
        el("li", null, "In the file: " + describe(data)),
        el("li", null, "In this browser now: " + describe(savedData()))),
      el("div", { class: "actions" }, replace, cancel)));
  }

  document.getElementById("download-progress").addEventListener("click", downloadProgress);
  document.getElementById("load-progress").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    if (!file) return;
    const data = readBackup(await file.text());
    fileInput.value = "";
    if (data) confirmLoad(file.name, data);
    else backupMessage.replaceChildren(el("p", { class: "form-message" },
      file.name + " isn't an HSMC progress file. Choose a file you downloaded with “Download my progress”."));
  });
  document.getElementById("download-progress").hidden = !Object.keys(savedData()).length;

  if (new URLSearchParams(window.location.search).has("loaded")) {
    document.querySelector(".hero").append(el("p", { class: "notice", role: "status" }, "✓ Your progress file was loaded."));
  }
})();
