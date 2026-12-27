/* Account page: sign in, create an account or reset a password; once signed in, the learner's own details. */

(function () {
  const byId = id => document.getElementById(id);
  if (!Account.enabled) { byId("accounts-off").hidden = false; return; }
  if (Account.user) showAccount(); else showForms();

  /* Run a form's request when it is submitted, with its button off meanwhile and any problem shown above it. */
  function onSubmit(form, action) {
    const button = form.querySelector("[type=submit]");
    const message = form.querySelector(".form-message");
    form.addEventListener("submit", async event => {
      event.preventDefault();
      message.textContent = "";
      button.disabled = true;
      try {
        await action(form.elements);
      } catch (error) {
        message.textContent = error.message;
      }
      button.disabled = false;
    });
  }

  /* A name without extra spaces; empty if only spaces were typed. */
  function readName(input) {
    const name = input.value.trim().replace(/\s+/g, " ");
    if (!name) throw new Error("Please type your name.");
    return name;
  }

  /* Signed out: one form at a time, chosen by the address (account.html, #create or #reset). */
  function showForms() {
    const forms = [byId("sign-in"), byId("create"), byId("reset")];
    const showForm = () => {
      const chosen = forms.find(form => "#" + form.id === window.location.hash) || forms[0];
      forms.forEach(form => { form.hidden = form !== chosen; });
      return chosen;
    };
    showForm();
    window.addEventListener("hashchange", () => showForm().querySelector("input").focus());

    document.querySelectorAll(".show-password").forEach(box => box.addEventListener("change", () => {
      box.form.elements.password.type = box.checked ? "text" : "password";
    }));

    onSubmit(byId("sign-in"), async ({ email, password }) => {
      await Account.signIn(email.value.trim(), password.value);
      window.location.replace("account.html");
    });
    onSubmit(byId("create"), async ({ name, email, password }) => {
      await Account.signUp(readName(name), email.value.trim(), password.value);
      window.location.replace("account.html");
    });
    onSubmit(byId("reset"), async ({ email }) => {
      await Account.sendPasswordReset(email.value.trim());
      byId("reset").replaceChildren(
        el("h1", null, "Check your email"),
        el("p", { role: "status" }, "If " + email.value.trim() + " has an account, a link to choose a new password is on its way. It can take a few minutes. Look in your spam folder too."),
        el("p", { class: "form-links" }, el("a", { href: "account.html" }, "Back to sign in")));
    });
  }

  function showAccount() {
    const { uid, email, name, teacher } = Account.user;
    byId("signed-in").hidden = false;
    byId("account-name").textContent = name || "Welcome";
    byId("account-email").textContent = "Signed in as " + email;
    byId("account-id").textContent = uid;
    byId("see-scores").hidden = !teacher;
    byId("take-exam").classList.toggle("primary", !teacher);
    byId("teacher-help").hidden = teacher;
    byId("rename").elements.name.value = name;

    onSubmit(byId("rename"), async elements => {
      await Account.rename(readName(elements.name));
      window.location.reload();
    });
    byId("sign-out").addEventListener("click", () => {
      Account.signOut();
      window.location.replace("account.html");
    });

    /* Progress made in this browser before signing in */
    const guest = Account.guestProgress();
    if (guest) {
      byId("guest-progress").hidden = false;
      byId("guest-counts").textContent = describeProgress(guest);
      byId("move-progress").addEventListener("click", () => {
        Account.moveGuestProgress();
        window.location.reload();
      });
    }

    showStatus();
  }

  /* How many scores the account holds. The name or role may have changed since this page was last open. */
  async function showStatus() {
    const status = byId("score-status");
    status.textContent = "Checking your scores…";
    let error = null;
    try {
      const { name, teacher } = await Account.loadProfile();
      if (name !== Account.user.name || teacher !== Account.user.teacher) { window.location.reload(); return; }
      await Account.firstSync;
    } catch (e) {
      error = e;
    }
    const results = Store.read("results", []);
    const waiting = results.filter(r => r.unsent).length;
    const saved = results.length - waiting;
    const exams = n => n + (n === 1 ? " test exam score" : " test exam scores");
    status.className = error ? "form-message" : "";
    status.textContent = [
      error ? error.message : "",
      waiting ? exams(waiting) + (waiting === 1 ? " is" : " are") + " waiting to be sent. HSMC tries again each time you open it while you're signed in." : "",
      error ? "" : saved ? "✓ " + exams(saved) + (saved === 1 ? " is" : " are") + " saved in your account." : waiting ? "" : "No scores yet. Take a test exam and your score will be saved here."
    ].filter(Boolean).join(" ");
  }
})();
