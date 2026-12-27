/* Flashcards: the "Words to know" of every lesson for the learner's grade and subjects. */

(function () {
  const prefs = requirePrefs();
  if (!prefs) return;

  const known = Store.read("cards", {});
  const tabs = document.getElementById("subject-tabs");
  const cardButton = document.getElementById("card");
  const front = document.getElementById("card-front");
  const back = document.getElementById("card-back");
  const lessonLabel = document.getElementById("card-lesson");
  const hint = document.getElementById("card-hint");
  const count = document.getElementById("deck-count");
  const done = document.getElementById("deck-done");
  const onlyLearning = document.getElementById("only-learning");
  const meaningFirst = document.getElementById("meaning-first");
  let active = prefs.subjects[0];
  let deck = [], position = 0, flipped = false;

  document.getElementById("cards-title").textContent = gradeLabel(prefs.grade, prefs.strand) + " flashcards";

  function cardKey(card) {
    return active + "-" + prefs.grade + "-" + card.term.toLowerCase();
  }

  function allCards(id) {
    const seen = new Set(), cards = [];
    CURRICULUM[id][prefs.grade].lessons.forEach((lesson, i) => {
      lesson.terms.forEach(([term, meaning]) => {
        if (seen.has(term.toLowerCase())) return;
        seen.add(term.toLowerCase());
        cards.push({ term, meaning, lesson: "Lesson " + (i + 1) + ": " + lesson.title });
      });
    });
    return cards;
  }

  function knownCount(id) {
    return allCards(id).filter(card => known[id + "-" + prefs.grade + "-" + card.term.toLowerCase()]).length;
  }

  function renderTabs() {
    tabs.replaceChildren();
    prefs.subjects.forEach(id => {
      const subject = subjectById(id);
      const button = el("button", { type: "button", role: "tab", "aria-selected": String(id === active) },
        subject.icon + " " + subject.name + " ",
        el("span", { class: "count" }, knownCount(id) + "/" + allCards(id).length));
      button.addEventListener("click", () => { active = id; buildDeck(); renderTabs(); });
      tabs.append(button);
    });
  }

  function buildDeck() {
    const cards = allCards(active);
    deck = onlyLearning.checked ? cards.filter(card => !known[cardKey(card)]) : cards;
    position = 0;
    show();
  }

  function show() {
    flipped = false;
    const total = allCards(active).length;
    const knownHere = knownCount(active);
    count.textContent = (deck.length ? "Card " + (position + 1) + " of " + deck.length : "No cards") + " · " + knownHere + " of " + total + " known";
    if (!deck.length) {
      lessonLabel.textContent = "";
      front.textContent = onlyLearning.checked ? "You know every card in this subject!" : "This subject has no cards yet.";
      back.hidden = true;
      hint.hidden = true;
      done.hidden = !onlyLearning.checked;
      done.textContent = "Untick “Only cards I'm still learning” to review all of them again.";
      return;
    }
    done.hidden = true;
    hint.hidden = false;
    const card = deck[position];
    lessonLabel.textContent = card.lesson + (known[cardKey(card)] ? " · ✓ known" : "");
    front.textContent = meaningFirst.checked ? card.meaning : card.term;
    back.textContent = meaningFirst.checked ? card.term : card.meaning;
    back.hidden = true;
    cardButton.classList.remove("flipped");
    hint.textContent = "Tap or press Space to flip";
  }

  function flip() {
    if (!deck.length) return;
    flipped = !flipped;
    back.hidden = !flipped;
    cardButton.classList.toggle("flipped", flipped);
    hint.textContent = flipped ? "Did you get it? Mark it below." : "Tap or press Space to flip";
  }

  function move(step) {
    if (!deck.length) return;
    position = (position + step + deck.length) % deck.length;
    show();
  }

  function mark(isKnown) {
    if (!deck.length) return;
    const card = deck[position];
    if (isKnown) known[cardKey(card)] = true; else delete known[cardKey(card)];
    Store.write("cards", known);
    logActivity();
    renderTabs();
    if (onlyLearning.checked && isKnown) {
      deck.splice(position, 1);
      if (position >= deck.length) position = 0;
      show();
    } else {
      move(1);
    }
  }

  cardButton.addEventListener("click", event => { if (event.detail !== 0) flip(); });  /* mouse or touch */
  cardButton.addEventListener("keyup", event => { if (event.key === "Enter") flip(); });
  cardButton.addEventListener("keydown", event => { if (event.key === "Enter") event.preventDefault(); });
  document.getElementById("next").addEventListener("click", () => move(1));
  document.getElementById("prev").addEventListener("click", () => move(-1));
  document.getElementById("known").addEventListener("click", () => mark(true));
  document.getElementById("learning").addEventListener("click", () => mark(false));
  document.getElementById("shuffle").addEventListener("click", () => { deck = shuffle(deck); position = 0; show(); });
  onlyLearning.addEventListener("change", buildDeck);
  meaningFirst.addEventListener("change", show);
  document.addEventListener("keydown", event => {
    if (event.target.closest("input, textarea, select")) return;
    if (event.key === "ArrowRight") move(1);
    else if (event.key === "ArrowLeft") move(-1);
    else if (event.key === " ") {
      /* Space always flips the card, even when another button has focus */
      event.preventDefault();
      if (!event.repeat) flip();
    }
  });

  renderTabs();
  buildDeck();
})();
