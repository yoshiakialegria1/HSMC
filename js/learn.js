/* Learn page: detailed lessons for the chosen grade and subjects, with progress tracking. */

(function () {
  const prefs = requirePrefs();
  if (!prefs) return;

  const learned = Store.read("learned", {});
  const tabs = document.getElementById("subject-tabs");
  const lessonsBox = document.getElementById("lessons");
  const savedBox = document.getElementById("saved-lessons");

  /* A link can name a subject the learner didn't choose (the exam can cover every subject of the
     grade): show it next to their own subjects for this visit. */
  const wanted = new URLSearchParams(window.location.search).get("subject");
  prefs.subjects = subjectsFor(prefs.grade, prefs.strand).map(s => s.id)
    .filter(id => prefs.subjects.includes(id) || id === wanted);
  let active = prefs.subjects.includes(wanted) ? wanted : prefs.subjects[0];

  document.getElementById("learn-title").textContent = gradeLabel(prefs.grade, prefs.strand) + " lessons";
  document.getElementById("learn-sub").textContent =
    "Open a lesson, read the explanation and worked examples, then tick it off when you understand it.";

  function subjectProgress(id) {
    const lessons = CURRICULUM[id][prefs.grade].lessons;
    const done = lessons.filter((lesson, i) => learned[lessonKey(id, prefs.grade, i)]).length;
    return { done, total: lessons.length };
  }

  function updateProgress() {
    let done = 0, total = 0;
    prefs.subjects.forEach(id => {
      const progress = subjectProgress(id);
      done += progress.done;
      total += progress.total;
    });
    document.getElementById("progress-text").textContent = done + " of " + total;
    document.getElementById("progress-bar").style.width = percent(done, total) + "%";
  }

  function renderTabs() {
    tabs.replaceChildren();
    prefs.subjects.forEach(id => {
      const subject = subjectById(id);
      const progress = subjectProgress(id);
      const button = el("button", { type: "button", role: "tab", "aria-selected": String(id === active) },
        subject.icon + " " + subject.name + " ",
        el("span", { class: "count" }, progress.done + "/" + progress.total));
      button.addEventListener("click", () => { active = id; renderTabs(); renderLessons(); });
      tabs.append(button);
    });
  }

  function renderSection(section) {
    return el("section", null,
      el("h4", null, section.heading),
      (section.body || []).map(paragraph => el("p", null, paragraph)),
      section.list && section.list.length ? el("ul", null, section.list.map(item => el("li", null, item))) : null);
  }

  function renderExample(example, number) {
    return el("div", { class: "example" },
      el("div", { class: "example-label" }, "Example " + number + ": " + example.title),
      el("p", { class: "problem" }, example.problem),
      el("ol", null, example.steps.map(step => el("li", null, step))),
      el("p", { class: "answer" }, el("strong", null, "Answer: "), example.answer));
  }

  /* Tips for the subject: clues that tell which lesson a problem belongs to, and study tips. */
  function renderTips(unit) {
    const tips = TIPS[active] && TIPS[active][prefs.grade];
    if (!tips) return null;
    const box = el("details", { class: "tips", open: true },
      el("summary", null, el("span", { class: "eyebrow" }, "Tips"), el("span", { class: "tips-title" }, "How to spot the lesson or the problem")),
      el("div", { class: "tips-body" },
        el("div", { class: "table-scroll" },
          el("table", { class: "spot" },
            el("thead", null, el("tr", null, ["If you see…", "It's about", "How to tell"].map(h => el("th", { scope: "col" }, h)))),
            el("tbody", null, tips.spot.map(([clue, index, how]) => {
              const link = el("a", { href: "#lesson-" + index }, "Lesson " + (index + 1) + ": " + unit.lessons[index].title);
              link.addEventListener("click", event => {
                event.preventDefault();
                const card = document.getElementById("lesson-" + index);
                card.open = true;
                card.scrollIntoView({ behavior: "smooth" });
                rememberLesson(active, index);
              });
              return el("tr", null, el("td", { class: "clue" }, clue), el("td", null, link), el("td", null, how));
            })))),
        tips.study && tips.study.length ? [el("h4", null, "Study tips"), el("ul", null, tips.study.map(tip => el("li", null, tip)))] : null));
    return box;
  }

  /* The tips that point to one lesson: how to recognise a problem or text from it. */
  function renderLessonTips(index) {
    const tips = TIPS[active] && TIPS[active][prefs.grade];
    const rows = tips ? tips.spot.filter(row => row[1] === index) : [];
    if (!rows.length) return null;
    return el("div", { class: "lesson-tips" },
      el("h4", null, "Tips: how to spot this lesson"),
      el("ul", null, rows.map(([clue, , how]) => el("li", null, el("strong", null, clue), " — ", how))));
  }

  /* "Check yourself": the lesson's own exam questions, answered one by one with instant feedback. */
  function renderPractice(i) {
    const subject = active;
    const key = lessonKey(subject, prefs.grade, i);
    const best = Store.read("practice", {})[key];
    const start = el("button", { type: "button", class: "btn" }, best ? "Practice again" : "Start practice");
    const box = el("div", { class: "practice" },
      el("h4", null, "Check yourself"),
      el("p", { class: "hint" }, "Answer this lesson's practice questions. You'll see right away whether you're right, and why." +
        (best ? " Your best so far: " + best.score + " of " + best.total + "." : "")),
      start);

    function round() {
      const result = el("div", { class: "practice-result", "aria-live": "polite" });
      const list = quizList(shuffle(lessonQuestions(subject, prefs.grade, i)), prefs.grade, (score, total) => {
        const all = Store.read("practice", {});
        if (!all[key] || score >= all[key].score) all[key] = { score, total };
        Store.write("practice", all);
        logActivity();
        const again = el("button", { type: "button", class: "btn" }, "Try again");
        again.addEventListener("click", round);
        result.replaceChildren(
          el("p", null, el("strong", null, "You got " + score + " of " + total + ". "),
            score === total ? "Great — you can tick this lesson as learned." : "Re-read the parts you missed, then try again."),
          again);
      });
      box.replaceChildren(el("h4", null, "Check yourself"), list, result);
    }
    start.addEventListener("click", round);
    return box;
  }

  /* The learner's own notes for one lesson, saved while they type. */
  function renderNotes(i) {
    const key = lessonKey(active, prefs.grade, i);
    const status = el("span", { class: "notes-status", "aria-live": "polite" });
    const area = el("textarea", {
      id: "notes-" + i, rows: "3",
      placeholder: "Explain the lesson in your own words, or write a question to ask your teacher."
    });
    area.value = Store.read("notes", {})[key] || "";
    area.addEventListener("input", () => {
      const notes = Store.read("notes", {});
      if (area.value.trim()) notes[key] = area.value; else delete notes[key];
      status.textContent = Store.write("notes", notes) ? "Saved" : "Not saved: this browser is blocking storage";
      renderSaved();
    });
    return el("div", { class: "notes" },
      el("label", { for: "notes-" + i }, "My notes"), status, area);
  }

  /* Print one lesson as a handout: the lesson, its practice questions with an answer key, and
     the learner's notes. The print styles hide everything else. */
  function printLesson(card, i) {
    document.querySelectorAll(".print-sheet").forEach(sheet => sheet.remove());
    document.querySelectorAll(".print-me").forEach(other => other.classList.remove("print-me"));

    const questions = lessonQuestions(active, prefs.grade, i);
    const note = Store.read("notes", {})[lessonKey(active, prefs.grade, i)];
    card.querySelector(".lesson-body").append(
      el("div", { class: "print-sheet" },
        el("h4", null, "Practice questions"),
        el("ol", null, questions.map(question =>
          el("li", null, question.text,
            el("ol", { class: "print-options" }, question.options.map(option => el("li", null, option)))))),
        el("p", null, el("strong", null, "Answer key: "),
          questions.map((question, n) => (n + 1) + " – " + "ABCD"[question.options.indexOf(question.correct)]).join(",  ")),
        note ? [el("h4", null, "My notes"), el("p", { class: "print-note" }, note)] : null));
    card.classList.add("print-me");
    document.body.classList.add("print-lesson");
    window.addEventListener("afterprint", () => document.body.classList.remove("print-lesson"), { once: true });
    window.print();
  }

  /* Remember where the learner is, for "Continue" on the home page. Only called for something they
     did: a lesson that opens by itself when the page loads doesn't count. */
  function rememberLesson(id, i) {
    Store.write("last", { subject: id, grade: prefs.grade, index: i, title: CURRICULUM[id][prefs.grade].lessons[i].title });
  }

  function renderLesson(lesson, i, openFirst) {
    const key = lessonKey(active, prefs.grade, i);
    const checkbox = el("input", { type: "checkbox", checked: Boolean(learned[key]) });
    const status = el("span", { class: "status" });
    const saveButton = el("button", { type: "button", class: "link-btn", title: "Keep this lesson in your saved list" });
    const printButton = el("button", { type: "button", class: "link-btn" }, "Print this lesson");
    const isSaved = () => Boolean(Store.read("saved", {})[key]);

    function updateStatus() {
      status.textContent = [learned[key] ? "✓ Learned" : "", isSaved() ? "★ Saved" : ""].filter(Boolean).join(" · ");
      saveButton.textContent = isSaved() ? "★ Saved for later" : "☆ Save for later";
      saveButton.setAttribute("aria-pressed", String(isSaved()));
    }
    updateStatus();

    const card = el("details", { class: "lesson" + (learned[key] ? " done" : ""), id: "lesson-" + i, open: openFirst },
      el("summary", null,
        el("span", { class: "unit" }, "Lesson " + (i + 1)),
        el("span", { class: "lesson-title" }, lesson.title),
        status),
      el("div", { class: "lesson-body" },
        el("p", { class: "lead" }, lesson.summary),
        lesson.sections.map(renderSection),
        el("h4", null, "Worked examples"),
        lesson.examples.map((example, n) => renderExample(example, n + 1)),
        el("h4", null, "Words to know"),
        el("dl", { class: "terms" }, lesson.terms.map(term => [el("dt", null, term[0]), el("dd", null, term[1])])),
        el("div", { class: "takeaways" },
          el("h4", null, "Remember"),
          el("ul", null, lesson.points.map(point => el("li", null, point)))),
        renderLessonTips(i),
        renderPractice(i),
        renderNotes(i),
        el("div", { class: "lesson-actions" },
          el("label", { class: "mark" }, checkbox, "I've learned this"), saveButton, printButton)));

    const subject = active;
    card.addEventListener("click", () => rememberLesson(subject, i));
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) { learned[key] = true; logActivity(); } else delete learned[key];
      Store.write("learned", learned);
      card.classList.toggle("done", checkbox.checked);
      updateStatus();
      updateProgress();
      renderTabs();
    });
    saveButton.addEventListener("click", () => {
      const saved = Store.read("saved", {});
      if (saved[key]) delete saved[key]; else saved[key] = true;
      Store.write("saved", saved);
      updateStatus();
      renderSaved();
    });
    printButton.addEventListener("click", () => printLesson(card, i));
    return card;
  }

  function renderLessons(openIndex) {
    const unit = CURRICULUM[active][prefs.grade];
    if (openIndex == null) {
      /* open the first lesson that is not yet learned */
      openIndex = unit.lessons.findIndex((lesson, i) => !learned[lessonKey(active, prefs.grade, i)]);
    }
    lessonsBox.replaceChildren(...[
      el("h2", null, unit.course),
      renderTips(unit),
      ...unit.lessons.map((lesson, i) => renderLesson(lesson, i, i === openIndex))
    ].filter(Boolean));
  }

  /* Search every lesson of the learner's subjects for this grade. */
  const searchInput = document.getElementById("lesson-search");
  const searchResults = document.getElementById("search-results");
  const index = [];
  prefs.subjects.forEach(id => {
    CURRICULUM[id][prefs.grade].lessons.forEach((lesson, i) => {
      const text = [lesson.title, lesson.summary,
        ...lesson.sections.flatMap(sec => [sec.heading, ...(sec.body || []), ...(sec.list || [])]),
        ...lesson.terms.flat(), ...lesson.points].join(" ");
      index.push({ id, i, title: lesson.title, text, lower: text.toLowerCase() });
    });
  });

  function openLesson(id, i) {
    active = id;
    renderTabs();
    renderLessons(i);
    rememberLesson(id, i);
    document.getElementById("lesson-" + i).scrollIntoView({ behavior: "smooth" });
  }

  function snippet(entry, words) {
    const at = Math.min(...words.map(w => entry.lower.indexOf(w)).filter(n => n >= 0));
    const from = Math.max(0, at - 50);
    return (from > 0 ? "…" : "") + entry.text.slice(from, from + 150).trim() + "…";
  }

  /* Lessons the learner saved for later or wrote notes in. */
  function renderSaved() {
    const saved = Store.read("saved", {}), notes = Store.read("notes", {});
    const entries = [];
    prefs.subjects.forEach(id => {
      CURRICULUM[id][prefs.grade].lessons.forEach((lesson, i) => {
        const key = lessonKey(id, prefs.grade, i);
        const note = (notes[key] || "").trim();
        if (saved[key] || note) {
          entries.push({ id, i, title: lesson.title, mark: saved[key] ? " · ★" : "", detail: note.length > 140 ? note.slice(0, 140) + "…" : note });
        }
      });
    });
    savedBox.hidden = !entries.length;
    savedBox.replaceChildren(
      el("summary", null, "Saved lessons and notes (" + entries.length + ")"),
      lessonLinks(entries, openLesson));
  }

  function runSearch() {
    const words = searchInput.value.toLowerCase().split(/\s+/).filter(w => w.length > 1);
    if (!words.length) { searchResults.hidden = true; searchResults.replaceChildren(); return; }
    const hits = index
      .filter(entry => words.every(w => entry.lower.includes(w)))
      .map(entry => ({ entry, score: words.filter(w => entry.title.toLowerCase().includes(w)).length }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
    searchResults.hidden = false;
    if (!hits.length) {
      searchResults.replaceChildren(el("p", { class: "hint" }, "No lessons match “" + searchInput.value.trim() + "”. Try another word."));
      return;
    }
    searchResults.replaceChildren(
      el("p", { class: "hint" }, hits.length + (hits.length === 12 ? "+" : "") + " lesson" + (hits.length === 1 ? "" : "s") + " found"),
      lessonLinks(hits.map(({ entry }) => ({ id: entry.id, i: entry.i, title: entry.title, detail: snippet(entry, words) })), openLesson));
  }
  searchInput.addEventListener("input", runSearch);
  searchInput.placeholder = "Search lessons in " + gradeLabel(prefs.grade, prefs.strand) + " — e.g. photosynthesis, alamat, interest";

  /* Links from other pages point at a specific lesson, e.g. learn.html?subject=math#lesson-1 */
  const match = /^#lesson-(\d+)$/.exec(window.location.hash);
  const linked = match && CURRICULUM[active][prefs.grade].lessons[match[1]] ? Number(match[1]) : null;
  renderTabs();
  renderLessons(linked);
  updateProgress();
  renderSaved();
  if (linked !== null) {
    rememberLesson(active, linked);
    document.getElementById("lesson-" + linked).scrollIntoView();
  }
})();
