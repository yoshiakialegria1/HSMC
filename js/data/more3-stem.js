/* More lessons: General Biology, General Chemistry, General Physics (Grades 11–12) and Media and Information Literacy (Grade 12). */

/* ---------- General Biology ---------- */
extendSubject("genbio", {
  11: {
    lessons: [
      {
        title: "Prokaryotic and Eukaryotic Cells, Cell Types and Cell Modifications",
        summary: "Not all cells are built the same way. This lesson compares prokaryotic and eukaryotic cells, explains why cells stay small, and shows how cells are specialized and modified for the jobs they do in tissues.",
        sections: [
          {
            heading: "Two basic kinds of cells",
            body: [
              "Biologists sort all cells into two groups. Prokaryotic cells (bacteria and archaea) have no nucleus: their DNA is a single loop that sits in a region of the cytoplasm called the nucleoid. They also lack membrane-bound organelles such as mitochondria. The word comes from Greek meaning ‘before the kernel’.",
              "Eukaryotic cells (protists, fungi, plants and animals) keep their DNA inside a true nucleus surrounded by a nuclear envelope, and they have many membrane-bound organelles. They are usually much larger: a typical bacterium is about 1 to 5 micrometers (µm) long, while most eukaryotic cells are about 10 to 100 µm."
            ],
            list: [
              "Found in both: a cell membrane, cytoplasm, ribosomes and DNA as genetic material.",
              "Prokaryotes only: nucleoid, small circles of extra DNA called plasmids, and (in bacteria) a cell wall made of peptidoglycan.",
              "Eukaryotes only: nucleus, mitochondria, endoplasmic reticulum, Golgi apparatus and, in plants and algae, chloroplasts."
            ]
          },
          {
            heading: "Why cells stay small",
            body: [
              "A cell takes in food and oxygen and gets rid of wastes through its surface, but it uses those materials throughout its volume. When a cell grows, its volume grows faster than its surface area. The surface-area-to-volume ratio (SA:V) therefore drops, and the membrane can no longer supply the inside fast enough. This is why large organisms are made of many small cells instead of one giant cell."
            ]
          },
          {
            heading: "Cell types and tissues",
            body: [
              "In a many-celled organism, cells specialize. A group of similar cells doing the same job is a tissue."
            ],
            list: [
              "Animal tissues: epithelial (covers and lines surfaces), connective (supports and binds, such as bone, cartilage and blood), muscle (contracts for movement) and nervous (carries signals).",
              "Plant tissues: meristematic (dividing cells at root and shoot tips), dermal (outer covering), ground (storage, support and photosynthesis) and vascular (xylem carries water up from the roots; phloem carries food made in the leaves)."
            ]
          },
          {
            heading: "Cell modifications",
            body: [
              "Cells change their shape or surface to suit their function. These changes are called cell modifications."
            ],
            list: [
              "Microvilli: tiny finger-like folds on cells lining the small intestine that increase the surface for absorbing food.",
              "Cilia: short hair-like parts that beat together, such as those lining the trachea that sweep mucus and dust upward.",
              "Flagellum: a long whip-like tail that moves a cell, such as a sperm cell.",
              "Root hairs: long extensions of root epidermal cells that absorb water and minerals.",
              "Cell junctions: tight junctions seal neighboring cells, desmosomes anchor them, gap junctions let small molecules pass between them; plant cells connect through plasmodesmata."
            ]
          }
        ],
        examples: [
          {
            title: "Surface area to volume ratio",
            problem: "Model two cells as cubes, one 1 µm on each side and one 10 µm on each side. Find the SA:V ratio of each and explain which cell exchanges materials more efficiently.",
            steps: [
              "Small cube: surface area = 6 × 1² = 6 µm²; volume = 1³ = 1 µm³; SA:V = 6 ÷ 1 = 6.",
              "Large cube: surface area = 6 × 10² = 600 µm²; volume = 10³ = 1,000 µm³; SA:V = 600 ÷ 1,000 = 0.6.",
              "The small cell has 10 times more surface for each unit of volume.",
              "More surface per volume means materials can enter and leave fast enough to serve the whole cell."
            ],
            answer: "SA:V is 6 for the 1-µm cell and 0.6 for the 10-µm cell, so the smaller cell exchanges materials more efficiently."
          },
          {
            title: "Matching modifications to jobs",
            problem: "A cell from the lining of the small intestine has many tiny folds on the side facing the food. A cell from the windpipe has many short beating hairs. Name each modification and its purpose.",
            steps: [
              "The tiny folds facing digested food are microvilli.",
              "Microvilli enlarge the surface area of the cell, so more nutrients are absorbed.",
              "The short beating hairs are cilia.",
              "Cilia in the windpipe sweep mucus with trapped dust and germs up toward the throat."
            ],
            answer: "Intestinal cell: microvilli for absorption; windpipe cell: cilia for moving mucus out of the airway."
          }
        ],
        terms: [
          ["prokaryotic cell", "A cell without a nucleus or membrane-bound organelles, such as a bacterium."],
          ["eukaryotic cell", "A cell with a true nucleus and membrane-bound organelles."],
          ["nucleoid", "The region in a prokaryotic cell where its DNA is found."],
          ["tissue", "A group of similar cells that work together to do one job."],
          ["microvilli", "Tiny finger-like folds of the cell membrane that increase surface area for absorption."],
          ["plasmodesmata", "Channels through plant cell walls that connect the cytoplasm of neighboring cells."]
        ],
        points: [
          "Prokaryotes have a nucleoid and no membrane-bound organelles; eukaryotes have a nucleus and organelles.",
          "Both cell types have a cell membrane, cytoplasm, ribosomes and DNA.",
          "As a cell grows, its SA:V ratio falls, which limits cell size.",
          "Specialized cells form tissues, and modifications such as microvilli, cilia and flagella fit cells to their jobs."
        ]
      },
      {
        title: "Meiosis, Genetic Variation and Errors in Cell Division",
        summary: "Meiosis makes sex cells with half the chromosome number and mixes genes in new ways. This lesson walks through meiosis I and II, shows where variation comes from, and explains what happens when cell division goes wrong.",
        sections: [
          {
            heading: "Haploid, diploid and homologous chromosomes",
            body: [
              "Body cells are diploid (2n): they carry two sets of chromosomes, one set from the mother and one from the father. In humans 2n = 46. Gametes (egg and sperm) are haploid (n): one set only, so n = 23 in humans. When a sperm fertilizes an egg, 23 + 23 = 46, and the diploid number is restored.",
              "The two matching chromosomes of a pair, one from each parent, are called homologous chromosomes. They carry genes for the same traits in the same order, though they may carry different versions (alleles) of those genes."
            ]
          },
          {
            heading: "The two divisions of meiosis",
            body: [
              "Before meiosis, DNA is copied in interphase, so every chromosome has two sister chromatids. Then come two divisions."
            ],
            list: [
              "Prophase I: homologous chromosomes pair up side by side (synapsis), forming a tetrad of four chromatids. Crossing over happens here.",
              "Metaphase I: the homologous pairs line up in the middle of the cell.",
              "Anaphase I: homologous chromosomes separate and move to opposite poles; sister chromatids stay together.",
              "Telophase I and cytokinesis: two haploid cells form. Meiosis I is the ‘reduction division’.",
              "Meiosis II works like mitosis: sister chromatids separate in anaphase II, giving four haploid cells in all."
            ]
          },
          {
            heading: "Sources of genetic variation",
            body: [
              "Crossing over: in prophase I, chromatids of homologous chromosomes exchange segments at points called chiasmata. Each chromosome that results is a new mix of the parents' alleles.",
              "Independent assortment: in metaphase I, each pair lines up on its own, so which parent's chromosome goes to which pole is random. With n pairs there are 2ⁿ possible combinations; for humans that is 2²³ = 8,388,608 kinds of gametes, even before crossing over.",
              "Random fertilization: any of these sperm can join any of the eggs, multiplying the variety further. Variation is important because it gives a population different traits for natural selection to act on."
            ]
          },
          {
            heading: "When cell division goes wrong",
            body: [
              "Nondisjunction is the failure of chromosomes to separate properly in meiosis. A gamete may end up with an extra chromosome (n + 1) or a missing one (n − 1). If such a gamete is fertilized, the baby has an abnormal chromosome number.",
              "Cancer is a disorder of mitosis, not meiosis. Genes that normally control the cell cycle, such as tumor suppressor genes, may be damaged by mutations, so cells divide without stopping and form a mass called a tumor."
            ],
            list: [
              "Down syndrome: three copies of chromosome 21 (trisomy 21), 47 chromosomes.",
              "Turner syndrome: a female with only one X chromosome (45,X).",
              "Klinefelter syndrome: a male with an extra X chromosome (47,XXY)."
            ]
          }
        ],
        examples: [
          {
            title: "Counting gamete combinations",
            problem: "A fruit fly has 2n = 8. How many chromosomes does each gamete have, and how many different gametes can independent assortment alone produce?",
            steps: [
              "Gametes are haploid: n = 8 ÷ 2 = 4 chromosomes.",
              "There are n = 4 homologous pairs, and each pair can line up in 2 ways.",
              "Number of combinations = 2ⁿ = 2⁴ = 16."
            ],
            answer: "Each gamete has 4 chromosomes, and independent assortment alone can give 16 different combinations."
          },
          {
            title: "Tracing nondisjunction",
            problem: "During meiosis in a mother, the two chromosome 21s fail to separate, so one egg receives both. That egg is fertilized by a normal sperm. How many chromosomes does the zygote have, and what condition results?",
            steps: [
              "A normal egg has 23 chromosomes; this egg has one extra chromosome 21, so it has 24.",
              "A normal sperm has 23 chromosomes.",
              "Zygote = 24 + 23 = 47 chromosomes, with three copies of chromosome 21.",
              "Three copies of chromosome 21 is trisomy 21."
            ],
            answer: "The zygote has 47 chromosomes with trisomy 21, which causes Down syndrome."
          }
        ],
        terms: [
          ["haploid", "Having one set of chromosomes (n), as in gametes."],
          ["homologous chromosomes", "A matching pair of chromosomes, one from each parent, carrying the same genes."],
          ["crossing over", "Exchange of chromosome segments between homologous chromosomes in prophase I."],
          ["independent assortment", "The random way each homologous pair lines up and separates in meiosis I."],
          ["nondisjunction", "Failure of chromosomes or chromatids to separate properly during division."]
        ],
        points: [
          "Meiosis I separates homologous chromosomes; meiosis II separates sister chromatids.",
          "One diploid cell gives four haploid cells that are genetically different.",
          "Crossing over, independent assortment (2ⁿ combinations) and random fertilization create variation.",
          "Nondisjunction causes abnormal chromosome numbers; uncontrolled mitosis causes cancer."
        ]
      }
    ],
    questions: [
      ["Where does a prokaryotic cell keep its DNA, since it has no true nucleus?", "In the nucleoid", "In the nuclear envelope", "In the Golgi apparatus", "In a mitochondrion", 0, "Prokaryotes keep their DNA in a nucleoid region with no membrane around it."],
      ["Which part is found in BOTH prokaryotic and eukaryotic cells?", "Ribosomes", "Mitochondria", "A nucleus", "Endoplasmic reticulum", 0, "All cells have a cell membrane, cytoplasm, ribosomes and DNA; the others are eukaryotic organelles."],
      ["A cube-shaped cell is 2 µm on each side. What is its surface-area-to-volume ratio?", "3", "6", "1.5", "12", 0, "Surface area = 6 × 2² = 24 µm²; volume = 2³ = 8 µm³; 24 ÷ 8 = 3."],
      ["Cells lining the small intestine have tiny folds that increase the surface for absorbing nutrients. What are these?", "Microvilli", "Flagella", "Plasmodesmata", "Root hairs", 0, "Microvilli are finger-like folds of the membrane that enlarge the absorbing surface."],
      ["A human gamete normally has how many chromosomes?", "23", "46", "92", "47", 1, "Gametes are haploid, so they carry one set: 46 ÷ 2 = 23."],
      ["In which stage does crossing over take place?", "Prophase I", "Metaphase II", "Anaphase I", "Telophase II", 1, "Crossing over happens in prophase I, when homologous chromosomes are paired as tetrads."],
      ["An organism has 2n = 6. How many gamete combinations can independent assortment alone produce?", "8", "6", "3", "64", 1, "There are n = 3 pairs, so 2³ = 8 combinations."],
      ["A person has 47 chromosomes with three copies of chromosome 21. Which process most likely caused this?", "Nondisjunction during meiosis", "Crossing over during prophase I", "Normal independent assortment", "Uncontrolled mitosis in the skin", 1, "Trisomy 21 results from a gamete that received an extra chromosome 21 because the chromosomes failed to separate."]
    ],
    spot: [
      ["Nucleoid, plasmid, peptidoglycan, bacteria versus plant or animal cells, or ‘why cells are small’", 0, "This is prokaryotic and eukaryotic cells. Unlike the earlier cell-parts lesson, the question is about comparing cell kinds, SA:V ratio, tissues or modifications such as microvilli and cilia."],
      ["Tissue names (epithelial, connective, xylem, phloem) or cell modifications (microvilli, cilia, root hairs, junctions)", 0, "This is cell types and modifications. Link each structure to the job it helps the cell do."],
      ["Haploid, homologous pairs, tetrad, crossing over, 2ⁿ gametes, nondisjunction, trisomy or Down syndrome", 1, "This is meiosis and variation. The earlier cell cycle lesson only counts chromosomes; here, ask whether homologs or sister chromatids separate, and use 2ⁿ for combinations."]
    ]
  },
  12: {
    lessons: [
      {
        title: "History of Life on Earth and the Geologic Time Scale",
        summary: "Earth is about 4.6 billion years old, and life has changed enormously over that time. This lesson explains how scientists date rocks and fossils, how the geologic time scale is organized, and the major events in the history of life.",
        sections: [
          {
            heading: "Reading the rock record",
            body: [
              "Fossils are the preserved remains or traces of past organisms, such as bones, shells, leaf prints and footprints. Most form when organisms are buried in sediment that hardens into sedimentary rock.",
              "Relative dating puts events in order without giving exact ages. By the law of superposition, in undisturbed rock layers the lower layers are older than the layers above them. Index fossils, from species that were widespread but lived only a short time, help match layers in different places.",
              "Radiometric (absolute) dating gives ages in years. Radioactive isotopes decay at a steady rate described by their half-life, the time for half of the atoms to decay. Carbon-14 has a half-life of about 5,730 years, so it is used for remains up to roughly 50,000 years old; isotopes with much longer half-lives, such as uranium-238, are used for very old rocks."
            ]
          },
          {
            heading: "How the geologic time scale is organized",
            body: [
              "Geologists divide Earth's history into eons, which are split into eras, then periods, then epochs. Boundaries are usually placed where the fossil record changes sharply."
            ],
            list: [
              "Hadean Eon (about 4.6 to 4.0 billion years ago): Earth forms; no known fossils.",
              "Archean Eon (about 4.0 to 2.5 billion years ago): first prokaryotes; stromatolites, layered mounds built by bacteria, date back about 3.5 billion years.",
              "Proterozoic Eon (about 2.5 billion to 541 million years ago): oxygen builds up in the air from photosynthetic bacteria; first eukaryotes about 2 billion years ago; first many-celled organisms.",
              "Phanerozoic Eon (about 541 million years ago to today; newer charts give 538.8): visible, complex life. It has three eras: Paleozoic, Mesozoic and Cenozoic."
            ]
          },
          {
            heading: "The three eras of the Phanerozoic",
            body: [
              "Paleozoic Era (about 541 to 252 million years ago), ‘ancient life’: it opens with the Cambrian explosion, when most major animal groups appear in the fossil record. Fish, land plants, insects, amphibians and early reptiles follow.",
              "Mesozoic Era (about 252 to 66 million years ago), the ‘age of reptiles’: it has the Triassic, Jurassic and Cretaceous periods. Dinosaurs dominate, and the first mammals, birds and flowering plants appear.",
              "Cenozoic Era (about 66 million years ago to today), the ‘age of mammals’: mammals and flowering plants spread widely, and modern humans appear very late, only about 300,000 years ago."
            ]
          },
          {
            heading: "Mass extinctions",
            body: [
              "A mass extinction is a short period in which a large share of Earth's species die out. Scientists recognize five major ones: at the end of the Ordovician, in the Late Devonian, at the end of the Permian, at the end of the Triassic and at the end of the Cretaceous.",
              "The end-Permian extinction, about 252 million years ago, was the largest, wiping out most marine species. The end-Cretaceous extinction, about 66 million years ago, linked to a large asteroid impact, ended the non-bird dinosaurs and opened the way for mammals. After each extinction, surviving groups diversified to fill the empty roles."
            ]
          }
        ],
        examples: [
          {
            title: "Dating with carbon-14",
            problem: "A piece of charcoal from an old cooking fire has 1/8 of the carbon-14 that living wood has. The half-life of carbon-14 is about 5,730 years. How old is the charcoal?",
            steps: [
              "Each half-life cuts the amount in half: 1 → 1/2 → 1/4 → 1/8.",
              "Reaching 1/8 takes 3 half-lives.",
              "Age = 3 × 5,730 years = 17,190 years."
            ],
            answer: "The charcoal is about 17,190 years old."
          },
          {
            title: "Ordering rock layers",
            problem: "A cliff shows three undisturbed layers. The bottom layer has trilobite fossils, the middle layer has dinosaur bones, and the top layer has fossils of large mammals. Put them in order from oldest to youngest and name the likely era of each.",
            steps: [
              "By superposition, the bottom layer is oldest and the top is youngest.",
              "Trilobites are typical of the Paleozoic Era.",
              "Dinosaurs dominated the Mesozoic Era.",
              "Large mammals spread in the Cenozoic Era."
            ],
            answer: "Oldest to youngest: trilobite layer (Paleozoic), dinosaur layer (Mesozoic), mammal layer (Cenozoic)."
          }
        ],
        terms: [
          ["fossil", "Preserved remains or traces of an organism that lived long ago."],
          ["law of superposition", "In undisturbed rock layers, lower layers are older than the layers above."],
          ["half-life", "The time it takes for half of the atoms of a radioactive isotope to decay."],
          ["eon", "The largest division of the geologic time scale, made up of eras."],
          ["mass extinction", "A short period in which a large share of Earth's species die out."]
        ],
        points: [
          "Relative dating orders events; radiometric dating gives ages in years using half-lives.",
          "Time units from largest to smallest: eon, era, period, epoch.",
          "Life began with prokaryotes; eukaryotes, many-celled life and the Cambrian explosion came much later.",
          "Paleozoic, Mesozoic and Cenozoic are the three eras of the Phanerozoic, separated by mass extinctions."
        ]
      },
      {
        title: "Reproduction and Development in Plants and Animals",
        summary: "Every species must reproduce to survive. This lesson compares asexual and sexual reproduction in plants and animals, explains double fertilization in flowering plants, and follows how a fertilized egg develops into an animal embryo.",
        sections: [
          {
            heading: "Asexual and sexual reproduction",
            body: [
              "Asexual reproduction needs only one parent, and the offspring are genetically identical to the parent (clones). It is fast and needs no mate, but it produces little variation. Sexual reproduction joins two gametes, so offspring get a new mix of genes from two parents. It is slower but creates the variation that helps a population survive changes such as new diseases."
            ],
            list: [
              "Plants: vegetative propagation from stems, roots or leaves, such as kamote planted from vine cuttings, banana from suckers and sugarcane from stem pieces.",
              "Animals: budding (hydra grows a bud that breaks off), fragmentation (a piece of a flatworm or sea star regrows a whole body) and parthenogenesis (an egg develops without fertilization, as in some insects and lizards)."
            ]
          },
          {
            heading: "Sexual reproduction in flowering plants",
            body: [
              "Plants show alternation of generations: a diploid sporophyte stage (the plant we usually see in flowering plants) alternates with a tiny haploid gametophyte stage. The stamen (male part) makes pollen, and the pistil (female part) holds the ovules in its ovary.",
              "Pollination moves pollen to the stigma by wind, water, insects, birds or bats. A pollen tube then grows down to the ovule and delivers two sperm cells. In double fertilization, one sperm joins the egg to form the diploid zygote (2n), and the other joins two polar nuclei to form the triploid endosperm (3n), the food store of the seed. The ovule becomes the seed and the ovary becomes the fruit; the rice grain and the white meat of the coconut are mostly endosperm."
            ]
          },
          {
            heading: "Sexual reproduction in animals",
            body: [
              "In external fertilization, eggs and sperm are released into water, as in most fish and frogs. Many gametes are needed because most are lost. In internal fertilization, sperm is placed inside the female's body, as in reptiles, birds and mammals; this protects the gametes and suits life on land.",
              "After fertilization, embryos may develop in an egg outside the mother (oviparous, like chickens), in eggs kept inside the mother's body (ovoviviparous, like some sharks), or inside the mother and nourished through a placenta (viviparous, like humans and carabao)."
            ]
          },
          {
            heading: "Stages of animal development",
            body: [
              "The zygote first undergoes cleavage, rapid mitotic divisions with no growth, giving a solid ball (morula) and then a hollow ball of cells (blastula). In gastrulation, cells move inward and form three germ layers. In organogenesis, the germ layers develop into organs."
            ],
            list: [
              "Ectoderm (outer layer): skin's outer layer and the nervous system.",
              "Mesoderm (middle layer): muscles, bones, the heart, blood and kidneys.",
              "Endoderm (inner layer): the lining of the digestive and breathing tracts, the liver and the pancreas."
            ]
          }
        ],
        examples: [
          {
            title: "Chromosomes in double fertilization",
            problem: "Rice has 2n = 24. How many chromosomes are in a rice egg cell, a sperm cell, the zygote and the endosperm cell?",
            steps: [
              "Egg and sperm are haploid: n = 24 ÷ 2 = 12 each.",
              "Zygote = sperm + egg = 12 + 12 = 24 (2n).",
              "Endosperm = sperm + two polar nuclei = 12 + 12 + 12 = 36 (3n)."
            ],
            answer: "Egg 12, sperm 12, zygote 24, endosperm 36."
          },
          {
            title: "Which germ layer?",
            problem: "A birth defect affects a baby's spinal cord, and another affects the heart. From which germ layer did each organ develop?",
            steps: [
              "The spinal cord is part of the nervous system.",
              "The nervous system develops from the ectoderm.",
              "The heart is a muscular organ of the circulatory system.",
              "The heart and blood develop from the mesoderm."
            ],
            answer: "Spinal cord: ectoderm; heart: mesoderm."
          }
        ],
        terms: [
          ["vegetative propagation", "Asexual reproduction of a plant from a stem, root or leaf."],
          ["double fertilization", "In flowering plants, one sperm fertilizes the egg and another joins the polar nuclei to form endosperm."],
          ["endosperm", "The triploid tissue that stores food in a seed."],
          ["gastrulation", "The stage when embryo cells move inward and form the three germ layers."],
          ["germ layers", "The ectoderm, mesoderm and endoderm, from which all organs develop."],
          ["viviparous", "Giving birth to live young that developed inside the mother."]
        ],
        points: [
          "Asexual reproduction gives identical offspring quickly; sexual reproduction gives variation.",
          "In double fertilization, the zygote is 2n and the endosperm is 3n.",
          "External fertilization happens in water; internal fertilization suits life on land.",
          "Development: zygote → cleavage → blastula → gastrulation (three germ layers) → organogenesis."
        ]
      }
    ],
    questions: [
      ["According to the law of superposition, which rock layer is oldest in an undisturbed cliff?", "The bottom layer", "The top layer", "The middle layer", "The layer with the most fossils", 0, "In undisturbed layers, lower layers were laid down first, so they are older."],
      ["A sample has 1/4 of its original carbon-14. About how old is it? (half-life ≈ 5,730 years)", "11,460 years", "5,730 years", "17,190 years", "22,920 years", 0, "1 → 1/2 → 1/4 is 2 half-lives: 2 × 5,730 = 11,460 years."],
      ["Which era is called the ‘age of reptiles’ and includes the Jurassic Period?", "Mesozoic", "Paleozoic", "Cenozoic", "Archean", 0, "The Mesozoic Era (Triassic, Jurassic, Cretaceous) was dominated by dinosaurs and other reptiles."],
      ["Which event, about 66 million years ago, ended the non-bird dinosaurs?", "The end-Cretaceous mass extinction", "The Cambrian explosion", "The end-Permian mass extinction", "The rise of oxygen in the air", 0, "The end-Cretaceous extinction, linked to an asteroid impact, ended the non-bird dinosaurs."],
      ["Planting kamote from vine cuttings is an example of what?", "Vegetative propagation", "Double fertilization", "Parthenogenesis", "External fertilization", 1, "Growing a new plant from a stem piece is asexual vegetative propagation."],
      ["A plant has 2n = 20. How many chromosomes are in each endosperm cell?", "30", "20", "10", "40", 1, "Endosperm is 3n: n = 10, so 3 × 10 = 30."],
      ["From which germ layer does the lining of the digestive tract develop?", "Endoderm", "Ectoderm", "Mesoderm", "Blastula", 1, "The endoderm, the inner layer, forms the lining of the digestive and breathing tracts."],
      ["Why do frogs release very many eggs and sperm into the water?", "In external fertilization, most gametes are lost", "Their embryos grow inside a placenta", "Frog eggs develop without fertilization", "Internal fertilization needs extra gametes", 1, "External fertilization in water loses many gametes, so large numbers improve the chance that some meet."]
    ],
    spot: [
      ["Fossils, rock layers, half-life, carbon-14, eons, eras, Paleozoic, Mesozoic, Cenozoic or mass extinction", 0, "This is the history of life. The earlier evolution lesson explains how species change; this one places events in time. For half-life, count how many times the amount halves."],
      ["Budding, vegetative propagation, pollination, double fertilization, endosperm, cleavage, blastula or germ layers", 1, "This is reproduction and development. The earlier organ systems lesson covers nutrition, transport and homeostasis; here, decide whether the question is about making offspring or growing an embryo."]
    ]
  }
});

