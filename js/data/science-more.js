/* More Science lessons (two per grade), added to the subject registered in science.js. */
extendSubject("science", {
  7: {
    lessons: [
      {
        title: "Waves, Sound and Light",
        summary: "Waves carry energy from one place to another. This lesson explains the parts of a wave, how sound and light travel, and how to compute the speed of a wave.",
        sections: [
          {
            heading: "What is a wave?",
            body: [
              "Drop a stone into a pond and ripples spread out in circles. A leaf floating on the pond bobs up and down but does not travel with the ripples. This shows the main idea: a wave is a disturbance that carries energy from place to place without carrying matter along with it.",
              "Waves that need a material to travel through are called mechanical waves. The material (water, air, a rope, the ground) is called the medium. Waves that can travel even through empty space, such as light, are called electromagnetic waves."
            ],
            list: [
              "Transverse wave: the particles of the medium move up and down while the wave moves forward, like a rope shaken at one end. The particles move at right angles to the direction of the wave.",
              "Longitudinal wave: the particles move back and forth along the same direction the wave travels, like a spring toy pushed and pulled. Sound is a longitudinal wave."
            ]
          },
          {
            heading: "Describing a wave",
            body: [
              "Scientists use a few measurements to describe any wave. These measurements are connected by the wave equation: speed = frequency × wavelength, or v = f × λ."
            ],
            list: [
              "Crest and trough: the highest point and the lowest point of a transverse wave.",
              "Amplitude: the height of a crest (or depth of a trough) measured from the rest position. A bigger amplitude means the wave carries more energy.",
              "Wavelength (λ): the distance from one crest to the next crest, measured in meters.",
              "Frequency (f): the number of waves that pass a point each second, measured in hertz (Hz). 1 Hz means one wave per second.",
              "Speed (v): how fast the wave travels, in meters per second (m/s)."
            ]
          },
          {
            heading: "Sound",
            body: [
              "Sound is produced when something vibrates: a guitar string, a drum skin, or the vocal cords in your throat. The vibration pushes on nearby particles, which push on the next particles, and so on. Because sound needs particles to pass it along, it cannot travel through a vacuum (empty space).",
              "Sound travels fastest in solids, slower in liquids and slowest in gases, because the particles of a solid are closest together. In air at ordinary temperature, sound travels at about 340 m/s.",
              "Pitch is how high or low a sound is. It depends on frequency: a high frequency gives a high pitch, like a whistle. Loudness depends on amplitude: a bigger amplitude gives a louder sound. The human ear can hear frequencies from about 20 Hz to 20,000 Hz."
            ]
          },
          {
            heading: "Light",
            body: [
              "Light is a transverse, electromagnetic wave, so it needs no medium. That is why sunlight reaches us through space. Light is extremely fast: about 300,000 kilometers every second in empty space.",
              "White light is a mixture of colors: red, orange, yellow, green, blue, indigo and violet. Each color has its own wavelength and frequency. Red light has the longest wavelength and the lowest frequency; violet has the shortest wavelength and the highest frequency. The brightness of light depends on its amplitude."
            ]
          }
        ],
        examples: [
          {
            title: "Using the wave equation",
            problem: "Waves in a ripple tank have a frequency of 2 Hz and a wavelength of 1.5 m. How fast do the waves travel?",
            steps: [
              "Write the formula: v = f × λ.",
              "Substitute the values: v = 2 Hz × 1.5 m.",
              "Multiply: 2 × 1.5 = 3."
            ],
            answer: "The waves travel at 3 m/s."
          },
          {
            title: "How far away is the lightning?",
            problem: "During a storm in the barangay, you see a flash of lightning and hear the thunder 3 seconds later. About how far away did the lightning strike? Use 340 m/s for the speed of sound.",
            steps: [
              "Light is so fast that the flash reaches you almost at once. The delay is the time the sound took to travel.",
              "Use distance = speed × time.",
              "Distance = 340 m/s × 3 s = 1,020 m."
            ],
            answer: "The lightning struck about 1,020 m away, which is roughly 1 kilometer."
          }
        ],
        terms: [
          ["wave", "a disturbance that carries energy from one place to another without carrying matter"],
          ["medium", "the material that a mechanical wave travels through"],
          ["wavelength", "the distance from one crest to the next crest"],
          ["frequency", "the number of waves passing a point each second, measured in hertz (Hz)"],
          ["amplitude", "the greatest distance a wave moves from its rest position"],
          ["pitch", "how high or low a sound is; it depends on frequency"]
        ],
        points: [
          "A wave carries energy, not matter.",
          "Wave speed = frequency × wavelength (v = f × λ).",
          "Sound is a longitudinal mechanical wave; it needs a medium and travels at about 340 m/s in air.",
          "Light is a transverse electromagnetic wave; it can travel through empty space at about 300,000 km/s.",
          "Frequency sets the pitch of a sound; amplitude sets its loudness."
        ]
      },
      {
        title: "Seasons and Eclipses",
        summary: "The tilt of the Earth and its trip around the Sun give us seasons, and the positions of the Sun, Earth and Moon give us eclipses. This lesson explains both, with a focus on the Philippines.",
        sections: [
          {
            heading: "Why there are seasons",
            body: [
              "The Earth moves in two ways. It rotates (spins) on its axis once every 24 hours, which gives us day and night. It also revolves (travels) around the Sun once in about 365¼ days, which is one year.",
              "The Earth's axis is not upright. It is tilted about 23.5° and keeps pointing in the same direction as the Earth revolves. Around June, the northern half of the Earth leans toward the Sun. Sunlight hits it more directly and daytime is longer, so it is warmer there. Around December, the northern half leans away from the Sun, so sunlight is more slanted, daytime is shorter, and it is cooler.",
              "Seasons are not caused by the Earth being nearer to or farther from the Sun. In fact, the Earth is closest to the Sun in early January, when the northern half of the world has its cold season."
            ]
          },
          {
            heading: "Seasons in the Philippines",
            body: [
              "The Philippines lies in the tropics, north of and close to the equator. The Sun's rays are fairly direct all year, so the country has no winter. Instead of four seasons, it has two based on rainfall: the wet (rainy) season from about June to November, and the dry season from about December to May. The dry season is often divided into a cool dry part (December to February) and a hot dry part (March to May).",
              "Winds also shape Philippine weather. A monsoon is a wind that changes direction with the seasons."
            ],
            list: [
              "Habagat (southwest monsoon): warm, moist wind from the southwest that brings heavy rains, mostly from June to September.",
              "Amihan (northeast monsoon): cool, drier wind from the northeast, felt from about November to February."
            ]
          },
          {
            heading: "Eclipses",
            body: [
              "An eclipse happens when one object in space moves into the shadow of another. A shadow has two parts: the umbra, the dark central part, and the penumbra, the lighter outer part."
            ],
            list: [
              "Solar eclipse: the Moon passes between the Sun and the Earth, and the Moon's shadow falls on part of the Earth. It can happen only during a new moon. People in the umbra see a total solar eclipse; people in the penumbra see a partial one.",
              "Lunar eclipse: the Earth passes between the Sun and the Moon, and the Earth's shadow falls on the Moon. It can happen only during a full moon. Everyone on the night side of the Earth can see it."
            ]
          },
          {
            heading: "Why eclipses are not monthly, and how to stay safe",
            body: [
              "There is a new moon and a full moon every month, but not an eclipse every month. The Moon's path around the Earth is tilted about 5° compared with the Earth's path around the Sun, so the Moon's shadow usually passes above or below the Earth.",
              "Never look straight at the Sun, even during an eclipse; it can permanently damage your eyes. Use proper solar-viewing glasses or watch the Sun's image through a pinhole projector. A lunar eclipse is safe to watch with bare eyes."
            ]
          }
        ],
        examples: [
          {
            title: "Explaining a hot April",
            problem: "A classmate says, “April is hot in the Philippines because the Earth is closest to the Sun then.” Is this correct?",
            steps: [
              "Recall when the Earth is closest to the Sun: early January, not April.",
              "Recall the real cause of seasons: the 23.5° tilt of the Earth's axis.",
              "From March to May the Sun's rays strike the Philippines more and more directly and daytime grows longer, so the ground receives more energy.",
              "There is also little rain and cloud in these months, so more sunlight reaches the ground."
            ],
            answer: "No. April is hot because of the Earth's tilt, which makes sunlight more direct and days longer, not because of distance from the Sun."
          },
          {
            title: "Which eclipse is it?",
            problem: "On a night of a full moon, people in Cebu see the Moon slowly turn dark and reddish for more than an hour. What kind of eclipse is this, and how are the Sun, Earth and Moon arranged?",
            steps: [
              "It happens at night during a full moon, and it is the Moon that darkens.",
              "The Moon darkens because it has entered the Earth's shadow.",
              "For the Earth's shadow to fall on the Moon, the Earth must be between the Sun and the Moon."
            ],
            answer: "It is a lunar eclipse. The order is Sun, Earth, Moon in a line."
          }
        ],
        terms: [
          ["rotation", "the spinning of the Earth on its axis, once every 24 hours"],
          ["revolution", "the movement of the Earth around the Sun, once every year"],
          ["monsoon", "a wind that changes direction with the seasons"],
          ["umbra", "the dark central part of a shadow"],
          ["penumbra", "the lighter outer part of a shadow"],
          ["eclipse", "an event in which one object in space passes into the shadow of another"]
        ],
        points: [
          "Seasons are caused by the 23.5° tilt of the Earth's axis as it revolves around the Sun, not by distance from the Sun.",
          "The Philippines has a wet season (about June to November) and a dry season (about December to May).",
          "Habagat brings rain from the southwest; amihan brings cooler air from the northeast.",
          "Solar eclipse: Moon between Sun and Earth (new moon). Lunar eclipse: Earth between Sun and Moon (full moon).",
          "Never look directly at the Sun during a solar eclipse."
        ]
      }
    ],
    questions: [
      ["A wave has a frequency of 5 Hz and a wavelength of 0.4 m. What is its speed?", "2 m/s", "12.5 m/s", "5.4 m/s", "0.08 m/s", 0, "Speed = frequency × wavelength = 5 × 0.4 = 2 m/s."],
      ["Why can sound NOT travel through empty space?", "Sound needs particles of a medium to pass the vibration along", "Sound is too slow to cross long distances in space", "Sound is a transverse wave that needs sunlight to move", "Sound is an electromagnetic wave blocked by space", 0, "Sound is a mechanical wave. Without particles to vibrate, there is nothing to carry it."],
      ["A guitar string is tightened so that it vibrates with a higher frequency. What happens to the sound?", "Its pitch becomes higher", "Its pitch becomes lower", "Its speed in air doubles", "Its loudness becomes zero", 0, "Pitch depends on frequency: a higher frequency gives a higher pitch."],
      ["You hear thunder 5 seconds after seeing lightning. Using 340 m/s for the speed of sound, about how far away is the lightning?", "1,700 m", "68 m", "345 m", "3,400 m", 0, "Distance = speed × time = 340 × 5 = 1,700 m."],
      ["What is the main cause of the Earth's seasons?", "The tilt of the Earth's axis as it revolves around the Sun", "The changing distance between the Earth and the Sun", "The rotation of the Earth on its axis every 24 hours", "The Moon passing between the Earth and the Sun", 1, "The 23.5° tilt changes how direct the sunlight is and how long the days are in each half of the Earth during the year."],
      ["Which wind brings heavy rains to much of the Philippines from about June to September?", "Habagat, the southwest monsoon", "Amihan, the northeast monsoon", "A land breeze from the mountains", "A sea breeze from the north", 1, "Habagat is the warm, moist southwest monsoon that brings the heavy rains of the wet season."],
      ["During a solar eclipse, how are the three bodies lined up?", "Sun, Moon, Earth", "Sun, Earth, Moon", "Moon, Sun, Earth", "Earth, Sun, Moon", 1, "In a solar eclipse the Moon is between the Sun and the Earth, so the Moon's shadow falls on the Earth."],
      ["There is a full moon every month, yet a lunar eclipse does not happen every month. Why?", "The Moon's orbit is tilted, so it usually passes above or below the Earth's shadow", "The Earth stops rotating for a short time during most full moons", "The Sun gives off less light during most months of the year", "The Moon moves too far from the Earth during most full moons", 1, "The Moon's orbit is tilted about 5°, so the three bodies line up exactly only now and then."]
    ]
  },

  8: {
    lessons: [
      {
        title: "Cell Division: Mitosis and Meiosis",
        summary: "Cells make new cells by dividing. This lesson compares mitosis, which lets the body grow and repair itself, with meiosis, which makes sex cells for reproduction.",
        sections: [
          {
            heading: "Why cells divide",
            body: [
              "You began life as a single cell. Today your body has trillions of cells. Cells do not simply grow bigger; they divide to make more cells. Cell division is needed for growth, for replacing worn-out cells such as skin cells, for healing wounds, and for reproduction.",
              "Inside the nucleus of each cell are chromosomes, thread-like structures made of DNA that carry the instructions (genes) for the organism. A human body cell has 46 chromosomes, arranged as 23 pairs. One chromosome of each pair came from the mother and one from the father.",
              "A cell with the full paired set is called diploid (written 2n). A cell with only one chromosome from each pair is called haploid (written n). In humans, 2n = 46 and n = 23."
            ]
          },
          {
            heading: "Mitosis: making identical body cells",
            body: [
              "Before a cell divides, it spends time in interphase. During interphase the cell grows and makes an exact copy of its DNA, so each chromosome now consists of two identical halves called sister chromatids.",
              "Mitosis is the division of the nucleus that produces two nuclei with the same number and kind of chromosomes as the parent cell. It has four stages:"
            ],
            list: [
              "Prophase: the chromosomes become short and thick enough to see; the nuclear membrane breaks down; spindle fibers form.",
              "Metaphase: the chromosomes line up along the middle of the cell.",
              "Anaphase: the sister chromatids are pulled apart toward opposite ends of the cell.",
              "Telophase: a new nuclear membrane forms around each set of chromosomes. The cytoplasm then splits (cytokinesis), giving two daughter cells."
            ]
          },
          {
            heading: "Meiosis: making sex cells",
            body: [
              "Sex cells, or gametes, are the sperm cells and egg cells. If gametes had 46 chromosomes each, a baby would have 92, and the number would double in every generation. Meiosis prevents this by cutting the chromosome number in half.",
              "In meiosis, the DNA is copied once but the cell divides twice (meiosis I and meiosis II). The result is four haploid cells. During prophase I, paired chromosomes exchange pieces in a process called crossing over, so the four cells are genetically different from one another and from the parent cell. This is one reason brothers and sisters are not exactly alike.",
              "When a sperm (n = 23) joins an egg (n = 23) in fertilization, the resulting cell, called a zygote, again has 46 chromosomes."
            ]
          },
          {
            heading: "Comparing the two",
            body: ["Use this summary to tell mitosis and meiosis apart."],
            list: [
              "Purpose: mitosis is for growth and repair; meiosis is for making gametes.",
              "Number of divisions: mitosis has one; meiosis has two.",
              "Cells produced: mitosis gives 2 cells; meiosis gives 4 cells.",
              "Chromosome number: mitosis keeps it the same (2n → 2n); meiosis halves it (2n → n).",
              "Genetic makeup: mitosis gives identical cells; meiosis gives varied cells."
            ]
          }
        ],
        examples: [
          {
            title: "Chromosomes in rice",
            problem: "A leaf cell of a rice plant has 24 chromosomes. How many chromosomes are in (a) a root cell made by mitosis, and (b) a rice egg cell made by meiosis?",
            steps: [
              "The leaf cell is a body cell, so 2n = 24.",
              "(a) Mitosis keeps the chromosome number the same, so a root cell also has 24.",
              "(b) Meiosis halves the number: n = 24 ÷ 2 = 12."
            ],
            answer: "(a) 24 chromosomes; (b) 12 chromosomes."
          },
          {
            title: "Counting cells after repeated mitosis",
            problem: "One skin cell divides by mitosis, and every new cell divides again. How many cells are there after 3 rounds of division?",
            steps: [
              "Each round doubles the number of cells.",
              "After round 1: 1 × 2 = 2 cells.",
              "After round 2: 2 × 2 = 4 cells.",
              "After round 3: 4 × 2 = 8 cells."
            ],
            answer: "There are 8 cells, all with the same chromosomes as the first cell."
          }
        ],
        terms: [
          ["chromosome", "a thread-like structure of DNA in the nucleus that carries genes"],
          ["diploid (2n)", "having the full set of paired chromosomes, as in body cells"],
          ["haploid (n)", "having half the number of chromosomes, one from each pair, as in gametes"],
          ["gamete", "a sex cell: a sperm cell or an egg cell"],
          ["crossing over", "the exchange of pieces between paired chromosomes during meiosis"],
          ["zygote", "the first cell of a new organism, formed when a sperm joins an egg"]
        ],
        points: [
          "Mitosis: one division, two identical diploid cells, used for growth and repair.",
          "Meiosis: two divisions, four different haploid cells, used to make gametes.",
          "Human body cells have 46 chromosomes; human gametes have 23.",
          "Fertilization joins two haploid gametes and restores the diploid number.",
          "Crossing over in meiosis creates variation among offspring."
        ]
      },
      {
        title: "Electricity: Current, Voltage and Resistance",
        summary: "Electricity runs the lights, fans and phones in every home. This lesson explains current, voltage and resistance, Ohm's law, series and parallel connections, and electrical safety at home.",
        sections: [
          {
            heading: "Three basic quantities",
            body: [
              "An electric circuit is a complete, closed path through which electric charge can flow. A simple circuit has a source (such as a battery), connecting wires, and a load (such as a bulb) that uses the energy.",
              "A helpful picture is water flowing through a hose. The pump that pushes the water is like voltage, the flow of water is like current, and a narrow part of the hose that holds back the flow is like resistance."
            ],
            list: [
              "Current (I): the rate of flow of electric charge, measured in amperes (A) with an ammeter.",
              "Voltage (V): the electrical “push” that makes charge flow, measured in volts (V) with a voltmeter.",
              "Resistance (R): the opposition to the flow of charge, measured in ohms (Ω). Long, thin wires have more resistance than short, thick wires of the same material."
            ]
          },
          {
            heading: "Ohm's law",
            body: [
              "For many conductors, the three quantities are linked by Ohm's law: voltage = current × resistance, or V = I × R. It can be rearranged as I = V ÷ R and R = V ÷ I.",
              "The law tells us two things. If the resistance stays the same, a bigger voltage gives a bigger current. If the voltage stays the same, a bigger resistance gives a smaller current."
            ]
          },
          {
            heading: "Series and parallel connections",
            body: ["Loads can be connected in two basic ways."],
            list: [
              "Series: the loads are connected one after another in a single path. The same current passes through all of them, and the total resistance is the sum: R = R₁ + R₂. If one bulb burns out, the path is broken and all the bulbs go off. Adding more bulbs makes each one dimmer.",
              "Parallel: each load is on its own branch, connected directly across the source. Each branch gets the full voltage. If one bulb burns out, the others stay on. Homes are wired in parallel so that each appliance can be switched on and off by itself."
            ]
          },
          {
            heading: "Safety at home",
            body: [
              "Most wall outlets in the Philippines supply about 220 V, which is enough to cause a deadly shock. Each parallel branch draws its own current, so plugging many appliances into one outlet (an “octopus connection”) makes the total current in the wire large. The wire heats up and may start a fire."
            ],
            list: [
              "A fuse has a thin wire that melts and opens the circuit when the current is too large.",
              "A circuit breaker is a switch that automatically trips (opens) when the current is too large, and can be reset.",
              "Grounding (earthing) gives stray current a safe path to the ground instead of through a person.",
              "Double insulation covers the electrical parts of an appliance with two layers of insulating material.",
              "Never touch switches or plugs with wet hands, and replace cords with damaged insulation."
            ]
          }
        ],
        examples: [
          {
            title: "Current in a flat iron",
            problem: "A flat iron with a resistance of 44 Ω is plugged into a 220 V outlet. How much current flows through it?",
            steps: [
              "Write Ohm's law in the form needed: I = V ÷ R.",
              "Substitute: I = 220 V ÷ 44 Ω.",
              "Divide: 220 ÷ 44 = 5."
            ],
            answer: "The current is 5 A."
          },
          {
            title: "Two resistors in series",
            problem: "A 2 Ω resistor and a 4 Ω resistor are connected in series to a 12 V battery. Find the total resistance, the current, and the voltage across the 4 Ω resistor.",
            steps: [
              "In series, add the resistances: R = 2 Ω + 4 Ω = 6 Ω.",
              "Find the current: I = V ÷ R = 12 V ÷ 6 Ω = 2 A. This same current flows through both resistors.",
              "Voltage across the 4 Ω resistor: V = I × R = 2 A × 4 Ω = 8 V.",
              "Check: the 2 Ω resistor gets 2 A × 2 Ω = 4 V, and 8 V + 4 V = 12 V, the battery voltage."
            ],
            answer: "Total resistance 6 Ω, current 2 A, and 8 V across the 4 Ω resistor."
          }
        ],
        terms: [
          ["circuit", "a complete, closed path through which electric charge can flow"],
          ["current", "the rate of flow of electric charge, measured in amperes (A)"],
          ["voltage", "the electrical push that makes charge flow, measured in volts (V)"],
          ["resistance", "the opposition to the flow of charge, measured in ohms (Ω)"],
          ["series connection", "loads joined one after another in a single path"],
          ["parallel connection", "loads joined on separate branches across the same source"]
        ],
        points: [
          "Ohm's law: V = I × R, so I = V ÷ R and R = V ÷ I.",
          "In series, resistances add up and the current is the same everywhere; one break stops everything.",
          "In parallel, each branch gets the full voltage and works independently.",
          "Fuses and circuit breakers open the circuit when the current becomes dangerously large.",
          "Avoid overloading one outlet with many appliances."
        ]
      }
    ],
    questions: [
      ["What is the main purpose of mitosis in the human body?", "Growth and repair of body tissues", "Production of sperm and egg cells", "Halving of the chromosome number", "Mixing of genes from two parents", 0, "Mitosis makes identical body cells, which the body uses to grow and to replace damaged or worn-out cells."],
      ["A body cell of an onion has 16 chromosomes. How many chromosomes does an onion gamete have?", "8", "16", "32", "4", 0, "Meiosis halves the chromosome number: 16 ÷ 2 = 8."],
      ["How many cells are produced when one cell completes meiosis, and what kind are they?", "Four haploid cells", "Two haploid cells", "Four diploid cells", "Two diploid cells", 0, "Meiosis has two divisions and ends with four cells, each with half the chromosome number."],
      ["During which stage of mitosis do the chromosomes line up along the middle of the cell?", "Metaphase", "Prophase", "Anaphase", "Telophase", 0, "In metaphase the chromosomes line up in the middle before the chromatids are pulled apart in anaphase."],
      ["A bulb with a resistance of 3 Ω is connected to a 6 V battery. What current flows through the bulb?", "2 A", "18 A", "0.5 A", "9 A", 1, "I = V ÷ R = 6 V ÷ 3 Ω = 2 A."],
      ["A current of 0.5 A flows through a lamp with a resistance of 440 Ω. What is the voltage across the lamp?", "220 V", "880 V", "440.5 V", "110 V", 1, "V = I × R = 0.5 A × 440 Ω = 220 V."],
      ["Three bulbs are connected in parallel to a battery. One bulb burns out. What happens to the other two?", "They stay lit because each has its own branch", "They go off because the single path is broken", "They go off because the battery has no voltage", "They explode because the current becomes zero", 1, "In a parallel connection each bulb is on a separate branch, so the others still have a complete path."],
      ["What does a circuit breaker do when too much current flows in a household circuit?", "It trips and opens the circuit to stop the current", "It adds more voltage to push the current through", "It lowers the resistance of all the house wires", "It changes the connection from parallel to series", 1, "A circuit breaker is an automatic switch that opens the circuit when the current is too large, preventing overheating."]
    ]
  },

  9: {
    lessons: [
      {
        title: "Projectile Motion, Momentum and Impulse",
        summary: "A basketball shot and a car crash both follow simple rules. This lesson explains how thrown objects move and how momentum and impulse describe collisions.",
        sections: [
          {
            heading: "Projectile motion",
            body: [
              "A projectile is any object that is thrown or launched and then moves under the pull of gravity alone, such as a kicked sipa or a basketball in flight. Its curved path is called a trajectory. (We ignore air resistance to keep things simple.)",
              "The key idea is that the horizontal and vertical motions are independent: one does not affect the other."
            ],
            list: [
              "Horizontal motion: no force pushes or pulls sideways, so the horizontal velocity stays constant. Horizontal distance = horizontal velocity × time.",
              "Vertical motion: gravity pulls downward, so the vertical velocity changes by 9.8 m/s every second (g = 9.8 m/s²). For an object that starts with no vertical velocity, the distance fallen is h = ½ × g × t²."
            ]
          },
          {
            heading: "Launch angle, height and range",
            body: [
              "The range is the horizontal distance a projectile covers. When a ball is launched from the ground with the same speed at different angles, the angle changes both the height and the range.",
              "A larger angle gives a higher path and a longer time in the air. The greatest range is reached at 45°. Two angles that add up to 90°, such as 30° and 60°, give the same range, but the 60° throw goes higher and stays in the air longer."
            ]
          },
          {
            heading: "Momentum",
            body: [
              "Momentum describes how hard it is to stop a moving object. It is the product of mass and velocity: p = m × v, measured in kg·m/s. A loaded truck and a tricycle moving at the same speed do not have the same momentum; the truck has far more because of its greater mass.",
              "The law of conservation of momentum says that when objects collide and no outside force acts, the total momentum before the collision equals the total momentum after it."
            ]
          },
          {
            heading: "Impulse and safety",
            body: [
              "To change an object's momentum, a force must act for some time. Force × time is called impulse, and it equals the change in momentum: F × t = change in (m × v).",
              "For the same change in momentum, a longer stopping time means a smaller force. This is why seat belts stretch slightly, airbags are soft, helmets have padding, and a catcher pulls the hand back when catching a fast ball. Each one makes the stop take longer, so the force on the body is smaller."
            ]
          }
        ],
        examples: [
          {
            title: "Ball rolling off a table",
            problem: "A ball rolls off the edge of a platform 4.9 m high with a horizontal velocity of 3 m/s. How long is it in the air, and how far from the base of the platform does it land?",
            steps: [
              "Vertical motion: h = ½ × g × t², so 4.9 = ½ × 9.8 × t² = 4.9 × t².",
              "Solve: t² = 4.9 ÷ 4.9 = 1, so t = 1 s.",
              "Horizontal motion: distance = velocity × time = 3 m/s × 1 s = 3 m."
            ],
            answer: "The ball is in the air for 1 s and lands 3 m from the base."
          },
          {
            title: "Stopping a car",
            problem: "A 1,000 kg car moves at 20 m/s. (a) What is its momentum? (b) What average force stops it in 0.5 s (hitting a wall)? (c) What average force stops it in 2 s (braking)?",
            steps: [
              "(a) p = m × v = 1,000 kg × 20 m/s = 20,000 kg·m/s.",
              "The car ends at rest, so the change in momentum is 20,000 kg·m/s in both cases.",
              "(b) F = change in momentum ÷ time = 20,000 ÷ 0.5 = 40,000 N.",
              "(c) F = 20,000 ÷ 2 = 10,000 N."
            ],
            answer: "Momentum is 20,000 kg·m/s. The force is 40,000 N for the 0.5 s stop but only 10,000 N for the 2 s stop: four times the time, one-fourth the force."
          }
        ],
        terms: [
          ["projectile", "an object that, once launched, moves under the pull of gravity alone"],
          ["trajectory", "the curved path followed by a projectile"],
          ["range", "the horizontal distance travelled by a projectile"],
          ["momentum", "mass × velocity; a measure of how hard it is to stop a moving object"],
          ["impulse", "force × time; it equals the change in momentum"]
        ],
        points: [
          "A projectile's horizontal velocity is constant; its vertical velocity changes by 9.8 m/s each second.",
          "Without air resistance, 45° gives the greatest range, and angles adding up to 90° give equal ranges.",
          "Momentum: p = m × v.",
          "Impulse: F × t = change in momentum. A longer stopping time means a smaller force.",
          "Total momentum is conserved in a collision when no outside force acts."
        ]
      },
      {
        title: "Stars and Constellations",
        summary: "People have used the stars as a clock, a calendar and a compass for thousands of years. This lesson explains what stars are like, why constellations appear to move, and how they are used.",
        sections: [
          {
            heading: "Characteristics of stars",
            body: [
              "A star is a huge ball of hot, glowing gas that produces its own light. The Sun is a star; it looks large and bright only because it is so much closer than the others.",
              "Stars differ in color, temperature, size and brightness. Color tells us the surface temperature: blue stars are the hottest, white and yellow stars are in between, and red stars are the coolest. The Sun is a yellow star.",
              "How bright a star looks from Earth depends on three things: how hot it is, how big it is, and how far away it is. A very powerful star can look dim simply because it is very far away.",
              "Distances to stars are so great that astronomers use the light-year, the distance light travels in one year, about 9.46 trillion kilometers. A light-year measures distance, not time."
            ]
          },
          {
            heading: "Constellations",
            body: [
              "A constellation is a group of stars that forms a pattern in the sky as seen from Earth. Astronomers officially recognize 88 constellations. The stars in one constellation are usually not close to each other in space; they only lie in the same direction from us.",
              "Well-known examples are Orion the hunter, with three bright stars in a row forming his belt; Ursa Major, which contains the Big Dipper; and Scorpius, the scorpion."
            ]
          },
          {
            heading: "Why the stars seem to move",
            body: [
              "During one night, stars rise in the east and set in the west, just as the Sun does. The stars are not really moving across the sky; the Earth is rotating from west to east. Since the Earth turns 360° in 24 hours, the sky appears to turn 15° every hour.",
              "Polaris, the North Star, lies almost exactly above the Earth's North Pole, so it stays nearly in the same place while other stars circle around it. It always shows the direction north. Its height above the horizon, in degrees, is about equal to the observer's latitude.",
              "Different constellations are seen at different times of the year because the Earth revolves around the Sun. As the Earth moves, its night side faces different parts of space. A given star rises about 4 minutes earlier each night."
            ]
          },
          {
            heading: "How people use constellations",
            body: ["Long before clocks and printed calendars, people read the sky."],
            list: [
              "Navigation: sailors and travellers used Polaris to find north.",
              "Farming calendar: the appearance of certain stars signalled the time to clear land, plant or harvest. Some Filipino farming communities called the stars of Orion's belt Balatik and the Pleiades cluster Moroporo, and watched for them to plan their work in the fields.",
              "Marking the seasons: in the evening sky of the Philippines, Orion is best seen from about December to February, while Scorpius is best seen in the middle months of the year."
            ]
          }
        ],
        examples: [
          {
            title: "Stars rising earlier",
            problem: "Tonight a bright star rises at 9:00 p.m. About what time will it rise 30 nights from now?",
            steps: [
              "A star rises about 4 minutes earlier each night.",
              "In 30 nights: 4 minutes × 30 = 120 minutes.",
              "120 minutes = 2 hours.",
              "9:00 p.m. minus 2 hours = 7:00 p.m."
            ],
            answer: "It will rise at about 7:00 p.m. This steady shift is why the evening constellations change through the year."
          },
          {
            title: "Finding Polaris from Manila",
            problem: "Manila is at a latitude of about 15° north. Where should an observer in Manila look for Polaris?",
            steps: [
              "Polaris is always found toward the north.",
              "Its height above the horizon is about equal to the observer's latitude.",
              "Manila's latitude is about 15° north, so Polaris is about 15° above the northern horizon."
            ],
            answer: "Look north, low in the sky, about 15° above the horizon."
          }
        ],
        terms: [
          ["star", "a huge ball of hot, glowing gas that produces its own light"],
          ["constellation", "a group of stars that forms a pattern in the sky as seen from Earth"],
          ["light-year", "the distance light travels in one year, about 9.46 trillion km"],
          ["Polaris", "the North Star, which stays almost fixed above the Earth's North Pole"],
          ["rotation", "the spinning of the Earth on its axis, which makes stars appear to move during the night"]
        ],
        points: [
          "A star's color shows its temperature: blue is hottest, red is coolest.",
          "Apparent brightness depends on a star's temperature, size and distance.",
          "Stars seem to move across the sky each night because the Earth rotates (15° per hour).",
          "We see different constellations through the year because the Earth revolves around the Sun.",
          "Constellations have been used for finding direction and for timing planting and harvest."
        ]
      }
    ],
    questions: [
      ["Ignoring air resistance, what happens to the horizontal velocity of a ball after it is thrown?", "It stays constant throughout the flight", "It increases by 9.8 m/s every second", "It decreases until the ball stops", "It becomes zero at the highest point", 0, "No horizontal force acts on the ball, so its horizontal velocity does not change. Only the vertical velocity changes because of gravity."],
      ["A stone is thrown horizontally at 5 m/s from a cliff 19.6 m high. How far from the base of the cliff does it land? (g = 9.8 m/s²)", "10 m", "5 m", "19.6 m", "98 m", 0, "19.6 = ½ × 9.8 × t² gives t² = 4, so t = 2 s. Horizontal distance = 5 m/s × 2 s = 10 m."],
      ["What is the momentum of a 2,000 kg jeepney moving at 10 m/s?", "20,000 kg·m/s", "200 kg·m/s", "2,010 kg·m/s", "10,000 kg·m/s", 0, "p = m × v = 2,000 kg × 10 m/s = 20,000 kg·m/s."],
      ["Why does an airbag reduce injury in a collision?", "It lengthens the stopping time, so the force is smaller", "It shortens the stopping time, so the force is smaller", "It increases the momentum of the passenger", "It removes the momentum before the crash", 0, "The change in momentum is the same, but spreading it over a longer time makes the force on the body smaller."],
      ["Which color of star has the hottest surface?", "Blue", "Yellow", "Orange", "Red", 1, "Star color shows temperature: blue stars are the hottest and red stars are the coolest."],
      ["Why do stars appear to move from east to west during the night?", "The Earth rotates on its axis from west to east", "The stars revolve around the Earth every 24 hours", "The Earth revolves around the Sun once each year", "The Moon pulls the stars across the night sky", 1, "The apparent nightly motion of the stars is caused by the Earth's rotation."],
      ["The sky appears to turn 15° each hour. Through what angle does a star appear to move in 4 hours?", "60°", "19°", "45°", "90°", 1, "15° per hour × 4 hours = 60°."],
      ["Why is Orion seen in the evening sky in some months but not in others?", "The Earth's revolution makes its night side face different parts of space", "The Earth's rotation stops Orion from rising in some months", "The stars of Orion stop giving off light for part of the year", "The Moon covers Orion completely for several months each year", 1, "As the Earth revolves around the Sun, the direction the night side faces changes, so different constellations are visible."]
    ]
  },

  10: {
    lessons: [
      {
        title: "Electromagnetic Waves, Mirrors and Lenses",
        summary: "Radio signals, microwaves, visible light and X-rays all belong to one family of waves. This lesson surveys the electromagnetic spectrum and shows how mirrors and lenses form images.",
        sections: [
          {
            heading: "The electromagnetic spectrum",
            body: [
              "Electromagnetic (EM) waves are waves of changing electric and magnetic fields. They need no medium, and in empty space they all travel at the same speed, the speed of light: c = 3 × 10⁸ m/s.",
              "EM waves differ in wavelength (λ) and frequency (f), linked by c = f × λ. Because c is fixed, a wave with a high frequency must have a short wavelength. Higher frequency also means higher energy. Arranged from lowest to highest frequency, the EM spectrum is:"
            ],
            list: [
              "Radio waves: radio and television broadcasting.",
              "Microwaves: cooking, mobile phones, Wi-Fi and satellite links.",
              "Infrared: heat lamps, remote controls, night-vision cameras.",
              "Visible light: the only part our eyes can see, from red to violet.",
              "Ultraviolet (UV): helps the skin make vitamin D and is used for sterilizing; too much causes sunburn and may lead to skin cancer.",
              "X-rays: images of bones and teeth; exposure must be limited.",
              "Gamma rays: the highest energy; used to treat cancer and sterilize equipment, but dangerous to living cells."
            ]
          },
          {
            heading: "Reflection and mirrors",
            body: [
              "Reflection is the bouncing of light from a surface. A real image is formed where light rays actually meet and can be caught on a screen. A virtual image only appears to be behind the mirror and cannot be caught on a screen."
            ],
            list: [
              "Plane (flat) mirror: the image is virtual, upright, the same size as the object, as far behind the mirror as the object is in front, and reversed left to right.",
              "Concave mirror (curved inward): brings light together. It can form real, inverted images, or an enlarged, upright virtual image when the object is very close. Used in dentists' mirrors and flashlight reflectors.",
              "Convex mirror (curved outward): spreads light apart. The image is always virtual, upright and smaller, with a wide field of view. Used in vehicle side mirrors and store security mirrors."
            ]
          },
          {
            heading: "The mirror equation",
            body: [
              "The focal length (f) is the distance from the mirror to its focus, the point where parallel rays meet after reflection. The mirror equation relates the focal length, the object distance (dₒ) and the image distance (dᵢ): 1/f = 1/dₒ + 1/dᵢ.",
              "Magnification is M = −dᵢ ÷ dₒ. A positive dᵢ means a real image; a negative dᵢ means a virtual image. A negative M means the image is inverted; a positive M means it is upright. The size of M tells how many times larger or smaller the image is."
            ]
          },
          {
            heading: "Refraction and lenses",
            body: [
              "Refraction is the bending of light as it passes from one transparent material into another, for example from air into glass. Lenses use refraction to form images."
            ],
            list: [
              "Convex (converging) lens: thicker in the middle; brings light rays together. Used in magnifying glasses, cameras and eyeglasses for farsighted people.",
              "Concave (diverging) lens: thinner in the middle; spreads light rays apart and forms a smaller, upright, virtual image. Used in eyeglasses for nearsighted people."
            ]
          }
        ],
        examples: [
          {
            title: "Wavelength of a radio station",
            problem: "An FM radio station broadcasts at a frequency of 100 MHz (1 × 10⁸ Hz). What is the wavelength of its waves?",
            steps: [
              "Start with c = f × λ and rearrange: λ = c ÷ f.",
              "Substitute: λ = (3 × 10⁸ m/s) ÷ (1 × 10⁸ Hz).",
              "Divide: 3 ÷ 1 = 3, and 10⁸ ÷ 10⁸ = 1."
            ],
            answer: "The wavelength is 3 m."
          },
          {
            title: "Image in a concave mirror",
            problem: "An object is placed 30 cm in front of a concave mirror with a focal length of 10 cm. Where is the image, and what is it like?",
            steps: [
              "Mirror equation: 1/f = 1/dₒ + 1/dᵢ, so 1/dᵢ = 1/f − 1/dₒ.",
              "Substitute: 1/dᵢ = 1/10 − 1/30 = 3/30 − 1/30 = 2/30.",
              "Invert: dᵢ = 30 ÷ 2 = 15 cm. It is positive, so the image is real.",
              "Magnification: M = −dᵢ ÷ dₒ = −15 ÷ 30 = −0.5. The negative sign means inverted; 0.5 means half the size."
            ],
            answer: "The image is 15 cm in front of the mirror; it is real, inverted and half the size of the object."
          }
        ],
        terms: [
          ["electromagnetic spectrum", "the full range of electromagnetic waves arranged by frequency or wavelength"],
          ["reflection", "the bouncing of light from a surface"],
          ["refraction", "the bending of light as it passes from one transparent material into another"],
          ["focal length", "the distance from a mirror or lens to its focus"],
          ["real image", "an image formed where light rays actually meet; it can be caught on a screen"],
          ["virtual image", "an image that only appears to be at a place; it cannot be caught on a screen"]
        ],
        points: [
          "All EM waves travel at 3 × 10⁸ m/s in empty space; c = f × λ.",
          "From low to high frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.",
          "Higher frequency means shorter wavelength and higher energy.",
          "Plane and convex mirrors give virtual, upright images; a concave mirror can also give real, inverted images.",
          "Mirror equation: 1/f = 1/dₒ + 1/dᵢ; magnification M = −dᵢ ÷ dₒ."
        ]
      },
      {
        title: "The Human Reproductive System and Its Hormones",
        summary: "The reproductive system allows humans to have children, and hormones control how it works. This lesson describes the male and female organs, the menstrual cycle and the feedback that keeps hormones in balance.",
        sections: [
          {
            heading: "The male reproductive system",
            body: ["The male system makes sperm cells and delivers them. Its main parts are:"],
            list: [
              "Testes: two glands that produce sperm cells and the hormone testosterone.",
              "Scrotum: the pouch of skin that holds the testes outside the body, keeping them slightly cooler than body temperature, which sperm production needs.",
              "Epididymis: a coiled tube on each testis where sperm mature and are stored.",
              "Vas deferens: the tube that carries sperm from the epididymis toward the urethra.",
              "Seminal vesicles and prostate gland: glands that add fluid to the sperm; sperm plus fluid is called semen.",
              "Urethra and penis: the passage and organ through which semen leaves the body."
            ]
          },
          {
            heading: "The female reproductive system",
            body: ["The female system makes egg cells, receives sperm, and protects and nourishes a developing baby. Its main parts are:"],
            list: [
              "Ovaries: two glands that release egg cells and produce the hormones estrogen and progesterone.",
              "Fallopian tubes (oviducts): tubes that carry the egg from the ovary to the uterus. Fertilization, the joining of sperm and egg, usually happens here.",
              "Uterus (womb): the muscular organ where a fertilized egg attaches and a baby develops.",
              "Cervix: the narrow lower opening of the uterus.",
              "Vagina: the passage that receives sperm and serves as the birth canal."
            ]
          },
          {
            heading: "Hormones in control",
            body: [
              "Hormones are chemical messengers carried by the blood. The pituitary gland, at the base of the brain, releases two hormones that act on the reproductive organs: follicle-stimulating hormone (FSH) and luteinizing hormone (LH).",
              "In males, LH signals the testes to make testosterone, and FSH together with testosterone supports sperm production. Testosterone also brings about changes at puberty such as a deeper voice and facial hair. In females, FSH makes follicles (tiny sacs that each hold an egg) grow in the ovary, and a sudden rise in LH triggers the release of an egg. Estrogen brings about female changes at puberty, such as breast development and wider hips.",
              "Hormone levels are kept in balance by feedback. In negative feedback, a high level of a hormone signals the brain to slow down its production. For example, when testosterone is high, the pituitary releases less LH, so the testes make less testosterone."
            ]
          },
          {
            heading: "The menstrual cycle",
            body: [
              "The menstrual cycle is the monthly series of changes that prepares the female body for a possible pregnancy. A cycle is counted from the first day of menstruation to the day before the next one starts. It averages about 28 days, but cycles that are somewhat shorter or longer are also normal, especially in the first years after menstruation begins."
            ],
            list: [
              "Menstruation (about days 1–5): the lining of the uterus is shed and leaves the body as menstrual flow.",
              "Follicular phase: FSH causes a follicle to grow; the follicle makes estrogen, which thickens the uterine lining again.",
              "Ovulation (about day 14 of a 28-day cycle): a rise in LH causes the ovary to release a mature egg.",
              "Luteal phase: the empty follicle becomes the corpus luteum and makes progesterone, which keeps the lining thick. If the egg is not fertilized, progesterone falls, the lining breaks down, and a new cycle begins."
            ]
          }
        ],
        examples: [
          {
            title: "Reading a 28-day cycle",
            problem: "A woman with a regular 28-day cycle starts her period on June 1. Around what date does ovulation occur, and when should the next period start?",
            steps: [
              "June 1 is day 1 of the cycle.",
              "Ovulation happens around day 14, which is June 14.",
              "Day 28, the last day of the cycle, is June 28.",
              "The next period starts on the following day, June 29."
            ],
            answer: "Ovulation occurs around June 14, and the next period should start around June 29."
          },
          {
            title: "Tracing negative feedback",
            problem: "Explain what happens when the testosterone level in a man's blood rises above normal.",
            steps: [
              "The brain and pituitary gland detect the high testosterone level.",
              "In response, the pituitary releases less LH.",
              "With less LH, the testes are stimulated less and produce less testosterone.",
              "The testosterone level drops back toward normal."
            ],
            answer: "The high level switches down its own production. This negative feedback keeps the hormone within a normal range."
          }
        ],
        terms: [
          ["hormone", "a chemical messenger carried by the blood to target organs"],
          ["testes", "male glands that produce sperm and testosterone"],
          ["ovaries", "female glands that release eggs and produce estrogen and progesterone"],
          ["ovulation", "the release of a mature egg from an ovary"],
          ["fertilization", "the joining of a sperm cell and an egg cell"],
          ["negative feedback", "control in which a high level of a substance slows down its own production"]
        ],
        points: [
          "Testes make sperm and testosterone; ovaries release eggs and make estrogen and progesterone.",
          "FSH and LH from the pituitary gland control the testes and ovaries.",
          "Fertilization usually takes place in a fallopian tube; the baby develops in the uterus.",
          "An average menstrual cycle lasts about 28 days, with ovulation near the middle.",
          "Negative feedback keeps hormone levels within a normal range."
        ]
      }
    ],
    questions: [
      ["Which list arranges electromagnetic waves from lowest to highest frequency?", "Radio, infrared, ultraviolet, gamma rays", "Gamma rays, ultraviolet, infrared, radio", "Infrared, radio, gamma rays, ultraviolet", "Ultraviolet, gamma rays, radio, infrared", 0, "The order of increasing frequency is radio, microwave, infrared, visible, ultraviolet, X-ray, gamma."],
      ["A microwave has a frequency of 3 × 10⁹ Hz. What is its wavelength? (c = 3 × 10⁸ m/s)", "0.1 m", "10 m", "1 m", "0.01 m", 0, "λ = c ÷ f = (3 × 10⁸) ÷ (3 × 10⁹) = 0.1 m."],
      ["Why are convex mirrors used as side mirrors of vehicles?", "They give an upright image with a wide field of view", "They give an enlarged image of vehicles behind", "They form real images on the driver's eyes", "They make vehicles behind look closer than they are", 0, "A convex mirror always forms a smaller, upright, virtual image, which lets the driver see a wide area."],
      ["An object is placed 20 cm in front of a concave mirror with a focal length of 10 cm. Where is the image formed?", "20 cm in front of the mirror", "10 cm in front of the mirror", "30 cm in front of the mirror", "6.7 cm in front of the mirror", 0, "1/dᵢ = 1/10 − 1/20 = 1/20, so dᵢ = 20 cm. The image is real and the same size as the object."],
      ["Where does fertilization usually take place?", "In a fallopian tube", "In the uterus", "In an ovary", "In the cervix", 1, "The sperm usually meets the egg in a fallopian tube; the fertilized egg then travels to the uterus."],
      ["Which hormone triggers ovulation when its level suddenly rises?", "Luteinizing hormone (LH)", "Progesterone", "Testosterone", "Follicle-stimulating hormone (FSH)", 1, "A sudden rise (surge) of LH from the pituitary causes the ovary to release a mature egg."],
      ["What happens in the uterus if the egg is not fertilized?", "Progesterone falls and the lining is shed", "Progesterone rises and the lining thickens", "Estrogen rises and a new egg is released", "The lining stays thick until the next ovulation", 1, "Without fertilization the corpus luteum stops making progesterone, the lining breaks down, and menstruation begins."],
      ["A woman with a regular 28-day cycle starts her period on March 3. Around what date is ovulation expected?", "March 16", "March 3", "March 30", "March 8", 1, "March 3 is day 1, so day 14 is March 16 (3 + 13 = 16)."]
    ]
  },

  11: {
    lessons: [
      {
        title: "Exogenic Processes and the History of the Earth",
        summary: "Wind, water and gravity slowly reshape the Earth's surface, and the rock layers they leave behind record the planet's past. This lesson covers weathering, erosion, and how geologists tell the age of rocks.",
        sections: [
          {
            heading: "Weathering",
            body: [
              "Exogenic processes are processes that happen on or near the Earth's surface, driven mainly by energy from the Sun and by gravity. The first of these is weathering, the breaking down of rock in place.",
              "Mechanical (physical) weathering breaks rock into smaller pieces without changing what it is made of. Chemical weathering changes the minerals in the rock into new substances."
            ],
            list: [
              "Mechanical: frost wedging (water freezes and expands in cracks), abrasion (rocks grind against each other), exfoliation (outer layers peel off as pressure is released), and the action of living things, such as roots growing into cracks.",
              "Chemical: oxidation (iron-bearing minerals react with oxygen and rust), hydrolysis (minerals react with water to form clay), and carbonation (slightly acidic rainwater dissolves limestone)."
            ]
          },
          {
            heading: "Erosion, mass wasting and deposition",
            body: [
              "Erosion is the removal and transport of weathered material by an agent: running water, waves, wind or glaciers (moving ice). In the Philippines, running water is the most important agent because of heavy rainfall.",
              "Mass wasting is the downslope movement of rock and soil under the direct pull of gravity, as in landslides, rockfalls and mudflows. Steep slopes, soil soaked by typhoon rains, and the removal of trees make it more likely.",
              "Deposition happens when the agent loses energy and drops its load of sediment. Rivers deposit sediment on floodplains and at their mouths, forming deltas. The caves of the Puerto Princesa Underground River in Palawan are a result of carbonation: water dissolved the limestone over a very long time."
            ]
          },
          {
            heading: "Relative and absolute dating",
            body: [
              "Layers of sedimentary rock are called strata. Relative dating puts rocks and events in order, from older to younger, without giving ages in years. It uses a few simple principles:"
            ],
            list: [
              "Original horizontality: sediments are first laid down in flat, horizontal layers. Tilted or folded layers were disturbed later.",
              "Superposition: in undisturbed layers, the oldest layer is at the bottom and the youngest is at the top.",
              "Cross-cutting relationships: a fault or a body of igneous rock that cuts through layers is younger than the layers it cuts.",
              "Index fossils: remains of organisms that lived for a short time over a wide area help match layers of the same age in different places.",
              "Absolute dating gives an age in years. It uses radioactive isotopes, unstable atoms that decay into stable atoms at a steady rate. The half-life is the time it takes for half of the radioactive atoms in a sample to decay."
            ]
          },
          {
            heading: "The geologic time scale",
            body: [
              "The Earth is about 4.6 billion years old. Geologists divide this history into eons, eras, periods and epochs, based on major changes in rocks and fossils."
            ],
            list: [
              "Precambrian time: from Earth's formation to about 541 million years ago, almost 90% of Earth's history. Life was mostly single-celled.",
              "Paleozoic Era (about 541 to 252 million years ago): fishes, land plants, amphibians and early reptiles appeared.",
              "Mesozoic Era (about 252 to 66 million years ago): the age of reptiles, including the dinosaurs.",
              "Cenozoic Era (about 66 million years ago to the present): the age of mammals. Humans appeared only very recently."
            ]
          }
        ],
        examples: [
          {
            title: "Dating with half-life",
            problem: "Carbon-14 has a half-life of 5,730 years. A piece of old wood has only 25% of the carbon-14 that living wood has. About how old is it?",
            steps: [
              "After 1 half-life, 50% of the carbon-14 remains.",
              "After 2 half-lives, half of 50% remains: 25%.",
              "So 2 half-lives have passed.",
              "Age = 2 × 5,730 years = 11,460 years."
            ],
            answer: "The wood is about 11,460 years old."
          },
          {
            title: "Reading a road cut",
            problem: "A road cut shows three flat layers: sandstone at the bottom, shale in the middle and limestone on top. A fault cuts through all three. Arrange the four in order from oldest to youngest.",
            steps: [
              "The layers are flat and undisturbed, so use superposition: the bottom layer is oldest.",
              "Order of layers: sandstone, then shale, then limestone.",
              "Use cross-cutting relationships: the fault cuts all three layers, so it formed after all of them."
            ],
            answer: "Sandstone (oldest), shale, limestone, then the fault (youngest)."
          }
        ],
        terms: [
          ["weathering", "the breaking down of rock in place, by mechanical or chemical means"],
          ["erosion", "the removal and transport of weathered material by water, wind, waves or ice"],
          ["mass wasting", "the downslope movement of rock and soil caused by gravity"],
          ["deposition", "the dropping of sediment when the transporting agent loses energy"],
          ["half-life", "the time needed for half of the radioactive atoms in a sample to decay"],
          ["index fossil", "a fossil of an organism that lived briefly over a wide area, used to match rock layers"]
        ],
        points: [
          "Weathering breaks rock down, erosion carries it away, and deposition lays it down somewhere else.",
          "Mechanical weathering changes only the size of rock; chemical weathering changes its composition.",
          "Relative dating gives the order of events; absolute dating gives an age in years.",
          "In undisturbed strata, the oldest layer is at the bottom (superposition).",
          "The Earth is about 4.6 billion years old, and Precambrian time covers almost 90% of that."
        ]
      },
      {
        title: "Perpetuation of Life: How Plants and Animals Reproduce",
        summary: "Every kind of living thing must reproduce or it will disappear. This lesson compares asexual and sexual reproduction in plants and animals and introduces genetic engineering.",
        sections: [
          {
            heading: "Two ways to reproduce",
            body: [
              "Reproduction is the process by which organisms produce offspring. There are two basic types.",
              "In asexual reproduction, a single parent produces offspring that are genetically identical to itself. It is fast and needs no mate, so a population can grow quickly. Its weakness is the lack of variation: if a disease can kill one individual, it can kill them all.",
              "In sexual reproduction, two sex cells (gametes), usually from two parents, join in fertilization to form a zygote, the first cell of the offspring. It takes more time and energy, but the offspring are genetically varied. Variation raises the chance that some individuals will survive when the environment changes."
            ]
          },
          {
            heading: "Asexual reproduction",
            body: ["Asexual reproduction takes several forms."],
            list: [
              "Binary fission: one cell splits into two equal cells, as in bacteria.",
              "Budding: a small outgrowth develops on the parent and breaks off, as in yeast and hydra.",
              "Fragmentation and regeneration: a piece of the body grows into a whole organism, as in flatworms (planaria) and some sea stars.",
              "Spore formation: tiny cells called spores grow into new individuals, as in molds and ferns.",
              "Vegetative propagation: a new plant grows from a stem, root or leaf. Kamote is grown from stem cuttings, ginger from rhizomes (underground stems), banana from suckers, and kataka-taka from plantlets on its leaves."
            ]
          },
          {
            heading: "Sexual reproduction in flowering plants",
            body: [
              "The flower is the reproductive organ of a flowering plant. The male part is the stamen, made of the anther, which produces pollen grains, and the filament that holds it up. The female part is the pistil, made of the sticky stigma on top, the style, and the ovary at the base, which contains ovules.",
              "Pollination is the transfer of pollen from an anther to a stigma by wind, water, insects, birds or bats. It is not the same as fertilization. After pollination, a pollen tube grows down the style and carries the sperm cell to an ovule, where fertilization takes place. The fertilized ovule becomes the seed, and the ovary becomes the fruit."
            ]
          },
          {
            heading: "Sexual reproduction in animals, and genetic engineering",
            body: [
              "In external fertilization, eggs and sperm are released and meet in water, as in most fishes and frogs. Many eggs are produced because many will not survive. In internal fertilization, sperm meets the egg inside the female's body, as in reptiles, birds and mammals. Fewer eggs are produced, but each has a better chance of surviving.",
              "Animals that lay eggs, such as birds, are oviparous. Animals whose young develop inside the mother and are born alive, such as most mammals, are viviparous.",
              "People can now change the genes of organisms directly. Genetic engineering is the transfer of a chosen gene from one organism into the DNA of another, producing a genetically modified organism (GMO). The usual steps are: identify the useful gene, cut it out, insert it into the DNA of the host, and grow the host so that it makes the desired product or shows the desired trait. Bacteria given the human insulin gene now produce insulin for people with diabetes. Bt corn carries a gene from the bacterium Bacillus thuringiensis that lets the plant make a protein harmful to the corn borer, an insect pest. Because GMOs may also affect health and the environment, they are tested and regulated before they are approved."
            ]
          }
        ],
        examples: [
          {
            title: "Choosing how to propagate a crop",
            problem: "A farmer in Benguet has one strawberry plant with very sweet fruit and wants many plants exactly like it. Should the farmer plant its seeds or use its runners (stems that grow new plantlets)?",
            steps: [
              "Seeds come from sexual reproduction, so each seedling has a new mix of genes and may not be as sweet.",
              "Runners are a form of vegetative propagation, which is asexual.",
              "Asexual reproduction gives offspring genetically identical to the parent."
            ],
            answer: "Use the runners. The new plants will be copies of the sweet parent plant."
          },
          {
            title: "From flower to fruit",
            problem: "A bee carries pollen from one squash (kalabasa) flower to the stigma of another. Describe what must still happen before a squash fruit with seeds can form.",
            steps: [
              "The bee has done pollination only: pollen is now on the stigma.",
              "A pollen tube grows down through the style to an ovule in the ovary.",
              "A sperm cell joins the egg cell in the ovule: this is fertilization.",
              "Each fertilized ovule develops into a seed, and the ovary grows into the fruit."
            ],
            answer: "Pollination must be followed by fertilization; then ovules become seeds and the ovary becomes the squash fruit."
          }
        ],
        terms: [
          ["asexual reproduction", "reproduction from one parent that gives genetically identical offspring"],
          ["sexual reproduction", "reproduction in which two gametes join, giving genetically varied offspring"],
          ["vegetative propagation", "growing a new plant from a stem, root or leaf"],
          ["pollination", "the transfer of pollen from an anther to a stigma"],
          ["fertilization", "the joining of a sperm cell and an egg cell to form a zygote"],
          ["genetic engineering", "the transfer of a chosen gene from one organism into the DNA of another"]
        ],
        points: [
          "Asexual reproduction is fast and gives identical offspring; sexual reproduction is slower but gives variation.",
          "Binary fission, budding, fragmentation, spores and vegetative propagation are asexual methods.",
          "Pollination comes first; fertilization follows inside the ovule.",
          "After fertilization, the ovule becomes a seed and the ovary becomes a fruit.",
          "Genetic engineering moves a useful gene into another organism to give it a new trait."
        ]
      }
    ],
    questions: [
      ["Rainwater that is slightly acidic slowly dissolves limestone and forms caves. What process is this?", "Chemical weathering by carbonation", "Mechanical weathering by abrasion", "Mass wasting by gravity", "Deposition by running water", 0, "The limestone is changed and dissolved by a chemical reaction with acidic water, which is carbonation, a type of chemical weathering."],
      ["After days of typhoon rain, soil and rock on a steep hillside suddenly slide down. What is this an example of?", "Mass wasting", "Deposition", "Frost wedging", "Oxidation", 0, "Downslope movement of rock and soil under the pull of gravity, such as a landslide, is mass wasting."],
      ["A radioactive isotope has a half-life of 5,730 years. What fraction of it remains after 17,190 years?", "1/8", "1/3", "1/4", "1/6", 0, "17,190 ÷ 5,730 = 3 half-lives. ½ × ½ × ½ = 1/8."],
      ["A body of igneous rock cuts across several sedimentary layers. What can be concluded?", "The igneous rock is younger than the layers it cuts", "The igneous rock is older than the layers it cuts", "The igneous rock is the same age as the lowest layer", "The layers must have formed during the Cenozoic Era", 0, "By the principle of cross-cutting relationships, a feature that cuts through rock is younger than the rock it cuts."],
      ["Which is an advantage of sexual reproduction over asexual reproduction?", "It produces offspring with genetic variation", "It produces offspring much more quickly", "It needs only one parent to succeed", "It produces exact copies of the parent", 1, "Combining gametes from two parents gives varied offspring, which improves the chance that some survive changes in the environment."],
      ["A yeast cell forms a small outgrowth that enlarges and then separates as a new cell. What is this called?", "Budding", "Binary fission", "Fragmentation", "Pollination", 1, "In budding, a new individual grows as a small outgrowth on the parent and then breaks off."],
      ["After fertilization in a flower, what does the ovary become?", "The fruit", "The seed", "The pollen", "The stigma", 1, "The fertilized ovule becomes the seed, while the ovary that surrounds it becomes the fruit."],
      ["Why do most fishes release a very large number of eggs?", "Fertilization is external, so many eggs fail to survive", "Fertilization is internal, so every egg is protected", "Each egg needs several sperm cells to form a zygote", "The parents feed and guard every one of the eggs", 1, "In external fertilization, eggs and sperm meet in open water where many are lost or eaten, so producing many eggs raises the chance that some survive."]
    ]
  },

  12: {
    lessons: [
      {
        title: "Biological Macromolecules",
        summary: "The food we eat and the cells we are made of are built from four families of large molecules. This lesson describes carbohydrates, lipids, proteins and nucleic acids: what they are made of and what they do.",
        sections: [
          {
            heading: "Big molecules from small units",
            body: [
              "A macromolecule is a very large molecule. Most biological macromolecules are polymers: long chains made by joining many small, similar units called monomers, like beads on a string.",
              "Monomers are joined by dehydration synthesis, a reaction that removes one molecule of water for each bond formed. Polymers are broken apart by hydrolysis, a reaction that adds water to break each bond. Digestion of food is mostly hydrolysis."
            ]
          },
          {
            heading: "Carbohydrates and lipids",
            body: [
              "Carbohydrates are made of carbon, hydrogen and oxygen. They are the body's main and quickest source of energy, supplying about 4 kilocalories (kcal) per gram."
            ],
            list: [
              "Monosaccharides (single sugars, the monomers): glucose, fructose and galactose.",
              "Disaccharides (two sugars joined): sucrose or table sugar (glucose + fructose), lactose or milk sugar (glucose + galactose), and maltose (glucose + glucose).",
              "Polysaccharides (many sugars joined): starch, the energy store of plants, found in rice and kamote; glycogen, the energy store of animals, kept in the liver and muscles; and cellulose, which builds plant cell walls and serves as fiber in our diet.",
              "Lipids are fats, oils, waxes, phospholipids and steroids. They are also made mostly of carbon, hydrogen and oxygen, and they do not dissolve in water. They are not true polymers. A fat or oil molecule (a triglyceride) is made of one glycerol and three fatty acids.",
              "Functions of lipids: long-term energy storage (about 9 kcal per gram), insulation, protection of organs, and building cell membranes (phospholipids). Some hormones are steroids.",
              "Saturated fatty acids have only single bonds between carbon atoms and are usually solid at room temperature, as in butter and lard. Unsaturated fatty acids have one or more double bonds and are usually liquid, as in most vegetable oils."
            ]
          },
          {
            heading: "Proteins",
            body: [
              "Proteins are polymers of amino acids joined by peptide bonds. They contain carbon, hydrogen, oxygen and nitrogen, and often sulfur. There are 20 kinds of amino acids, and their order determines how the chain folds. A protein's shape determines its function.",
              "Proteins do most of the work in cells: enzymes speed up chemical reactions; structural proteins such as collagen and keratin build skin, hair and nails; hemoglobin carries oxygen in the blood; antibodies fight infection. Proteins supply about 4 kcal per gram. Good sources are fish, eggs, meat, milk and beans such as munggo.",
              "Heat, acids and other conditions can unfold a protein and destroy its function. This is called denaturation; a familiar example is egg white turning solid and white when cooked."
            ]
          },
          {
            heading: "Nucleic acids",
            body: [
              "Nucleic acids store and carry genetic information. Their monomers are nucleotides, each made of a sugar, a phosphate group and a nitrogenous base. They contain carbon, hydrogen, oxygen, nitrogen and phosphorus.",
              "DNA (deoxyribonucleic acid) is double-stranded, has the sugar deoxyribose, and uses the bases adenine, thymine, guanine and cytosine. It stores the instructions for making proteins. RNA (ribonucleic acid) is usually single-stranded, has the sugar ribose, and uses uracil in place of thymine. It carries out the instructions in DNA to build proteins."
            ]
          }
        ],
        examples: [
          {
            title: "Energy in a snack",
            problem: "The label of a snack shows 30 g of carbohydrates, 5 g of protein and 10 g of fat per serving. About how much energy does one serving provide?",
            steps: [
              "Carbohydrates: 30 g × 4 kcal/g = 120 kcal.",
              "Protein: 5 g × 4 kcal/g = 20 kcal.",
              "Fat: 10 g × 9 kcal/g = 90 kcal.",
              "Total: 120 + 20 + 90 = 230 kcal."
            ],
            answer: "One serving provides about 230 kcal. Notice that 10 g of fat gives almost as much energy as 30 g of carbohydrates."
          },
          {
            title: "Classifying molecules in a meal",
            problem: "A breakfast of rice, fried egg and banana is served. Name the main macromolecule in (a) the rice, (b) the egg white and (c) the cooking oil, and give the monomer or building units of each.",
            steps: [
              "(a) Rice is rich in starch, a polysaccharide. Starch is a carbohydrate made of glucose units.",
              "(b) Egg white is rich in protein. Proteins are made of amino acids.",
              "(c) Cooking oil is a lipid. A triglyceride is made of glycerol and three fatty acids."
            ],
            answer: "(a) Carbohydrate, from glucose; (b) protein, from amino acids; (c) lipid, from glycerol and fatty acids."
          }
        ],
        terms: [
          ["monomer", "a small unit that can join with others to form a polymer"],
          ["polymer", "a large molecule made of many repeating monomers"],
          ["hydrolysis", "a reaction that uses water to break a polymer into smaller units"],
          ["peptide bond", "the bond that joins two amino acids in a protein"],
          ["enzyme", "a protein that speeds up a chemical reaction in living things"],
          ["nucleotide", "the monomer of nucleic acids: a sugar, a phosphate group and a nitrogenous base"]
        ],
        points: [
          "The four biological macromolecules are carbohydrates, lipids, proteins and nucleic acids.",
          "Monomers: monosaccharides, amino acids and nucleotides. Fats are built from glycerol and fatty acids.",
          "Carbohydrates and proteins give about 4 kcal per gram; fats give about 9 kcal per gram.",
          "A protein's shape determines its function; denaturation destroys that shape.",
          "DNA stores genetic information; RNA helps use it to make proteins."
        ]
      },
      {
        title: "Kepler's Laws and Newton's Law of Universal Gravitation",
        summary: "How do the planets move, and what keeps them in orbit? This lesson presents Kepler's three laws of planetary motion and Newton's law of gravitation, which explains them.",
        sections: [
          {
            heading: "From careful observation to laws",
            body: [
              "For a long time, people assumed that planets move in perfect circles. In the late 1500s the Danish astronomer Tycho Brahe measured the positions of the planets night after night for many years, more accurately than anyone before him, without the aid of a telescope.",
              "His assistant, the German mathematician Johannes Kepler, studied these data, especially those for Mars. No circle would fit. In the early 1600s Kepler found three laws that describe how the planets actually move."
            ]
          },
          {
            heading: "Kepler's three laws",
            body: ["Kepler's laws describe the motion of planets; they do not explain its cause."],
            list: [
              "Law of ellipses: each planet moves around the Sun in an ellipse (a slightly flattened circle), with the Sun at one focus. The planet's distance from the Sun therefore changes. The closest point is called perihelion and the farthest is aphelion.",
              "Law of equal areas: an imaginary line from the Sun to a planet sweeps out equal areas in equal times. This means a planet moves fastest when it is nearest the Sun and slowest when it is farthest.",
              "Law of harmonies (periods): the square of a planet's orbital period T is proportional to the cube of its average distance a from the Sun. If T is in Earth years and a is in astronomical units (AU), then T² = a³. One AU is the average distance of the Earth from the Sun, about 150 million km."
            ]
          },
          {
            heading: "Newton's law of universal gravitation",
            body: [
              "Decades later, Isaac Newton explained why the planets obey Kepler's laws. He proposed that every object in the universe attracts every other object with a force called gravity. The same force that makes a mango fall to the ground keeps the Moon around the Earth and the planets around the Sun.",
              "The force is given by F = G × m₁ × m₂ ÷ r², where m₁ and m₂ are the two masses in kilograms, r is the distance between their centers in meters, and G is the universal gravitational constant, 6.67 × 10⁻¹¹ N·m²/kg²."
            ],
            list: [
              "The force is directly proportional to each mass: doubling one mass doubles the force.",
              "The force is inversely proportional to the square of the distance (the inverse-square law): doubling the distance makes the force one-fourth as large; tripling it makes the force one-ninth as large.",
              "Because G is a very small number, gravity is noticeable only when at least one of the objects is very massive, such as a planet."
            ]
          },
          {
            heading: "Putting the two together",
            body: [
              "Gravity pulls a planet toward the Sun and continually bends its path into an orbit. Using his laws of motion and the law of gravitation, Newton showed mathematically that orbits must be ellipses and that T² must be proportional to a³. Kepler's laws describe what happens; Newton's law explains why.",
              "The same ideas are used today to place satellites in orbit and to plan the paths of spacecraft."
            ]
          }
        ],
        examples: [
          {
            title: "Using Kepler's third law",
            problem: "An asteroid orbits the Sun at an average distance of 4 AU. How long does it take to complete one orbit?",
            steps: [
              "Use T² = a³, with T in years and a in AU.",
              "a³ = 4 × 4 × 4 = 64.",
              "T² = 64, so T = √64 = 8."
            ],
            answer: "The asteroid takes 8 Earth years to go once around the Sun."
          },
          {
            title: "Gravity on a student",
            problem: "Find the gravitational force between the Earth (mass 5.97 × 10²⁴ kg) and a 50 kg student standing on its surface, 6.37 × 10⁶ m from the Earth's center.",
            steps: [
              "Formula: F = G × m₁ × m₂ ÷ r².",
              "Numerator: 6.67 × 10⁻¹¹ × 5.97 × 10²⁴ × 50. Numbers: 6.67 × 5.97 ≈ 39.82, and 39.82 × 50 = 1,991. Powers of ten: 10⁻¹¹ × 10²⁴ = 10¹³. So the numerator is about 1,991 × 10¹³.",
              "Denominator: (6.37 × 10⁶)² ≈ 40.58 × 10¹².",
              "Divide: 1,991 ÷ 40.58 ≈ 49.07, and 10¹³ ÷ 10¹² = 10. So F ≈ 490.7 N."
            ],
            answer: "The force is about 491 N. This is the student's weight, and it agrees with weight = m × g = 50 kg × 9.8 m/s² = 490 N."
          }
        ],
        terms: [
          ["ellipse", "an oval shape with two special points inside it called foci (singular: focus)"],
          ["perihelion", "the point in a planet's orbit where it is closest to the Sun"],
          ["aphelion", "the point in a planet's orbit where it is farthest from the Sun"],
          ["orbital period", "the time a planet takes to go once around the Sun"],
          ["astronomical unit (AU)", "the average distance of the Earth from the Sun, about 150 million km"],
          ["inverse-square law", "a rule in which a quantity becomes weaker in proportion to the square of the distance"]
        ],
        points: [
          "Kepler's first law: orbits are ellipses with the Sun at one focus.",
          "Kepler's second law: a planet moves fastest when it is closest to the Sun.",
          "Kepler's third law: T² = a³ when T is in years and a is in AU.",
          "Newton's law: F = G × m₁ × m₂ ÷ r²; more mass means more force, more distance means much less force.",
          "Kepler described how planets move; Newton explained why."
        ]
      }
    ],
    questions: [
      ["Which pair correctly matches a macromolecule with its monomer?", "Protein – amino acid", "Starch – amino acid", "DNA – fatty acid", "Protein – nucleotide", 0, "Proteins are chains of amino acids joined by peptide bonds."],
      ["A drink contains 20 g of carbohydrates, 10 g of protein and 5 g of fat. About how much energy does it provide?", "165 kcal", "140 kcal", "315 kcal", "215 kcal", 0, "(20 × 4) + (10 × 4) + (5 × 9) = 80 + 40 + 45 = 165 kcal."],
      ["Which polysaccharide do animals store in the liver and muscles as an energy reserve?", "Glycogen", "Cellulose", "Starch", "Sucrose", 0, "Glycogen is the storage carbohydrate of animals; starch is the storage form in plants, and cellulose builds plant cell walls."],
      ["Egg white turns solid and white when it is fried. What has happened to its proteins?", "They were denatured by heat and lost their shape", "They were hydrolyzed by heat into fatty acids", "They were changed by heat into carbohydrates", "They were joined by heat into nucleic acids", 0, "Heat unfolds the proteins. This change in shape is called denaturation."],
      ["According to Kepler's second law, when does a planet move fastest in its orbit?", "When it is closest to the Sun", "When it is farthest from the Sun", "When it is halfway between the two points", "It moves at the same speed at all times", 1, "Equal areas in equal times means the planet must cover more of its path when it is near the Sun, so it moves fastest at perihelion."],
      ["A planet orbits a star like the Sun at an average distance of 9 AU. What is its orbital period?", "27 years", "9 years", "81 years", "3 years", 1, "T² = a³ = 9³ = 729, and √729 = 27 years."],
      ["The distance between two objects is tripled. What happens to the gravitational force between them?", "It becomes one-ninth as large", "It becomes one-third as large", "It becomes three times as large", "It becomes nine times as large", 1, "The force is inversely proportional to the square of the distance: 1 ÷ 3² = 1/9."],
      ["Which statement best describes the link between Kepler's laws and Newton's law of gravitation?", "Kepler described how planets move; Newton explained the cause", "Newton described how planets move; Kepler explained the cause", "Kepler and Newton both said that orbits are perfect circles", "Newton showed that Kepler's laws apply only to the Moon", 1, "Kepler's laws came from observations and describe planetary motion; Newton's gravitation gives the force that produces that motion."]
    ]
  }
});
