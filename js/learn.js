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
        subject.icon + " " + subjectLabel(subject, prefs.grade) + " ",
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
        el("label", { class: "mark" }, checkbox, "I've learned this")));

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) learned[key] = true; else delete learned[key];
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
    lessonsBox.replaceChildren(
      el("h2", null, unit.course),
      ...unit.lessons.map((lesson, i) => renderLesson(lesson, i, i === openIndex)));
  }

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
