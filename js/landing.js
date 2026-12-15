/* Landing page: choose a grade level and subjects. */

(function () {
  const form = document.getElementById("setup-form");
  const message = document.getElementById("form-message");
  const saved = getPrefs();

  const gradeBox = document.getElementById("grade-options");
  GRADES.forEach(grade => {
    gradeBox.append(
      el("label", { class: "choice" },
        el("input", { type: "radio", name: "grade", value: grade, checked: saved && saved.grade === grade }),
        el("span", { class: "face" }, "Grade " + grade))
    );
  });

  const subjectBox = document.getElementById("subject-options");
  SUBJECTS.forEach(subject => {
    subjectBox.append(
      el("label", { class: "choice card" },
        el("input", { type: "checkbox", name: "subject", value: subject.id, checked: saved && saved.subjects.includes(subject.id) }),
        el("span", { class: "face" },
          el("span", { class: "icon", "aria-hidden": "true" }, subject.icon),
          subject.name,
          el("span", { class: "desc" }, subject.desc)))
    );
  });

  /* Save the choice and report whether it was complete. */
  function saveChoice() {
    const gradeInput = form.querySelector("input[name=grade]:checked");
    const subjects = [...form.querySelectorAll("input[name=subject]:checked")].map(i => i.value);
    if (!gradeInput) {
      message.textContent = "Please choose a grade level.";
      return false;
    }
    if (!subjects.length) {
      message.textContent = "Please choose at least one subject.";
      return false;
    }
    Store.write("prefs", { grade: Number(gradeInput.value), subjects });
    return true;
  }

  form.addEventListener("change", () => { message.textContent = ""; });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (saveChoice()) window.location.href = "learn.html";
  });
  document.getElementById("go-exam").addEventListener("click", () => {
    if (saveChoice()) window.location.href = "exam.html";
  });

  /* Show the most recent exam result, if there is one. */
  const results = Store.read("results", []);
  if (results.length) {
    const last = results[results.length - 1];
    const pct = percent(last.score, last.total);
    const panel = document.getElementById("last-result");
    panel.hidden = false;
    panel.append(
      el("h2", null, "Your last test exam"),
      el("p", null,
        "Grade " + last.grade + " · " + last.subjects.map(id => subjectById(id).name).join(", ") + " — ",
        el("strong", null, last.score + "/" + last.total + " (" + pct + "%) · " + levelFor(pct).label)),
      el("a", { class: "btn", href: "exam.html" }, "See your results history")
    );
  }
})();
