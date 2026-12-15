registerSubject({
  id: "science", name: "Science", icon: "🔬", desc: "Matter, life, energy, Earth and space",
  grades: {
    7: {
      course: "Grade 7 Science: Investigating Matter, Living Things, Motion and Heat",
      lessons: [
        {
          title: "Scientific Investigation, Mixtures and Solutions",
          summary: "Learn how scientists answer questions through fair tests, and how the materials around us are grouped into substances, mixtures and solutions. These ideas are the starting tools for all later science lessons.",
          sections: [
            { heading: "How scientists investigate",
              body: [
                "Science is a careful way of finding answers. Instead of guessing, a scientist tests ideas and lets the evidence decide. The usual steps are called the scientific method.",
                "A fair test changes only one thing at a time. The thing you change on purpose is the independent variable. The thing you measure as a result is the dependent variable. Everything you keep the same so the test stays fair is a controlled variable (or constant)."
              ],
              list: [
                "Ask a question about something you observed.",
                "Gather information and form a hypothesis, which is a testable, educated guess.",
                "Plan and carry out an experiment.",
                "Record and analyze the data.",
                "Draw a conclusion and share your results."
              ] },
            { heading: "Substances and mixtures",
              body: [
                "Matter is anything that has mass and takes up space. A pure substance is made of only one kind of matter, such as distilled water, table sugar or gold. A mixture is two or more substances that are physically combined, so each one keeps its own properties.",
                "A heterogeneous mixture is not the same throughout, and you can usually see its parts, like halo-halo or sand in water. A homogeneous mixture looks the same throughout, like vinegar or salt fully dissolved in water. Because the parts of a mixture are not chemically joined, they can be separated by physical methods such as filtration (using a filter), evaporation (heating until the liquid turns to gas), decantation (pouring off the liquid) or using a magnet."
              ] },
            { heading: "Solutions and concentration",
              body: [
                "A solution is a homogeneous mixture. The solute is the substance that is dissolved, and the solvent is the substance that does the dissolving. In salt water, salt is the solute and water is the solvent.",
                "An unsaturated solution can still dissolve more solute. A saturated solution already holds the maximum amount of solute at that temperature, so any extra simply settles at the bottom. Most solid solutes dissolve faster when you stir, heat the solvent or crush the solute into smaller pieces.",
                "Concentration tells how much solute is in a solution. Percent by mass = (mass of solute ÷ mass of solution) × 100. Percent by volume = (volume of solute ÷ volume of solution) × 100. Remember that the solution is the solute plus the solvent."
              ] }
          ],
          examples: [
            { title: "Percent by mass", problem: "Ana dissolves 10 g of salt in 90 g of water. What is the percent by mass of salt in the solution?",
              steps: [
                "Find the mass of the solution: 10 g salt + 90 g water = 100 g.",
                "Use the formula: percent by mass = (mass of solute ÷ mass of solution) × 100.",
                "Substitute: (10 g ÷ 100 g) × 100 = 10%."
              ],
              answer: "The solution is 10% salt by mass." },
            { title: "Identifying variables", problem: "Ben wants to know if the amount of fertilizer affects the height of pechay plants. He gives three groups of plants 0 g, 5 g and 10 g of fertilizer, and gives all of them the same soil, water and sunlight. Identify the variables.",
              steps: [
                "Ask: what did Ben change on purpose? The amount of fertilizer. This is the independent variable.",
                "Ask: what will he measure? The height of the plants. This is the dependent variable.",
                "Ask: what did he keep the same? Soil, water and sunlight. These are the controlled variables."
              ],
              answer: "Independent: amount of fertilizer. Dependent: plant height. Controlled: soil, water and sunlight." }
          ],
          terms: [
            ["hypothesis", "A testable, educated guess that answers a scientific question."],
            ["independent variable", "The one factor the experimenter changes on purpose."],
            ["mixture", "Two or more substances physically combined, each keeping its own properties."],
            ["solute", "The substance that is dissolved in a solution."],
            ["solvent", "The substance that dissolves the solute."],
            ["saturated solution", "A solution holding the maximum amount of solute at a given temperature."]
          ],
          points: [
            "A fair test changes only one variable and keeps the others the same.",
            "Mixtures can be separated by physical methods; their parts are not chemically joined.",
            "A solution is a homogeneous mixture of solute and solvent.",
            "Percent by mass = (mass of solute ÷ mass of solution) × 100."
          ]
        },
        {
          title: "Cells, the Microscope and Ecosystems",
          summary: "All living things are made of cells, which we study using a microscope. Cells build up into organisms, and organisms interact with each other and their surroundings in ecosystems.",
          sections: [
            { heading: "The compound microscope",
              body: [
                "Most cells are too small to see with the eyes alone. A compound light microscope uses two sets of lenses to make a specimen look bigger. You look through the eyepiece (ocular lens), which usually magnifies 10×. Below it are the objective lenses, such as the low power objective (10×) and the high power objective (40×).",
                "Total magnification = eyepiece magnification × objective magnification. Always start with the low power objective, focus with the coarse adjustment knob, then sharpen the image with the fine adjustment knob. Carry the microscope with one hand on the arm and the other under the base."
              ] },
            { heading: "Cells: the basic unit of life",
              body: [
                "A cell is the smallest unit that can carry out the activities of life. Some organisms, like bacteria, are made of only one cell (unicellular). Plants and animals are made of many cells (multicellular).",
                "Plant cells and animal cells share many parts, but plant cells have a few extra parts."
              ],
              list: [
                "Cell membrane: the thin outer covering that controls what enters and leaves the cell.",
                "Nucleus: the control center that holds the genetic material.",
                "Cytoplasm: the jelly-like material where the cell parts are found.",
                "Mitochondria: the parts that release energy from food.",
                "Found in plant cells but not in animal cells: a stiff cell wall, chloroplasts for making food, and one large central vacuole for storing water."
              ] },
            { heading: "From cells to ecosystems",
              body: [
                "Living things are organized in levels: cells form tissues, tissues form organs, organs form organ systems, and organ systems make up an organism. Organisms of the same kind living in one place form a population. Different populations living together form a community. A community together with its non-living surroundings is an ecosystem.",
                "The living parts of an ecosystem are called biotic factors (plants, animals, microorganisms). The non-living parts are abiotic factors (sunlight, water, soil, air, temperature). Producers such as plants make their own food using sunlight. Consumers eat other organisms. Decomposers such as fungi and bacteria break down dead matter and return nutrients to the soil. A food chain shows how energy passes from one organism to the next."
              ] }
          ],
          examples: [
            { title: "Total magnification", problem: "A student views onion cells using a 10× eyepiece and the 40× high power objective. What is the total magnification?",
              steps: [
                "Write the formula: total magnification = eyepiece × objective.",
                "Substitute: 10 × 40 = 400."
              ],
              answer: "The cells appear 400 times bigger than their actual size (400×)." },
            { title: "Reading a rice field food chain", problem: "In a rice field: palay (rice plant) → grasshopper → frog → snake. Identify the producer and the consumers, and predict what happens if the frogs disappear.",
              steps: [
                "The arrow means ‘is eaten by’ and shows where the energy goes.",
                "The palay makes its own food from sunlight, so it is the producer.",
                "The grasshopper, frog and snake eat other organisms, so they are consumers.",
                "Without frogs, fewer grasshoppers are eaten, so their number rises and more palay is damaged. Snakes lose a food source, so their number may fall."
              ],
              answer: "Palay is the producer; the others are consumers. Removing the frogs upsets the whole chain." }
          ],
          terms: [
            ["cell", "The basic unit of structure and function of all living things."],
            ["nucleus", "The control center of the cell that holds genetic material."],
            ["chloroplast", "The plant cell part where food is made using sunlight."],
            ["ecosystem", "A community of living things together with its non-living surroundings."],
            ["abiotic factor", "A non-living part of an ecosystem, such as water or sunlight."],
            ["producer", "An organism that makes its own food, usually by using sunlight."]
          ],
          points: [
            "Total magnification = eyepiece magnification × objective magnification.",
            "Plant cells have a cell wall, chloroplasts and a large central vacuole; animal cells do not.",
            "Levels of organization: cell → tissue → organ → organ system → organism → population → community → ecosystem.",
            "Ecosystems have biotic (living) and abiotic (non-living) parts that depend on each other."
          ]
        },
        {
          title: "Motion, Speed and Heat Transfer",
          summary: "Describe how things move using distance, displacement, speed and acceleration, then see how heat travels from hotter to cooler objects. These ideas explain everyday events from a jeepney ride to cooking rice.",
          sections: [
            { heading: "Describing motion",
              body: [
                "An object is in motion when its position changes compared with a reference point, such as a waiting shed or a lamp post. Distance is the total length of the path travelled. Displacement is the straight-line change in position from start to finish, including the direction.",
                "If you walk 300 m east and then 100 m back west, your distance is 400 m, but your displacement is only 200 m east."
              ] },
            { heading: "Speed, velocity and acceleration",
              body: [
                "Speed tells how fast an object moves. Average speed = total distance ÷ total time. Common units are metres per second (m/s) and kilometres per hour (km/h). Velocity is speed with a direction, such as 60 km/h north.",
                "Acceleration is how quickly velocity changes. Acceleration = (final velocity − initial velocity) ÷ time. Its unit is metres per second squared (m/s²). An object accelerates when it speeds up, slows down or changes direction."
              ] },
            { heading: "How heat travels",
              body: [
                "Heat is energy that moves from a hotter object to a cooler one. Temperature measures how hot or cold something is. Heat moves in three ways.",
                "Materials that let heat pass easily, like metals, are conductors. Materials that slow heat down, like wood, plastic and cloth, are insulators. This is why a metal kaldero has plastic or wooden handles."
              ],
              list: [
                "Conduction: heat passes through direct contact, mostly in solids. A metal spoon left in hot sinigang becomes hot.",
                "Convection: heat is carried by moving liquids or gases. Hot water rises and cooler water sinks in a boiling pot, and warm air rising over land causes the sea breeze.",
                "Radiation: heat travels as waves and needs no material to pass through. The Sun warms the Earth across empty space."
              ] }
          ],
          examples: [
            { title: "Average speed of a jeepney", problem: "A jeepney travels 30 km from the town plaza to the city terminal in 1.5 hours. What is its average speed?",
              steps: [
                "Write the formula: speed = distance ÷ time.",
                "Substitute: speed = 30 km ÷ 1.5 h.",
                "Compute: 30 ÷ 1.5 = 20."
              ],
              answer: "The average speed is 20 km/h." },
            { title: "Acceleration of a motorcycle", problem: "A motorcycle starts from rest and reaches 20 m/s in 5 s. What is its acceleration?",
              steps: [
                "‘From rest’ means the initial velocity is 0 m/s. The final velocity is 20 m/s.",
                "Write the formula: acceleration = (final velocity − initial velocity) ÷ time.",
                "Substitute: (20 m/s − 0 m/s) ÷ 5 s = 4 m/s²."
              ],
              answer: "The acceleration is 4 m/s², meaning its velocity increases by 4 m/s every second." }
          ],
          terms: [
            ["displacement", "The straight-line change in position from start to finish, with direction."],
            ["speed", "The distance travelled per unit of time."],
            ["acceleration", "The rate at which velocity changes."],
            ["conduction", "Heat transfer through direct contact between particles."],
            ["convection", "Heat transfer by the movement of liquids or gases."],
            ["radiation", "Heat transfer by waves, which can cross empty space."]
          ],
          points: [
            "Distance is the whole path; displacement is the straight-line change in position with direction.",
            "Speed = distance ÷ time; acceleration = change in velocity ÷ time.",
            "Heat always flows from hotter to cooler objects.",
            "Heat travels by conduction, convection and radiation."
          ]
        }
      ],
      questions: [
        ["In an experiment, which variable does the experimenter change on purpose?", "The independent variable", "The dependent variable", "The controlled variable", "The measured variable", 0, "The independent variable is the one factor changed on purpose; the dependent variable is what is measured as a result."],
        ["In a glass of sugar water, what is the sugar called?", "The solute", "The solvent", "The solution", "The filtrate", 0, "The solute is the substance that gets dissolved. Water, which does the dissolving, is the solvent."],
        ["A student dissolves 20 g of sugar in 180 g of water. What is the percent by mass of sugar?", "10%", "11%", "20%", "18%", 0, "The solution has a mass of 20 g + 180 g = 200 g, and (20 ÷ 200) × 100 = 10%."],
        ["Which of these is a heterogeneous mixture?", "Sand stirred in water", "Salt dissolved in water", "Clear white vinegar", "Distilled water", 0, "Sand in water is not the same throughout and its parts can be seen. Salt water and vinegar are homogeneous, and distilled water is a pure substance."],
        ["A microscope has a 10× eyepiece and a 10× low power objective. What is the total magnification?", "100×", "20×", "10×", "400×", 1, "Total magnification is eyepiece × objective, so 10 × 10 = 100×."],
        ["Which part is found in a plant cell but not in an animal cell?", "Cell wall", "Cell membrane", "Nucleus", "Mitochondria", 1, "Plant cells have a stiff cell wall outside the cell membrane. Both plant and animal cells have a membrane, nucleus and mitochondria."],
        ["Which of the following is an abiotic factor in a pond ecosystem?", "Water temperature", "Tilapia fish", "Water lilies", "Pond bacteria", 1, "Abiotic factors are non-living, such as temperature. Fish, plants and bacteria are living, so they are biotic factors."],
        ["Which level of organization is made of different populations living together in one area?", "Community", "Organ system", "Tissue", "Organism", 1, "Different populations living together form a community. A community plus its non-living surroundings is an ecosystem."],
        ["A tricycle travels 12 km in 0.5 hour. What is its average speed?", "24 km/h", "6 km/h", "12 km/h", "18 km/h", 2, "Speed = distance ÷ time = 12 km ÷ 0.5 h = 24 km/h."],
        ["Carlo walks 50 m north, then 20 m back south. What is his displacement?", "30 m north", "70 m north", "30 m south", "70 m south", 2, "Displacement is the straight-line change in position: 50 m − 20 m = 30 m, still north of the start. The 70 m is his distance."],
        ["A metal spoon becomes hot when left in a bowl of hot soup. Which method of heat transfer is this?", "Conduction", "Convection", "Radiation", "Insulation", 2, "Heat passes through the spoon by direct contact between particles, which is conduction."],
        ["How does heat from the Sun reach the Earth through empty space?", "By radiation", "By conduction", "By convection", "By evaporation", 2, "Radiation travels as waves and needs no material, so it can cross empty space. Conduction and convection both need matter."]
      ]
    },
    8: {
      course: "Grade 8 Science: Forces and Energy, Atoms, and the Restless Earth",
      lessons: [
        {
          title: "Newton's Laws, Work, Power and Energy",
          summary: "Forces explain why objects start, stop or change their motion. This lesson covers Newton's three laws of motion and shows how to calculate force, work, power and energy.",
          sections: [
            { heading: "Newton's three laws of motion",
              body: [
                "A force is a push or a pull, measured in newtons (N). The English scientist Isaac Newton described how forces affect motion in three laws."
              ],
              list: [
                "First law (law of inertia): an object at rest stays at rest, and a moving object keeps moving in a straight line at the same speed, unless an unbalanced force acts on it. Inertia is the tendency to resist a change in motion. This is why passengers lurch forward when a jeepney brakes suddenly.",
                "Second law (law of acceleration): the acceleration of an object depends on the net force on it and on its mass. Force = mass × acceleration, or F = ma. A bigger force gives more acceleration; a bigger mass gives less.",
                "Third law (law of interaction): for every action there is an equal and opposite reaction. When you paddle a bangka, you push the water backward and the water pushes the boat forward."
              ] },
            { heading: "Work and power",
              body: [
                "In science, work is done only when a force makes an object move in the direction of the force. Work = force × distance, or W = Fd. The unit is the joule (J), where 1 J = 1 N × 1 m. If you push hard on a wall and it does not move, you get tired but do no work on the wall.",
                "Power tells how fast work is done. Power = work ÷ time, or P = W ÷ t. The unit is the watt (W), where 1 W = 1 J/s."
              ] },
            { heading: "Kinetic and potential energy",
              body: [
                "Energy is the ability to do work. Kinetic energy is the energy of a moving object: KE = ½mv², where m is mass in kilograms and v is speed in m/s. Gravitational potential energy is energy stored because of height: PE = mgh, where g is the acceleration due to gravity, about 9.8 m/s², and h is height in metres.",
                "Energy can change from one form to another but is not created or destroyed. A mango hanging on a tree has potential energy; as it falls, this changes into kinetic energy."
              ] }
          ],
          examples: [
            { title: "Force on a tricycle", problem: "A loaded tricycle has a mass of 300 kg. What net force is needed to give it an acceleration of 1.5 m/s²?",
              steps: [
                "Write the formula: F = ma.",
                "Substitute: F = 300 kg × 1.5 m/s².",
                "Compute: 300 × 1.5 = 450."
              ],
              answer: "A net force of 450 N is needed." },
            { title: "Work and power in lifting rice", problem: "A worker lifts a 20 kg sack of rice straight up to a shelf 1.5 m high in 3 s. How much work is done, and what is the power?",
              steps: [
                "The lifting force equals the weight of the sack: weight = mg = 20 kg × 9.8 m/s² = 196 N.",
                "Work = force × distance = 196 N × 1.5 m = 294 J.",
                "Power = work ÷ time = 294 J ÷ 3 s = 98 W."
              ],
              answer: "The work done is 294 J and the power is 98 W." }
          ],
          terms: [
            ["force", "A push or a pull, measured in newtons (N)."],
            ["inertia", "The tendency of an object to resist changes in its motion."],
            ["work", "Force multiplied by the distance moved in the direction of the force."],
            ["power", "The rate of doing work, measured in watts (W)."],
            ["kinetic energy", "The energy an object has because it is moving."],
            ["potential energy", "Stored energy, such as energy due to an object's height."]
          ],
          points: [
            "Objects resist changes in motion (inertia).",
            "F = ma: more force means more acceleration; more mass means less.",
            "Forces come in equal and opposite pairs acting on different objects.",
            "W = Fd, P = W ÷ t, KE = ½mv², PE = mgh."
          ]
        },
        {
          title: "Atoms, the Periodic Table and the Particle Nature of Matter",
          summary: "All matter is made of tiny particles. This lesson explains how those particles behave in solids, liquids and gases, what is inside an atom, and how the periodic table organizes the elements.",
          sections: [
            { heading: "Matter is made of particles",
              body: [
                "The particle model says that all matter is made of very small particles that are always moving, with spaces between them. In a solid, particles are packed closely and only vibrate in place, so a solid keeps its shape and volume. In a liquid, particles are still close but can slide past one another, so a liquid flows and takes the shape of its container. In a gas, particles are far apart and move freely, so a gas fills any container.",
                "Adding or removing heat causes a change of state: melting (solid to liquid), freezing (liquid to solid), evaporation (liquid to gas), condensation (gas to liquid), and sublimation (solid directly to gas, as when mothballs slowly shrink)."
              ] },
            { heading: "Inside the atom",
              body: [
                "An atom is the smallest particle of an element that still has the properties of that element. It has a tiny, dense center called the nucleus, which contains protons (positive charge) and neutrons (no charge). Electrons (negative charge) move around the nucleus.",
                "The atomic number is the number of protons, and it identifies the element. The mass number is the number of protons plus neutrons. So, number of neutrons = mass number − atomic number. A neutral atom has equal numbers of protons and electrons. An atom that gains or loses electrons becomes a charged particle called an ion."
              ] },
            { heading: "The periodic table",
              body: [
                "The periodic table arranges the elements in order of increasing atomic number. The horizontal rows are called periods; there are 7. The vertical columns are called groups or families; there are 18. Elements in the same group have similar properties because they have the same number of valence electrons, which are the electrons in the outermost energy level."
              ],
              list: [
                "Metals are on the left and center. They are shiny, conduct heat and electricity, and can be hammered into sheets.",
                "Nonmetals are on the right. They are usually dull and are poor conductors.",
                "Metalloids lie along the zigzag line between them and have properties of both.",
                "Group 1 holds the very reactive alkali metals, Group 17 the halogens, and Group 18 the unreactive noble gases."
              ] }
          ],
          examples: [
            { title: "Counting subatomic particles", problem: "A neutral sodium atom has atomic number 11 and mass number 23. How many protons, neutrons and electrons does it have?",
              steps: [
                "Protons = atomic number = 11.",
                "Neutrons = mass number − atomic number = 23 − 11 = 12.",
                "The atom is neutral, so electrons = protons = 11."
              ],
              answer: "11 protons, 12 neutrons and 11 electrons." },
            { title: "Electrons in an ion", problem: "A sodium atom (11 protons) loses one electron. What is the charge of the ion and how many electrons does it have?",
              steps: [
                "A neutral sodium atom has 11 electrons.",
                "Losing one electron leaves 11 − 1 = 10 electrons.",
                "There are now 11 positive protons and 10 negative electrons, so the overall charge is +1."
              ],
              answer: "The ion is Na⁺ with a charge of +1 and 10 electrons." }
          ],
          terms: [
            ["atom", "The smallest particle of an element that keeps the element's properties."],
            ["proton", "A positively charged particle in the nucleus of an atom."],
            ["atomic number", "The number of protons in an atom; it identifies the element."],
            ["mass number", "The total number of protons and neutrons in an atom."],
            ["valence electrons", "The electrons in the outermost energy level of an atom."],
            ["sublimation", "A change of state from solid directly to gas."]
          ],
          points: [
            "Particles vibrate in solids, slide in liquids and move freely in gases.",
            "Protons and neutrons are in the nucleus; electrons move around it.",
            "Neutrons = mass number − atomic number.",
            "Rows of the periodic table are periods; columns are groups with similar properties."
          ]
        },
        {
          title: "Earthquakes, Faults and Typhoons",
          summary: "The Philippines lies in a region with many earthquakes and typhoons. Understanding how they happen, how they are measured and who monitors them helps families and barangays prepare.",
          sections: [
            { heading: "Faults and earthquakes",
              body: [
                "A fault is a break in the Earth's crust along which blocks of rock move. Rocks along a fault are pushed and bent for many years. When the stress becomes too great, the rocks suddenly slip and release energy as seismic waves. The shaking we feel is an earthquake. An active fault is one that has moved in the recent geologic past and is expected to move again, such as the Valley Fault System that passes through parts of Metro Manila and nearby provinces.",
                "The point underground where the rock first breaks is the focus (or hypocenter). The point on the surface directly above it is the epicenter."
              ] },
            { heading: "Magnitude and intensity",
              body: [
                "Magnitude measures the energy released at the source of an earthquake. Each earthquake has one magnitude, written in ordinary numerals, such as magnitude 7.2. Intensity describes how strongly the shaking is felt and how much damage it causes at a particular place. One earthquake has many intensities: higher near the epicenter and lower far away.",
                "In the Philippines, intensity is reported using the PHIVOLCS Earthquake Intensity Scale (PEIS), written in Roman numerals from I (scarcely perceptible) to X (completely devastating). PHIVOLCS, the Philippine Institute of Volcanology and Seismology, monitors earthquakes, volcanoes and tsunamis. An earthquake under the sea can cause a tsunami, a series of large waves.",
                "During an earthquake, remember: Drop, Cover and Hold. Afterward, move calmly to an open area."
              ] },
            { heading: "Typhoons",
              body: [
                "A tropical cyclone is a huge rotating storm that forms over warm ocean water. Warm, moist air rises and leaves low pressure below; surrounding air rushes in and spins because the Earth rotates. Tropical cyclones weaken over land or cold water because they lose their supply of warm, moist air. The calm center is the eye, and the strongest winds are in the eyewall around it.",
                "PAGASA, the Philippine Atmospheric, Geophysical and Astronomical Services Administration, tracks cyclones that enter the Philippine Area of Responsibility (PAR) and gives them local names. About 20 tropical cyclones enter the PAR each year. PAGASA classifies them by maximum sustained wind speed near the center."
              ],
              list: [
                "Tropical depression: up to 61 km/h",
                "Tropical storm: 62 to 88 km/h",
                "Severe tropical storm: 89 to 117 km/h",
                "Typhoon: 118 to 184 km/h",
                "Super typhoon: 185 km/h or more"
              ] }
          ],
          examples: [
            { title: "Classifying a tropical cyclone", problem: "PAGASA reports a tropical cyclone with maximum sustained winds of 150 km/h near the center. What is its category?",
              steps: [
                "Compare 150 km/h with the PAGASA wind ranges.",
                "It is greater than 117 km/h, so it is stronger than a severe tropical storm.",
                "It is less than 185 km/h, so it is not yet a super typhoon.",
                "150 km/h falls within 118 to 184 km/h."
              ],
              answer: "It is classified as a typhoon." },
            { title: "Magnitude versus intensity", problem: "A magnitude 6.5 earthquake strikes. Town A, near the epicenter, reports Intensity VII. Town B, 200 km away, reports Intensity III. Did the two towns experience different earthquakes?",
              steps: [
                "Magnitude describes the energy released at the source, so there is only one value: 6.5.",
                "Intensity describes the shaking felt at each place, so it changes with location.",
                "Town A is near the epicenter, so shaking is stronger there; Town B is far, so shaking is weaker."
              ],
              answer: "It was the same earthquake: one magnitude (6.5) but different intensities in different places." }
          ],
          terms: [
            ["fault", "A break in the Earth's crust along which rocks move."],
            ["epicenter", "The point on the Earth's surface directly above the focus."],
            ["magnitude", "A measure of the energy released by an earthquake at its source."],
            ["intensity", "A measure of how strongly an earthquake is felt at a given place."],
            ["PAR", "Philippine Area of Responsibility, the region where PAGASA monitors tropical cyclones."],
            ["eye", "The calm center of a tropical cyclone."]
          ],
          points: [
            "Earthquakes happen when rocks along a fault suddenly slip and release energy.",
            "Magnitude is one value per earthquake; intensity varies from place to place.",
            "PHIVOLCS monitors earthquakes and volcanoes; PAGASA monitors weather and typhoons.",
            "Tropical cyclones form over warm oceans and weaken over land.",
            "Know the safety steps: Drop, Cover and Hold during an earthquake."
          ]
        }
      ],
      questions: [
        ["What net force is needed to accelerate a 50 kg cart at 2 m/s²?", "100 N", "25 N", "52 N", "48 N", 0, "Using F = ma, the force is 50 kg × 2 m/s² = 100 N."],
        ["Passengers lurch forward when a bus stops suddenly. Which law explains this?", "The law of inertia", "The law of acceleration", "The law of interaction", "The law of conservation of energy", 0, "By Newton's first law, the passengers' bodies tend to keep moving forward even though the bus has stopped."],
        ["A student pushes a box with a force of 50 N across a distance of 4 m. How much work is done?", "200 J", "12.5 J", "54 J", "46 J", 0, "Work = force × distance = 50 N × 4 m = 200 J."],
        ["A machine does 600 J of work in 20 s. What is its power?", "30 W", "12,000 W", "620 W", "580 W", 0, "Power = work ÷ time = 600 J ÷ 20 s = 30 W."],
        ["Which particles are found in the nucleus of an atom?", "Protons and neutrons", "Protons and electrons", "Neutrons and electrons", "Electrons only", 1, "The nucleus holds the protons and neutrons, while electrons move around the nucleus."],
        ["A chlorine atom has atomic number 17 and mass number 35. How many neutrons does it have?", "18", "17", "35", "52", 1, "Neutrons = mass number − atomic number = 35 − 17 = 18."],
        ["In which state of matter are the particles far apart and moving freely?", "Gas", "Solid", "Liquid", "Crystal", 1, "Gas particles are far apart and move freely, which is why a gas fills any container."],
        ["What are the vertical columns of the periodic table called?", "Groups", "Periods", "Series", "Shells", 1, "Columns are groups or families, whose elements have similar properties. The horizontal rows are periods."],
        ["Which agency monitors earthquakes and volcanoes in the Philippines?", "PHIVOLCS", "PAGASA", "DENR", "NDRRMC", 2, "PHIVOLCS is the Philippine Institute of Volcanology and Seismology. PAGASA handles weather and typhoons."],
        ["What do we call the point on the Earth's surface directly above where an earthquake starts?", "Epicenter", "Focus", "Fault line", "Eyewall", 2, "The epicenter is on the surface directly above the focus, which is the point underground where the rock first breaks."],
        ["A tropical cyclone has maximum sustained winds of 100 km/h. How does PAGASA classify it?", "Severe tropical storm", "Tropical storm", "Tropical depression", "Typhoon", 2, "Winds of 89 to 117 km/h fall in the severe tropical storm category."],
        ["Why does a typhoon usually weaken after it moves over land?", "It loses its supply of warm, moist air", "It gains too much warm ocean water", "It is pushed down by tall mountains", "It is slowed by the Earth's rotation", 2, "Tropical cyclones get their energy from warm, moist air over the ocean, so they weaken when that supply is cut off over land."]
      ]
    },
    9: {
      course: "Grade 9 Science: Body Systems and Heredity, Chemical Bonding, Volcanoes and Climate",
      lessons: [
        {
          title: "Respiratory and Circulatory Systems, and Heredity",
          summary: "See how the lungs and heart work together to bring oxygen to every cell, then learn how traits pass from parents to children, including patterns that do not follow simple dominant-recessive rules.",
          sections: [
            { heading: "The respiratory system",
              body: [
                "Your cells need oxygen to release energy from food, and they produce carbon dioxide as waste. The respiratory system brings oxygen in and sends carbon dioxide out. Air follows this path: nose → pharynx (throat) → larynx (voice box) → trachea (windpipe) → bronchi → bronchioles → alveoli.",
                "The alveoli are tiny air sacs in the lungs surrounded by very thin blood vessels. Here, oxygen passes into the blood and carbon dioxide passes out of the blood. This is called gas exchange. The diaphragm, a sheet of muscle below the lungs, contracts and moves down when you inhale and relaxes and moves up when you exhale."
              ] },
            { heading: "The circulatory system",
              body: [
                "The circulatory system carries oxygen, nutrients and wastes around the body. Its pump is the heart, which has four chambers: two upper atria that receive blood and two lower ventricles that pump blood out.",
                "The right side of the heart pumps oxygen-poor blood to the lungs. The left side receives oxygen-rich blood from the lungs and pumps it to the rest of the body. Smoking, lack of exercise and a diet high in salt and fat harm both systems."
              ],
              list: [
                "Arteries carry blood away from the heart.",
                "Veins carry blood back to the heart.",
                "Capillaries are tiny, thin-walled vessels where materials are exchanged with body cells."
              ] },
            { heading: "Heredity and non-Mendelian patterns",
              body: [
                "Traits are controlled by genes, and the different forms of a gene are called alleles. You receive one allele from each parent. The pair of alleles is the genotype; the trait that shows is the phenotype. In simple Mendelian inheritance, a dominant allele hides a recessive one. Some traits follow other patterns."
              ],
              list: [
                "Incomplete dominance: neither allele is fully dominant, so the offspring shows a blend. Red and white four o'clock flowers produce pink offspring.",
                "Codominance: both alleles show fully at the same time. A person with alleles A and B has blood type AB.",
                "Multiple alleles: the gene has more than two possible alleles. ABO blood type has three alleles: A, B and O. A and B are codominant, and O is recessive to both.",
                "Sex-linked traits: the gene is on a sex chromosome, usually X. Females are XX and males are XY, so traits like red-green color blindness appear more often in males."
              ] }
          ],
          examples: [
            { title: "Blood type Punnett square", problem: "A father has genotype AO (blood type A) and a mother has genotype BO (blood type B). What blood types can their children have?",
              steps: [
                "The father can pass on A or O. The mother can pass on B or O.",
                "Combine each possibility: A with B gives AB; A with O gives AO; O with B gives BO; O with O gives OO.",
                "Translate into blood types: AB is type AB; AO is type A; BO is type B; OO is type O."
              ],
              answer: "All four blood types are possible, each with a 1 in 4 (25%) chance." },
            { title: "Incomplete dominance cross", problem: "Two pink four o'clock plants (genotype RW) are crossed. What are the expected offspring?",
              steps: [
                "Each parent can pass on R or W.",
                "Combine: R with R gives RR; R with W gives RW; W with R gives RW; W with W gives WW.",
                "RR is red, RW is pink, WW is white."
              ],
              answer: "1 red : 2 pink : 1 white, or 25% red, 50% pink and 25% white." }
          ],
          terms: [
            ["alveoli", "Tiny air sacs in the lungs where gas exchange happens."],
            ["artery", "A blood vessel that carries blood away from the heart."],
            ["allele", "One of the different forms of a gene."],
            ["genotype", "The pair of alleles an organism has for a trait."],
            ["phenotype", "The trait that is actually seen or expressed."],
            ["codominance", "A pattern in which both alleles are fully expressed together."]
          ],
          points: [
            "Gas exchange happens in the alveoli: oxygen enters the blood and carbon dioxide leaves.",
            "The right side of the heart pumps blood to the lungs; the left side pumps it to the body.",
            "Arteries carry blood away from the heart; veins carry it back.",
            "Incomplete dominance blends traits; codominance shows both traits.",
            "ABO blood type is controlled by three alleles: A, B and O."
          ]
        },
        {
          title: "Chemical Bonding and the Mole Concept",
          summary: "Atoms join by forming chemical bonds, and chemists count the unbelievably many particles in a sample using a unit called the mole. Together these ideas explain what compounds are and how much of them we have.",
          sections: [
            { heading: "Why atoms bond",
              body: [
                "Most atoms are more stable when their outermost energy level holds eight electrons, like the noble gases. This is called the octet rule. Atoms reach this stable arrangement by transferring or sharing their valence electrons. The force that holds atoms together is a chemical bond."
              ] },
            { heading: "Types of chemical bonds",
              body: [
                "The kind of bond depends on the kinds of atoms involved."
              ],
              list: [
                "Ionic bond: electrons are transferred from a metal to a nonmetal. The metal becomes a positive ion and the nonmetal a negative ion, and the opposite charges attract. In table salt (NaCl), sodium gives one electron to chlorine, forming Na⁺ and Cl⁻. Ionic compounds are usually hard, brittle solids with high melting points, and they conduct electricity when dissolved in water.",
                "Covalent bond: electrons are shared between nonmetal atoms. In water (H₂O), oxygen shares electrons with two hydrogen atoms. Covalent compounds usually have low melting points and are poor conductors.",
                "Metallic bond: metal atoms share a ‘sea’ of freely moving electrons. This explains why metals conduct electricity and can be shaped without breaking."
              ] },
            { heading: "The mole and molar mass",
              body: [
                "Atoms and molecules are far too small to count one by one, so chemists count them in moles. One mole (mol) contains 6.022 × 10²³ particles. This value is called Avogadro's number. Just as one dozen always means 12, one mole always means 6.022 × 10²³.",
                "Molar mass is the mass of one mole of a substance, in grams per mole (g/mol). To find it, add the atomic masses of all the atoms in the formula. Rounded atomic masses: H = 1, C = 12, O = 16, Na = 23, Cl = 35.5. For water, H₂O: (2 × 1) + 16 = 18 g/mol.",
                "Two useful formulas: number of moles = mass ÷ molar mass, and number of particles = moles × 6.022 × 10²³."
              ] }
          ],
          examples: [
            { title: "Grams to moles", problem: "How many moles are in 117 g of table salt, NaCl?",
              steps: [
                "Find the molar mass of NaCl: 23 + 35.5 = 58.5 g/mol.",
                "Use the formula: moles = mass ÷ molar mass.",
                "Substitute: 117 g ÷ 58.5 g/mol = 2 mol."
              ],
              answer: "117 g of NaCl is 2 moles." },
            { title: "Grams to molecules", problem: "How many molecules are in 88 g of carbon dioxide, CO₂?",
              steps: [
                "Find the molar mass of CO₂: 12 + (2 × 16) = 44 g/mol.",
                "Find the moles: 88 g ÷ 44 g/mol = 2 mol.",
                "Find the molecules: 2 × 6.022 × 10²³ = 12.044 × 10²³ = 1.2044 × 10²⁴."
              ],
              answer: "There are about 1.2 × 10²⁴ molecules of CO₂." }
          ],
          terms: [
            ["octet rule", "The tendency of atoms to be stable with eight electrons in the outermost level."],
            ["ionic bond", "A bond formed when electrons are transferred from a metal to a nonmetal."],
            ["covalent bond", "A bond formed when nonmetal atoms share electrons."],
            ["mole", "A counting unit equal to 6.022 × 10²³ particles."],
            ["molar mass", "The mass in grams of one mole of a substance."]
          ],
          points: [
            "Atoms bond to reach a stable arrangement of valence electrons.",
            "Ionic bonds transfer electrons (metal + nonmetal); covalent bonds share electrons (nonmetals).",
            "One mole = 6.022 × 10²³ particles (Avogadro's number).",
            "Moles = mass ÷ molar mass."
          ]
        },
        {
          title: "Volcanoes and Climate",
          summary: "The Philippines has many active volcanoes and a warm tropical climate. This lesson explains why volcanoes erupt in different ways and what factors make one place hotter, cooler, wetter or drier than another.",
          sections: [
            { heading: "Volcanoes and their types",
              body: [
                "A volcano is an opening in the Earth's crust through which molten rock, ash and gases escape. Molten rock under the ground is called magma; once it reaches the surface it is called lava. PHIVOLCS classifies volcanoes as active (has erupted within historical times or the last 10,000 years), potentially active, or inactive. The Philippines has 24 active volcanoes, including Mayon, Taal and Pinatubo."
              ],
              list: [
                "Shield volcano: broad with gentle slopes, built by runny lava flows.",
                "Cinder cone: small and steep, built from loose fragments thrown out of the vent.",
                "Composite volcano (stratovolcano): tall and cone-shaped, built from alternating layers of lava and ash. Mayon Volcano in Albay is a well-known example."
              ] },
            { heading: "Why eruptions differ",
              body: [
                "How a volcano erupts depends mostly on its magma. Viscosity is a liquid's resistance to flowing. Magma that is rich in silica is very viscous, or thick. Gases cannot escape easily from thick magma, so pressure builds up until the volcano erupts explosively. Magma that is low in silica is runny, lets gases escape, and produces quieter eruptions with flowing lava.",
                "Eruptions bring hazards such as ashfall, pyroclastic flows (fast, very hot clouds of gas and rock) and lahar (mudflows of volcanic material and water). Volcanoes also give benefits: fertile soil, geothermal energy and tourist attractions."
              ] },
            { heading: "Factors that affect climate",
              body: [
                "Weather is the condition of the atmosphere over a short time. Climate is the average weather of a place over many years.",
                "Global events also matter. During El Niño, the central and eastern Pacific Ocean becomes unusually warm, and the Philippines tends to have less rain and possible drought. Greenhouse gases such as carbon dioxide trap heat in the atmosphere; adding more of them through burning fossil fuels causes global warming and climate change. Large eruptions can do the opposite for a short time: the 1991 eruption of Mount Pinatubo sent so much ash and gas high into the atmosphere that average global temperatures dropped by about 0.5°C."
              ],
              list: [
                "Latitude: places near the equator receive more direct sunlight and are warmer.",
                "Altitude: the higher the place, the cooler the air. Temperature falls by about 6.5°C for every 1,000 m of height.",
                "Distance from the sea: water heats and cools slowly, so coastal places have milder temperatures.",
                "Ocean currents: warm or cold currents warm or cool nearby coasts.",
                "Topography: mountains force moist air to rise and drop rain on the windward side, leaving the leeward side drier."
              ] }
          ],
          examples: [
            { title: "Altitude and temperature", problem: "On a day when it is 32°C at sea level, estimate the temperature in a mountain city 1,500 m above sea level. Use a drop of 6.5°C per 1,000 m.",
              steps: [
                "Convert the height to thousands of metres: 1,500 m ÷ 1,000 m = 1.5.",
                "Find the temperature drop: 1.5 × 6.5°C = 9.75°C.",
                "Subtract from the sea-level temperature: 32°C − 9.75°C = 22.25°C."
              ],
              answer: "About 22°C. This is why high places such as Baguio City are much cooler than the lowlands." },
            { title: "Predicting eruption style", problem: "Volcano X has silica-rich, very thick magma. Volcano Y has silica-poor, runny magma. Which is more likely to erupt explosively?",
              steps: [
                "High silica means high viscosity, so Volcano X's magma flows with difficulty.",
                "Gases become trapped in thick magma and pressure builds up.",
                "Volcano Y's runny magma lets gases escape gently, so lava simply flows out."
              ],
              answer: "Volcano X is more likely to erupt explosively." }
          ],
          terms: [
            ["magma", "Molten rock beneath the Earth's surface."],
            ["viscosity", "A liquid's resistance to flowing."],
            ["lahar", "A mudflow of volcanic material mixed with water."],
            ["climate", "The average weather of a place over many years."],
            ["altitude", "The height of a place above sea level."],
            ["El Niño", "An unusual warming of the central and eastern Pacific Ocean that changes weather patterns."]
          ],
          points: [
            "Magma is underground; lava is at the surface.",
            "Silica-rich, viscous magma traps gas and causes explosive eruptions.",
            "Climate depends on latitude, altitude, distance from the sea, ocean currents and topography.",
            "Temperature drops by about 6.5°C for every 1,000 m of altitude.",
            "Greenhouse gases trap heat; too much of them leads to global warming."
          ]
        }
      ],
      questions: [
        ["Where in the lungs does gas exchange take place?", "In the alveoli", "In the trachea", "In the bronchi", "In the larynx", 0, "The alveoli are tiny air sacs surrounded by thin blood vessels, where oxygen enters the blood and carbon dioxide leaves."],
        ["Which blood vessels carry blood away from the heart?", "Arteries", "Veins", "Capillaries", "Atria", 0, "Arteries carry blood away from the heart, veins return it, and capillaries are where exchange with cells happens."],
        ["A red four o'clock flower crossed with a white one gives pink offspring. What pattern is this?", "Incomplete dominance", "Codominance", "Sex-linked inheritance", "Complete dominance", 0, "In incomplete dominance neither allele is fully dominant, so the offspring show a blended trait such as pink."],
        ["A parent with genotype AO and a parent with genotype BO have a child. What is the chance the child has blood type O?", "25%", "50%", "75%", "0%", 0, "The possible combinations are AB, AO, BO and OO. Only OO gives type O, which is 1 out of 4 or 25%."],
        ["What type of bond forms when a metal transfers electrons to a nonmetal?", "Ionic bond", "Covalent bond", "Metallic bond", "Hydrogen bond", 1, "An ionic bond forms when electrons are transferred, producing oppositely charged ions that attract each other."],
        ["What is the molar mass of water, H₂O? (H = 1, O = 16)", "18 g/mol", "17 g/mol", "16 g/mol", "34 g/mol", 1, "Add the atomic masses: (2 × 1) + 16 = 18 g/mol."],
        ["How many moles are in 36 g of water? (Molar mass of water = 18 g/mol)", "2 mol", "0.5 mol", "18 mol", "648 mol", 1, "Moles = mass ÷ molar mass = 36 g ÷ 18 g/mol = 2 mol."],
        ["How many particles are in one mole of any substance?", "6.022 × 10²³", "6.022 × 10²²", "3.0 × 10⁸", "1.0 × 10²³", 1, "One mole always contains Avogadro's number of particles, 6.022 × 10²³."],
        ["Which kind of magma is most likely to cause an explosive eruption?", "Silica-rich magma with high viscosity", "Silica-poor magma with low viscosity", "Silica-poor magma with high viscosity", "Runny magma with little trapped gas", 2, "Silica-rich magma is thick, so gases are trapped and pressure builds until the volcano erupts explosively."],
        ["Mayon Volcano is tall, cone-shaped and built of layers of lava and ash. What type of volcano is it?", "Composite volcano", "Shield volcano", "Cinder cone", "Inactive volcano", 2, "A composite volcano, or stratovolcano, is built from alternating layers of lava and ash and has a tall cone shape."],
        ["It is 30°C at sea level. About what temperature is expected at a place 2,000 m high, using a drop of 6.5°C per 1,000 m?", "17°C", "23.5°C", "13°C", "43°C", 2, "The drop is 2 × 6.5°C = 13°C, and 30°C − 13°C = 17°C."],
        ["How does El Niño usually affect the Philippines?", "Less rainfall and possible drought", "More typhoons and heavy flooding", "Colder nights and frost in lowlands", "Stronger and more frequent earthquakes", 2, "During El Niño the central and eastern Pacific warms, and the Philippines tends to receive less rain, which can lead to drought."]
      ]
    },
    10: {
      course: "Grade 10 Science: Plate Tectonics, Body Coordination and DNA, Gases and Chemical Reactions",
      lessons: [
        {
          title: "Plate Tectonics",
          summary: "The Earth's outer shell is broken into huge moving plates. Their slow motion explains why the Philippines has so many earthquakes, volcanoes, trenches and mountains.",
          sections: [
            { heading: "Plates and what moves them",
              body: [
                "The lithosphere is the rigid outer layer of the Earth, made of the crust and the uppermost mantle. It is broken into large pieces called tectonic plates. The plates rest on the asthenosphere, a hot, soft layer of the mantle that flows very slowly. Heat from deep inside the Earth causes slow convection currents in the mantle, and these help move the plates by a few centimetres each year.",
                "There are two kinds of crust. Oceanic crust is thinner but denser. Continental crust is thicker but less dense. When the two collide, the denser oceanic plate sinks under the other. This sinking is called subduction."
              ] },
            { heading: "Three types of plate boundaries",
              body: [
                "Most earthquakes, volcanoes and mountain ranges are found along plate boundaries, where plates meet."
              ],
              list: [
                "Divergent boundary: plates move apart. Magma rises and forms new crust, as at mid-ocean ridges.",
                "Convergent boundary: plates move toward each other. Subduction here forms deep trenches and lines of volcanoes; two continental plates colliding push up high mountains like the Himalayas.",
                "Transform boundary: plates slide past each other. Crust is neither made nor destroyed, but strong earthquakes occur, as along the San Andreas Fault in California."
              ] },
            { heading: "Evidence and the Philippine setting",
              body: [
                "In 1912, Alfred Wegener proposed continental drift: the continents were once joined in a supercontinent called Pangaea and later drifted apart. His evidence included the matching shapes of coastlines, similar fossils and similar rock layers on continents now separated by oceans. Later, Harry Hess proposed seafloor spreading: new ocean floor forms at mid-ocean ridges and moves outward. Rocks are youngest at the ridge and older farther away, and they show matching magnetic stripes on both sides of the ridge.",
                "The Philippines lies in the Pacific Ring of Fire, between the Philippine Sea Plate on the east and the Eurasian Plate on the west. Plates subduct along the Philippine Trench on the east and the Manila Trench on the west, which is why the country has many volcanoes and earthquakes.",
                "Scientists locate an earthquake's epicenter using seismic waves. P-waves (primary waves) travel faster and arrive first; S-waves (secondary waves) arrive later. The bigger the time gap between them, the farther the epicenter. Distances from at least three recording stations are needed to pinpoint it, a method called triangulation."
              ] }
          ],
          examples: [
            { title: "How far does a plate move?", problem: "A plate moves at an average rate of 5 cm per year. How far does it move in 1,000,000 years? Give the answer in kilometres.",
              steps: [
                "Distance = rate × time = 5 cm/year × 1,000,000 years = 5,000,000 cm.",
                "Convert to metres: 5,000,000 cm ÷ 100 = 50,000 m.",
                "Convert to kilometres: 50,000 m ÷ 1,000 = 50 km."
              ],
              answer: "The plate moves 50 km in one million years. Slow motion adds up over geologic time." },
            { title: "Identifying a boundary", problem: "An oceanic plate meets a continental plate. Scientists find a deep trench offshore and a line of volcanoes on land. What type of boundary is this?",
              steps: [
                "A trench shows that one plate is bending and sinking beneath another.",
                "The denser oceanic plate is the one that subducts.",
                "As the sinking plate goes deeper, magma forms and rises to build volcanoes on the plate above.",
                "Plates moving toward each other make a convergent boundary."
              ],
              answer: "It is a convergent boundary with subduction." }
          ],
          terms: [
            ["lithosphere", "The rigid outer layer of the Earth, made of the crust and uppermost mantle."],
            ["asthenosphere", "The hot, soft, slowly flowing layer of the mantle beneath the plates."],
            ["subduction", "The sinking of one plate beneath another."],
            ["Pangaea", "The ancient supercontinent proposed by Alfred Wegener."],
            ["seafloor spreading", "The formation of new ocean floor at mid-ocean ridges."],
            ["triangulation", "Locating an epicenter using distances from at least three stations."]
          ],
          points: [
            "The lithosphere is broken into plates that move a few centimetres per year.",
            "Plates move apart at divergent, together at convergent, and past each other at transform boundaries.",
            "Denser oceanic crust subducts, forming trenches and volcanoes.",
            "The Philippines is in the Pacific Ring of Fire, bounded by trenches on both sides.",
            "P-waves arrive before S-waves; three stations are needed to locate an epicenter."
          ]
        },
        {
          title: "Coordination in the Body, DNA and Protein Synthesis",
          summary: "The nervous and endocrine systems keep the body working as one, while DNA carries the instructions for building every protein in the body. This lesson links body control to the genetic code.",
          sections: [
            { heading: "The nervous and endocrine systems",
              body: [
                "The nervous system controls the body with fast electrical signals. Its basic cell is the neuron. Dendrites receive signals, the cell body processes them, and the axon carries them away to the next cell. The central nervous system (CNS) is the brain and spinal cord. The peripheral nervous system (PNS) is made of the nerves that connect the CNS to the rest of the body.",
                "The endocrine system controls the body more slowly, using chemical messengers called hormones. Glands release hormones into the blood. The pituitary gland controls many other glands. The thyroid gland controls the rate at which the body uses energy. The adrenal glands release adrenaline during stress. The pancreas releases insulin, which lowers blood sugar, and glucagon, which raises it."
              ] },
            { heading: "Homeostasis and feedback",
              body: [
                "Homeostasis means keeping the body's internal conditions stable, such as temperature and blood sugar. The body mostly uses negative feedback: when a condition moves away from normal, the body responds to bring it back. After a meal, blood sugar rises, so the pancreas releases insulin; cells take in sugar and the level returns to normal."
              ] },
            { heading: "DNA and how proteins are made",
              body: [
                "DNA (deoxyribonucleic acid) is the molecule that stores genetic information. It is shaped like a twisted ladder called a double helix. The ‘rungs’ are pairs of nitrogen bases: adenine (A) always pairs with thymine (T), and guanine (G) always pairs with cytosine (C). RNA is a related molecule that is single-stranded and has uracil (U) in place of thymine.",
                "A gene is a section of DNA that holds the instructions for one protein. Proteins are made in two steps.",
                "A mutation is a change in the DNA base sequence. It may change the protein that is made, which can be harmful, helpful or have no effect."
              ],
              list: [
                "Transcription: in the nucleus, the DNA code is copied into messenger RNA (mRNA). The pairing is A→U, T→A, G→C, C→G.",
                "Translation: at the ribosome, the mRNA is read three bases at a time. Each group of three bases is a codon and codes for one amino acid. Transfer RNA (tRNA) brings the matching amino acids, which are joined into a chain that folds into a protein."
              ] }
          ],
          examples: [
            { title: "Complementary DNA strand", problem: "One strand of DNA reads ATGCCA. What is the complementary DNA strand?",
              steps: [
                "Use the DNA pairing rules: A pairs with T, and G pairs with C.",
                "Pair each base in order: A→T, T→A, G→C, C→G, C→G, A→T."
              ],
              answer: "The complementary strand is TACGGT." },
            { title: "From DNA to protein", problem: "A DNA template strand reads TAC GGA ACT. Write the mRNA and the result of translation. (AUG codes for methionine and is the start codon, CCU codes for proline, and UGA is a stop codon.)",
              steps: [
                "Transcribe using A→U, T→A, G→C, C→G.",
                "TAC becomes AUG; GGA becomes CCU; ACT becomes UGA.",
                "The mRNA is AUG CCU UGA.",
                "Translate: AUG = methionine (start), CCU = proline, UGA = stop."
              ],
              answer: "mRNA: AUG CCU UGA. The chain is methionine–proline, and then translation stops." }
          ],
          terms: [
            ["neuron", "A nerve cell that carries electrical signals."],
            ["hormone", "A chemical messenger released by a gland into the blood."],
            ["homeostasis", "Keeping the body's internal conditions stable."],
            ["transcription", "Copying the DNA code into mRNA in the nucleus."],
            ["translation", "Using the mRNA code at the ribosome to build a protein."],
            ["codon", "A group of three mRNA bases that codes for one amino acid."]
          ],
          points: [
            "Nerves send fast electrical signals; hormones are slower chemical signals carried by blood.",
            "Insulin lowers blood sugar and glucagon raises it, an example of negative feedback.",
            "In DNA, A pairs with T and G pairs with C; RNA uses U instead of T.",
            "DNA → mRNA (transcription) → protein (translation)."
          ]
        },
        {
          title: "Gas Laws and Chemical Reactions",
          summary: "Gases change volume in predictable ways when pressure or temperature changes, and substances change into new ones during chemical reactions. Both can be described with simple equations.",
          sections: [
            { heading: "The behavior of gases",
              body: [
                "According to the kinetic molecular theory, gas particles are far apart and always moving quickly in random directions. They hit the walls of their container, and these collisions cause pressure. Heating a gas makes its particles move faster.",
                "In gas law problems, temperature must be in kelvin (K), the absolute temperature scale. K = °C + 273. So 27°C = 300 K."
              ] },
            { heading: "Boyle's law and Charles's law",
              body: [
                "Boyle's law: at constant temperature, the volume of a fixed amount of gas is inversely proportional to its pressure. When pressure goes up, volume goes down. In symbols, P₁V₁ = P₂V₂. Squeezing a sealed syringe is an example: pushing the plunger increases the pressure and decreases the volume.",
                "Charles's law: at constant pressure, the volume of a fixed amount of gas is directly proportional to its kelvin temperature. When temperature goes up, volume goes up. In symbols, V₁ ÷ T₁ = V₂ ÷ T₂. A balloon left under the hot sun expands, and a balloon placed in a refrigerator shrinks."
              ] },
            { heading: "Chemical reactions and equations",
              body: [
                "In a chemical reaction, the starting substances (reactants) change into new substances (products). Signs of a reaction include a change in color, release of gas, formation of a solid called a precipitate, and a change in temperature or release of light.",
                "The law of conservation of mass says that atoms are not created or destroyed in a reaction, so a chemical equation must be balanced: each kind of atom must appear in the same number on both sides. We balance by changing coefficients, the numbers in front of formulas, never the subscripts."
              ],
              list: [
                "Synthesis (combination): A + B → AB",
                "Decomposition: AB → A + B",
                "Single replacement: A + BC → AC + B",
                "Double replacement: AB + CD → AD + CB",
                "Combustion: a fuel reacts with oxygen and releases heat; fuels containing carbon and hydrogen produce carbon dioxide and water"
              ] }
          ],
          examples: [
            { title: "Boyle's law", problem: "A gas has a volume of 2.0 L at a pressure of 1.0 atm. If the pressure is raised to 4.0 atm at constant temperature, what is the new volume?",
              steps: [
                "Write the formula: P₁V₁ = P₂V₂.",
                "Solve for V₂: V₂ = P₁V₁ ÷ P₂.",
                "Substitute: V₂ = (1.0 atm × 2.0 L) ÷ 4.0 atm = 0.50 L.",
                "Check: the pressure became 4 times greater, so the volume should be one-fourth. 2.0 L ÷ 4 = 0.50 L."
              ],
              answer: "The new volume is 0.50 L." },
            { title: "Charles's law", problem: "A balloon holds 3.0 L of air at 27°C. What is its volume at 127°C if the pressure stays the same?",
              steps: [
                "Convert to kelvin: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.",
                "Write the formula: V₁ ÷ T₁ = V₂ ÷ T₂, so V₂ = V₁ × T₂ ÷ T₁.",
                "Substitute: V₂ = 3.0 L × 400 K ÷ 300 K = 4.0 L."
              ],
              answer: "The balloon expands to 4.0 L." }
          ],
          terms: [
            ["pressure", "The force of gas particles hitting the walls of a container, per unit area."],
            ["kelvin", "The unit of absolute temperature; K = °C + 273."],
            ["reactant", "A starting substance in a chemical reaction."],
            ["product", "A new substance formed in a chemical reaction."],
            ["coefficient", "The number written in front of a formula in a chemical equation."],
            ["combustion", "A reaction of a fuel with oxygen that releases heat."]
          ],
          points: [
            "Boyle's law: P₁V₁ = P₂V₂ (pressure up, volume down, at constant temperature).",
            "Charles's law: V₁ ÷ T₁ = V₂ ÷ T₂ (temperature up, volume up, at constant pressure).",
            "Always change °C to kelvin before using a gas law.",
            "A balanced equation has the same number of each kind of atom on both sides.",
            "Example of a balanced equation: CH₄ + 2O₂ → CO₂ + 2H₂O."
          ]
        }
      ],
      questions: [
        ["At which type of plate boundary do two plates move away from each other?", "Divergent boundary", "Convergent boundary", "Transform boundary", "Subduction boundary", 0, "At a divergent boundary plates move apart and magma rises to form new crust."],
        ["When an oceanic plate collides with a continental plate, which one subducts and why?", "The oceanic plate, because it is denser", "The oceanic plate, because it is thicker", "The continental plate, because it is denser", "The continental plate, because it is older", 0, "Oceanic crust is thinner but denser than continental crust, so it sinks beneath the continental plate."],
        ["A plate moves 4 cm per year. How far does it move in 500,000 years?", "20 km", "2 km", "200 km", "2,000 km", 0, "4 cm × 500,000 = 2,000,000 cm, which is 20,000 m or 20 km."],
        ["What is the least number of recording stations needed to locate an earthquake's epicenter?", "Three", "One", "Two", "Five", 0, "Triangulation uses the distances from at least three stations; the epicenter is where the three distance circles meet."],
        ["Which hormone lowers the level of sugar in the blood?", "Insulin", "Glucagon", "Adrenaline", "Thyroxine", 1, "Insulin from the pancreas helps cells take in sugar, lowering blood sugar. Glucagon does the opposite."],
        ["One DNA strand reads GATTCA. What is the complementary DNA strand?", "CTAAGT", "CUAAGU", "GATTCA", "ACTTAG", 1, "A pairs with T and G pairs with C, so G→C, A→T, T→A, T→A, C→G, A→T gives CTAAGT."],
        ["Where in the cell does translation take place?", "At the ribosome", "Inside the nucleus", "In the cell membrane", "In the dendrite", 1, "Transcription happens in the nucleus, but translation, the building of the protein, happens at the ribosome."],
        ["A DNA template strand reads TAC. Which mRNA codon is transcribed from it?", "AUG", "ATG", "UAC", "TUG", 1, "Using A→U, T→A and C→G, the template TAC is transcribed as AUG. RNA has uracil, not thymine."],
        ["A gas occupies 6.0 L at 1.0 atm. What is its volume at 3.0 atm if the temperature stays constant?", "2.0 L", "18 L", "3.0 L", "9.0 L", 2, "By Boyle's law, V₂ = P₁V₁ ÷ P₂ = (1.0 × 6.0) ÷ 3.0 = 2.0 L."],
        ["What is 27°C on the kelvin scale?", "300 K", "246 K", "273 K", "327 K", 2, "K = °C + 273, so 27 + 273 = 300 K."],
        ["Which equation is correctly balanced?", "CH₄ + 2O₂ → CO₂ + 2H₂O", "CH₄ + O₂ → CO₂ + 2H₂O", "CH₄ + 2O₂ → CO₂ + H₂O", "CH₄ + O₂ → CO₂ + H₂O", 2, "Only the first has 1 C, 4 H and 4 O atoms on each side."],
        ["A gas has a volume of 2.0 L at 300 K. At constant pressure, what is its volume at 600 K?", "4.0 L", "1.0 L", "2.0 L", "6.0 L", 2, "By Charles's law, V₂ = V₁ × T₂ ÷ T₁ = 2.0 × 600 ÷ 300 = 4.0 L. Doubling the kelvin temperature doubles the volume."]
      ]
    },
    11: {
      course: "Grade 11 Earth and Life Science",
      lessons: [
        {
          title: "Earth's Structure, Minerals, Rocks and Geologic Hazards",
          summary: "Study what the Earth is made of, from its layers down to its minerals and rocks, and the natural hazards that come from a geologically active planet like ours.",
          sections: [
            { heading: "The layers of the Earth",
              body: [
                "The Earth has a radius of about 6,400 km and is made of layers that differ in composition and state. Scientists learned about these layers mainly by studying how seismic waves from earthquakes travel through the planet."
              ],
              list: [
                "Crust: the thin, solid, rocky outer layer where we live. It is thinnest under the oceans and thickest under mountains.",
                "Mantle: the thickest layer, made of hot rock that flows very slowly. It extends to a depth of about 2,900 km.",
                "Outer core: liquid iron and nickel. Its movement produces the Earth's magnetic field.",
                "Inner core: a solid ball of iron and nickel. It is extremely hot but stays solid because of very high pressure."
              ] },
            { heading: "Minerals and their properties",
              body: [
                "A mineral is a naturally occurring, inorganic solid with a definite chemical composition and an orderly crystal structure. Quartz, calcite and gold are minerals. Geologists identify minerals by testing their physical properties."
              ],
              list: [
                "Hardness: resistance to being scratched, ranked on the Mohs scale from 1 (talc, the softest) to 10 (diamond, the hardest). A harder mineral scratches a softer one.",
                "Luster: how the surface reflects light, such as metallic or glassy.",
                "Streak: the color of the mineral's powder when rubbed on an unglazed tile. It is more reliable than the color of the sample.",
                "Cleavage and fracture: whether the mineral breaks along smooth, flat surfaces (cleavage) or irregularly (fracture)."
              ] },
            { heading: "Rocks and the rock cycle",
              body: [
                "A rock is a natural solid made of one or more minerals. Rocks are grouped by how they form.",
                "The rock cycle describes how any rock can change into another type over time through melting, cooling, weathering, erosion, compaction, heat and pressure."
              ],
              list: [
                "Igneous rocks form when magma or lava cools and hardens. Granite cools slowly underground and has large crystals; basalt cools quickly at the surface and has small crystals.",
                "Sedimentary rocks form when sediments such as sand, mud or shells are deposited, compacted and cemented. Sandstone and limestone are examples, and they often contain fossils.",
                "Metamorphic rocks form when existing rocks are changed by heat and pressure without melting. Limestone becomes marble, and shale becomes slate."
              ] },
            { heading: "Geologic hazards",
              body: [
                "A hazard is a natural event that may harm people and property. Earthquakes can cause ground shaking, ground rupture, landslides, tsunamis and liquefaction, in which loose, water-soaked soil temporarily behaves like a liquid. Volcanoes bring ashfall, lava flows, pyroclastic flows and lahar. Heavy rain on steep slopes triggers landslides. Hazard maps prepared by government agencies show which areas are at risk, so communities can plan evacuation routes and avoid building in danger zones."
              ] }
          ],
          examples: [
            { title: "Identifying a mineral by hardness", problem: "An unknown mineral scratches calcite (hardness 3) but is scratched by quartz (hardness 7). It cannot scratch ordinary glass (hardness about 5.5). What can you say about its hardness?",
              steps: [
                "It scratches calcite, so its hardness is greater than 3.",
                "It is scratched by quartz, so its hardness is less than 7.",
                "It cannot scratch glass, so its hardness is less than about 5.5.",
                "Combine the clues: the hardness is between 3 and 5.5."
              ],
              answer: "Its hardness is between 3 and 5.5 on the Mohs scale, so minerals such as fluorite (4) are possible." },
            { title: "Classifying rock samples", problem: "Sample A has visible layers and contains shell fossils. Sample B is dark with very fine crystals and was collected from a hardened lava flow. Classify each.",
              steps: [
                "Layers and fossils show that Sample A formed from deposited sediments, so it is sedimentary.",
                "Sample B came from cooled lava, so it is igneous.",
                "Its fine crystals show that it cooled quickly at the surface, like basalt."
              ],
              answer: "Sample A is a sedimentary rock; Sample B is an igneous rock that cooled quickly at the surface." }
          ],
          terms: [
            ["mineral", "A naturally occurring inorganic solid with a definite composition and crystal structure."],
            ["Mohs scale", "A scale from 1 to 10 that ranks minerals by hardness."],
            ["streak", "The color of a mineral in powdered form."],
            ["igneous rock", "Rock formed from cooled and hardened magma or lava."],
            ["metamorphic rock", "Rock changed by heat and pressure without melting."],
            ["liquefaction", "The process in which shaken, water-soaked soil behaves like a liquid."]
          ],
          points: [
            "Earth's layers are the crust, mantle, liquid outer core and solid inner core.",
            "Minerals are identified by hardness, luster, streak, and cleavage or fracture.",
            "Rocks are igneous, sedimentary or metamorphic, and the rock cycle links all three.",
            "Hazard maps help communities prepare for earthquakes, eruptions and landslides."
          ]
        },
        {
          title: "Origin of Life, Cells and Bioenergetics",
          summary: "Trace how life may have begun on the early Earth, compare the two basic kinds of cells, and follow how living things capture and release energy through photosynthesis and cellular respiration.",
          sections: [
            { heading: "The beginning of life",
              body: [
                "The Earth is about 4.6 billion years old. The oldest widely accepted fossils are about 3.5 billion years old. They include stromatolites, layered rocks built by communities of microorganisms such as cyanobacteria. Cyanobacteria carried out photosynthesis and slowly added oxygen to the atmosphere.",
                "One scientific explanation for how life began is the primordial soup hypothesis of Alexander Oparin and J.B.S. Haldane. It proposes that simple chemicals on the early Earth, powered by energy such as lightning, formed the organic molecules needed for life. In 1953, Stanley Miller and Harold Urey tested this idea. They passed electric sparks through a mixture of gases thought to resemble the early atmosphere and obtained amino acids, the building blocks of proteins."
              ] },
            { heading: "Cells: prokaryotic and eukaryotic",
              body: [
                "The cell theory states that all living things are made of cells, the cell is the basic unit of life, and all cells come from existing cells.",
                "Prokaryotic cells have no true nucleus and no membrane-bound organelles; their DNA floats in the cytoplasm. Bacteria are prokaryotes. Eukaryotic cells have a nucleus that encloses the DNA and have membrane-bound organelles such as mitochondria. Plants, animals, fungi and protists are eukaryotes. Eukaryotic cells are generally larger and more complex."
              ] },
            { heading: "Photosynthesis and cellular respiration",
              body: [
                "Bioenergetics is the study of how energy flows through living things. The energy ‘currency’ of the cell is a molecule called ATP (adenosine triphosphate).",
                "Photosynthesis takes place in the chloroplasts of plants and algae. Using light energy trapped by the green pigment chlorophyll, it turns carbon dioxide and water into glucose and oxygen: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. It has two stages. The light-dependent reactions capture light energy and split water, releasing oxygen. The Calvin cycle uses that energy to build glucose from carbon dioxide.",
                "Cellular respiration releases the energy stored in glucose: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (ATP). It begins with glycolysis in the cytoplasm, which splits glucose and gives a net gain of 2 ATP. When oxygen is present (aerobic respiration), the Krebs cycle and the electron transport chain in the mitochondria release much more ATP. Without oxygen, cells use fermentation, which yields only the 2 ATP from glycolysis. Fermentation by yeast produces alcohol and carbon dioxide; in our muscle cells it produces lactic acid.",
                "Notice that the two processes are nearly opposites: the products of one are the raw materials of the other."
              ] }
          ],
          examples: [
            { title: "Checking that the photosynthesis equation is balanced", problem: "Show that 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ has the same number of each atom on both sides.",
              steps: [
                "Carbon: left side 6 × 1 = 6; right side 6 in glucose. Balanced.",
                "Hydrogen: left side 6 × 2 = 12; right side 12 in glucose. Balanced.",
                "Oxygen: left side (6 × 2) + (6 × 1) = 18; right side 6 in glucose + (6 × 2) = 18. Balanced."
              ],
              answer: "Each side has 6 carbon, 12 hydrogen and 18 oxygen atoms, so the equation is balanced." },
            { title: "Classifying a cell", problem: "Under a powerful microscope, a cell shows no nucleus, and its DNA lies freely in the cytoplasm. A second cell has a nucleus, mitochondria and chloroplasts. Classify both cells.",
              steps: [
                "No nucleus and free DNA are features of a prokaryotic cell, such as a bacterium.",
                "A nucleus and membrane-bound organelles are features of a eukaryotic cell.",
                "Chloroplasts are found in plants and algae, not in animals."
              ],
              answer: "The first cell is prokaryotic; the second is a eukaryotic cell from a plant or alga." }
          ],
          terms: [
            ["stromatolite", "A layered rock structure built by ancient communities of microorganisms."],
            ["prokaryote", "An organism whose cells have no true nucleus, such as a bacterium."],
            ["eukaryote", "An organism whose cells have a nucleus and membrane-bound organelles."],
            ["ATP", "Adenosine triphosphate, the molecule cells use as their energy currency."],
            ["photosynthesis", "The process that uses light to make glucose from carbon dioxide and water."],
            ["fermentation", "The release of a small amount of energy from glucose without oxygen."]
          ],
          points: [
            "The oldest fossils, about 3.5 billion years old, are of microorganisms.",
            "Miller and Urey showed that amino acids can form from simple chemicals.",
            "Prokaryotes have no nucleus; eukaryotes do.",
            "Photosynthesis stores energy in glucose; cellular respiration releases it as ATP.",
            "Aerobic respiration yields far more ATP than fermentation."
          ]
        },
        {
          title: "Genetics, Evolution and Ecology",
          summary: "Follow how traits are inherited, how populations change over many generations, and how organisms depend on one another and on their environment.",
          sections: [
            { heading: "Mendelian genetics",
              body: [
                "Gregor Mendel studied garden peas and discovered basic rules of inheritance. Each organism has two alleles for a trait, one from each parent. A dominant allele (written with a capital letter, like T) shows its effect even when only one copy is present. A recessive allele (small letter, like t) shows only when two copies are present.",
                "An organism with two identical alleles (TT or tt) is homozygous. One with two different alleles (Tt) is heterozygous. Mendel's law of segregation says the two alleles separate when sex cells form, so each sex cell carries only one. A Punnett square predicts the possible offspring of a cross."
              ] },
            { heading: "Evolution by natural selection",
              body: [
                "Evolution is the change in the inherited traits of a population over many generations. Charles Darwin explained how it happens through natural selection."
              ],
              list: [
                "Individuals in a population vary in their traits, and many of these traits are inherited.",
                "More offspring are produced than the environment can support, so they compete for food, space and mates.",
                "Individuals with traits better suited to the environment are more likely to survive and reproduce.",
                "Over many generations, helpful traits become more common in the population.",
                "Evidence for evolution includes fossils, homologous structures (body parts with a similar bone pattern but different uses, like a human arm and a bat wing), and similarities in DNA."
              ] },
            { heading: "Ecology and interdependence",
              body: [
                "Ecology is the study of how organisms interact with each other and their environment. Energy enters most ecosystems as sunlight captured by producers, then passes to consumers through food chains and food webs. Each feeding step is a trophic level. Only about 10% of the energy at one trophic level is passed on to the next; the rest is used by the organisms or lost as heat. This is why food chains are short and why there are fewer top predators than plants.",
                "Organisms also live in close relationships called symbiosis. In mutualism both benefit, as with bees and flowers. In commensalism one benefits and the other is unaffected, as with orchids growing on tree branches. In parasitism one benefits and the other is harmed, as with ticks on a dog.",
                "A population grows until it nears the carrying capacity, the largest population an environment can support. Limiting factors such as food, water, space, disease and predators keep it in check. Biodiversity, the variety of life, makes ecosystems more stable; the Philippines is one of the world's most biodiverse countries, so protecting its forests and reefs is important."
              ] }
          ],
          examples: [
            { title: "Monohybrid cross", problem: "In pea plants, tall (T) is dominant over short (t). Two heterozygous tall plants (Tt × Tt) are crossed. What are the expected genotype and phenotype ratios?",
              steps: [
                "Each parent can pass on T or t.",
                "Fill in the Punnett square: TT, Tt, Tt, tt.",
                "Genotype ratio: 1 TT : 2 Tt : 1 tt.",
                "TT and Tt plants are tall; only tt is short. Phenotype ratio: 3 tall : 1 short."
              ],
              answer: "Genotypes 1 TT : 2 Tt : 1 tt; phenotypes 3 tall : 1 short (75% tall, 25% short)." },
            { title: "The 10% rule", problem: "In a grassland food chain, grass → grasshopper → frog → snake, the grass stores 10,000 kJ of energy. About how much energy reaches the snake?",
              steps: [
                "Grasshoppers receive about 10% of 10,000 kJ = 1,000 kJ.",
                "Frogs receive about 10% of 1,000 kJ = 100 kJ.",
                "Snakes receive about 10% of 100 kJ = 10 kJ."
              ],
              answer: "Only about 10 kJ reaches the snake." }
          ],
          terms: [
            ["heterozygous", "Having two different alleles for a trait, such as Tt."],
            ["natural selection", "The process in which better-suited individuals survive and reproduce more."],
            ["homologous structures", "Body parts with similar structure but different functions, showing common ancestry."],
            ["trophic level", "A feeding step in a food chain."],
            ["mutualism", "A relationship in which both organisms benefit."],
            ["carrying capacity", "The largest population an environment can support."]
          ],
          points: [
            "A Tt × Tt cross gives a 3 : 1 phenotype ratio and a 1 : 2 : 1 genotype ratio.",
            "Natural selection acts on inherited variation in a population.",
            "Only about 10% of energy passes from one trophic level to the next.",
            "Symbiosis includes mutualism, commensalism and parasitism.",
            "Limiting factors keep populations near the carrying capacity."
          ]
        }
      ],
      questions: [
        ["Which layer of the Earth is liquid and produces the planet's magnetic field?", "Outer core", "Inner core", "Mantle", "Crust", 0, "The outer core is liquid iron and nickel, and its movement generates the Earth's magnetic field."],
        ["A mineral scratches fluorite (hardness 4) but is scratched by quartz (hardness 7). What is its hardness range?", "Between 4 and 7", "Less than 4", "Greater than 7", "Between 1 and 4", 0, "A harder mineral scratches a softer one, so this mineral is harder than 4 but softer than 7."],
        ["Limestone exposed to great heat and pressure becomes marble. What type of rock is marble?", "Metamorphic", "Igneous", "Sedimentary", "Volcanic", 0, "Metamorphic rocks form when existing rocks are changed by heat and pressure without melting."],
        ["During an earthquake, water-soaked soil behaves like a liquid and buildings sink or tilt. What is this hazard called?", "Liquefaction", "Ground rupture", "Lahar", "Tsunami", 0, "Liquefaction happens when shaking makes loose, water-soaked soil temporarily act like a liquid."],
        ["What did the Miller-Urey experiment of 1953 produce from simple gases and electric sparks?", "Amino acids", "Living cells", "DNA molecules", "Chlorophyll", 1, "The experiment produced amino acids, showing that building blocks of life can form from simple chemicals."],
        ["Which feature identifies a cell as prokaryotic?", "It has no true nucleus", "It has many mitochondria", "It has a nucleus with DNA", "It has large chloroplasts", 1, "Prokaryotic cells lack a true nucleus and membrane-bound organelles; their DNA lies in the cytoplasm."],
        ["What are the products of photosynthesis?", "Glucose and oxygen", "Carbon dioxide and water", "Glucose and carbon dioxide", "Oxygen and water", 1, "Photosynthesis turns carbon dioxide and water into glucose and oxygen using light energy."],
        ["Where in the cell does glycolysis take place?", "In the cytoplasm", "In the mitochondria", "In the chloroplast", "In the nucleus", 1, "Glycolysis occurs in the cytoplasm; the Krebs cycle and electron transport chain occur in the mitochondria."],
        ["In a cross of Tt × Tt, where tall (T) is dominant, what fraction of the offspring is expected to be short?", "1/4", "1/2", "3/4", "None", 2, "The Punnett square gives TT, Tt, Tt and tt. Only tt is short, which is 1 out of 4."],
        ["Producers in a food chain store 5,000 kJ of energy. About how much energy is available to the secondary consumers?", "50 kJ", "500 kJ", "5 kJ", "4,500 kJ", 2, "Primary consumers get 10% of 5,000 kJ = 500 kJ, and secondary consumers get 10% of 500 kJ = 50 kJ."],
        ["Bees get nectar from flowers and carry pollen from one flower to another. What relationship is this?", "Mutualism", "Commensalism", "Parasitism", "Competition", 2, "Both the bee and the flower benefit, which is mutualism."],
        ["The arm of a human and the wing of a bat have a similar bone pattern but different uses. What are they called?", "Homologous structures", "Trophic structures", "Recessive structures", "Limiting structures", 2, "Homologous structures share a similar build because of common ancestry, even though they are used differently."]
      ]
    },
    12: {
      course: "Grade 12 Physical Science",
      lessons: [
        {
          title: "Formation of the Elements, Atomic Structure and Intermolecular Forces",
          summary: "Learn where the elements came from, how our picture of the atom developed, and how the forces between molecules explain properties such as boiling point.",
          sections: [
            { heading: "How the elements were formed",
              body: [
                "According to the Big Bang theory, the universe began about 13.8 billion years ago from an extremely hot, dense state and has been expanding ever since. In the first few minutes, protons and neutrons joined to form the lightest nuclei: hydrogen, helium and a trace of lithium. This is called Big Bang nucleosynthesis.",
                "Heavier elements were made later inside stars. In stellar nucleosynthesis, nuclear fusion joins light nuclei into heavier ones and releases energy. Stars fuse hydrogen into helium, and massive stars continue making carbon, oxygen and other elements up to iron. Fusing iron does not release energy, so elements heavier than iron form mainly by neutron capture in violent events such as supernova explosions and collisions of neutron stars. These events scatter the elements into space, where they become part of new stars, planets and living things."
              ] },
            { heading: "Atomic structure and models of the atom",
              body: [
                "The atomic number (Z) is the number of protons; the mass number (A) is protons plus neutrons. Atoms of the same element with different numbers of neutrons are isotopes, such as carbon-12 and carbon-14. Henry Moseley showed that the elements are best arranged by atomic number. Elements can also be made in laboratories; technetium was the first element to be produced artificially."
              ],
              list: [
                "Dalton: the atom is a tiny, solid, indivisible sphere.",
                "Thomson: discovered the electron and pictured negative electrons scattered in a positive sphere.",
                "Rutherford: his gold foil experiment showed that the atom is mostly empty space with a tiny, dense, positive nucleus.",
                "Bohr: electrons move around the nucleus in fixed energy levels.",
                "Quantum mechanical model: electrons are found in regions of probability called orbitals."
              ] },
            { heading: "Polarity and intermolecular forces",
              body: [
                "Electronegativity is an atom's ability to attract shared electrons. When two bonded atoms differ in electronegativity, the electrons are shared unequally and the bond is polar. A molecule is polar if it has polar bonds arranged so that their effects do not cancel. Water is polar because it is bent. Carbon dioxide has polar bonds, but it is linear and symmetrical, so the molecule is nonpolar.",
                "Intermolecular forces (IMF) are attractions between molecules. They are weaker than the bonds inside a molecule, but they control properties like boiling point. The stronger the IMF, the more energy is needed to pull molecules apart, so the higher the boiling point. ‘Like dissolves like’: polar substances dissolve in polar solvents, and nonpolar in nonpolar."
              ],
              list: [
                "London dispersion forces: weak, temporary attractions present in all molecules, and the only IMF in nonpolar ones.",
                "Dipole-dipole forces: attractions between the opposite partial charges of polar molecules.",
                "Hydrogen bonding: an especially strong dipole-dipole force when hydrogen is bonded to nitrogen, oxygen or fluorine, as in water."
              ] }
          ],
          examples: [
            { title: "Protons, neutrons and electrons", problem: "How many protons, neutrons and electrons are in a neutral atom of iron-56? The atomic number of iron is 26.",
              steps: [
                "Protons = atomic number = 26.",
                "Neutrons = mass number − atomic number = 56 − 26 = 30.",
                "A neutral atom has equal protons and electrons, so electrons = 26."
              ],
              answer: "26 protons, 30 neutrons and 26 electrons." },
            { title: "Explaining boiling points", problem: "Water (H₂O, molar mass 18 g/mol) boils at 100°C, but methane (CH₄, molar mass 16 g/mol) boils at about −162°C. Explain the large difference.",
              steps: [
                "The two molecules have nearly the same mass, so mass does not explain the difference.",
                "Methane is nonpolar, so its molecules attract only through weak London dispersion forces.",
                "Water is polar and has hydrogen bonded to oxygen, so its molecules form strong hydrogen bonds.",
                "Stronger attractions need more energy to break, which means a higher boiling point."
              ],
              answer: "Water has hydrogen bonding while methane has only London dispersion forces, so water boils at a much higher temperature." }
          ],
          terms: [
            ["nucleosynthesis", "The formation of new atomic nuclei, as in the Big Bang or in stars."],
            ["nuclear fusion", "The joining of light nuclei to form a heavier nucleus, releasing energy."],
            ["isotopes", "Atoms of the same element with different numbers of neutrons."],
            ["electronegativity", "The ability of an atom to attract shared electrons."],
            ["intermolecular forces", "Attractions between molecules."],
            ["hydrogen bonding", "A strong attraction between molecules in which H is bonded to N, O or F."]
          ],
          points: [
            "The Big Bang produced hydrogen, helium and a trace of lithium.",
            "Stars make elements up to iron by fusion; heavier elements form in events such as supernovae.",
            "Rutherford discovered the nucleus; Bohr proposed fixed energy levels.",
            "Molecular polarity depends on both bond polarity and molecular shape.",
            "Stronger intermolecular forces mean higher boiling points."
          ]
        },
        {
          title: "Chemical Reactions, Limiting Reactants, Energy Sources and Household Chemicals",
          summary: "Find out what makes reactions go faster or slower, how to tell which reactant runs out first, where our energy comes from, and how to use common household chemicals safely.",
          sections: [
            { heading: "Collision theory and reaction rates",
              body: [
                "The collision theory says that particles must collide in order to react, and the collisions must have enough energy and the proper orientation. The minimum energy needed for a reaction to happen is the activation energy. Anything that causes more effective collisions makes a reaction faster."
              ],
              list: [
                "Temperature: hotter particles move faster and collide more often and with more energy. This is why food spoils more slowly in a refrigerator.",
                "Concentration: more particles in the same space means more collisions.",
                "Surface area: smaller pieces expose more particles. Powdered sugar dissolves and reacts faster than a sugar cube.",
                "Catalyst: a substance that speeds up a reaction by lowering the activation energy without being used up. Enzymes are catalysts in living things."
              ] },
            { heading: "Limiting and excess reactants",
              body: [
                "Reactants combine in the mole ratio shown by the coefficients of the balanced equation. The limiting reactant is the one that is completely used up first; it determines how much product can form. The reactant left over is the excess reactant.",
                "To find the limiting reactant: (1) balance the equation, (2) convert the given masses to moles, (3) use the mole ratio to see which reactant runs out first, and (4) calculate the product from the limiting reactant."
              ] },
            { heading: "Energy sources",
              body: [
                "Most energy we use comes from chemical or physical changes. Fossil fuels (coal, oil and natural gas) release heat by combustion, but they are nonrenewable and give off carbon dioxide. Renewable sources are replaced naturally: geothermal energy from the Earth's internal heat, hydroelectric energy from flowing water, solar energy, wind energy and biomass. The Philippines is one of the world's leading producers of geothermal electricity, with plants in places such as Albay, Laguna and Leyte. Batteries store energy in chemicals and release it as electricity."
              ] },
            { heading: "Household chemicals and safety",
              body: [
                "Many cleaning and personal care products work because of their chemistry. Soaps and detergents contain surfactants, molecules with one end attracted to water and the other end attracted to oil, so they lift grease and carry it away with water. Bleach contains sodium hypochlorite, which removes stains and kills germs. Vinegar contains acetic acid, baking soda is sodium bicarbonate, and muriatic acid is hydrochloric acid.",
                "Always read the label, follow the directions and store chemicals away from food and children. Never mix bleach with ammonia or with acids such as muriatic acid, because these mixtures release toxic gases."
              ] }
          ],
          examples: [
            { title: "Finding the limiting reactant", problem: "Ammonia is made by the reaction N₂ + 3H₂ → 2NH₃. If 28 g of N₂ reacts with 9 g of H₂, which is the limiting reactant and how many grams of NH₃ can form? (Molar masses: N₂ = 28 g/mol, H₂ = 2 g/mol, NH₃ = 17 g/mol)",
              steps: [
                "Convert to moles: N₂ = 28 g ÷ 28 g/mol = 1 mol; H₂ = 9 g ÷ 2 g/mol = 4.5 mol.",
                "From the equation, 1 mol of N₂ needs 3 mol of H₂.",
                "We have 4.5 mol of H₂, more than the 3 mol needed, so H₂ is in excess and N₂ is the limiting reactant.",
                "1 mol of N₂ produces 2 mol of NH₃.",
                "Mass of NH₃ = 2 mol × 17 g/mol = 34 g.",
                "Excess H₂ = 4.5 mol − 3 mol = 1.5 mol, or 3 g. Check: 28 g of N₂ + 6 g of H₂ used = 34 g of NH₃."
              ],
              answer: "N₂ is the limiting reactant, and 34 g of NH₃ can form, with 3 g of H₂ left over." },
            { title: "Reaction rate at home", problem: "Two identical fizzing antacid tablets are dropped into equal glasses of water at the same temperature. One tablet is whole, and the other was crushed into powder. Which reacts faster, and why?",
              steps: [
                "The only difference is the size of the pieces, so the factor being tested is surface area.",
                "Crushing exposes many more particles of the tablet to the water.",
                "More exposed particles means more collisions each second."
              ],
              answer: "The crushed tablet reacts faster because it has a larger surface area." }
          ],
          terms: [
            ["collision theory", "The idea that particles must collide with enough energy and proper orientation to react."],
            ["activation energy", "The minimum energy needed for a reaction to occur."],
            ["catalyst", "A substance that speeds up a reaction without being used up."],
            ["limiting reactant", "The reactant that is used up first and limits the amount of product."],
            ["surfactant", "A molecule in soaps and detergents that attracts both water and oil."],
            ["renewable energy", "Energy from sources that are naturally replaced, such as geothermal or solar."]
          ],
          points: [
            "Temperature, concentration, surface area and catalysts affect reaction rate.",
            "A catalyst lowers the activation energy and is not consumed.",
            "The limiting reactant determines the maximum amount of product.",
            "Geothermal, hydroelectric, solar, wind and biomass are renewable energy sources.",
            "Never mix bleach with ammonia or acids."
          ]
        },
        {
          title: "Motion from Aristotle to Newton, the Nature of Light and Relativity",
          summary: "Ideas about motion and light changed greatly over the centuries. This lesson follows that story from Aristotle through Galileo and Newton to Einstein, and shows how evidence replaced older ideas.",
          sections: [
            { heading: "From Aristotle to Galileo and Newton",
              body: [
                "The Greek philosopher Aristotle taught that heavier objects fall faster than lighter ones and that an object keeps moving only while a force pushes it. These ideas seemed to match everyday experience and were accepted for nearly 2,000 years.",
                "Galileo Galilei tested motion using experiments, such as rolling balls down inclined planes. He concluded that, without air resistance, all objects fall with the same acceleration regardless of mass. He also reasoned that a moving object on a perfectly smooth surface would keep moving forever. This is the idea of inertia: a force is needed to change motion, not to maintain it.",
                "Isaac Newton built on Galileo's work and stated the three laws of motion and the law of universal gravitation, which says every mass attracts every other mass. For an object falling from rest near the Earth's surface, with air resistance ignored: speed v = gt and distance d = ½gt², where g = 9.8 m/s²."
              ] },
            { heading: "Light: wave or particle?",
              body: [
                "Newton pictured light as a stream of tiny particles, while Christiaan Huygens described it as a wave. In 1801, Thomas Young's double-slit experiment showed interference, in which light forms bright and dark bands, a behavior only waves show. Later, James Clerk Maxwell showed that light is an electromagnetic wave. All electromagnetic waves travel through a vacuum at c = 3.0 × 10⁸ m/s, and wave speed = frequency × wavelength (c = fλ).",
                "However, the photoelectric effect, in which light knocks electrons out of a metal, could not be explained by waves alone. In 1905, Albert Einstein explained it by treating light as packets of energy called photons, each with energy E = hf, where h is Planck's constant and f is the frequency. Today we accept wave-particle duality: light behaves as a wave in some situations and as a particle in others."
              ] },
            { heading: "Einstein's relativity",
              body: [
                "Einstein's special theory of relativity (1905) rests on two postulates: the laws of physics are the same for all observers moving at constant velocity, and the speed of light in a vacuum is the same for all observers, no matter how they or the light source move.",
                "Surprising consequences follow at speeds close to that of light: a moving clock runs slower (time dilation), a moving object becomes shorter along its direction of motion (length contraction), and mass and energy are equivalent, E = mc². At everyday speeds these effects are too small to notice, so Newton's laws still work very well.",
                "The general theory of relativity (1915) describes gravity not as a simple pull but as the curving of space and time by mass."
              ] }
          ],
          examples: [
            { title: "Free fall", problem: "A stone is dropped from rest from a bridge. Ignoring air resistance, how fast is it moving and how far has it fallen after 2 s?",
              steps: [
                "Speed: v = gt = 9.8 m/s² × 2 s = 19.6 m/s.",
                "Distance: d = ½gt² = ½ × 9.8 m/s² × (2 s)².",
                "Compute: (2)² = 4; ½ × 9.8 × 4 = 19.6 m."
              ],
              answer: "After 2 s the stone moves at 19.6 m/s and has fallen 19.6 m. The mass of the stone does not matter." },
            { title: "Wavelength of a radio wave", problem: "An FM radio station broadcasts at a frequency of 100 MHz (1.0 × 10⁸ Hz). What is the wavelength of its waves?",
              steps: [
                "Radio waves are electromagnetic waves, so they travel at c = 3.0 × 10⁸ m/s.",
                "Rearrange c = fλ to get λ = c ÷ f.",
                "Substitute: λ = (3.0 × 10⁸ m/s) ÷ (1.0 × 10⁸ Hz) = 3.0 m."
              ],
              answer: "The wavelength is 3.0 m." }
          ],
          terms: [
            ["inertia", "The tendency of an object to resist changes in its motion."],
            ["free fall", "Motion under the influence of gravity alone."],
            ["interference", "The combining of waves to form a pattern of stronger and weaker regions."],
            ["photon", "A packet, or particle, of light energy."],
            ["photoelectric effect", "The release of electrons from a metal when light shines on it."],
            ["time dilation", "The slowing of a moving clock as measured by another observer."]
          ],
          points: [
            "Aristotle: heavier objects fall faster. Galileo: without air resistance, all objects fall at the same rate.",
            "For free fall from rest: v = gt and d = ½gt².",
            "Interference shows light is a wave; the photoelectric effect shows it is a particle.",
            "The speed of light in a vacuum, 3.0 × 10⁸ m/s, is the same for all observers.",
            "E = mc² means mass and energy are equivalent."
          ]
        }
      ],
      questions: [
        ["Which elements were formed in the first few minutes after the Big Bang?", "Hydrogen, helium and a trace of lithium", "Carbon, oxygen and a trace of iron", "Iron, nickel and a trace of gold", "Hydrogen, carbon and a trace of uranium", 0, "Big Bang nucleosynthesis produced only the lightest nuclei: hydrogen, helium and a trace of lithium. Heavier elements formed later in stars."],
        ["Whose gold foil experiment showed that the atom has a tiny, dense, positive nucleus?", "Rutherford", "Thomson", "Dalton", "Bohr", 0, "Rutherford's gold foil experiment showed that the atom is mostly empty space with a small, dense, positive nucleus."],
        ["A neutral carbon-14 atom has atomic number 6. How many neutrons does it have?", "8", "6", "14", "20", 0, "Neutrons = mass number − atomic number = 14 − 6 = 8."],
        ["Why does water have a much higher boiling point than methane, even though their molar masses are similar?", "Water molecules form hydrogen bonds", "Water molecules are nonpolar", "Methane molecules form hydrogen bonds", "Methane molecules are much heavier", 0, "Hydrogen bonding between water molecules is much stronger than the London dispersion forces between methane molecules."],
        ["How does a catalyst speed up a chemical reaction?", "It lowers the activation energy", "It raises the activation energy", "It increases the temperature", "It adds more reactant particles", 1, "A catalyst provides an easier path with lower activation energy, and it is not used up in the reaction."],
        ["For N₂ + 3H₂ → 2NH₃, 2 mol of N₂ is mixed with 3 mol of H₂. Which is the limiting reactant?", "H₂, because 2 mol of N₂ would need 6 mol of H₂", "N₂, because there is less N₂ than H₂ present", "H₂, because 2 mol of N₂ would need 2 mol of H₂", "N₂, because 3 mol of H₂ would need 9 mol of N₂", 1, "Each mole of N₂ needs 3 mol of H₂, so 2 mol needs 6 mol. Only 3 mol of H₂ is available, so H₂ runs out first."],
        ["Which household mixture is dangerous because it releases toxic gas?", "Bleach and ammonia", "Baking soda and water", "Soap and water", "Vinegar and water", 1, "Bleach must never be mixed with ammonia or acids because the mixtures release toxic gases."],
        ["Which energy source is nonrenewable?", "Coal", "Geothermal", "Wind", "Solar", 1, "Coal is a fossil fuel that takes millions of years to form, so it is nonrenewable."],
        ["According to Galileo, what happens when a heavy ball and a light ball are dropped together with no air resistance?", "They fall with the same acceleration", "The heavy ball falls much faster", "The light ball falls much faster", "They fall at a constant speed", 2, "Galileo concluded that without air resistance all objects fall with the same acceleration, whatever their mass."],
        ["An object is dropped from rest. Ignoring air resistance, how far does it fall in 3 s? (g = 9.8 m/s²)", "44.1 m", "29.4 m", "14.7 m", "88.2 m", 2, "d = ½gt² = ½ × 9.8 × 3² = ½ × 9.8 × 9 = 44.1 m."],
        ["Which observation shows that light can behave as a particle?", "The photoelectric effect", "Double-slit interference", "Bright and dark bands", "The spreading of waves", 2, "Einstein explained the photoelectric effect by treating light as photons, which are packets of energy."],
        ["Which statement is a postulate of the special theory of relativity?", "The speed of light in a vacuum is the same for all observers", "The speed of light depends on the speed of its source", "Heavier objects always fall faster than lighter objects", "Moving clocks always run faster than clocks at rest", 2, "Einstein's second postulate states that the speed of light in a vacuum is the same for all observers, however they move."]
      ]
    }
  }
});
