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
      ["Which structure is found in a prokaryotic cell but NOT a true nucleus?", "Nucleoid", "Nuclear envelope", "Golgi apparatus", "Mitochondrion", 0, "Prokaryotes keep their DNA in a nucleoid region with no membrane around it."],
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