/* ---------- General Chemistry ---------- */
extendSubject("genchem", {
  11: {
    lessons: [
      {
        title: "Empirical and Molecular Formulas and Percent Yield",
        summary: "Chemists often know only what percent of a compound is each element. This lesson shows how to turn that information into an empirical formula and a molecular formula, and how to measure how well a real reaction worked using percent yield.",
        sections: [
          {
            heading: "Empirical versus molecular formulas",
            body: [
              "A molecular formula gives the actual number of each kind of atom in one molecule. An empirical formula gives only the simplest whole-number ratio of those atoms. Glucose has the molecular formula C₆H₁₂O₆; dividing every subscript by 6 gives the empirical formula CH₂O.",
              "Different compounds can share an empirical formula. Benzene (C₆H₆) and acetylene (C₂H₂) both have the empirical formula CH. To find which compound you have, you also need its molar mass."
            ]
          },
          {
            heading: "Finding the empirical formula from percent composition",
            body: [
              "Percent composition tells the mass percent of each element. The trick is to imagine exactly 100 g of the compound, so each percent becomes grams."
            ],
            list: [
              "Step 1: Change percents to grams by assuming a 100-g sample.",
              "Step 2: Change grams to moles by dividing by each element's molar mass.",
              "Step 3: Divide every mole value by the smallest one.",
              "Step 4: If the results are not close to whole numbers (for example 1.5 or 1.33), multiply all of them by the same small number (2 or 3) to get whole numbers.",
              "Step 5: Write the ratios as subscripts."
            ]
          },
          {
            heading: "From empirical to molecular formula",
            body: [
              "The molecular formula is a whole-number multiple of the empirical formula. Find the empirical formula mass, then divide: n = molar mass of compound ÷ empirical formula mass. Multiply every subscript in the empirical formula by n."
            ]
          },
          {
            heading: "Theoretical, actual and percent yield",
            body: [
              "The theoretical yield is the greatest amount of product that stoichiometry predicts from the limiting reagent. The actual yield is what you really collect and weigh in the laboratory. It is usually smaller because some reactant does not react, side reactions make other products, or some product is lost when it is filtered, transferred or dried.",
              "Percent yield = (actual yield ÷ theoretical yield) × 100%. A percent yield above 100% means an error, such as a product that is still wet or impure."
            ]
          }
        ],
        examples: [
          {
            title: "Empirical and molecular formula of a sugar",
            problem: "A sugar is 40.0% C, 6.7% H and 53.3% O by mass, and its molar mass is 180 g/mol. Find its empirical and molecular formulas. (C = 12.01, H = 1.008, O = 16.00 g/mol)",
            steps: [
              "Assume 100 g: 40.0 g C, 6.7 g H, 53.3 g O.",
              "Moles: C = 40.0 ÷ 12.01 = 3.33; H = 6.7 ÷ 1.008 = 6.65; O = 53.3 ÷ 16.00 = 3.33.",
              "Divide by the smallest (3.33): C = 1, H = 2.00, O = 1. Empirical formula: CH₂O.",
              "Empirical formula mass = 12.01 + 2(1.008) + 16.00 = 30.03 g/mol.",
              "n = 180 ÷ 30.03 = 6.0, so multiply every subscript by 6."
            ],
            answer: "Empirical formula CH₂O; molecular formula C₆H₁₂O₆."
          },
          {
            title: "Percent yield of quicklime",
            problem: "Heating 50.0 g of limestone, CaCO₃, gives CaO and CO₂: CaCO₃ → CaO + CO₂. A student collects 25.2 g of CaO. What is the percent yield? (CaCO₃ = 100.09 g/mol, CaO = 56.08 g/mol)",
            steps: [
              "Moles of CaCO₃ = 50.0 ÷ 100.09 = 0.4996 mol.",
              "The mole ratio CaCO₃ : CaO is 1 : 1, so 0.4996 mol CaO can form.",
              "Theoretical yield = 0.4996 × 56.08 = 28.0 g CaO.",
              "Percent yield = (25.2 ÷ 28.0) × 100% = 90.0%."
            ],
            answer: "The percent yield is about 90.0%."
          }
        ],
        terms: [
          ["empirical formula", "The simplest whole-number ratio of atoms in a compound."],
          ["molecular formula", "The actual number of each kind of atom in one molecule."],
          ["percent composition", "The percent by mass of each element in a compound."],
          ["theoretical yield", "The largest amount of product that can form, calculated from the limiting reagent."],
          ["actual yield", "The amount of product actually obtained in an experiment."],
          ["percent yield", "Actual yield divided by theoretical yield, times 100%."]
        ],
        points: [
          "Assume 100 g so that percents become grams, then change to moles and divide by the smallest.",
          "Molecular formula = empirical formula × n, where n = molar mass ÷ empirical formula mass.",
          "Theoretical yield comes from the limiting reagent; actual yield is measured.",
          "Percent yield = actual ÷ theoretical × 100%, and it should not go above 100%."
        ]
      },
      {
        title: "Organic Compounds: Functional Groups and Polymers",
        summary: "Most compounds in living things, fuels, medicines and plastics are built on carbon. This lesson explains why carbon forms so many compounds, how hydrocarbons are named and grouped, what functional groups are, and how small molecules join to form polymers.",
        sections: [
          {
            heading: "Why carbon is special",
            body: [
              "Organic chemistry is the study of carbon compounds (except a few simple ones such as CO₂ and carbonates). A carbon atom has 4 valence electrons, so it forms 4 covalent bonds. Carbon atoms can bond to each other to form long chains, branches and rings, and they can form single, double or triple bonds. This is why millions of organic compounds exist.",
              "Isomers are compounds with the same molecular formula but different structures. Butane and isobutane are both C₄H₁₀, but one is a straight chain and the other is branched, so they have different properties."
            ]
          },
          {
            heading: "Hydrocarbons",
            body: [
              "Hydrocarbons contain only carbon and hydrogen. They are the main parts of LPG, gasoline and kerosene. Names use a prefix for the number of carbons: meth- (1), eth- (2), prop- (3), but- (4), pent- (5), hex- (6), hept- (7), oct- (8)."
            ],
            list: [
              "Alkanes: only single bonds; general formula CₙH₂ₙ₊₂; names end in -ane (methane CH₄, propane C₃H₈).",
              "Alkenes: at least one C=C double bond; CₙH₂ₙ for one double bond; names end in -ene (ethene C₂H₄).",
              "Alkynes: at least one C≡C triple bond; CₙH₂ₙ₋₂ for one triple bond; names end in -yne (ethyne C₂H₂, used in welding torches)."
            ]
          },
          {
            heading: "Functional groups",
            body: [
              "A functional group is a specific group of atoms that gives a compound its typical reactions and properties. Compounds with the same functional group behave alike."
            ],
            list: [
              "Hydroxyl, –OH: alcohols, such as ethanol in alcoholic drinks and some rubbing alcohols.",
              "Carbonyl, C=O at the end of a chain (–CHO): aldehydes, such as formaldehyde. C=O in the middle of a chain: ketones, such as acetone in nail polish remover.",
              "Carboxyl, –COOH: carboxylic acids, such as acetic acid in vinegar (suka).",
              "Ester, –COO– between two carbon groups: esters, which give many fruits and perfumes their smell.",
              "Amino, –NH₂: amines; amino acids contain both an amino group and a carboxyl group.",
              "Ether, C–O–C: ethers, such as diethyl ether, once used as an anesthetic."
            ]
          },
          {
            heading: "Polymers",
            body: [
              "A polymer is a very large molecule made of many repeating small units called monomers. In addition polymerization, monomers with a C=C double bond open the double bond and link up with no other product; ethene becomes polyethylene (plastic bags), and vinyl chloride becomes PVC (water pipes). In condensation polymerization, each link releases a small molecule, usually water; nylon and polyester (PET bottles) are made this way.",
              "Natural polymers include starch and cellulose (from glucose), proteins (from amino acids), DNA (from nucleotides) and natural rubber. Many synthetic plastics are not biodegradable, so they pile up in landfills, rivers and seas; reducing, reusing and properly recycling plastics helps."
            ]
          }
        ],
        examples: [
          {
            title: "Formula of an alkane",
            problem: "Octane is an alkane with 8 carbon atoms, found in gasoline. Write its molecular formula and find its molar mass. (C = 12.01, H = 1.008 g/mol)",
            steps: [
              "Alkanes follow CₙH₂ₙ₊₂ with n = 8.",
              "Hydrogens = 2(8) + 2 = 18, so the formula is C₈H₁₈.",
              "Molar mass = 8(12.01) + 18(1.008) = 96.08 + 18.14 = 114.22 g/mol."
            ],
            answer: "C₈H₁₈, molar mass about 114.2 g/mol."
          },
          {
            title: "Naming the functional group",
            problem: "Identify the functional group and the family of each: (a) CH₃CH₂OH, (b) CH₃COOH, (c) CH₃COCH₃.",
            steps: [
              "(a) –OH attached to a carbon chain is a hydroxyl group, so this is an alcohol (ethanol).",
              "(b) –COOH is a carboxyl group, so this is a carboxylic acid (acetic acid).",
              "(c) The C=O is between two carbons in the middle of the chain, so it is a carbonyl group in a ketone (acetone)."
            ],
            answer: "(a) hydroxyl, alcohol; (b) carboxyl, carboxylic acid; (c) carbonyl, ketone."
          }
        ],
        terms: [
          ["hydrocarbon", "A compound made only of carbon and hydrogen."],
          ["isomers", "Compounds with the same molecular formula but different structures."],
          ["functional group", "A group of atoms that gives an organic compound its typical properties and reactions."],
          ["monomer", "A small molecule that joins with others to form a polymer."],
          ["addition polymerization", "Joining monomers with double bonds into a polymer with no other product formed."],
          ["condensation polymerization", "Joining monomers into a polymer while releasing a small molecule such as water."]
        ],
        points: [
          "Carbon forms 4 bonds and makes chains, branches and rings, so organic compounds are many.",
          "Alkanes CₙH₂ₙ₊₂, alkenes CₙH₂ₙ, alkynes CₙH₂ₙ₋₂.",
          "Functional groups (hydroxyl, carbonyl, carboxyl, ester, amino, ether) decide a compound's family.",
          "Addition polymers form with no by-product; condensation polymers release water or another small molecule."
        ]
      }
    ],
    questions: [
      ["What is the empirical formula of hydrogen peroxide, H₂O₂?", "HO", "H₂O", "H₂O₂", "HO₂", 0, "Dividing both subscripts by 2 gives the simplest ratio, HO."],
      ["A compound has the empirical formula CH and a molar mass of 78 g/mol. What is its molecular formula? (CH ≈ 13 g/mol)", "C₆H₆", "C₂H₂", "C₃H₃", "C₈H₈", 0, "n = 78 ÷ 13 = 6, so the formula is C₆H₆."],
      ["The theoretical yield of a reaction is 40.0 g and the actual yield is 34.0 g. What is the percent yield?", "85.0%", "117.6%", "74.0%", "6.0%", 0, "Percent yield = (34.0 ÷ 40.0) × 100% = 85.0%."],
      ["When finding an empirical formula, why do we assume a 100-g sample?", "So each mass percent becomes a mass in grams", "Because every compound has a molar mass of 100 g/mol", "So the moles of each element become equal", "Because the actual yield is always 100 g", 0, "With 100 g, 40% becomes 40 g, which is easy to change to moles."],
      ["What is the formula of the alkane with 5 carbon atoms?", "C₅H₁₂", "C₅H₁₀", "C₅H₈", "C₅H₁₄", 1, "Alkanes are CₙH₂ₙ₊₂: 2(5) + 2 = 12 hydrogens."],
      ["Vinegar contains acetic acid. Which functional group makes it an acid?", "Carboxyl, –COOH", "Hydroxyl, –OH", "Amino, –NH₂", "Ether, C–O–C", 1, "Carboxylic acids contain the carboxyl group, –COOH."],
      ["Ethene molecules join into polyethylene with no other product. What kind of polymerization is this?", "Addition polymerization", "Condensation polymerization", "Hydrolysis", "Fermentation", 1, "Monomers with C=C bonds that link without releasing a small molecule form addition polymers."],
      ["Butane and isobutane both have the formula C₄H₁₀ but different structures. They are called what?", "Isomers", "Polymers", "Isotopes", "Monomers", 1, "Isomers share a molecular formula but differ in structure."]
    ],
    spot: [
      ["Percent by mass of each element, ‘simplest ratio’, empirical or molecular formula, or actual versus theoretical yield", 0, "This is empirical formulas and percent yield. The earlier stoichiometry lesson goes from formula to percent; this one goes backward from percents to a formula. Start by assuming 100 g."],
      ["Alkane, alkene, alkyne, -ane/-ene/-yne names, –OH, –COOH, C=O, ester, amine, isomer, plastic or polymer", 1, "This is organic compounds. Count the carbons for the prefix, check the bond type for the ending, then look for a functional group."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Solids, Phase Changes and Phase Diagrams",
        summary: "Matter changes between solid, liquid and gas when heat is added or removed. This lesson describes kinds of solids, calculates the heat needed for heating and phase changes, and shows how to read a phase diagram.",
        sections: [
          {
            heading: "Crystalline and amorphous solids",
            body: [
              "In a crystalline solid, particles are arranged in a regular, repeating pattern; the smallest repeating unit is the unit cell. Crystalline solids have a sharp melting point. Table salt, sugar, ice and diamond are crystalline. In an amorphous solid, particles have no long-range order, so the solid softens over a range of temperatures instead of melting at one point. Glass, rubber and most plastics are amorphous."
            ],
            list: [
              "Ionic solids: ions held by ionic bonds; high melting point, brittle, conduct electricity when melted or dissolved (NaCl).",
              "Molecular solids: molecules held by intermolecular forces; low melting point, soft (ice, sugar).",
              "Covalent network solids: atoms joined by a network of covalent bonds; very hard, very high melting point (diamond, quartz).",
              "Metallic solids: metal ions in a ‘sea’ of moving electrons; conduct heat and electricity, can be hammered into shape (copper, iron)."
            ]
          },
          {
            heading: "Phase changes and heating curves",
            body: [
              "Melting (solid to liquid), vaporization (liquid to gas) and sublimation (solid directly to gas) absorb heat. Freezing, condensation and deposition (gas directly to solid) release heat.",
              "A heating curve plots temperature against heat added. On the sloped parts, one phase is warming, and q = mcΔT, where c is the specific heat. On the flat parts, the phase is changing and the temperature stays constant, because the heat goes into breaking intermolecular attractions; then q = m × (heat of fusion) or q = m × (heat of vaporization).",
              "For water: c of ice ≈ 2.09 J/(g·°C), c of liquid water ≈ 4.18 J/(g·°C), heat of fusion ≈ 334 J/g and heat of vaporization ≈ 2,260 J/g. The large heat of vaporization explains why sweating cools the body so well."
            ]
          },
          {
            heading: "Reading a phase diagram",
            body: [
              "A phase diagram shows which phase a substance is in at each combination of pressure (vertical axis) and temperature (horizontal axis). Each region is one phase; along a line, two phases exist together in equilibrium."
            ],
            list: [
              "Triple point: the one pressure and temperature at which solid, liquid and gas all exist together. For water it is 0.01 °C and about 0.006 atm.",
              "Critical point: the end of the liquid–gas line; above it, liquid and gas can no longer be told apart (a supercritical fluid). For water it is about 374 °C and 218 atm.",
              "Normal melting and boiling points are read where a horizontal line at 1 atm crosses the boundary lines."
            ]
          },
          {
            heading: "Water and carbon dioxide compared",
            body: [
              "The solid–liquid line of water slopes slightly backward (to the left) as pressure rises, because ice is less dense than liquid water; pressing on ice can melt it. Most substances, including CO₂, have a line that slopes forward.",
              "The triple point of CO₂ is about −56.6 °C and 5.1 atm, which is above 1 atm. So at normal air pressure CO₂ cannot be a liquid: dry ice sublimes directly into gas at about −78.5 °C."
            ]
          }
        ],
        examples: [
          {
            title: "Heat to melt and warm ice",
            problem: "How much heat is needed to change 50.0 g of ice at 0 °C into water at 25.0 °C? (heat of fusion = 334 J/g, c of water = 4.18 J/(g·°C))",
            steps: [
              "Melting at 0 °C (flat part): q₁ = 50.0 × 334 = 16,700 J.",
              "Warming the water from 0 °C to 25.0 °C: q₂ = 50.0 × 4.18 × 25.0 = 5,225 J.",
              "Total q = 16,700 + 5,225 = 21,925 J ≈ 21.9 kJ."
            ],
            answer: "About 21.9 kJ of heat is needed."
          },
          {
            title: "Why dry ice ‘smokes’",
            problem: "Use the phase diagram data of CO₂ (triple point −56.6 °C, 5.1 atm) to explain what happens to a block of dry ice left on a table at 1 atm.",
            steps: [
              "At 1 atm we are below the triple-point pressure of 5.1 atm.",
              "Below the triple-point pressure, there is no liquid region; only solid and gas regions exist.",
              "As the dry ice warms past about −78.5 °C at 1 atm, it crosses the solid–gas line.",
              "So it sublimes directly into CO₂ gas, which chills the moist air and forms a white fog."
            ],
            answer: "At 1 atm, dry ice sublimes straight into gas without melting, because 1 atm is below CO₂'s triple-point pressure."
          }
        ],
        terms: [
          ["crystalline solid", "A solid whose particles are arranged in a regular repeating pattern."],
          ["amorphous solid", "A solid whose particles have no long-range order, such as glass."],
          ["sublimation", "A change directly from solid to gas."],
          ["heat of fusion", "The heat needed to melt a unit mass of a solid at its melting point."],
          ["triple point", "The pressure and temperature at which solid, liquid and gas exist together."],
          ["critical point", "The point above which liquid and gas can no longer be distinguished."]
        ],
        points: [
          "Crystalline solids melt sharply; amorphous solids soften over a range.",
          "On a heating curve, use q = mcΔT on slopes and q = m × heat of fusion or vaporization on flat parts.",
          "Temperature stays constant during a phase change.",
          "On a phase diagram, regions are phases, lines are two-phase equilibria, and the triple point has all three."
        ]
      },
      {
        title: "Chemical Thermodynamics: Entropy, Gibbs Free Energy and Spontaneity",
        summary: "Why do some changes happen on their own while others do not? This lesson explains spontaneous processes, entropy and the second law of thermodynamics, and how Gibbs free energy predicts the direction of a reaction.",
        sections: [
          {
            heading: "Spontaneous processes",
            body: [
              "A spontaneous process happens on its own once it starts, without continuous outside help. Iron rusting, ice melting on a warm day and sugar dissolving in coffee are spontaneous. The reverse processes (rust turning back into iron, water freezing on a warm day) are nonspontaneous.",
              "Spontaneous does not mean fast. Diamond turning into graphite is spontaneous at room conditions but so slow that it is never noticed. Thermodynamics tells whether a change can happen; kinetics tells how fast."
            ]
          },
          {
            heading: "Entropy and the laws of thermodynamics",
            body: [
              "Entropy (S) measures how spread out or dispersed energy and matter are; it is often described as disorder. Its unit is J/K. The change is ΔS = S(final) − S(initial)."
            ],
            list: [
              "Entropy increases when a solid melts or a liquid evaporates (S of gas > liquid > solid).",
              "Entropy increases when a reaction makes more moles of gas than it uses.",
              "Entropy usually increases when a solid dissolves and when a substance is heated.",
              "Second law: in any spontaneous process, the total entropy of the universe (system plus surroundings) increases.",
              "Third law: the entropy of a perfect crystal at absolute zero (0 K) is zero."
            ]
          },
          {
            heading: "Gibbs free energy",
            body: [
              "Checking the whole universe is hard, so chemists use a property of the system alone: Gibbs free energy, G. At constant temperature and pressure, ΔG = ΔH − TΔS, where T is in kelvins. Watch the units: ΔH is usually in kJ and ΔS in J/K, so change one before combining.",
              "If ΔG < 0, the process is spontaneous. If ΔG > 0, it is nonspontaneous (the reverse is spontaneous). If ΔG = 0, the system is at equilibrium. Setting ΔG = 0 gives the temperature where spontaneity switches: T = ΔH ÷ ΔS."
            ]
          },
          {
            heading: "The four sign cases",
            list: [
              "ΔH negative, ΔS positive: ΔG is always negative; spontaneous at all temperatures.",
              "ΔH positive, ΔS negative: ΔG is always positive; never spontaneous.",
              "ΔH negative, ΔS negative: spontaneous only at low temperatures.",
              "ΔH positive, ΔS positive: spontaneous only at high temperatures."
            ]
          }
        ],
        examples: [
          {
            title: "Melting ice",
            problem: "For melting ice, ΔH = +6.01 kJ/mol and ΔS = +22.0 J/(mol·K). Find ΔG at 25 °C (298 K) and at −10 °C (263 K), and the temperature at which ice and water are at equilibrium.",
            steps: [
              "Change ΔH to joules: +6,010 J/mol.",
              "At 298 K: ΔG = 6,010 − 298(22.0) = 6,010 − 6,556 = −546 J/mol. Negative, so ice melts on its own.",
              "At 263 K: ΔG = 6,010 − 263(22.0) = 6,010 − 5,786 = +224 J/mol. Positive, so ice does not melt.",
              "Equilibrium: T = ΔH ÷ ΔS = 6,010 ÷ 22.0 = 273 K, which is 0 °C."
            ],
            answer: "ΔG = −546 J/mol at 298 K (spontaneous), +224 J/mol at 263 K (nonspontaneous); equilibrium at about 273 K (0 °C)."
          },
          {
            title: "Making quicklime",
            problem: "For CaCO₃(s) → CaO(s) + CO₂(g), use ΔH = +178 kJ and ΔS = +161 J/K. Is the reaction spontaneous at 25 °C? Above what temperature does it become spontaneous?",
            steps: [
              "Both ΔH and ΔS are positive, so the reaction is spontaneous only at high temperature.",
              "At 298 K: ΔG = 178,000 − 298(161) = 178,000 − 47,978 = +130,022 J ≈ +130 kJ. Positive, so not spontaneous.",
              "Switching temperature: T = 178,000 ÷ 161 = 1,106 K.",
              "1,106 − 273 = about 833 °C."
            ],
            answer: "Not spontaneous at 25 °C (ΔG ≈ +130 kJ); spontaneous above about 1,106 K (about 833 °C), which is why lime kilns are very hot."
          }
        ],
        terms: [
          ["spontaneous process", "A change that happens on its own without continuous outside help."],
          ["entropy", "A measure of how dispersed energy and matter are; often called disorder."],
          ["second law of thermodynamics", "In a spontaneous process, the entropy of the universe increases."],
          ["Gibbs free energy", "G = H − TS; its change, ΔG, tells whether a process is spontaneous."],
          ["third law of thermodynamics", "A perfect crystal at 0 K has zero entropy."]
        ],
        points: [
          "Spontaneous means it can happen on its own, not that it is fast.",
          "Entropy rises from solid to liquid to gas and when more moles of gas form.",
          "ΔG = ΔH − TΔS with T in kelvins; ΔG < 0 means spontaneous.",
          "When ΔH and ΔS have the same sign, temperature decides; the switch happens at T = ΔH ÷ ΔS."
        ]
      }
    ],
    questions: [
      ["Which of these is an amorphous solid?", "Glass", "Table salt", "Diamond", "Ice", 0, "Glass has no long-range order, so it softens over a range of temperatures instead of melting sharply."],
      ["How much heat is needed to boil away 10.0 g of water at 100 °C? (heat of vaporization = 2,260 J/g)", "22,600 J", "2,260 J", "41.8 J", "3,340 J", 0, "q = m × heat of vaporization = 10.0 × 2,260 = 22,600 J."],
      ["On a heating curve, why does temperature stay constant while water boils?", "The heat is used to overcome intermolecular attractions", "The water stops absorbing heat", "The specific heat of water becomes zero", "The pressure drops to the triple point", 0, "During a phase change, added energy separates the particles instead of raising their kinetic energy."],
      ["Why does dry ice sublime instead of melting at 1 atm?", "Its triple-point pressure is above 1 atm", "Its critical point is below room temperature", "It is an amorphous solid", "Its solid–liquid line slopes backward", 0, "CO₂'s triple point is at 5.1 atm, so no liquid phase exists at 1 atm."],
      ["Which change has a NEGATIVE ΔS?", "Water vapor condensing into liquid", "Ice melting", "Salt dissolving in water", "CaCO₃ breaking down into CaO and CO₂ gas", 1, "Gas to liquid makes particles less spread out, so entropy decreases."],
      ["A reaction has ΔH = −50 kJ and ΔS = +100 J/K. When is it spontaneous?", "At all temperatures", "Only at high temperatures", "Only at low temperatures", "Never", 1, "With ΔH negative and ΔS positive, ΔG = ΔH − TΔS is always negative."],
      ["A reaction has ΔH = +40.0 kJ and ΔS = +125 J/K. Above what temperature is it spontaneous?", "320 K", "3.1 K", "5,000 K", "0.32 K", 1, "T = ΔH ÷ ΔS = 40,000 J ÷ 125 J/K = 320 K."],
      ["What does a value of ΔG = 0 mean?", "The system is at equilibrium", "The reaction is very fast", "The reaction releases heat", "Entropy is zero", 1, "When ΔG = 0, neither direction is favored, so the system is at equilibrium."]
    ],
    spot: [
      ["Crystalline, amorphous, unit cell, heating curve, heat of fusion or vaporization, triple point, critical point or dry ice", 0, "This is solids and phase diagrams. The earlier intermolecular forces lesson explains why liquids behave as they do; here, read a curve or diagram, or add the heat for each step."],
      ["Spontaneous, entropy, ΔS, ΔG, ‘second law’, or ΔG = ΔH − TΔS", 1, "This is chemical thermodynamics, not thermochemistry. Thermochemistry (ΔH alone) measures heat; here, combine ΔH and ΔS, change kJ to J, and use T in kelvins."]
    ]
  }
});

