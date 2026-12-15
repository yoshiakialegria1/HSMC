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

  /* An activity: what to do, then tasks whose answers stay hidden until asked for. */
  function renderActivity(activity) {
    return el("div", { class: "activity" },
      el("div", { class: "activity-head" },
        el("span", { class: "activity-label" }, "Activity" + (activity.kind ? " · " + activity.kind : "")),
        el("h4", null, activity.title)),
      activity.goal ? el("p", { class: "activity-goal" }, activity.goal) : null,
      activity.steps && activity.steps.length ? [
        el("p", { class: "activity-sub" }, "What to do"),
        el("ol", { class: "activity-steps" }, activity.steps.map(step => el("li", null, step)))] : null,
      el("p", { class: "activity-sub" }, "Your tasks"),
      el("ol", { class: "activity-items" }, activity.items.map(item =>
        el("li", null,
          el("p", null, item[0]),
          el("details", { class: "reveal" },
            el("summary", null, "Check answer"),
            el("p", null, item[1]))))),
      activity.reflection ? el("p", { class: "activity-reflect" }, el("strong", null, "Think about it: "), activity.reflection) : null);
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
        lesson.activity ? renderActivity(lesson.activity) : null,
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
    lessonsBox.replaceChildren(...[
      el("h2", null, unit.course),
      renderTips(unit),
      ...unit.lessons.map((lesson, i) => renderLesson(lesson, i, i === openIndex))
    ].filter(Boolean));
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
