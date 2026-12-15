/*
 * Senior High core (minor) subjects and the applied subjects taught in Filipino and English.
 * Every strand takes these. Their lessons were first written as the Grade 11–12 part of the
 * Grade 7–10 subjects (which Senior High learners no longer see), so they are reused here.
 * Load after the Grade 7–10 subject files and their "-more" files.
 */

registerSubject({
  id: "oralcomm", name: "Oral Communication", icon: "🗣️", kind: "core",
  desc: "Communication models, contexts and speeches",
  grades: { 11: pickUnit("english", 11, [0, 3], "Oral Communication in Context") }
});

registerSubject({
  id: "readwrite", name: "Reading and Writing Skills", icon: "📝", kind: "core",
  desc: "Text patterns, critical reading, résumés",
  grades: { 11: pickUnit("english", 11, [1, 2, 4], "Reading and Writing Skills") }
});

registerSubject({
  id: "komunikasyon", name: "Komunikasyon at Pananaliksik", icon: "📖", kind: "core",
  desc: "Wika, kulturang Pilipino at komunikasyon",
  grades: { 11: pickUnit("filipino", 11, [0, 3, 4], "Komunikasyon at Pananaliksik sa Wika at Kulturang Pilipino") }
});

registerSubject({
  id: "pagbasa", name: "Pagbasa at Pagsusuri", icon: "🔍", kind: "core",
  desc: "Uri ng teksto at panimulang pananaliksik",
  grades: { 11: pickUnit("filipino", 11, [1, 2], "Pagbasa at Pagsusuri ng Iba’t Ibang Teksto Tungo sa Pananaliksik") }
});

registerSubject({
  id: "genmath", name: "General Mathematics", icon: "📐", kind: "core",
  desc: "Functions, logarithms and interest",
  grades: { 11: pickUnit("math", 11, [0, 1, 3], "General Mathematics") }
});

registerSubject({
  id: "statprob", name: "Statistics and Probability", icon: "🎲", kind: "core",
  desc: "Data, random variables and distributions",
  grades: { 11: pickUnit("math", 11, [2, 4], "Statistics and Probability") }
});

registerSubject({
  id: "earthlife", name: "Earth and Life Science", icon: "🌍", kind: "core",
  desc: "Earth's systems, life and evolution",
  grades: { 11: pickUnit("science", 11, [0, 1, 2, 3, 4], "Earth and Life Science") }
});

registerSubject({
  id: "physci", name: "Physical Science", icon: "🔬", kind: "core",
  desc: "Elements, reactions, motion and light",
  grades: { 12: pickUnit("science", 12, [0, 1, 2, 3, 4], "Physical Science") }
});

registerSubject({
  id: "perdev", name: "Personal Development", icon: "🤝", kind: "core",
  desc: "Pagkilala sa sarili, stress at karera",
  grades: { 11: pickUnit("esp", 11, [0, 1, 2, 3, 4], "Personal Development (Pansariling Kaunlaran)") }
});

registerSubject({
  id: "ucsp", name: "Understanding Culture, Society and Politics", icon: "🌏", kind: "core",
  desc: "Kultura, lipunan at politika",
  grades: { 11: pickUnit("ap", 11, [0, 1, 2, 3, 4], "Understanding Culture, Society and Politics") }
});

registerSubject({
  id: "philosophy", name: "Introduction to the Philosophy of the Human Person", icon: "💭", kind: "core",
  desc: "Pilosopiya ng tao, kalayaan at lipunan",
  grades: { 12: pickUnit("esp", 12, [0, 1, 2, 3, 4], "Introduksiyon sa Pilosopiya ng Tao") }
});

registerSubject({
  id: "lit21", name: "21st Century Literature", icon: "📚", kind: "core",
  desc: "Philippine and world literature today",
  grades: { 12: pickUnit("english", 12, [1, 3], "21st Century Literature from the Philippines and the World") }
});

registerSubject({
  id: "mil", name: "Media and Information Literacy", icon: "📰", kind: "core",
  desc: "Judging and using media responsibly",
  grades: { 12: pickUnit("english", 12, [4], "Media and Information Literacy") }
});

registerSubject({
  id: "cpar", name: "Contemporary Philippine Arts from the Regions", icon: "🎨", kind: "core",
  desc: "Regional and contemporary Filipino art",
  grades: { 12: pickUnit("mapeh", 12, [0, 1, 4, 5], "Contemporary Philippine Arts from the Regions") }
});

registerSubject({
  id: "peh", name: "Physical Education and Health", icon: "🏃", kind: "core",
  desc: "Fitness, recreation and healthy habits",
  grades: {
    11: pickUnit("mapeh", 11, [2, 3, 6, 7], "Physical Education and Health 1–2"),
    12: pickUnit("mapeh", 12, [2, 3, 6, 7], "Physical Education and Health 3–4")
  }
});

/* Applied subjects every strand takes */

registerSubject({
  id: "eapp", name: "English for Academic and Professional Purposes", icon: "🎓",
  desc: "Academic texts, thesis and reports",
  grades: { 12: pickUnit("english", 12, [0, 2], "English for Academic and Professional Purposes") }
});

registerSubject({
  id: "pilinglarang", name: "Filipino sa Piling Larang", icon: "✒️",
  desc: "Akademikong pagsulat sa Filipino",
  grades: { 12: pickUnit("filipino", 12, [0, 1, 2, 3, 4], "Pagsulat sa Filipino sa Piling Larang (Akademik)") }
});

/* HUMSS strand subject */

registerSubject({
  id: "ppg", name: "Philippine Politics and Governance", icon: "🏛️", strands: ["humss"],
  desc: "Pamahalaan, Konstitusyon at halalan",
  grades: { 12: pickUnit("ap", 12, [0, 1, 2, 3, 4], "Philippine Politics and Governance") }
});
