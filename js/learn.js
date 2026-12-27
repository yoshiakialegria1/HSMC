/* Learn page: detailed lessons for the chosen grade and subjects, with progress tracking. */

(function () {
  const prefs = requirePrefs();
  if (!prefs) return;

  const learned = Store.read("learned", {});
  const tabs = document.getElementById("subject-tabs");
  const lessonsBox = document.getElementById("lessons");
  const wanted = new URLSearchParams(window.location.search).get("subject");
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
    const key = lessonKey(active, prefs.grade, i);
    const practice = Store.read("practice", {});
    const box = el("div", { class: "practice" });
    const best = practice[key];
    const start = el("button", { type: "button", class: "btn" }, best == null ? "Start practice" : "Practice again");
    box.append(
      el("h4", null, "Check yourself"),
      el("p", { class: "hint" }, "Answer this lesson's practice questions. You'll see right away whether you're right, and why." +
        (best == null ? "" : " Your best so far: " + best.score + " of " + best.total + ".")),
      start);

    start.addEventListener("click", () => {
      const questions = shuffle(lessonQuestions(active, prefs.grade, i));
      let answered = 0, score = 0;
      const list = el("ol", { class: "practice-list" });
      const result = el("div", { class: "practice-result", "aria-live": "polite" });
      questions.forEach(question => {
        const feedback = el("p", { class: "practice-feedback" });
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
              el("strong", { class: right ? "right-text" : "wrong-text" }, right ? "✓ Correct. " : "✗ Not quite. The answer is: " + question.correct + ". "),
              question.explanation || "");
            answered++;
            if (right) score++;
            if (answered === questions.length) finish();
          });
          return button;
        });
        list.append(el("li", null, el("p", { class: "q" }, question.text), el("div", { class: "practice-options" }, buttons), feedback));
      });

      function finish() {
        const all = Store.read("practice", {});
        if (!all[key] || score >= all[key].score) all[key] = { score, total: questions.length };
        Store.write("practice", all);
        logActivity();
        const again = el("button", { type: "button", class: "btn" }, "Try again");
        again.addEventListener("click", () => start.click());
        result.replaceChildren(
          el("p", null, el("strong", null, "You got " + score + " of " + questions.length + ". "),
            score === questions.length ? "Great — you can tick this lesson as learned." : "Re-read the parts you missed, then try again."),
          again);
      }

      box.replaceChildren(el("h4", null, "Check yourself"), list, result);
    });
    return box;
  }

  function renderLesson(lesson, i, openFirst) {
    const key = lessonKey(active, prefs.grade, i);
    const checkbox = el("input", { type: "checkbox", checked: Boolean(learned[key]) });
    const status = el("span", { class: "status" }, learned[key] ? "✓ Learned" : "");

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
        el("label", { class: "mark" }, checkbox, "I've learned this")));

    const subject = active;
    card.addEventListener("toggle", () => {
      if (card.open) Store.write("last", { subject, grade: prefs.grade, index: i, title: lesson.title });
    });

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) { learned[key] = true; logActivity(); } else delete learned[key];
      Store.write("learned", learned);
      card.classList.toggle("done", checkbox.checked);
      status.textContent = checkbox.checked ? "✓ Learned" : "";
      updateProgress();
      renderTabs();
    });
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
    const card = document.getElementById("lesson-" + i);
    if (card) card.scrollIntoView({ behavior: "smooth" });
  }

  function snippet(entry, words) {
    const at = Math.min(...words.map(w => entry.lower.indexOf(w)).filter(n => n >= 0));
    const from = Math.max(0, at - 50);
    return (from > 0 ? "…" : "") + entry.text.slice(from, from + 150).trim() + "…";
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
      el("ul", null, hits.map(({ entry }) => {
        const link = el("a", { href: "learn.html?subject=" + entry.id + "#lesson-" + entry.i },
          el("span", { class: "result-subject" }, subjectName(entry.id) + " · Lesson " + (entry.i + 1)),
          el("span", { class: "result-title" }, entry.title),
          el("span", { class: "result-snippet" }, snippet(entry, words)));
        link.addEventListener("click", event => { event.preventDefault(); openLesson(entry.id, entry.i); });
        return el("li", null, link);
      })));
  }
  searchInput.addEventListener("input", runSearch);
  searchInput.placeholder = "Search lessons in " + gradeLabel(prefs.grade, prefs.strand) + " — e.g. photosynthesis, alamat, interest";

  /* Links from the exam review point at a specific lesson, e.g. learn.html?subject=math#lesson-1 */
  const match = /^#lesson-(\d+)$/.exec(window.location.hash);
  renderTabs();
  renderLessons(match ? Number(match[1]) : null);
  updateProgress();
  if (match) {
    const target = document.getElementById("lesson-" + match[1]);
    if (target) target.scrollIntoView();
  }
})();