/* ---------- General Physics ---------- */
extendSubject("genphys", {
  11: {
    lessons: [
      {
        title: "Periodic Motion: Simple Harmonic Motion, Pendulums and Mechanical Waves",
        summary: "A swinging duyan, a bouncing spring and a vibrating guitar string all repeat their motion. This lesson explains simple harmonic motion, the period of springs and pendulums, and how vibrations travel as mechanical waves.",
        sections: [
          {
            heading: "Describing periodic motion",
            body: [
              "Periodic motion repeats itself in equal time intervals. The period (T) is the time for one complete cycle, in seconds. The frequency (f) is the number of cycles per second, in hertz (Hz), and f = 1 ÷ T. The amplitude (A) is the largest distance from the equilibrium (rest) position.",
              "Simple harmonic motion (SHM) is periodic motion caused by a restoring force that is proportional to the displacement and points back toward equilibrium. For a spring this is Hooke's law: F = −kx, where k is the spring constant in N/m and x is the displacement. The minus sign shows that the force is opposite to the displacement."
            ]
          },
          {
            heading: "Mass on a spring and simple pendulum",
            body: [
              "For a mass m on a spring, T = 2π√(m ÷ k). A heavier mass swings more slowly; a stiffer spring swings faster. The period does not depend on the amplitude.",
              "For a simple pendulum (a small mass on a light string of length L) swinging through small angles, T = 2π√(L ÷ g), where g = 9.8 m/s². The period depends only on length and gravity, not on the mass of the bob or the size of a small swing. To double the period, you must make the string four times longer.",
              "In SHM, energy changes back and forth between kinetic and potential energy. Speed is greatest at the equilibrium position, and the object stops for an instant at each end, where the potential energy is greatest. The total mechanical energy stays the same if friction is ignored."
            ]
          },
          {
            heading: "Mechanical waves",
            body: [
              "A mechanical wave is a disturbance that travels through a medium (such as water, air or a rope), carrying energy from place to place without carrying the medium along with it. A leaf on a pond bobs up and down as ripples pass but does not travel with them."
            ],
            list: [
              "Transverse wave: particles move at right angles to the direction of the wave, as in a shaken rope. It has crests and troughs.",
              "Longitudinal wave: particles move back and forth along the direction of the wave, as in sound. It has compressions and rarefactions.",
              "Wavelength (λ): the distance between two neighboring crests or compressions.",
              "Wave speed: v = fλ. Sound travels at about 343 m/s in air at 20 °C, and faster in water and solids."
            ]
          }
        ],
        examples: [
          {
            title: "Period of a spring and a pendulum",
            problem: "(a) A 0.50-kg mass hangs on a spring with k = 200 N/m. Find its period and frequency. (b) Find the period of a pendulum 1.00 m long. (g = 9.8 m/s²)",
            steps: [
              "(a) T = 2π√(m ÷ k) = 2π√(0.50 ÷ 200) = 2π√0.0025 = 2π(0.050) = 0.314 s.",
              "f = 1 ÷ T = 1 ÷ 0.314 = 3.18 Hz.",
              "(b) T = 2π√(L ÷ g) = 2π√(1.00 ÷ 9.8) = 2π(0.319) = 2.01 s."
            ],
            answer: "(a) T ≈ 0.314 s and f ≈ 3.18 Hz; (b) T ≈ 2.01 s."
          },
          {
            title: "Wavelength of a musical note",
            problem: "A guitar note has a frequency of 440 Hz. The sound travels through air at 343 m/s. What is its wavelength?",
            steps: [
              "Use v = fλ, so λ = v ÷ f.",
              "λ = 343 ÷ 440 = 0.780 m."
            ],
            answer: "The wavelength is about 0.78 m."
          }
        ],
        terms: [
          ["period", "The time for one complete cycle of a repeating motion."],
          ["frequency", "The number of cycles per second, measured in hertz (Hz)."],
          ["amplitude", "The largest displacement from the equilibrium position."],
          ["simple harmonic motion", "Back-and-forth motion caused by a restoring force proportional to displacement."],
          ["transverse wave", "A wave in which particles move at right angles to the wave's direction."],
          ["longitudinal wave", "A wave in which particles move parallel to the wave's direction, such as sound."]
        ],
        points: [
          "f = 1 ÷ T; Hooke's law F = −kx gives SHM.",
          "Spring: T = 2π√(m ÷ k). Pendulum: T = 2π√(L ÷ g), independent of the bob's mass.",
          "In SHM speed is greatest at equilibrium and zero at the ends.",
          "Waves carry energy, not matter; v = fλ."
        ]
      },
      {
        title: "Fluid Mechanics: Density, Pressure, Buoyancy and Bernoulli's Principle",
        summary: "Liquids and gases are fluids because they flow. This lesson explains density and pressure, how pressure grows with depth, why hydraulic jacks multiply force, why things float, and how moving fluids behave.",
        sections: [
          {
            heading: "Density and pressure",
            body: [
              "Density is mass per unit volume: ρ = m ÷ V, in kg/m³. Fresh water has a density of about 1,000 kg/m³; seawater is about 1,025 kg/m³.",
              "Pressure is force per unit area: P = F ÷ A, measured in pascals (1 Pa = 1 N/m²). A sharp knife cuts better than a dull one because the same force acts on a smaller area. The air above us presses with atmospheric pressure, about 101,325 Pa (1 atm) at sea level."
            ]
          },
          {
            heading: "Pressure in a liquid and Pascal's principle",
            body: [
              "In a liquid at rest, pressure increases with depth because of the weight of the liquid above: the extra (gauge) pressure is P = ρgh, where h is the depth. The absolute pressure is atmospheric pressure plus ρgh. This is why divers feel pressure on their ears and why dams are thicker at the bottom.",
              "Pascal's principle: pressure applied to an enclosed fluid is passed on equally to every part of the fluid. In a hydraulic jack or a car's brakes, a small force on a small piston creates a pressure that pushes on a large piston: F₁ ÷ A₁ = F₂ ÷ A₂. The output force is larger by the ratio of the areas, but the small piston must move a longer distance."
            ]
          },
          {
            heading: "Buoyancy and Archimedes' principle",
            body: [
              "A fluid pushes up on any object in it with a buoyant force. Archimedes' principle: the buoyant force equals the weight of the fluid the object displaces, F_b = ρ(fluid) × g × V(displaced).",
              "An object floats if it is less dense than the fluid, and sinks if it is denser. A steel ship floats because its hollow shape displaces a large volume of water, so its average density is less than that of water."
            ]
          },
          {
            heading: "Fluids in motion",
            body: [
              "Continuity equation: for a fluid that cannot be compressed, the same volume passes every point each second, so A₁v₁ = A₂v₂. When the pipe narrows, the fluid speeds up; this is why water shoots farther when you pinch a garden hose.",
              "Bernoulli's principle: along a streamline, P + ½ρv² + ρgh is constant. Where a fluid moves faster, its pressure is lower. Air moving faster over the curved top of an airplane wing has lower pressure than the air below, which helps produce lift. The same idea explains why a strong wind passing over a roof can lift it."
            ]
          }
        ],
        examples: [
          {
            title: "Pressure under water",
            problem: "A diver swims 10.0 m below the surface of a freshwater lake. Find the gauge pressure and the absolute pressure. (ρ = 1,000 kg/m³, g = 9.8 m/s², atmospheric pressure = 101,325 Pa)",
            steps: [
              "Gauge pressure: P = ρgh = 1,000 × 9.8 × 10.0 = 98,000 Pa.",
              "Absolute pressure = 101,325 + 98,000 = 199,325 Pa.",
              "In atmospheres: 199,325 ÷ 101,325 ≈ 1.97 atm, almost twice the pressure at the surface."
            ],
            answer: "Gauge pressure 98,000 Pa; absolute pressure about 199,000 Pa (about 1.97 atm)."
          },
          {
            title: "Hydraulic jack and buoyant force",
            problem: "(a) A hydraulic jack has a small piston of area 0.0010 m² and a large piston of area 0.050 m². What force on the small piston lifts a 12,000-N car? (b) What buoyant force acts on a 0.0020-m³ block fully under water?",
            steps: [
              "(a) Pascal's principle: F₁ ÷ A₁ = F₂ ÷ A₂, so F₁ = F₂ × A₁ ÷ A₂.",
              "F₁ = 12,000 × 0.0010 ÷ 0.050 = 240 N.",
              "(b) F_b = ρgV = 1,000 × 9.8 × 0.0020 = 19.6 N."
            ],
            answer: "(a) 240 N; (b) 19.6 N."
          }
        ],
        terms: [
          ["density", "Mass per unit volume of a substance."],
          ["pressure", "Force per unit area, measured in pascals."],
          ["Pascal's principle", "Pressure applied to an enclosed fluid is transmitted equally throughout it."],
          ["buoyant force", "The upward push of a fluid on an object in it."],
          ["Archimedes' principle", "The buoyant force equals the weight of the fluid displaced."],
          ["Bernoulli's principle", "In a moving fluid, faster flow goes with lower pressure."]
        ],
        points: [
          "ρ = m ÷ V and P = F ÷ A.",
          "Pressure in a liquid grows with depth: P = ρgh (add atmospheric pressure for absolute pressure).",
          "Hydraulics: F₁ ÷ A₁ = F₂ ÷ A₂. Buoyancy: F_b = ρgV(displaced).",
          "Continuity A₁v₁ = A₂v₂; Bernoulli: faster fluid, lower pressure."
        ]
      }
    ],
    questions: [
      ["If the length of a pendulum is made four times longer, what happens to its period?", "It doubles", "It becomes four times longer", "It is halved", "It stays the same", 0, "T = 2π√(L ÷ g), so multiplying L by 4 multiplies T by √4 = 2."],
      ["What is the period of a 2.0-kg mass on a spring with k = 50 N/m?", "1.26 s", "0.25 s", "0.04 s", "6.28 s", 0, "T = 2π√(2.0 ÷ 50) = 2π(0.20) = 1.26 s."],
      ["A wave has a frequency of 5.0 Hz and a wavelength of 2.0 m. What is its speed?", "10 m/s", "2.5 m/s", "0.4 m/s", "7.0 m/s", 0, "v = fλ = 5.0 × 2.0 = 10 m/s."],
      ["Sound waves in air are which kind of wave?", "Longitudinal", "Transverse", "Electromagnetic", "Standing only", 0, "In sound, air particles move back and forth along the direction the wave travels."],
      ["What is the gauge pressure 5.0 m below the surface of fresh water? (ρ = 1,000 kg/m³, g = 9.8 m/s²)", "49,000 Pa", "4,900 Pa", "98,000 Pa", "150,325 Pa", 1, "P = ρgh = 1,000 × 9.8 × 5.0 = 49,000 Pa."],
      ["A 0.00050-m³ stone is fully under water. What buoyant force acts on it?", "4.9 N", "0.49 N", "49 N", "9.8 N", 1, "F_b = ρgV = 1,000 × 9.8 × 0.00050 = 4.9 N."],
      ["Water flows from a wide pipe into a pipe with half the cross-sectional area. What happens to its speed?", "It doubles", "It is halved", "It stays the same", "It becomes four times greater", 1, "By continuity, A₁v₁ = A₂v₂; halving the area doubles the speed."],
      ["Which principle explains how a small force on a hydraulic jack lifts a heavy car?", "Pascal's principle", "Archimedes' principle", "Hooke's law", "The law of superposition", 1, "Pressure in an enclosed fluid is passed on equally, so a large piston gets a larger force."]
    ],
    spot: [
      ["Spring constant, Hooke's law, pendulum, period, frequency, amplitude, wavelength or v = fλ", 0, "This is periodic motion. The earlier work–energy lesson treats one-time motion; here the motion repeats. Pick T = 2π√(m ÷ k) for springs or T = 2π√(L ÷ g) for pendulums."],
      ["Density, pascals, depth under water, hydraulic jack, floating or sinking, buoyant force, pipe or hose, Bernoulli", 1, "This is fluid mechanics. Decide if the fluid is at rest (ρgh, Pascal, Archimedes) or moving (continuity, Bernoulli)."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Capacitance, Dielectrics and Capacitor Combinations",
        summary: "Capacitors store electric charge and energy for a short time and release it when needed, as in a camera flash or a defibrillator. This lesson explains capacitance, parallel-plate capacitors, dielectrics, combining capacitors and the energy they store.",
        sections: [
          {
            heading: "What a capacitor is",
            body: [
              "A capacitor is two conductors (usually metal plates) separated by an insulator. When it is connected to a battery, electrons are pulled from one plate and pushed onto the other, so one plate gets charge +Q and the other −Q. The battery stops pushing when the potential difference across the plates equals the battery's voltage.",
              "Capacitance is the amount of charge stored per volt: C = Q ÷ V. Its unit is the farad (F), equal to 1 coulomb per volt. One farad is very large, so real capacitors are usually rated in microfarads (1 µF = 10⁻⁶ F), nanofarads (10⁻⁹ F) or picofarads (10⁻¹² F)."
            ]
          },
          {
            heading: "Parallel-plate capacitors and dielectrics",
            body: [
              "For two flat plates of area A separated by a small distance d with vacuum (or air) between them, C = ε₀A ÷ d, where ε₀ = 8.85 × 10⁻¹² F/m is the permittivity of free space. Larger plates hold more charge; plates closer together give more capacitance.",
              "A dielectric is an insulating material, such as paper, plastic, glass or ceramic, placed between the plates. Its molecules become polarized and partly cancel the electric field inside, so the capacitor can hold more charge at the same voltage: C = κε₀A ÷ d, where κ (kappa) is the dielectric constant (κ = 1 for vacuum, about 1 for air, larger for other materials).",
              "A dielectric also keeps the plates from touching and lets the capacitor withstand a higher voltage. If the field becomes too strong, however, the dielectric breaks down and conducts, and the capacitor is damaged."
            ]
          },
          {
            heading: "Capacitors in series and in parallel",
            list: [
              "Parallel (side by side, each across the same voltage): C_total = C₁ + C₂ + … . The total is larger than any one capacitor, and each capacitor's charge is Q = CV.",
              "Series (one after another in a single path): 1 ÷ C_total = 1 ÷ C₁ + 1 ÷ C₂ + … . The total is smaller than the smallest capacitor, and every capacitor carries the same charge.",
              "Notice that this is the opposite of resistors, which add directly in series."
            ]
          },
          {
            heading: "Energy stored in a capacitor",
            body: [
              "Charging a capacitor takes work, which is stored as energy in the electric field between the plates: U = ½QV = ½CV² = Q² ÷ (2C). A camera flash charges a capacitor slowly from small batteries and then dumps the energy into the bulb in a fraction of a second. Large capacitors can stay charged after a device is unplugged, so never touch the inside of a TV or power supply."
            ]
          }
        ],
        examples: [
          {
            title: "A parallel-plate capacitor",
            problem: "Two plates, each 0.010 m² in area, are 1.0 mm apart with air between them. Find the capacitance. Then find it with a dielectric of κ = 3.0 filling the gap.",
            steps: [
              "d = 1.0 mm = 0.0010 m.",
              "C = ε₀A ÷ d = (8.85 × 10⁻¹²)(0.010) ÷ 0.0010 = 8.85 × 10⁻¹¹ F = 88.5 pF.",
              "With the dielectric: C = κ × 88.5 pF = 3.0 × 88.5 = 265.5 pF ≈ 266 pF."
            ],
            answer: "About 88.5 pF with air and about 266 pF with the dielectric."
          },
          {
            title: "Series and parallel with a 12-V battery",
            problem: "A 2.0-µF and a 3.0-µF capacitor are connected to a 12-V battery. Find the total capacitance, charge and stored energy (a) in series and (b) in parallel.",
            steps: [
              "(a) Series: 1 ÷ C = 1 ÷ 2.0 + 1 ÷ 3.0 = 0.5 + 0.333 = 0.833, so C = 1.2 µF.",
              "Charge on each: Q = CV = 1.2 µF × 12 V = 14.4 µC. Energy: U = ½CV² = ½(1.2 × 10⁻⁶)(144) = 8.64 × 10⁻⁵ J.",
              "(b) Parallel: C = 2.0 + 3.0 = 5.0 µF. Charges: 2.0 × 12 = 24 µC and 3.0 × 12 = 36 µC (total 60 µC).",
              "Energy: U = ½(5.0 × 10⁻⁶)(144) = 3.6 × 10⁻⁴ J."
            ],
            answer: "Series: 1.2 µF, 14.4 µC, 8.64 × 10⁻⁵ J. Parallel: 5.0 µF, 60 µC in all, 3.6 × 10⁻⁴ J."
          }
        ],
        terms: [
          ["capacitor", "Two conductors separated by an insulator, used to store charge and energy."],
          ["capacitance", "Charge stored per volt, C = Q ÷ V, measured in farads."],
          ["farad", "The unit of capacitance, one coulomb per volt."],
          ["dielectric", "An insulating material between capacitor plates that increases capacitance."],
          ["dielectric constant", "The factor κ by which a dielectric multiplies the capacitance."],
          ["dielectric breakdown", "When the field is so strong that an insulator starts to conduct."]
        ],
        points: [
          "C = Q ÷ V; for parallel plates, C = κε₀A ÷ d.",
          "Bigger plates, a smaller gap or a dielectric with larger κ increase capacitance.",
          "Parallel capacitors add directly; series capacitors add as reciprocals.",
          "Stored energy U = ½CV²."
        ]
      },
      {
        title: "Electromagnetic Waves, Interference and Diffraction",
        summary: "Light, radio, microwaves and X-rays are all electromagnetic waves. This lesson explains how these waves are produced, the electromagnetic spectrum, and the wave behaviors of interference, diffraction and polarization that prove light is a wave.",
        sections: [
          {
            heading: "What electromagnetic waves are",
            body: [
              "In the 1860s James Clerk Maxwell showed that a changing electric field produces a magnetic field and a changing magnetic field produces an electric field. Together they can travel through space as an electromagnetic (EM) wave, even through a vacuum. Heinrich Hertz produced and detected radio waves in the late 1880s, confirming Maxwell's prediction.",
              "EM waves are produced by accelerating charges, such as electrons moving back and forth in an antenna. The electric and magnetic fields are at right angles to each other and to the direction of travel, so EM waves are transverse. In a vacuum all EM waves travel at c = 3.00 × 10⁸ m/s, and c = fλ."
            ]
          },
          {
            heading: "The electromagnetic spectrum",
            body: [
              "From longest wavelength (lowest frequency and energy) to shortest wavelength (highest frequency and energy):"
            ],
            list: [
              "Radio waves: AM and FM radio, TV and cellphone signals.",
              "Microwaves: microwave ovens, Wi-Fi and satellite links.",
              "Infrared: heat from warm objects, TV remote controls.",
              "Visible light: about 700 nm (red) down to about 400 nm (violet).",
              "Ultraviolet: causes sunburn; used to sterilize water.",
              "X-rays: medical imaging of bones.",
              "Gamma rays: from radioactive nuclei; used to treat cancer."
            ]
          },
          {
            heading: "Interference",
            body: [
              "When two waves overlap, their displacements add (the superposition principle). If crests meet crests, the waves add up to a bigger wave: constructive interference. If crests meet troughs, they cancel: destructive interference.",
              "In 1801 Thomas Young passed light through two narrow slits and saw a pattern of bright and dark bands (fringes) on a screen, which only waves can make. Bright fringes appear where d sin θ = mλ (m = 0, 1, 2, …), with d the distance between slits. For small angles, the distance between neighboring bright fringes is Δy = λL ÷ d, where L is the distance to the screen. The colors of soap bubbles and of oil films on a wet road come from interference of light reflected from the two surfaces of a thin film."
            ]
          },
          {
            heading: "Diffraction and polarization",
            body: [
              "Diffraction is the bending and spreading of waves around obstacles or through openings. It is strongest when the opening is about the size of the wavelength. That is why you can hear someone around a corner (sound waves are about a meter long) but cannot see them (light waves are less than a millionth of a meter). For a single slit of width a, dark bands appear where a sin θ = mλ (m = 1, 2, 3, …).",
              "Polarization limits the vibrations of a wave to one direction. Only transverse waves can be polarized, so polarization shows that light is transverse. Polarized sunglasses block glare reflected from water and roads."
            ]
          }
        ],
        examples: [
          {
            title: "Wavelength of an FM station",
            problem: "An FM radio station broadcasts at 100.3 MHz. What is the wavelength of its waves?",
            steps: [
              "f = 100.3 MHz = 100.3 × 10⁶ Hz.",
              "λ = c ÷ f = (3.00 × 10⁸) ÷ (1.003 × 10⁸) = 2.99 m."
            ],
            answer: "The wavelength is about 2.99 m, roughly 3 meters."
          },
          {
            title: "Spacing of double-slit fringes",
            problem: "Orange light of wavelength 600 nm passes through two slits 0.20 mm apart. The screen is 2.0 m away. How far apart are the bright fringes?",
            steps: [
              "Convert: λ = 600 nm = 6.00 × 10⁻⁷ m; d = 0.20 mm = 2.0 × 10⁻⁴ m.",
              "Δy = λL ÷ d = (6.00 × 10⁻⁷)(2.0) ÷ (2.0 × 10⁻⁴).",
              "Δy = 1.2 × 10⁻⁶ ÷ 2.0 × 10⁻⁴ = 6.0 × 10⁻³ m."
            ],
            answer: "The bright fringes are 6.0 mm apart."
          }
        ],
        terms: [
          ["electromagnetic wave", "A transverse wave of changing electric and magnetic fields that can travel through a vacuum."],
          ["electromagnetic spectrum", "The full range of EM waves arranged by wavelength or frequency."],
          ["constructive interference", "Overlapping waves adding up to a larger wave."],
          ["destructive interference", "Overlapping waves cancelling each other."],
          ["diffraction", "The bending and spreading of waves around obstacles or through openings."],
          ["polarization", "Limiting the vibrations of a transverse wave to one direction."]
        ],
        points: [
          "EM waves come from accelerating charges and travel at c = 3.00 × 10⁸ m/s in a vacuum; c = fλ.",
          "Spectrum by increasing frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.",
          "Double slit: bright fringes at d sin θ = mλ; spacing Δy = λL ÷ d.",
          "Diffraction is strongest when the opening is about one wavelength wide; polarization shows light is transverse."
        ]
      }
    ],
    questions: [
      ["A 4.0-µF and a 6.0-µF capacitor are connected in series. What is the total capacitance?", "2.4 µF", "10 µF", "5.0 µF", "24 µF", 0, "1 ÷ C = 1/4 + 1/6 = 5/12, so C = 12 ÷ 5 = 2.4 µF."],
      ["A 10-µF capacitor is connected to a 9.0-V battery. How much charge does it store?", "90 µC", "0.9 µC", "1.1 µC", "19 µC", 0, "Q = CV = 10 µF × 9.0 V = 90 µC."],
      ["How much energy does a 100-µF capacitor store when charged to 300 V?", "4.5 J", "9.0 J", "0.015 J", "45 J", 0, "U = ½CV² = ½(100 × 10⁻⁶)(300²) = ½(10⁻⁴)(90,000) = 4.5 J."],
      ["What happens to the capacitance of a parallel-plate capacitor when the plates are moved closer together?", "It increases", "It decreases", "It stays the same", "It becomes zero", 0, "C = κε₀A ÷ d, so a smaller d gives a larger C."],
      ["Which list of EM waves is in order of INCREASING frequency?", "Radio, infrared, visible, X-ray", "X-ray, visible, infrared, radio", "Visible, radio, X-ray, infrared", "Infrared, radio, visible, X-ray", 1, "Frequency increases from radio through infrared and visible light to X-rays."],
      ["An AM station broadcasts at 1.0 MHz. What is its wavelength?", "300 m", "3.0 m", "30 m", "3,000 m", 1, "λ = c ÷ f = 3.00 × 10⁸ ÷ 1.0 × 10⁶ = 300 m."],
      ["Light of wavelength 500 nm passes through slits 0.50 mm apart onto a screen 1.5 m away. What is the fringe spacing?", "1.5 mm", "0.15 mm", "15 mm", "3.0 mm", 1, "Δy = λL ÷ d = (5.0 × 10⁻⁷)(1.5) ÷ (5.0 × 10⁻⁴) = 1.5 × 10⁻³ m."],
      ["Why can you hear a person around a corner but not see them?", "Sound waves are long enough to diffract around the corner, but light waves are too short", "Sound waves are faster than light waves", "Light cannot travel through air", "Sound is polarized but light is not", 1, "Diffraction is strong when the wavelength is about the size of the opening; sound waves are about a meter long, light waves far shorter."]
    ],
    spot: [
      ["Farads, µF or pF, plates and a gap, dielectric, κ, capacitors in series or parallel, or ½CV²", 0, "This is capacitance. The earlier electrostatics lesson finds forces and potentials of charges; here, use C = Q ÷ V and remember capacitors combine opposite to resistors."],
      ["Radio, microwave, X-ray, MHz with wavelength, double slit, fringes, soap-bubble colors, diffraction or polarized sunglasses", 1, "This is EM waves and interference. The earlier optics lesson treats light as rays (mirrors, lenses); here light acts as a wave, so use c = fλ or Δy = λL ÷ d."]
    ]
  }
});

