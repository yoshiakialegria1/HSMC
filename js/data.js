/*
 * HSMC curriculum data.
 *
 * CURRICULUM[subjectId][grade] = {
 *   course:    name of the course for that grade,
 *   lessons:   [{ title, summary, points: [..] }],
 *   questions: [[question, correctAnswer, wrong1, wrong2, wrong3, lessonIndex]]
 * }
 * The correct answer is always listed first; the exam shuffles the options.
 */

const GRADES = [7, 8, 9, 10, 11, 12];

const SUBJECTS = [
  { id: "math", name: "Mathematics", icon: "📐", desc: "Numbers, algebra, geometry, calculus" },
  { id: "science", name: "Science", icon: "🔬", desc: "Life, physical and earth sciences" },
  { id: "english", name: "English", icon: "📚", desc: "Reading, grammar and writing" },
  { id: "social", name: "Social Studies", icon: "🌍", desc: "History, civics and economics" }
];

const CURRICULUM = {
  math: {
    7: {
      course: "Pre-Algebra",
      lessons: [
        {
          title: "Ratios, proportions and percent",
          summary: "A ratio compares two quantities. A proportion says two ratios are equal, which lets you find a missing value when things grow at the same rate.",
          points: [
            "A unit rate tells you how much for one: $6 for 3 notebooks is $2 per notebook.",
            "Solve a proportion by cross-multiplying: if a/b = c/d then a × d = b × c.",
            "Percent means 'out of 100'. To find 25% of 80, multiply 0.25 × 80 = 20."
          ]
        },
        {
          title: "Integers and rational numbers",
          summary: "Integers are whole numbers and their opposites. Knowing the sign rules lets you add, subtract, multiply and divide with negative numbers.",
          points: [
            "Adding a negative moves left on the number line: −8 + 5 = −3.",
            "A negative times a negative is positive; a negative times a positive is negative.",
            "Subtracting a number is the same as adding its opposite: 4 − (−3) = 4 + 3."
          ]
        }
      ],
      questions: [
        ["If 3 notebooks cost $6, how much do 7 notebooks cost at the same rate?", "$14", "$12", "$18", "$21", 0],
        ["Solve the proportion x/4 = 9/12.", "x = 3", "x = 4", "x = 2", "x = 6", 0],
        ["What is 25% of 80?", "20", "25", "16", "40", 0],
        ["What is −8 + 5?", "−3", "3", "−13", "13", 1],
        ["What is (−6) × (−4)?", "24", "−24", "−10", "10", 1]
      ]
    },
    8: {
      course: "Introduction to Algebra and Geometry",
      lessons: [
        {
          title: "Linear equations and slope",
          summary: "A linear equation graphs as a straight line. In the form y = mx + b, m is the slope (steepness) and b is the y-intercept (where the line crosses the y-axis).",
          points: [
            "Solve an equation by doing the same operation to both sides until the variable is alone.",
            "Slope = change in y ÷ change in x between any two points on the line.",
            "In y = 2x − 7 the slope is 2 and the y-intercept is −7."
          ]
        },
        {
          title: "The Pythagorean theorem",
          summary: "In any right triangle, the squares of the two legs add up to the square of the hypotenuse: a² + b² = c².",
          points: [
            "The hypotenuse is the longest side, opposite the right angle.",
            "To find the hypotenuse, add the squares of the legs and take the square root.",
            "To find a leg, subtract: leg² = hypotenuse² − other leg²."
          ]
        }
      ],
      questions: [
        ["Solve 3x + 5 = 20.", "x = 5", "x = 3", "x = 15", "x = 25/3", 0],
        ["What is the slope of the line through (1, 2) and (3, 8)?", "3", "2", "6", "1/3", 0],
        ["In the equation y = 2x − 7, what is the y-intercept?", "−7", "2", "7", "−2", 0],
        ["A right triangle has legs of 6 and 8. How long is the hypotenuse?", "10", "14", "12", "100", 1],
        ["A right triangle has a hypotenuse of 13 and one leg of 5. How long is the other leg?", "12", "8", "18", "144", 1]
      ]
    },
    9: {
      course: "Algebra I",
      lessons: [
        {
          title: "Quadratics and factoring",
          summary: "A quadratic has an x² term and graphs as a parabola. Factoring rewrites it as a product, which makes its solutions easy to read off.",
          points: [
            "To factor x² + bx + c, find two numbers that multiply to c and add to b.",
            "If a product equals zero, at least one factor is zero — set each factor to zero to solve.",
            "In vertex form y = (x − h)² + k, the vertex of the parabola is (h, k)."
          ]
        },
        {
          title: "Systems of equations",
          summary: "A system is two or more equations that must be true at the same time. Its solution is the point where the lines intersect.",
          points: [
            "Elimination: add or subtract the equations to cancel one variable.",
            "Substitution: solve one equation for a variable and plug it into the other.",
            "Parallel lines (same slope, different intercepts) never meet, so the system has no solution."
          ]
        }
      ],
      questions: [
        ["Factor x² + 5x + 6.", "(x + 2)(x + 3)", "(x + 1)(x + 6)", "(x − 2)(x − 3)", "(x + 5)(x + 1)", 0],
        ["What are the solutions of x² − 9 = 0?", "x = 3 and x = −3", "x = 9 only", "x = 3 only", "x = 9 and x = −9", 0],
        ["What is the vertex of y = (x − 2)² + 3?", "(2, 3)", "(−2, 3)", "(2, −3)", "(3, 2)", 0],
        ["Solve the system x + y = 10 and x − y = 2.", "x = 6, y = 4", "x = 4, y = 6", "x = 5, y = 5", "x = 8, y = 2", 1],
        ["Two lines have the same slope but different y-intercepts. How many solutions does the system have?", "No solution", "Exactly one", "Exactly two", "Infinitely many", 1]
      ]
    },
    10: {
      course: "Geometry",
      lessons: [
        {
          title: "Triangles, congruence and similarity",
          summary: "Congruent triangles are the same shape and size; similar triangles are the same shape but scaled. Both let you find unknown sides and angles.",
          points: [
            "The interior angles of every triangle add up to 180°.",
            "Triangles are congruent by SSS, SAS, ASA or AAS — but SSA does not guarantee congruence.",
            "In similar triangles, every side is multiplied by the same scale factor."
          ]
        },
        {
          title: "Circles",
          summary: "Every point on a circle is the same distance (the radius) from the centre. The number π links the radius to the circle's circumference and area.",
          points: [
            "The diameter is twice the radius.",
            "Circumference = 2πr.",
            "Area = πr²."
          ]
        }
      ],
      questions: [
        ["What is the sum of the interior angles of a triangle?", "180°", "90°", "360°", "270°", 0],
        ["A triangle with sides 3, 4 and 5 is enlarged by a scale factor of 2. How long is the longest side of the new triangle?", "10", "7", "8", "25", 0],
        ["Which of these is NOT a valid way to prove two triangles congruent?", "SSA", "SSS", "SAS", "ASA", 0],
        ["What is the circumference of a circle with radius 5?", "10π", "25π", "5π", "20π", 1],
        ["What is the area of a circle with diameter 6?", "9π", "36π", "6π", "12π", 1]
      ]
    },
    11: {
      course: "Algebra II and Trigonometry",
      lessons: [
        {
          title: "Exponential and logarithmic functions",
          summary: "Exponential functions model repeated multiplication, such as growth by a fixed percent. A logarithm is the inverse: it asks what exponent produces a given number.",
          points: [
            "log₂ 8 = 3 because 2³ = 8.",
            "To solve 2ˣ = 32, rewrite 32 as a power of 2: 2⁵, so x = 5.",
            "Compound growth: amount = start × (1 + rate)ᵗⁱᵐᵉ."
          ]
        },
        {
          title: "Trigonometry",
          summary: "Trigonometric ratios relate the angles of a right triangle to its side lengths. Remember them with SOH-CAH-TOA.",
          points: [
            "sin θ = opposite ÷ hypotenuse.",
            "cos θ = adjacent ÷ hypotenuse; tan θ = opposite ÷ adjacent.",
            "Useful values: sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2."
          ]
        }
      ],
      questions: [
        ["What is log₂ 8?", "3", "4", "2", "16", 0],
        ["Solve 2ˣ = 32.", "x = 5", "x = 4", "x = 6", "x = 16", 0],
        ["$100 grows by 10% per year, compounded yearly. How much is it worth after 2 years?", "$121", "$120", "$110", "$200", 0],
        ["What is sin 30°?", "1/2", "√3/2", "√2/2", "1", 1],
        ["In a right triangle, cos θ equals…", "adjacent ÷ hypotenuse", "opposite ÷ hypotenuse", "opposite ÷ adjacent", "hypotenuse ÷ adjacent", 1]
      ]
    },
    12: {
      course: "Pre-Calculus and Calculus",
      lessons: [
        {
          title: "Limits",
          summary: "A limit describes the value a function approaches as its input gets close to some number, even if the function is not defined exactly there.",
          points: [
            "If direct substitution works, the limit is just the function's value.",
            "A 0/0 result means simplify first — often by factoring and cancelling.",
            "(x² − 4)/(x − 2) simplifies to x + 2, so its limit as x → 2 is 4."
          ]
        },
        {
          title: "Derivatives",
          summary: "The derivative measures how fast a function is changing. Geometrically, it is the slope of the tangent line at a point.",
          points: [
            "Power rule: the derivative of xⁿ is n·xⁿ⁻¹.",
            "The derivative of a constant is 0.",
            "Differentiate a sum one term at a time: (5x² + 3x)′ = 10x + 3."
          ]
        }
      ],
      questions: [
        ["What is the limit of (x² − 4)/(x − 2) as x approaches 2?", "4", "0", "2", "It does not exist", 0],
        ["What is the derivative of x³?", "3x²", "x²", "3x", "x⁴/4", 1],
        ["What is the derivative of a constant, such as f(x) = 7?", "0", "1", "7", "It is undefined", 1],
        ["What does the derivative of a function at a point represent?", "The slope of the tangent line there", "The area under the curve", "The y-intercept of the graph", "The average value of the function", 1],
        ["What is the derivative of 5x² + 3x?", "10x + 3", "5x + 3", "10x", "10x² + 3", 1]
      ]
    }
  },

  science: {
    7: {
      course: "Life Science",
      lessons: [
        {
          title: "Cells: the building blocks of life",
          summary: "All living things are made of cells. Each part of a cell (organelle) has a job that keeps the cell alive.",
          points: [
            "The nucleus holds the cell's DNA and controls its activities.",
            "Mitochondria release energy from food — the cell's 'powerhouse'.",
            "Plant cells also have a cell wall and chloroplasts, which animal cells lack."
          ]
        },
        {
          title: "Ecosystems and food chains",
          summary: "An ecosystem is a community of living things interacting with their environment. Energy flows through it from one organism to the next.",
          points: [
            "Producers (such as plants) make their own food using sunlight.",
            "Primary consumers eat producers; secondary consumers eat primary consumers.",
            "Decomposers break down dead matter and return nutrients to the soil."
          ]
        }
      ],
      questions: [
        ["Which organelle is known as the powerhouse of the cell?", "Mitochondrion", "Nucleus", "Ribosome", "Cell membrane", 0],
        ["Which structure is found in plant cells but not in animal cells?", "Chloroplast", "Mitochondrion", "Nucleus", "Cell membrane", 0],
        ["Which part of the cell contains DNA and controls the cell's activities?", "Nucleus", "Vacuole", "Ribosome", "Cytoplasm", 0],
        ["Organisms that make their own food are called…", "producers", "consumers", "decomposers", "scavengers", 1],
        ["In the food chain grass → rabbit → fox, the rabbit is a…", "primary consumer", "producer", "secondary consumer", "decomposer", 1]
      ]
    },
    8: {
      course: "Physical Science",
      lessons: [
        {
          title: "Forces and motion",
          summary: "Forces are pushes and pulls. Newton's laws explain how forces change the way objects move.",
          points: [
            "Speed = distance ÷ time.",
            "First law: an object keeps its motion unless an unbalanced force acts on it.",
            "Second law: force = mass × acceleration (F = ma), measured in newtons."
          ]
        },
        {
          title: "Matter and atoms",
          summary: "All matter is made of atoms. Matter can change in appearance (physical change) or turn into new substances (chemical change).",
          points: [
            "Protons are positive, electrons are negative and neutrons have no charge.",
            "A physical change, like melting, does not create a new substance.",
            "A chemical change, like burning, produces new substances."
          ]
        }
      ],
      questions: [
        ["A runner covers 100 metres in 20 seconds. What is their average speed?", "5 m/s", "2,000 m/s", "0.2 m/s", "80 m/s", 0],
        ["According to Newton's first law, a moving object keeps moving at the same velocity unless…", "an unbalanced force acts on it", "it runs out of energy", "its mass changes", "gravity is switched off", 0],
        ["What force is needed to accelerate a 2 kg object at 3 m/s²?", "6 N", "1.5 N", "5 N", "9 N", 0],
        ["Which particle in an atom has a positive charge?", "Proton", "Electron", "Neutron", "Photon", 1],
        ["Ice melting into water is an example of a…", "physical change", "chemical change", "nuclear change", "combustion reaction", 1]
      ]
    },
    9: {
      course: "Biology",
      lessons: [
        {
          title: "Genetics and DNA",
          summary: "DNA carries the instructions for building an organism. Genes are passed from parents to offspring and come in different versions called alleles.",
          points: [
            "In DNA, adenine pairs with thymine and cytosine pairs with guanine.",
            "Genotype is the set of alleles; phenotype is the trait you can observe.",
            "Transcription copies DNA into mRNA; translation uses mRNA to build a protein."
          ]
        },
        {
          title: "Evolution and natural selection",
          summary: "Populations change over generations. Natural selection is the main mechanism: inherited traits that help survival become more common.",
          points: [
            "Individuals in a population vary, and much of that variation is inherited.",
            "Individuals with helpful traits tend to survive and reproduce more.",
            "Traits acquired during life (like bigger muscles) are not passed on through genes."
          ]
        }
      ],
      questions: [
        ["Two parents with genotype Aa have a child. What is the chance the child is aa?", "25%", "50%", "75%", "0%", 0],
        ["In DNA, which base pairs with adenine?", "Thymine", "Cytosine", "Guanine", "Uracil", 0],
        ["An organism's observable traits are called its…", "phenotype", "genotype", "allele", "genome", 0],
        ["Which process uses mRNA to build a protein?", "Translation", "Replication", "Transcription", "Mitosis", 0],
        ["Why does natural selection happen?", "Individuals with helpful inherited traits survive and reproduce more", "Organisms choose to change when they need to", "Traits gained during life are passed to offspring", "All individuals in a population are identical", 1]
      ]
    },
    10: {
      course: "Chemistry",
      lessons: [
        {
          title: "The periodic table and bonding",
          summary: "The periodic table arranges elements by atomic number. Elements in the same column behave alike because they have the same number of outer electrons.",
          points: [
            "Elements in the same group have the same number of valence electrons.",
            "Ionic bonds form when a metal transfers electrons to a nonmetal.",
            "Covalent bonds form when nonmetals share electrons."
          ]
        },
        {
          title: "Chemical reactions and the mole",
          summary: "In a chemical reaction atoms are rearranged, never created or destroyed, so equations must balance. The mole lets chemists count particles by weighing.",
          points: [
            "A balanced equation has the same number of each atom on both sides: 2H₂ + O₂ → 2H₂O.",
            "One mole is about 6.02 × 10²³ particles (Avogadro's number).",
            "On the pH scale, below 7 is acidic, 7 is neutral and above 7 is basic."
          ]
        }
      ],
      questions: [
        ["Elements in the same group of the periodic table have the same number of…", "valence electrons", "neutrons", "electron shells", "protons", 0],
        ["What type of bond forms when a metal transfers electrons to a nonmetal?", "Ionic", "Covalent", "Metallic", "Hydrogen", 0],
        ["Balance the equation: __ H₂ + O₂ → 2 H₂O. What number goes in front of H₂?", "2", "1", "3", "4", 1],
        ["About how many particles are in one mole?", "6.02 × 10²³", "3.14 × 10²³", "1.60 × 10⁻¹⁹", "6.02 × 10³²", 1],
        ["A solution with a pH of 3 is…", "acidic", "basic", "neutral", "pure water", 1]
      ]
    },
    11: {
      course: "Physics",
      lessons: [
        {
          title: "Motion and energy",
          summary: "Kinematics describes how objects move; energy explains why. Energy changes form but the total in a closed system stays the same.",
          points: [
            "Starting from rest with constant acceleration: velocity = acceleration × time.",
            "Kinetic energy = ½ × mass × velocity².",
            "Conservation of energy: energy is never created or destroyed, only transformed."
          ]
        },
        {
          title: "Electricity and waves",
          summary: "Electric circuits and waves both carry energy from place to place. A few simple equations describe each.",
          points: [
            "Ohm's law: voltage = current × resistance (V = IR).",
            "Wave speed = frequency × wavelength.",
            "Frequency is measured in hertz (Hz): waves per second."
          ]
        }
      ],
      questions: [
        ["A car starts from rest and accelerates at 2 m/s² for 5 seconds. What is its final velocity?", "10 m/s", "2.5 m/s", "7 m/s", "25 m/s", 0],
        ["What is the kinetic energy of a 2 kg object moving at 3 m/s?", "9 J", "6 J", "18 J", "3 J", 0],
        ["In a closed system, the total amount of energy…", "stays the same", "always increases", "always decreases", "turns entirely into heat", 0],
        ["A 12 V battery is connected across a 4 Ω resistor. What current flows?", "3 A", "48 A", "0.33 A", "8 A", 1],
        ["A wave has a frequency of 10 Hz and a wavelength of 2 m. What is its speed?", "20 m/s", "5 m/s", "12 m/s", "0.2 m/s", 1]
      ]
    },
    12: {
      course: "Earth and Environmental Science",
      lessons: [
        {
          title: "Plate tectonics and Earth's structure",
          summary: "Earth's outer shell is broken into plates that move slowly over time. Their motion builds mountains and causes earthquakes and volcanoes.",
          points: [
            "Earth's layers: crust, mantle, liquid outer core and solid inner core.",
            "Plates move apart at divergent boundaries, collide at convergent ones and slide past at transform ones.",
            "Most earthquakes and volcanoes occur along plate boundaries."
          ]
        },
        {
          title: "Climate and sustainability",
          summary: "Human activity is changing Earth's climate, mainly by adding greenhouse gases to the atmosphere. Sustainable choices reduce that impact.",
          points: [
            "Greenhouse gases trap heat; burning fossil fuels releases carbon dioxide.",
            "Renewable resources (solar, wind, hydro) are replaced naturally; fossil fuels are not.",
            "Sustainability means meeting today's needs without harming future generations."
          ]
        }
      ],
      questions: [
        ["Where do most earthquakes occur?", "Along plate boundaries", "In the middle of plates", "Only at the poles", "Only on islands", 0],
        ["At which type of boundary do two plates move apart?", "Divergent", "Convergent", "Transform", "Subduction", 0],
        ["Which layer of Earth is liquid?", "Outer core", "Inner core", "Crust", "Lithosphere", 0],
        ["Which greenhouse gas is released in the largest amount by burning fossil fuels?", "Carbon dioxide", "Oxygen", "Nitrogen", "Argon", 1],
        ["Which of these is a renewable energy source?", "Solar", "Coal", "Natural gas", "Petroleum", 1]
      ]
    }
  },

  english: {
    7: {
      course: "Language Arts Foundations",
      lessons: [
        {
          title: "Parts of speech and complete sentences",
          summary: "Every word in a sentence has a job. A complete sentence needs a subject and a verb, and must express a complete thought.",
          points: [
            "Adjectives describe nouns; adverbs describe verbs and often end in -ly.",
            "Conjunctions such as and, but and or join words or ideas.",
            "A group of words starting with 'because' or 'when' is a fragment unless it is attached to a full sentence."
          ]
        },
        {
          title: "Main idea and theme",
          summary: "The main idea is what a text is mostly about. The theme is the deeper message about life that a story suggests.",
          points: [
            "The main idea is the most important point the author makes about the topic.",
            "Supporting details explain or prove the main idea.",
            "A theme is a lesson or message, such as 'honesty builds trust' — not just a topic like 'honesty'."
          ]
        }
      ],
      questions: [
        ["In the sentence “The dog barked loudly,” what part of speech is “loudly”?", "Adverb", "Adjective", "Noun", "Verb", 0],
        ["Which of these is a complete sentence?", "The rain stopped.", "Because the rain stopped.", "Running through the park.", "The tall, old tree.", 0],
        ["Which word is a conjunction?", "but", "quickly", "under", "happy", 0],
        ["What is the main idea of a passage?", "The most important point the author makes about the topic", "A small detail from the passage", "The title of the passage", "The last sentence of the passage", 1],
        ["What is the theme of a story?", "A message or lesson about life", "Where and when the story happens", "The main character", "The order of events", 1]
      ]
    },
    8: {
      course: "Language and Composition",
      lessons: [
        {
          title: "Figurative language",
          summary: "Writers use figurative language to say things in vivid, non-literal ways that create pictures in the reader's mind.",
          points: [
            "A simile compares using 'like' or 'as'; a metaphor says one thing is another.",
            "Personification gives human qualities to non-human things.",
            "Hyperbole is deliberate exaggeration for effect."
          ]
        },
        {
          title: "Argumentative writing",
          summary: "An argument tries to convince the reader of a position using reasons and evidence, not just opinion.",
          points: [
            "The claim is the position you want to prove.",
            "Support each reason with evidence: facts, examples or quotations.",
            "A counterargument addresses the opposing view and explains why your claim still holds."
          ]
        }
      ],
      questions: [
        ["“The wind whispered through the trees” is an example of…", "personification", "simile", "hyperbole", "alliteration", 0],
        ["“She was as brave as a lion” is an example of…", "simile", "metaphor", "onomatopoeia", "irony", 0],
        ["“I've told you a million times” is an example of…", "hyperbole", "metaphor", "personification", "understatement", 0],
        ["In an argument, what is the claim?", "The position the writer wants to prove", "A quotation from an expert", "The opposing point of view", "A summary of the topic", 1],
        ["Responding to an opposing viewpoint in your essay is called a…", "counterargument", "thesis", "hook", "conclusion", 1]
      ]
    },
    9: {
      course: "English I: Literature and Grammar",
      lessons: [
        {
          title: "Literary elements",
          summary: "Stories are built from common elements — plot, character, conflict and point of view. Naming them helps you analyse how a story works.",
          points: [
            "Plot moves through exposition, rising action, climax, falling action and resolution.",
            "The climax is the turning point, where tension is highest.",
            "Conflict is internal (within a character) or external (against another force)."
          ]
        },
        {
          title: "Clauses and punctuation",
          summary: "A clause has a subject and a verb. Knowing how to join clauses correctly prevents run-ons and comma splices.",
          points: [
            "An independent clause can stand alone; a dependent clause cannot.",
            "Join two independent clauses with a semicolon, or a comma plus a conjunction.",
            "Joining them with only a comma is an error called a comma splice."
          ]
        }
      ],
      questions: [
        ["What is the turning point of a plot called?", "Climax", "Exposition", "Resolution", "Rising action", 0],
        ["A narrator who tells the story using “I” is writing in…", "first person", "second person", "third person limited", "third person omniscient", 0],
        ["A character struggling with their own fears is an example of…", "internal conflict", "character vs. nature", "character vs. society", "character vs. character", 0],
        ["Which sentence correctly joins two independent clauses?", "I was tired; I went to bed.", "I was tired, I went to bed.", "I was tired I went to bed.", "I was tired; and, I went to bed.", 1],
        ["What is true of a dependent clause?", "It cannot stand alone as a sentence", "It has no verb", "It is always a question", "It must come at the end of a sentence", 1]
      ]
    },
    10: {
      course: "English II: Rhetoric and Analysis",
      lessons: [
        {
          title: "Rhetorical appeals",
          summary: "Persuasive writers and speakers appeal to their audience in three classic ways: ethos, pathos and logos.",
          points: [
            "Ethos builds trust through the speaker's credibility or character.",
            "Pathos appeals to the audience's emotions.",
            "Logos appeals to logic with facts, statistics and reasoning."
          ]
        },
        {
          title: "Analysing texts with evidence",
          summary: "Strong analysis makes a claim about a text and backs it up with evidence from the text itself, followed by explanation.",
          points: [
            "Use direct quotations or specific details as evidence.",
            "Always explain how the evidence supports your claim.",
            "Tone is the author's attitude toward the subject, shown through word choice."
          ]
        }
      ],
      questions: [
        ["Which rhetorical appeal targets the audience's emotions?", "Pathos", "Ethos", "Logos", "Kairos", 0],
        ["A speaker mentions their 20 years as a doctor before giving health advice. Which appeal is this?", "Ethos", "Pathos", "Logos", "Irony", 0],
        ["An article uses statistics and step-by-step reasoning to persuade. Which appeal is this?", "Logos", "Ethos", "Pathos", "Hyperbole", 0],
        ["What is the strongest evidence for a claim about a novel?", "A direct quotation from the text, with explanation", "Your personal opinion", "A summary of a different book", "The author's date of birth", 1],
        ["What is tone?", "The author's attitude toward the subject", "The sequence of events", "The time and place of the story", "The rhyme scheme", 1]
      ]
    },
    11: {
      course: "English III: Research and Synthesis",
      lessons: [
        {
          title: "Research and citation",
          summary: "Good research relies on credible sources and gives credit for every idea that is not your own.",
          points: [
            "Peer-reviewed and expert sources are more credible than anonymous or commercial ones.",
            "Cite quotations and paraphrases — rewording without credit is still plagiarism.",
            "A works cited page lists the full details of every source you used."
          ]
        },
        {
          title: "Thesis and synthesis",
          summary: "An analytical essay is driven by a thesis and supported by ideas drawn together from several sources.",
          points: [
            "A thesis statement should be specific and arguable, not a plain fact or a question.",
            "Synthesis combines ideas from multiple sources to support your own argument.",
            "Each body paragraph should connect back to the thesis."
          ]
        }
      ],
      questions: [
        ["Rewording someone else's idea without citing it is…", "plagiarism", "common knowledge", "fair use", "synthesis", 0],
        ["Which is the most credible source for a research paper?", "A peer-reviewed journal article", "An anonymous blog", "A social media post", "An advertisement", 0],
        ["What does a works cited page do?", "Lists full details of the sources used", "Summarises the essay", "States the thesis", "Defines difficult vocabulary", 0],
        ["A strong thesis statement is…", "specific and arguable", "a question", "a simple fact", "a quotation", 1],
        ["What does it mean to synthesise sources?", "Combine ideas from several sources to support your own argument", "Summarise one source in detail", "Copy the best sentences from each source", "List your sources in alphabetical order", 1]
      ]
    },
    12: {
      course: "English IV: Advanced Literature and Composition",
      lessons: [
        {
          title: "Interpreting literature",
          summary: "Advanced reading looks past what happens to how the author shapes meaning through technique.",
          points: [
            "Dramatic irony: the audience knows something a character does not.",
            "An unreliable narrator's account cannot be fully trusted.",
            "An allusion is an indirect reference to a well-known person, text or event."
          ]
        },
        {
          title: "Style in college-level writing",
          summary: "Clear, direct sentences make complex ideas easier to follow. Revising for style is as important as revising for content.",
          points: [
            "Prefer active voice: the subject performs the action.",
            "Cut wordy phrases: 'due to the fact that' becomes 'because'.",
            "Vary sentence length to control rhythm and emphasis."
          ]
        }
      ],
      questions: [
        ["What is dramatic irony?", "The audience knows something a character does not", "A character says the opposite of what they mean", "An event turns out the opposite of what was expected", "The author exaggerates for effect", 0],
        ["What is an unreliable narrator?", "A narrator whose account cannot be fully trusted", "A narrator who knows every character's thoughts", "A narrator who is not a character in the story", "A narrator who speaks directly to the reader", 0],
        ["What is an allusion?", "An indirect reference to a well-known person, text or event", "An extreme exaggeration", "A comparison using “like” or “as”", "Repetition of consonant sounds", 0],
        ["Which sentence is in the active voice?", "The committee approved the plan.", "The plan was approved by the committee.", "The plan had been approved.", "Approval was given to the plan.", 1],
        ["Which is the most concise replacement for “due to the fact that”?", "because", "in light of the fact that", "owing to the fact that", "for the reason that", 1]
      ]
    }
  },

  social: {
    7: {
      course: "Geography and Ancient Civilizations",
      lessons: [
        {
          title: "Geography skills",
          summary: "Geographers use maps and a grid of imaginary lines to describe exactly where places are on Earth.",
          points: [
            "Latitude lines measure distance north or south of the equator.",
            "Longitude lines measure distance east or west of the prime meridian.",
            "The Pacific is the largest of Earth's oceans."
          ]
        },
        {
          title: "Ancient civilizations",
          summary: "The first civilizations grew up in river valleys, where farming could support cities, governments and writing.",
          points: [
            "Mesopotamia lay between the Tigris and Euphrates rivers.",
            "The Sumerians of Mesopotamia developed cuneiform, one of the earliest writing systems.",
            "Ancient Egypt developed along the Nile, which flooded yearly and enriched the soil."
          ]
        }
      ],
      questions: [
        ["Which lines measure distance north or south of the equator?", "Latitude", "Longitude", "Meridians", "Time zones", 0],
        ["Which is the largest ocean on Earth?", "Pacific", "Atlantic", "Indian", "Arctic", 0],
        ["Mesopotamia developed between which two rivers?", "Tigris and Euphrates", "Nile and Congo", "Indus and Ganges", "Yellow and Yangtze", 1],
        ["Ancient Egypt developed along which river?", "Nile", "Amazon", "Danube", "Tigris", 1],
        ["What was the writing system developed in ancient Sumer?", "Cuneiform", "Hieroglyphics", "The Latin alphabet", "Sanskrit", 1]
      ]
    },
    8: {
      course: "World History: Middle Ages to Exploration",
      lessons: [
        {
          title: "The Middle Ages",
          summary: "After the fall of Rome, medieval Europe was organised around feudalism — a system of land and loyalty.",
          points: [
            "Under feudalism, lords granted land in exchange for loyalty and military service.",
            "The Magna Carta (1215) limited the power of the English king.",
            "The Church was a central institution in daily life and learning."
          ]
        },
        {
          title: "Renaissance and exploration",
          summary: "The Renaissance was a rebirth of art and learning that began in Italy. New ideas and technology soon sent Europeans across the oceans.",
          points: [
            "The Renaissance began in Italian city-states such as Florence.",
            "Johannes Gutenberg's printing press spread ideas faster and more cheaply.",
            "In 1492 Christopher Columbus crossed the Atlantic, opening sustained contact between Europe and the Americas."
          ]
        }
      ],
      questions: [
        ["Under feudalism, lords granted land in exchange for…", "loyalty and military service", "gold coins", "votes in elections", "trade goods from Asia", 0],
        ["Why was the Magna Carta (1215) significant?", "It limited the king's power", "It ended the Hundred Years' War", "It founded the Church of England", "It abolished feudalism", 0],
        ["In which country did the Renaissance begin?", "Italy", "England", "Russia", "Spain", 1],
        ["Who introduced the movable-type printing press to Europe?", "Johannes Gutenberg", "Leonardo da Vinci", "Martin Luther", "Galileo Galilei", 1],
        ["Which explorer crossed the Atlantic in 1492?", "Christopher Columbus", "Ferdinand Magellan", "Vasco da Gama", "Marco Polo", 1]
      ]
    },
    9: {
      course: "Civics and Government",
      lessons: [
        {
          title: "Forms of government",
          summary: "Governments differ in who holds power and how they get it. A constitution sets out the basic rules.",
          points: [
            "In a representative democracy, citizens elect people to make decisions for them.",
            "In an absolute monarchy or dictatorship, power is held by one ruler.",
            "A constitution sets out a government's fundamental laws and structure."
          ]
        },
        {
          title: "Separation of powers",
          summary: "Many democracies divide government into three branches so that no single group holds all the power.",
          points: [
            "The legislative branch makes laws.",
            "The executive branch carries out laws; the judicial branch interprets them.",
            "Checks and balances let each branch limit the others."
          ]
        }
      ],
      questions: [
        ["A government in which citizens elect people to make laws for them is a…", "representative democracy", "absolute monarchy", "dictatorship", "oligarchy", 0],
        ["What is a constitution?", "A document setting out a government's fundamental laws and structure", "A speech given by a head of state", "A list of political parties", "A treaty between two countries", 0],
        ["What are the three branches of government?", "Legislative, executive and judicial", "Federal, state and local", "Military, civil and religious", "Upper, middle and lower", 1],
        ["Which branch interprets the law?", "Judicial", "Legislative", "Executive", "Electoral", 1],
        ["What is the purpose of checks and balances?", "To stop any one branch becoming too powerful", "To make passing laws faster", "To give the executive the final say", "To balance the national budget", 1]
      ]
    },
    10: {
      course: "Modern World History",
      lessons: [
        {
          title: "Revolutions and industrialisation",
          summary: "From the late 1700s, political revolutions and the Industrial Revolution transformed how people were governed and how they worked.",
          points: [
            "The Industrial Revolution began in Great Britain, with machines and factories replacing hand production.",
            "The French Revolution began in 1789, challenging monarchy and spreading ideas of rights.",
            "Industrialisation drove people from farms into growing cities."
          ]
        },
        {
          title: "The World Wars",
          summary: "Two global wars in the first half of the 20th century reshaped borders, societies and international relations.",
          points: [
            "World War I (1914–1918) was triggered by the assassination of Archduke Franz Ferdinand.",
            "World War II in Europe began when Germany invaded Poland in 1939.",
            "The United Nations was founded in 1945 to promote peace and cooperation."
          ]
        }
      ],
      questions: [
        ["In which country did the Industrial Revolution begin?", "Great Britain", "France", "The United States", "Japan", 0],
        ["In what year did the French Revolution begin?", "1789", "1776", "1815", "1848", 0],
        ["What event triggered the start of World War I?", "The assassination of Archduke Franz Ferdinand", "The invasion of Poland", "The attack on Pearl Harbor", "The Russian Revolution", 1],
        ["World War II in Europe began when Germany invaded…", "Poland", "France", "Belgium", "Austria", 1],
        ["Which organisation was founded in 1945 to promote international peace?", "The United Nations", "The League of Nations", "NATO", "The European Union", 1]
      ]
    },
    11: {
      course: "Economics",
      lessons: [
        {
          title: "Scarcity, supply and demand",
          summary: "Economics studies how people choose to use limited resources. Prices in a market are set by supply and demand.",
          points: [
            "Scarcity: wants are unlimited but resources are limited, so choices must be made.",
            "Opportunity cost is the value of the next-best alternative you give up.",
            "Law of demand: when the price rises, the quantity demanded generally falls."
          ]
        },
        {
          title: "Markets and money",
          summary: "Markets move toward a price where supply matches demand. The value of money itself can change over time.",
          points: [
            "Equilibrium is the price at which quantity supplied equals quantity demanded.",
            "A surplus occurs when supply exceeds demand; a shortage is the reverse.",
            "Inflation is a general rise in prices over time, which reduces what money can buy."
          ]
        }
      ],
      questions: [
        ["What is scarcity?", "Unlimited wants but limited resources", "A period of falling prices", "A lack of money in a bank", "Too many goods in a market", 0],
        ["What is opportunity cost?", "The value of the next-best alternative given up", "The price printed on a product", "The total cost of production", "The tax paid on a purchase", 0],
        ["According to the law of demand, when the price of a good rises, the quantity demanded generally…", "falls", "rises", "stays the same", "doubles", 0],
        ["When supply is greater than demand at the current price, there is a…", "surplus", "shortage", "equilibrium", "monopoly", 1],
        ["What is inflation?", "A general rise in prices over time", "A fall in unemployment", "A rise in the value of money", "An increase in exports", 1]
      ]
    },
    12: {
      course: "Contemporary Issues and Globalisation",
      lessons: [
        {
          title: "Globalisation and trade",
          summary: "The world's economies and cultures are more connected than ever through trade, travel and technology.",
          points: [
            "Globalisation is the growing interconnection of economies, cultures and people.",
            "A tariff is a tax on imported goods.",
            "Trade can lower prices and widen choice, but can also disrupt local industries."
          ]
        },
        {
          title: "Media literacy and civic participation",
          summary: "Informed citizens check the information they receive and take part in public life.",
          points: [
            "Verify claims with several reliable, independent sources.",
            "Bias is a one-sided perspective that favours a particular viewpoint.",
            "Civic participation includes voting, volunteering and contacting representatives."
          ]
        }
      ],
      questions: [
        ["What is globalisation?", "The growing interconnection of the world's economies, cultures and people", "A country closing its borders to trade", "The spread of a single language", "The rise in global temperatures", 0],
        ["What is a tariff?", "A tax on imported goods", "A limit on exports", "A payment to farmers", "A trade agreement", 0],
        ["What is the best way to check a claim you see in the news?", "Verify it with several reliable, independent sources", "See how many people shared it", "Trust it if it matches your opinion", "Check that it has a dramatic headline", 1],
        ["What is bias in a source?", "A one-sided perspective that favours a viewpoint", "A list of references", "A factual error in a date", "A summary of both sides", 1],
        ["Which of these is an example of civic participation?", "Voting in an election", "Buying groceries", "Watching a film", "Upgrading your phone", 1]
      ]
    }
  }
};
