/* Teacher page: every student with their test exam scores. The database only answers accounts listed as teachers. */

(function () {
  const byId = id => document.getElementById(id);
  const table = byId("scores-table");
  const search = byId("find-student");
  const gradeFilter = byId("grade-filter");
  const older = byId("older-scores");
  const open = new Set();   /* account IDs of the students whose exams are shown */
  let names = new Map();    /* account ID → name */
  let scores = [];          /* newest first */

  function showMessage(...text) {
    byId("scores-message").hidden = false;
    byId("scores-message").replaceChildren(el("p", null, text));
  }

  if (!Account.user) {
    showMessage("Sign in with a teacher's account to see student scores. ", el("a", { href: "account.html" }, "Sign in"));
    return;
  }
  load();

  async function load() {
    byId("scores-count").textContent = "Loading…";
    try {
      [names, scores] = await Promise.all([Account.studentNames(), Account.allScores()]);
    } catch (error) {
      byId("scores-count").textContent = "";
      showMessage(error.code === "PERMISSION_DENIED"
        ? "This page is for teachers. If you are the teacher, your account page shows how to turn this on. "
        : error.message + " ", el("a", { href: "account.html" }, "Go to your account"));
      return;
    }
    older.hidden = scores.length < Account.SCORES_AT_ONCE;
    byId("scores").hidden = false;
    render();
  }

  GRADES.forEach(grade => gradeFilter.append(el("option", { value: grade }, "Grade " + grade)));
  gradeFilter.addEventListener("change", render);
  search.addEventListener("input", render);

  older.addEventListener("click", async () => {
    older.disabled = true;
    try {
      const more = await Account.allScores(scores[scores.length - 1].date);
      scores = scores.concat(more);
      older.hidden = more.length < Account.SCORES_AT_ONCE;
      render();
    } catch (error) {
      showMessage(error.message);
    }
    older.disabled = false;
  });

  function render() {
    const grade = Number(gradeFilter.value);
    const text = search.value.trim().toLowerCase();
    const exams = scores.filter(s => !grade || s.grade === grade);

    /* Students with an account, and any scores whose student has no name saved */
    const byStudent = new Map([...names.keys()].map(uid => [uid, []]));
    exams.forEach(s => byStudent.set(s.uid, (byStudent.get(s.uid) || []).concat(s)));
    const students = [...byStudent]
      .map(([uid, list]) => ({ uid, list, name: (names.get(uid) || "No name (" + uid + ")") + (uid === Account.user.uid ? " (you)" : "") }))
      .filter(s => s.name.toLowerCase().includes(text) && (!grade || s.list.length))
      .sort((a, b) => a.name.localeCompare(b.name));

    const count = (n, one) => n + " " + one + (n === 1 ? "" : "s");
    byId("scores-count").textContent = count(names.size, "account") + " · " +
      (older.hidden ? "" : "latest ") + count(scores.length, "test exam");
    byId("no-match").hidden = students.length > 0;
    byId("no-match").textContent = names.size ? "No students match." : "No students yet. They create an account with “Sign in” at the top of any page.";
    table.hidden = !students.length;
    table.replaceChildren(
      el("thead", null, el("tr", null,
        ["Student", "Exams", "Latest", "Best", "Last exam"].map(h => el("th", { scope: "col" }, h)))),
      ...students.map(studentRows));
  }

  /* A student's summary, and their exams underneath when the name is clicked. */
  function studentRows({ uid, name, list }) {
    const scoreOf = s => percent(s.score, s.total);
    const button = el("button", { type: "button", class: "link-btn", "aria-expanded": String(open.has(uid)), disabled: !list.length }, name);
    const details = el("tr", { class: "attempts", hidden: !open.has(uid) }, el("td", { colspan: 5 }));
    const showDetails = () => {
      if (open.has(uid)) details.firstChild.replaceChildren(attempts(list));
      details.hidden = !open.has(uid);
      button.setAttribute("aria-expanded", String(open.has(uid)));
    };
    button.addEventListener("click", () => {
      if (!open.delete(uid)) open.add(uid);
      showDetails();
    });
    showDetails();

    const cells = list.length
      ? [list.length, badge(scoreOf(list[0])), badge(Math.max(...list.map(scoreOf))), day(list[0].date)]
      : ["0", "—", "—", "No exams yet"];
    return el("tbody", null, el("tr", null, el("td", null, button), cells.map(cell => el("td", null, cell))), details);
  }

  const badge = pct => el("span", { class: "score " + levelFor(pct).tone }, pct + "%");
  const day = date => new Date(date).toLocaleDateString([], { dateStyle: "medium" });

  function attempts(list) {
    return el("ul", null, list.map(s => el("li", null,
      el("p", null, badge(percent(s.score, s.total)), " " + s.score + " of " + s.total + " correct · " + gradeLabel(s.grade, s.strand) + " · " +
        new Date(s.date).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })),
      el("p", { class: "hint" }, s.subjects.map(id => subjectName(id) + " " + s.bySubject[id].score + "/" + s.bySubject[id].total).join(" · ")))));
  }
})();
