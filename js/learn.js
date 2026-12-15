/* Learn page: lessons for the chosen grade and subjects, with progress tracking. */

(function () {
  const prefs = requirePrefs();
  if (!prefs) return;

  const learned = Store.read("learned", {});
  const tabs = document.getElementById("subject-tabs");
  const lessonsBox = document.getElementById("lessons");
  const wanted = new URLSearchParams(window.location.search).get("subject");
  let active = prefs.subjects.includes(wanted) ? wanted : prefs.subjects[0];

  document.getElementById("learn-title").textContent = "Grade " + prefs.grade + " lessons";
  document.getElementById("learn-sub").textContent =
    "Read each lesson, then tick it off when you understand it.";

  function updateProgress() {
    let done = 0, total = 0;
    prefs.subjects.forEach(id => {
      CURRICULUM[id][prefs.grade].lessons.forEach((lesson, i) => {
        total++;
        if (learned[lessonKey(id, prefs.grade, i)]) done++;
      });
    });
    document.getElementById("progress-text").textContent = done + " of " + total;
    document.getElementById("progress-bar").style.width = percent(done, total) + "%";
  }

  function renderTabs() {
    tabs.replaceChildren();
    prefs.subjects.forEach(id => {
      const subject = subjectById(id);
      const button = el("button", { type: "button", role: "tab", "aria-selected": String(id === active) },
        subject.icon + " " + subject.name);
      button.addEventListener("click", () => { active = id; renderTabs(); renderLessons(); });
      tabs.append(button);
    });
  }

  function renderLessons() {
    const unit = CURRICULUM[active][prefs.grade];
    lessonsBox.replaceChildren(el("h2", null, unit.course));

    unit.lessons.forEach((lesson, i) => {
      const key = lessonKey(active, prefs.grade, i);
      const checkbox = el("input", { type: "checkbox", checked: Boolean(learned[key]) });
      const card = el("article", { class: "lesson" + (learned[key] ? " done" : ""), id: "lesson-" + i },
        el("div", { class: "unit" }, "Lesson " + (i + 1)),
        el("h3", null, lesson.title),
        el("p", null, lesson.summary),
        el("ul", null, lesson.points.map(point => el("li", null, point))),
        el("label", { class: "mark" }, checkbox, "I've learned this"));

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) learned[key] = true; else delete learned[key];
        Store.write("learned", learned);
        card.classList.toggle("done", checkbox.checked);
        updateProgress();
      });
      lessonsBox.append(card);
    });
  }

  renderTabs();
  renderLessons();
  updateProgress();

  /* Links from the exam review point at a specific lesson, e.g. learn.html?subject=math#lesson-1 */
  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