/* ---------- Media and Information Literacy ---------- */
extendSubject("mil", {
  12: {
    lessons: [
      {
        title: "Text and Visual Information and Media: Elements and Design Principles",
        summary: "Words and images are the most common ways media carry information. This lesson explains how to choose typefaces and arrange text, and how the elements and principles of visual design help a poster, slide or infographic communicate clearly.",
        sections: [
          {
            heading: "Text as information and media",
            body: [
              "Text information and media use words, letters and symbols to communicate: books, newspapers, signs, captions, text messages, websites and slide presentations. Text is easy to make, copy and search, but too much of it in one place can bore or confuse an audience, so its look and arrangement matter.",
              "A typeface is the design of a set of letters; a font is a specific size and style of that typeface (for example, a typeface in 12-point bold)."
            ],
            list: [
              "Serif: small strokes at the ends of letters; formal and easy to read in long printed text such as books and newspapers.",
              "Sans serif (‘without serif’): clean, plain letters; easy to read on screens and in signs.",
              "Slab serif: thick, block-like serifs; strong and eye-catching for headlines.",
              "Script: looks like handwriting; good for invitations, hard to read in long text.",
              "Decorative or display: unusual, stylized letters; for short titles and logos only."
            ]
          },
          {
            heading: "Design principles for text",
            list: [
              "Emphasis: make the most important words stand out with size, boldface, color or position.",
              "Appropriateness: choose a typeface that fits the purpose and audience; a playful font suits a children's party flyer but not a barangay disaster notice.",
              "Proximity: place related items close together so readers see them as one group.",
              "Alignment: line up text along a common edge so the layout looks orderly.",
              "Organization: arrange information in a clear order, such as title, main message, details, contact.",
              "Repetition: use the same styles for the same kinds of text throughout, for consistency.",
              "Contrast: make text clearly different from its background (dark on light or light on dark) and headings different from body text."
            ]
          },
          {
            heading: "Visual information and media",
            body: [
              "Visual information and media use images to communicate: photographs, illustrations, charts, maps, icons and infographics. Visuals catch attention, are understood quickly and remembered longer, and can explain data or steps at a glance. They can also mislead, for example through edited photos or graphs with stretched scales, so they must be read critically."
            ],
            list: [
              "Elements (the building blocks): line, shape, form, value (lightness or darkness), texture, color and space.",
              "Principles (how the elements are arranged): balance, emphasis or a center of interest, contrast, harmony and unity, movement or directional flow, and proportion."
            ]
          },
          {
            heading: "Putting it together: the rule of thirds",
            body: [
              "A simple layout guide is the rule of thirds: imagine two vertical and two horizontal lines dividing the frame into nine equal parts, and place the main subject on one of the lines or their crossing points instead of the exact center. This usually looks more balanced and natural. Leaving white space (empty space) around elements also helps the eye rest and focus."
            ]
          }
        ],
        examples: [
          {
            title: "Fixing a barangay poster",
            problem: "A barangay poster about a free vaccination day uses five different decorative fonts, yellow letters on a white background, and puts the date in tiny text at the bottom. What design principles are broken, and how can it be fixed?",
            steps: [
              "Five decorative fonts break repetition and appropriateness; an official health notice needs one or two readable typefaces, such as a sans serif.",
              "Yellow on white breaks contrast; use dark text on a light background or white text on a dark band.",
              "The date is the key detail, so emphasis requires making it large, bold and near the top.",
              "Group the place, time and requirements together (proximity) and align them along one edge."
            ],
            answer: "Use one or two sans-serif typefaces, strong contrast, an emphasized date and grouped, aligned details."
          },
          {
            title: "Applying the rule of thirds",
            problem: "A student designs a 1,200-pixel-wide by 900-pixel-tall infographic banner and wants to place the main photo on a rule-of-thirds line. Where are the lines?",
            steps: [
              "Divide the width into thirds: 1,200 ÷ 3 = 400, so the vertical lines are at 400 px and 800 px from the left.",
              "Divide the height into thirds: 900 ÷ 3 = 300, so the horizontal lines are at 300 px and 600 px from the top.",
              "The four strongest points are where these lines cross, for example (400, 300)."
            ],
            answer: "Vertical lines at 400 px and 800 px; horizontal lines at 300 px and 600 px; place the photo near one crossing point."
          }
        ],
        terms: [
          ["typeface", "The design of a set of letters, such as a serif or sans-serif design."],
          ["serif", "A small stroke at the end of the main strokes of a letter."],
          ["contrast", "A clear difference between elements, such as text and background, that makes them easy to see."],
          ["proximity", "Placing related items close together so they are seen as a group."],
          ["infographic", "A visual that combines images, charts and brief text to explain information quickly."],
          ["rule of thirds", "A layout guide that places the main subject on lines dividing the frame into thirds."]
        ],
        points: [
          "Serif suits long printed text; sans serif suits screens and signs; script and decorative are for short use.",
          "Text principles: emphasis, appropriateness, proximity, alignment, organization, repetition, contrast.",
          "Visual elements are the building blocks; visual principles are how they are arranged.",
          "Visuals communicate fast but can mislead, so read them critically."
        ]
      },
      {
        title: "Audio, Motion, Manipulative and Multimedia Information and Media",
        summary: "Podcasts, videos, interactive apps and websites combine sound, movement and user control. This lesson describes the elements of audio and motion media, explains manipulative and multimedia forms, and shows how to plan them well.",
        sections: [
          {
            heading: "Audio information and media",
            body: [
              "Audio information and media communicate through sound: radio programs, podcasts, music, audiobooks, sound alerts and voice messages. Audio reaches people who cannot read or are busy with their hands and eyes, such as jeepney drivers listening to the radio, and it creates mood and emotion.",
              "Common digital audio formats include MP3 and AAC (compressed, smaller files) and WAV (uncompressed, larger files). File size depends on the sampling rate, the bit depth and the number of channels (mono or stereo)."
            ],
            list: [
              "Elements: voice or dialogue, music, sound effects (natural sounds or ones made artificially) and silence, which can build tension or mark a pause.",
              "Techniques: fade in (sound slowly rises), fade out (sound slowly drops), crossfade (one sound fades out as another fades in) and segue (a smooth move from one sound or segment to the next)."
            ]
          },
          {
            heading: "Motion information and media",
            body: [
              "Motion media show moving images: films, TV shows, video clips, animations, GIFs and moving advertisements. Moving pictures are actually a fast series of still images called frames. Film is usually shot at 24 frames per second (fps); many online videos use about 30 fps.",
              "Motion media hold attention and can show processes and real events, but they take more time, equipment and skill to produce, and viewers may miss details that go by quickly. Before shooting, creators plan with a storyboard, a series of sketches showing each shot with notes on camera angle, action, dialogue and sound."
            ]
          },
          {
            heading: "Manipulative and multimedia information",
            body: [
              "Manipulative (interactive) media let the user handle, control or change the content. Traditional manipulatives are physical, such as models, puppets, puzzles and flip charts. Digital manipulatives include simulations, interactive maps, online quizzes and apps where the user drags, taps, zooms or chooses a path. Because learners act on the content, they tend to understand and remember it better.",
              "Multimedia combines two or more forms (text, images, audio, video, animation) in one product, such as a website, an e-learning module, a video game or a slide presentation with narration. Interactive multimedia also lets users respond and control the flow."
            ],
            list: [
              "Plan first: purpose, audience, message and the best mix of media.",
              "Use each medium for what it does best; do not crowd a slide with text that is also being read aloud.",
              "Keep the design consistent, credit all sources, and get permission or use openly licensed music and images.",
              "Test it on a real user and on the device the audience will use."
            ]
          }
        ],
        examples: [
          {
            title: "How big is an audio file?",
            problem: "A 3-minute song is saved as uncompressed stereo audio with a sampling rate of 44,100 samples per second and 16 bits per sample. About how large is the file in megabytes? (8 bits = 1 byte; 1 MB = 1,000,000 bytes)",
            steps: [
              "Bits per second = 44,100 × 16 × 2 channels = 1,411,200 bits.",
              "3 minutes = 180 seconds, so total bits = 1,411,200 × 180 = 254,016,000 bits.",
              "Bytes = 254,016,000 ÷ 8 = 31,752,000 bytes.",
              "31,752,000 ÷ 1,000,000 ≈ 31.8 MB. A compressed MP3 of the same song is much smaller."
            ],
            answer: "About 31.8 MB as an uncompressed WAV file."
          },
          {
            title: "Planning a short video",
            problem: "A group is making a 30-second animation on proper handwashing at 24 frames per second. How many frames must they make, and what should they prepare before animating?",
            steps: [
              "Frames = 24 frames per second × 30 seconds = 720 frames.",
              "Before animating, they should write a short script of the steps of handwashing.",
              "Next, they draw a storyboard showing each scene, with notes on movement, narration and sound effects.",
              "Finally, they choose credited or license-free music and check that the timing fits 30 seconds."
            ],
            answer: "720 frames; prepare a script and a storyboard, and plan the audio, before animating."
          }
        ],
        terms: [
          ["podcast", "A series of audio (or video) episodes distributed online for listening on demand."],
          ["crossfade", "An audio technique where one sound fades out as another fades in."],
          ["frame rate", "The number of still images (frames) shown per second in motion media."],
          ["storyboard", "A series of sketches with notes that plans each shot of a video or animation."],
          ["manipulative media", "Media that the user can handle or control, physically or digitally."],
          ["multimedia", "A product that combines two or more forms such as text, images, audio and video."]
        ],
        points: [
          "Audio elements: voice, music, sound effects and silence; techniques include fades, crossfades and segues.",
          "Motion media are fast sequences of frames, planned with a storyboard.",
          "Manipulative media let users act on content; they may be traditional or digital.",
          "Multimedia combines forms; plan for purpose and audience, credit sources and test with users."
        ]
      }
    ],
    questions: [
      ["Which typeface category is usually easiest to read on screens and road signs?", "Sans serif", "Script", "Decorative", "Slab serif", 0, "Sans-serif letters are clean and plain, so they read well on screens and signs."],
      ["A flyer places the event date, time and venue close together so readers see them as one group. Which principle is this?", "Proximity", "Contrast", "Repetition", "Appropriateness", 0, "Proximity means putting related items near each other."],
      ["Light yellow text on a white background is hard to read. Which design principle is broken?", "Contrast", "Alignment", "Proximity", "Organization", 0, "There is too little difference between the text and its background, so contrast is weak."],
      ["On a 900-pixel-wide image, where are the vertical lines of the rule of thirds?", "At 300 px and 600 px", "At 450 px only", "At 225 px and 675 px", "At 100 px and 800 px", 0, "900 ÷ 3 = 300, so the lines are at 300 px and 600 px."],
      ["In a radio drama, the music slowly drops while a narrator's voice slowly rises. Which technique is used?", "Crossfade", "Segue", "Fade in only", "Silence", 1, "In a crossfade, one sound fades out as another fades in."],
      ["How many frames are needed for a 10-second animation at 24 frames per second?", "240", "34", "2.4", "2,400", 1, "24 frames per second × 10 seconds = 240 frames."],
      ["What is a storyboard used for?", "Planning each shot of a video before shooting", "Compressing an audio file", "Measuring the frame rate of a film", "Checking the copyright of a song", 1, "A storyboard is a series of sketches with notes that plans the shots of motion media."],
      ["A science website lets students drag planets to change their orbits and see what happens. What kind of media is this?", "Digital manipulative media", "Traditional print media", "Audio media", "Static visual media", 1, "Users control and change the content on screen, so it is digital manipulative (interactive) media."]
    ],
    spot: [
      ["Typeface, font, serif or sans serif, poster or flyer layout, infographic, color, balance, rule of thirds", 0, "This is text and visual media design. The earlier languages-of-media lesson analyzes the codes in someone else's media; here, judge or plan a layout using the design principles."],
      ["Podcast, radio drama, sound effects, fade or crossfade, frames per second, storyboard, interactive app or multimedia", 1, "This is audio, motion, manipulative and multimedia. Decide which form the media is, then apply its elements: sound techniques, frames and storyboards, or user control."]
    ]
  }
});
