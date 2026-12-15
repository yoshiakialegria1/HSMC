/* Senior High School — General Academic Strand (GAS) specialized subjects and applied subjects. */

registerSubject({
  id: "drrr",
  name: "Disaster Readiness and Risk Reduction",
  icon: "🌋",
  desc: "Hazards, preparedness and DRRM",
  strands: ["gas", "stem"],
  grades: {
    11: {
      course: "Disaster Readiness and Risk Reduction: Hazards",
      lessons: [
        {
          title: "Disaster, Hazard, Exposure, Vulnerability and Capacity",
          summary: "The basic words of disaster science and how they combine into disaster risk. Knowing them lets you see why the same typhoon harms one barangay far more than another.",
          sections: [
            { heading: "Hazard is not the same as disaster",
              body: [
                "A hazard is any event, substance or condition that may cause loss of life, injury, damage to property or disruption of daily life. An earthquake, a typhoon, a flood and a fire are hazards. Hazards may be natural (earthquake, typhoon) or human-induced (factory fire, oil spill).",
                "A disaster is a serious disruption of the way a community functions, with losses so large that the community cannot cope using only its own resources. A strong typhoon passing over the open sea is a hazard but not a disaster, because nobody is harmed. It becomes a disaster only when it meets people who are exposed and vulnerable."
              ] },
            { heading: "The four ingredients of risk",
              body: ["Disaster risk is the chance of losing lives, health, homes or livelihoods in the future. It depends on four things."],
              list: [
                "Hazard: the dangerous event itself, and how strong and how frequent it is.",
                "Exposure: the people, houses, crops, roads and other things located where the hazard can reach them.",
                "Vulnerability: the weaknesses that make those exposed elements easy to harm, such as light building materials, poverty, lack of information, old age or disability.",
                "Capacity: the strengths and resources a community can use to prepare, cope and recover, such as savings, training, warning systems, strong buildings and good leadership."
              ] },
            { heading: "Putting it together",
              body: [
                "A common way to remember the relationship is: Disaster Risk = (Hazard × Exposure × Vulnerability) ÷ Capacity. This is not a formula for exact computation. It is a thinking tool: risk grows when hazard, exposure or vulnerability grows, and risk shrinks when capacity grows.",
                "We usually cannot stop a natural hazard. But we can reduce exposure (do not build on the riverbank), reduce vulnerability (strengthen the roof) and build capacity (hold drills). This is why experts say that hazards are natural but disasters are not purely natural."
              ] },
            { heading: "Effects of disasters",
              body: ["Disasters are studied from several perspectives, because their effects go beyond broken buildings."],
              list: [
                "Physical: deaths, injuries and damaged houses, roads and bridges.",
                "Psychological: fear, grief and trauma among survivors.",
                "Socio-cultural: families displaced, classes suspended, traditions interrupted.",
                "Economic: lost jobs, destroyed crops and higher prices.",
                "Political and biological: pressure on government services, and outbreaks of disease in crowded evacuation centers."
              ] }
          ],
          examples: [
            { title: "Two barangays, one typhoon",
              problem: "The same typhoon passes over Barangay A and Barangay B. Barangay A has concrete houses on high ground, a working siren and yearly drills. Barangay B has light-material houses beside the river and no warning system. Which has the higher disaster risk, and why?",
              steps: [
                "Hazard: the typhoon is the same for both, so hazard is equal.",
                "Exposure: houses in B stand beside the river, so more people and property are in the path of floodwater. Exposure is higher in B.",
                "Vulnerability: light materials are easily destroyed by wind and flood. Vulnerability is higher in B.",
                "Capacity: A has a siren and drills; B has none. Capacity is lower in B.",
                "Higher exposure and vulnerability with lower capacity all push risk upward."
              ],
              answer: "Barangay B has the higher disaster risk, even though the hazard is exactly the same." },
            { title: "Classifying the elements",
              problem: "A fishing village has 300 families living on the shoreline. Many are senior citizens. The village has a trained rescue team. A storm surge is forecast. Identify the hazard, exposure, vulnerability and capacity.",
              steps: [
                "The dangerous event is the storm surge, so that is the hazard.",
                "The 300 families and their houses and boats on the shoreline are the exposed elements.",
                "Senior citizens move slowly and may need help, which is a source of vulnerability.",
                "The trained rescue team is a strength, so it is a capacity."
              ],
              answer: "Hazard: storm surge. Exposure: 300 shoreline families. Vulnerability: many elderly residents. Capacity: trained rescue team." }
          ],
          terms: [
            ["hazard", "A dangerous event or condition that may cause harm, damage or disruption."],
            ["disaster", "A serious disruption with losses greater than a community can handle using its own resources."],
            ["exposure", "People, property and systems located in places a hazard can reach."],
            ["vulnerability", "Characteristics that make people or property easy to harm by a hazard."],
            ["capacity", "The strengths and resources a community can use to prepare for, cope with and recover from a hazard."],
            ["disaster risk", "The possible future loss of lives, health, property and livelihood from a hazard."]
          ],
          points: [
            "A hazard becomes a disaster only when it hits exposed and vulnerable people who cannot cope.",
            "Risk rises with hazard, exposure and vulnerability, and falls as capacity rises.",
            "We usually cannot remove natural hazards, but we can lower exposure and vulnerability and raise capacity.",
            "Disasters have physical, psychological, socio-cultural, economic, political and biological effects."
          ]
        },
        {
          title: "Earthquake and Volcano Hazards",
          summary: "The specific dangers that come with earthquakes and volcanic eruptions, the agency that monitors them, and the official safety actions before, during and after.",
          sections: [
            { heading: "Earthquake hazards",
              body: ["The Philippines lies along the Pacific Ring of Fire, so earthquakes and eruptions are common. The Philippine Institute of Volcanology and Seismology (PHIVOLCS), an agency under the Department of Science and Technology, monitors both. An earthquake brings several related hazards."],
              list: [
                "Ground shaking: the back-and-forth movement of the ground that makes buildings sway or collapse.",
                "Ground rupture: the ground breaks and shifts along the fault line itself.",
                "Liquefaction: loose, water-soaked sandy soil shakes and behaves like liquid, so buildings sink or tilt.",
                "Earthquake-induced landslide: shaking loosens soil and rock on slopes.",
                "Tsunami: a series of giant sea waves, usually caused by a strong undersea earthquake.",
                "Fire: broken gas lines and electrical wires may start fires after the shaking."
              ] },
            { heading: "What to do for earthquakes and tsunamis",
              body: ["PHIVOLCS guidance is organized as before, during and after."],
              list: [
                "Before: know if a fault is near your home, fasten heavy furniture to walls, prepare a go-bag and join earthquake drills.",
                "During: Duck, Cover and Hold. Go under a sturdy table, protect your head and neck, and hold on until the shaking stops. Stay away from glass windows and heavy objects. If outdoors, move to an open area away from buildings, trees and power lines.",
                "After: leave the building calmly by the stairs, never the elevator. Check for injuries, fire and gas leaks. Expect aftershocks, and do not re-enter damaged buildings.",
                "Tsunami: if you are near the coast and feel strong shaking (Shake), see the sea suddenly pull back or rise (Drop), or hear an unusual roaring sound (Roar), go to high ground at once. Do not wait for an official warning and do not go to the shore to watch."
              ] },
            { heading: "Volcano hazards",
              body: ["PHIVOLCS uses Volcano Alert Levels from 0 (quiet) to 5 (hazardous eruption in progress) to tell the public how restless a volcano is. Each active volcano also has a Permanent Danger Zone where no one should live or enter."],
              list: [
                "Lava flow: molten rock moving down the slope; slow but destroys everything in its path.",
                "Ashfall: fine volcanic ash carried by wind; it irritates lungs and eyes, and heavy wet ash can collapse roofs.",
                "Pyroclastic density current: a very fast, extremely hot cloud of gas, ash and rock rushing downslope; the deadliest volcanic hazard.",
                "Lahar: a fast flow of volcanic debris mixed with water, like flowing wet cement, that follows river channels, often during heavy rain, even long after an eruption.",
                "Volcanic gases and ballistic projectiles: poisonous gases such as sulfur dioxide, and rocks thrown out of the crater."
              ] },
            { heading: "What to do for volcanic eruptions",
              list: [
                "Follow evacuation orders from the local government and stay out of the Permanent Danger Zone.",
                "During ashfall, stay indoors, close doors and windows, and wear an N95 mask or cover your nose and mouth with a damp clean cloth. Protect your eyes with goggles.",
                "Cover water containers and food. When it is safe, carefully remove ash from the roof so it does not collapse.",
                "Stay away from river channels around the volcano, especially when it rains, because lahar may come without much warning."
              ] }
          ],
          examples: [
            { title: "Earthquake during class",
              problem: "You are in a second-floor classroom when strong shaking starts. Classmates begin running to the stairs. What is the correct action?",
              steps: [
                "Running during shaking is dangerous: people fall, and objects and glass may drop on them.",
                "The official action during shaking is Duck, Cover and Hold: get under a sturdy desk, protect your head and neck, and hold on.",
                "When the shaking stops, walk out calmly using the stairs and go to the open evacuation area.",
                "Stay outside and wait for instructions, because aftershocks may follow."
              ],
              answer: "Duck, Cover and Hold under a desk until the shaking stops, then evacuate calmly to an open area." },
            { title: "Which hazard is it?",
              problem: "Weeks after an eruption, heavy rain falls on a volcano. A gray, cement-like flood rushes down a river and buries houses near its banks. Name the hazard and the best protective action.",
              steps: [
                "The flow is made of old volcanic ash and rocks mixed with rainwater.",
                "It follows a river channel and happens after the eruption, triggered by rain.",
                "These clues describe lahar, not lava (which is molten rock) and not ashfall (which comes from the air).",
                "The protection is to stay away from river channels near the volcano and move to higher ground when heavy rain is forecast."
              ],
              answer: "The hazard is lahar. Communities along the river channels should evacuate to higher ground during heavy rain." }
          ],
          terms: [
            ["PHIVOLCS", "Philippine Institute of Volcanology and Seismology, the agency that monitors earthquakes, tsunamis and volcanoes."],
            ["liquefaction", "Shaking that makes loose, water-soaked soil act like liquid so structures sink or tilt."],
            ["tsunami", "A series of large sea waves, usually caused by a strong undersea earthquake."],
            ["lahar", "A flow of volcanic debris and water that rushes down river channels."],
            ["ashfall", "Fine volcanic ash that falls from an eruption cloud and is carried by wind."],
            ["aftershock", "A smaller earthquake that follows the main earthquake."]
          ],
          points: [
            "Earthquake hazards: ground shaking, ground rupture, liquefaction, landslide, tsunami and fire.",
            "During shaking: Duck, Cover and Hold. After: evacuate calmly and expect aftershocks.",
            "Natural tsunami signs are Shake, Drop and Roar; go to high ground immediately.",
            "During ashfall stay indoors and protect nose, mouth and eyes; keep away from river channels because of lahar.",
            "PHIVOLCS Volcano Alert Levels run from 0 to 5."
          ]
        },
        {
          title: "Hydrometeorological Hazards and PAGASA Warnings",
          summary: "Hazards that come from weather and water — typhoons, storm surge, floods and rain-induced landslides — and how to read the wind signals and rainfall warnings of PAGASA.",
          sections: [
            { heading: "What hydrometeorological hazards are",
              body: ["Hydrometeorological hazards are caused by the atmosphere and by water. The Philippine Atmospheric, Geophysical and Astronomical Services Administration (PAGASA) is the national weather agency that monitors them and issues warnings."],
              list: [
                "Tropical cyclone (bagyo): a rotating storm system with strong winds and heavy rain that forms over warm ocean water.",
                "Storm surge: an abnormal rise of sea level pushed toward the coast by a tropical cyclone's strong winds. It is not a tsunami, because it is caused by a storm and not by an earthquake.",
                "Flood: water covering land that is normally dry. A flash flood rises within minutes or a few hours.",
                "Rain-induced landslide: soil and rock on a slope soaked by rain slide downward.",
                "Thunderstorm: a short, local storm with lightning, thunder, heavy rain and gusty winds."
              ] },
            { heading: "Tropical cyclone categories and wind signals",
              body: [
                "PAGASA classifies tropical cyclones by their strongest winds: tropical depression (up to 61 km/h), tropical storm (62–88 km/h), severe tropical storm (89–117 km/h), typhoon (118–184 km/h) and super typhoon (185 km/h or more).",
                "Tropical Cyclone Wind Signals (TCWS) tell a locality what winds to expect and how much lead time it has. Lead time is the period between the raising of the signal and the arrival of those winds."
              ],
              list: [
                "Signal No. 1: winds of 39–61 km/h expected within 36 hours.",
                "Signal No. 2: winds of 62–88 km/h expected within 24 hours.",
                "Signal No. 3: winds of 89–117 km/h expected within 18 hours.",
                "Signal No. 4: winds of 118–184 km/h expected within 12 hours.",
                "Signal No. 5: winds of 185 km/h or more expected within 12 hours."
              ] },
            { heading: "Heavy rainfall warnings",
              body: ["Wind signals are about wind only. For rain, PAGASA uses a separate color-coded warning based on the rain observed in one hour and expected to continue."],
              list: [
                "Yellow: 7.5 to 15 mm of rain in one hour. Flooding is possible in low-lying areas. Action: monitor the weather.",
                "Orange: more than 15 up to 30 mm in one hour. Flooding is threatening. Action: be alert and ready for possible evacuation.",
                "Red: more than 30 mm in one hour. Serious flooding is expected. Action: evacuate when told to do so."
              ] },
            { heading: "What to do",
              list: [
                "Before: follow PAGASA bulletins, prepare your go-bag, charge phones and flashlights, secure the roof and loose objects, and know your evacuation center.",
                "During: stay indoors away from windows. Evacuate early if you live near the coast, a river or a steep slope. Do not walk, swim or drive through floodwater.",
                "After: return home only when authorities say it is safe. Stay away from fallen power lines. Boil or treat drinking water. Wear boots in floodwater, wash afterward, and see a health worker if you waded with wounds and later get fever, because floodwater can carry leptospirosis."
              ] }
          ],
          examples: [
            { title: "Reading a wind signal",
              problem: "At 8:00 a.m., PAGASA raises Signal No. 3 over your province for the first time. What winds should you expect and by about what time?",
              steps: [
                "Signal No. 3 means winds of 89–117 km/h.",
                "Its lead time is 18 hours from the time the signal is first raised.",
                "8:00 a.m. plus 18 hours is 2:00 a.m. of the next day.",
                "So all preparations and any evacuation should be finished well before that time, while it is still daylight."
              ],
              answer: "Expect winds of 89–117 km/h within 18 hours, that is, by about 2:00 a.m. the next day." },
            { title: "Wind signal versus rainfall warning",
              problem: "Your city has no wind signal, but PAGASA issues a Red rainfall warning because of the southwest monsoon (habagat). A neighbor says there is nothing to worry about because there is no signal. Is the neighbor correct?",
              steps: [
                "Wind signals describe expected wind from a tropical cyclone only.",
                "Heavy rainfall warnings are a separate system and may be raised even with no cyclone nearby.",
                "Red means more than 30 mm of rain in an hour and serious flooding expected.",
                "The correct response to Red is to evacuate when authorities say so, especially in low-lying areas."
              ],
              answer: "The neighbor is wrong. A Red rainfall warning means serious flooding is expected even without any wind signal." }
          ],
          terms: [
            ["PAGASA", "The national weather agency of the Philippines, which issues typhoon, rainfall and flood warnings."],
            ["tropical cyclone", "A rotating storm with strong winds and heavy rain that forms over warm seas; called bagyo in Filipino."],
            ["storm surge", "An abnormal rise in sea level along the coast caused by a tropical cyclone's winds."],
            ["flash flood", "A flood that rises very quickly, within minutes or a few hours."],
            ["lead time", "The time between the raising of a wind signal and the expected arrival of the winds."]
          ],
          points: [
            "Hydrometeorological hazards come from weather and water: tropical cyclones, storm surge, floods, landslides and thunderstorms.",
            "Wind signals go from No. 1 (39–61 km/h, 36 hours) to No. 5 (185 km/h or more, 12 hours).",
            "Rainfall warnings are separate: Yellow (monitor), Orange (alert), Red (evacuate).",
            "A storm surge is caused by a storm; a tsunami is usually caused by an earthquake.",
            "Never cross floodwater, and evacuate early when you live near the coast, a river or a slope."
          ]
        }
      ],
      questions: [
        ["Which statement best explains when a hazard becomes a disaster?", "When it causes losses a community cannot cope with on its own", "When it is stronger than any hazard recorded in the past", "When it is caused by nature and not by human activity", "When it is reported by the national weather agency", 0, "A disaster is a serious disruption whose losses are beyond the community's own ability to cope."],
        ["Families living in light-material houses are more easily harmed by strong wind. Which ingredient of risk does this describe?", "Vulnerability", "Capacity", "Hazard", "Exposure", 0, "Weak building materials are a characteristic that makes people easy to harm, which is vulnerability."],
        ["A barangay installs a siren and trains a rescue team. Which part of disaster risk is it changing?", "It is increasing capacity", "It is increasing exposure", "It is reducing the hazard", "It is increasing vulnerability", 0, "Warning systems and trained people are strengths and resources, so they raise capacity and lower risk."],
        ["A school is transferred from a riverbank to higher ground. Which factor is mainly reduced?", "Exposure to flooding", "Strength of the hazard", "Capacity of the school", "Frequency of typhoons", 0, "Moving away from where floodwater can reach removes the school from the hazard's path, which lowers exposure."],
        ["What is the correct action while strong earthquake shaking is going on inside a building?", "Duck, cover and hold under a sturdy table", "Run quickly down the nearest stairway", "Ride the elevator to the ground floor", "Stand beside the glass windows to look out", 1, "PHIVOLCS teaches Duck, Cover and Hold during shaking; evacuation happens after the shaking stops."],
        ["Which earthquake hazard makes water-soaked sandy soil behave like liquid so that buildings sink or tilt?", "Liquefaction", "Ground rupture", "Tsunami", "Aftershock", 1, "Liquefaction happens when shaking makes loose, saturated soil lose its strength and act like a liquid."],
        ["You are on a beach, feel a strong earthquake and then see the sea pull back far from the shore. What should you do?", "Go to high ground immediately", "Walk out to look at the exposed seabed", "Wait at the shore for an official warning", "Return to your cottage and close the doors", 1, "Strong shaking and a sudden change in sea level are natural tsunami signs, so move to high ground at once."],
        ["Which action is recommended during volcanic ashfall?", "Stay indoors and cover your nose and mouth", "Stay outside to sweep the ash right away", "Open all windows so the air can circulate", "Go to the nearest river channel to wash", 1, "Ash irritates lungs and eyes, so stay inside with doors and windows closed and wear a mask or damp cloth."],
        ["Under PAGASA's wind signal system, what does Signal No. 2 mean?", "Winds of 62–88 km/h expected within 24 hours", "Winds of 39–61 km/h expected within 36 hours", "Winds of 89–117 km/h expected within 18 hours", "Winds of 118–184 km/h expected within 12 hours", 2, "Signal No. 2 warns of 62–88 km/h winds with a lead time of 24 hours."],
        ["PAGASA raises a Red heavy rainfall warning over your town. What does it mean?", "More than 30 mm of rain in an hour; serious flooding expected", "Between 7.5 and 15 mm of rain in an hour; monitor the weather", "Winds of 185 km/h or more are expected within 12 hours", "The sea level may rise along the coast within 36 hours", 2, "Red is the highest rainfall warning: more than 30 mm in one hour, with serious flooding expected and evacuation advised."],
        ["How is a storm surge different from a tsunami?", "A storm surge is caused by a tropical cyclone's winds", "A storm surge is caused by an undersea earthquake", "A storm surge happens only in rivers and lakes", "A storm surge is a kind of very heavy rainfall", 2, "A storm surge is sea water pushed ashore by a cyclone's winds, while a tsunami usually comes from an earthquake."],
        ["Signal No. 1 is first raised at 6:00 a.m. Monday. By about when may the signal's winds arrive?", "By about 6:00 p.m. Tuesday", "By about 6:00 p.m. Monday", "By about 6:00 a.m. Tuesday", "By about 12:00 noon Monday", 2, "Signal No. 1 has a 36-hour lead time; 6:00 a.m. Monday plus 36 hours is 6:00 p.m. Tuesday."]
      ]
    },
    12: {
      course: "Disaster Readiness and Risk Reduction: Preparedness and DRRM",
      lessons: [
        {
          title: "Fire Hazards, Landslides and Sinkholes",
          summary: "How fire starts and spreads, how to respond to each class of fire, and how to recognize the warning signs of landslides and sinkholes.",
          sections: [
            { heading: "The fire triangle",
              body: [
                "Fire needs three things at the same time: fuel (anything that burns), heat (enough to start burning) and oxygen (from the air). These three make up the fire triangle. Remove any one side and the fire goes out.",
                "Cooling with water removes heat. Covering a burning pan with a lid removes oxygen. Closing the LPG valve removes fuel. Some books add a fourth element, the chemical chain reaction, and call the model the fire tetrahedron."
              ] },
            { heading: "Classes of fire",
              body: ["Fires are grouped by what is burning, because the wrong method can make a fire worse."],
              list: [
                "Class A: ordinary solids such as wood, paper, cloth and many plastics. Water works well.",
                "Class B: flammable liquids and gases such as gasoline, kerosene, paint thinner and LPG. Smother the fire; do not use water.",
                "Class C: energized electrical equipment such as appliances and wiring. Cut the power if it is safe; never use water because it conducts electricity.",
                "Class D: combustible metals such as magnesium and sodium, found mostly in laboratories and factories. Special dry powder is needed.",
                "Class K: cooking oils and fats in kitchens. Turn off the heat and cover the pan; never pour water on burning oil because it splatters and spreads the flames."
              ] },
            { heading: "Fire safety actions",
              list: [
                "Prevent: do not overload outlets (octopus connections), unplug appliances after use, check LPG hoses, and keep matches, lighters and candles away from children and curtains.",
                "Use an extinguisher with PASS: Pull the pin, Aim at the base of the fire, Squeeze the lever, Sweep from side to side. Fight only a small fire, with your back to an exit.",
                "Escape: shout to alert others, get out quickly and stay out. Crawl low under smoke because cleaner air is near the floor. Feel a door with the back of your hand; if it is hot, use another way out. Use stairs, not elevators.",
                "If your clothes catch fire: Stop, Drop and Roll.",
                "Call for help: dial 911, the national emergency hotline, or your local Bureau of Fire Protection (BFP) station once you are safe."
              ] },
            { heading: "Landslides and sinkholes",
              body: [
                "A landslide is the downward movement of soil, rock and debris on a slope. It is triggered by heavy or continuous rain, earthquakes, and human activities such as cutting trees or digging into slopes. Warning signs include new cracks in the ground or walls, tilting trees and posts, doors that suddenly stick, muddy water flowing from the slope, and rumbling sounds. If you see these signs during heavy rain, evacuate at once and report to the barangay.",
                "A sinkhole is a hole or depression that forms when the ground surface collapses into an empty space below. It is common where the bedrock is limestone, which is slowly dissolved by water. Signs include circular cracks or dips in the ground, cracks in foundations and tilting fences. Stay away from the area, mark it and report it. The Mines and Geosciences Bureau (MGB) prepares geohazard maps that show areas prone to landslides and flooding."
              ] }
          ],
          examples: [
            { title: "Cooking oil on fire",
              problem: "While frying, the oil in the pan bursts into flame. A family member reaches for a pail of water. What should be done instead, and why?",
              steps: [
                "Burning cooking oil is a Class K fire.",
                "Water sinks under hot oil, turns to steam instantly and throws burning oil out of the pan, spreading the fire.",
                "Remove the heat: turn off the stove if you can reach the knob safely.",
                "Remove the oxygen: slide a metal lid over the pan or cover it with a damp (not dripping) cloth, and leave it covered until cool.",
                "If the fire grows, get everyone out and call 911."
              ],
              answer: "Do not use water. Turn off the heat and cover the pan to cut off oxygen; evacuate and call for help if it spreads." },
            { title: "Signs on the slope",
              problem: "After three days of rain, a family living below a hillside notices fresh cracks in their yard, a leaning coconut tree and muddy water seeping from the slope. What do these mean and what should they do?",
              steps: [
                "Cracks in the ground show that the soil has started to move.",
                "Leaning trees and muddy seepage are also listed warning signs of a landslide.",
                "Rain has soaked the slope, making the soil heavy and weak.",
                "Waiting to be sure is dangerous because landslides can happen suddenly, often at night."
              ],
              answer: "A landslide may be about to happen. The family should evacuate immediately to a safe place and inform barangay officials." }
          ],
          terms: [
            ["fire triangle", "The three things fire needs: fuel, heat and oxygen."],
            ["Class K fire", "A fire involving cooking oils and fats."],
            ["PASS", "Pull, Aim, Squeeze, Sweep: the steps in using a fire extinguisher."],
            ["landslide", "Downward movement of soil, rock and debris on a slope."],
            ["sinkhole", "A depression formed when the ground surface collapses into a space below."],
            ["geohazard map", "A map showing areas prone to hazards such as landslides and floods."]
          ],
          points: [
            "Remove fuel, heat or oxygen and a fire goes out.",
            "Never use water on burning oil, flammable liquids or live electrical equipment.",
            "PASS for extinguishers; Stop, Drop and Roll for burning clothes; crawl low under smoke.",
            "Ground cracks, tilting trees and muddy seepage during rain are landslide warnings: evacuate at once.",
            "Sinkholes are common in limestone areas; stay away and report them."
          ]
        },
        {
          title: "DRRM Concepts, RA 10121 and the NDRRMC",
          summary: "How the Philippines organizes disaster work by law: the meaning of disaster risk reduction and management, the four thematic areas, and who is responsible from the national level down to the barangay.",
          sections: [
            { heading: "From reacting to reducing risk",
              body: [
                "Disaster risk reduction (DRR) means lowering disaster risk before a hazard strikes, by reducing exposure and vulnerability and by building capacity. Disaster risk management is the use of policies, plans and skills to carry this out. Together they are called disaster risk reduction and management (DRRM).",
                "Republic Act No. 10121, the Philippine Disaster Risk Reduction and Management Act of 2010, made DRRM the national approach. Before it, the system was mainly reactive: government moved mostly after a calamity, to rescue and give relief. RA 10121 is proactive: it requires planning, preparing and reducing risk ahead of time, with the participation of communities."
              ] },
            { heading: "The NDRRMC and the four thematic areas",
              body: ["The law created the National Disaster Risk Reduction and Management Council (NDRRMC). It is chaired by the Secretary of National Defense, and the Office of Civil Defense (OCD) serves as its secretariat and implementing arm. DRRM work is divided into four thematic areas, each led by a vice-chairperson."],
              list: [
                "Disaster Prevention and Mitigation — led by the Department of Science and Technology (DOST). Avoiding hazards or lessening their impact: hazard maps, flood control, building codes, land-use planning.",
                "Disaster Preparedness — led by the Department of the Interior and Local Government (DILG). Getting ready: drills, early warning systems, contingency plans, stockpiling.",
                "Disaster Response — led by the Department of Social Welfare and Development (DSWD). Saving lives and meeting basic needs during and right after a disaster: search and rescue, evacuation, relief goods.",
                "Disaster Rehabilitation and Recovery — led by the national economic planning agency (NEDA in the law). Restoring and improving livelihoods, houses and facilities, following the idea of building back better."
              ] },
            { heading: "DRRM at the local level",
              body: [
                "Councils also exist at the regional, provincial, city and municipal levels. Every province, city and municipality must have a Local DRRM Office (LDRRMO), and every barangay has a Barangay DRRM Committee (BDRRMC). Local governments are the first responders because they are nearest to the people.",
                "For money, the law requires each local government to set aside at least 5% of its estimated revenue from regular sources as the Local DRRM Fund. Thirty percent (30%) of this fund is kept as a Quick Response Fund for relief and recovery, and the remaining 70% may be used for prevention, mitigation and preparedness."
              ] }
          ],
          examples: [
            { title: "Computing a Local DRRM Fund",
              problem: "A municipality expects ₱80,000,000 in revenue from regular sources. What is the minimum Local DRRM Fund, and how much of it is the Quick Response Fund?",
              steps: [
                "Minimum fund = 5% of ₱80,000,000 = 0.05 × 80,000,000 = ₱4,000,000.",
                "Quick Response Fund = 30% of ₱4,000,000 = 0.30 × 4,000,000 = ₱1,200,000.",
                "Amount for prevention, mitigation and preparedness = 4,000,000 − 1,200,000 = ₱2,800,000.",
                "Check: 70% of 4,000,000 = ₱2,800,000."
              ],
              answer: "The fund is at least ₱4,000,000: ₱1,200,000 as Quick Response Fund and ₱2,800,000 for pre-disaster activities." },
            { title: "Sorting activities by thematic area",
              problem: "Classify each activity: (a) a school earthquake drill, (b) distributing food packs in an evacuation center, (c) building a river dike, (d) giving fishers new boats after a typhoon.",
              steps: [
                "(a) A drill is getting ready before the hazard: Preparedness.",
                "(b) Food packs meet basic needs during the emergency: Response.",
                "(c) A dike lessens the impact of future floods: Prevention and Mitigation.",
                "(d) New boats restore livelihood after the disaster: Rehabilitation and Recovery."
              ],
              answer: "(a) Preparedness, (b) Response, (c) Prevention and Mitigation, (d) Rehabilitation and Recovery." }
          ],
          terms: [
            ["DRRM", "Disaster risk reduction and management: organized efforts to lower disaster risk and handle disasters."],
            ["RA 10121", "The Philippine Disaster Risk Reduction and Management Act of 2010."],
            ["NDRRMC", "National Disaster Risk Reduction and Management Council, the country's highest DRRM policy body."],
            ["mitigation", "Actions that lessen the harmful impact of a hazard."],
            ["Quick Response Fund", "The 30% share of the Local DRRM Fund kept ready for relief and recovery."],
            ["build back better", "Rebuilding after a disaster in a way that makes the community safer than before."]
          ],
          points: [
            "RA 10121 (2010) shifted the country from reactive disaster response to proactive risk reduction.",
            "The NDRRMC is chaired by the Secretary of National Defense; OCD is its implementing arm.",
            "Four thematic areas: Prevention and Mitigation, Preparedness, Response, Rehabilitation and Recovery.",
            "Local governments set aside at least 5% of regular revenue for DRRM; 30% of that is the Quick Response Fund.",
            "Every barangay has a BDRRMC, and local governments are the first responders."
          ]
        },
        {
          title: "Community-Based DRRM and Family Preparedness",
          summary: "What a community and a family can actually do: map their own risks, set up early warning, plan evacuation and pack a go-bag that lasts 72 hours.",
          sections: [
            { heading: "Community-based DRRM",
              body: [
                "In community-based disaster risk reduction and management (CBDRRM), the people of the community themselves identify their risks, decide on solutions and carry them out, with support from government and other groups. Residents know best where the water rises first and who needs help to move.",
                "A community usually begins with a risk assessment. Residents draw a hazard map of the barangay showing flood-prone and landslide-prone spots, safe routes and evacuation centers. They list vulnerable people (small children, pregnant women, older persons, persons with disability) and the capacities they have (boats, vehicles, trained volunteers, radios)."
              ] },
            { heading: "Early warning and evacuation",
              body: ["An early warning system is useful only when all four of its parts work."],
              list: [
                "Risk knowledge: people know the hazards that threaten them.",
                "Monitoring and warning: someone watches the hazard, such as a river-level marker or PAGASA and PHIVOLCS bulletins.",
                "Dissemination and communication: the warning reaches everyone through sirens, bells, text messages or house-to-house calls, in words people understand.",
                "Response capability: people know what to do and where to go when the warning comes."
              ] },
            { heading: "The family emergency plan",
              body: ["Every household should agree on a simple plan and practice it."],
              list: [
                "Know the hazards around your home and the warning signals of your barangay.",
                "Choose two meeting places: one just outside the house, and one outside the neighborhood in case you cannot go home.",
                "Know the evacuation route and the evacuation center.",
                "Assign tasks: who carries the go-bag, who assists lolo or lola, who turns off the main switch and LPG.",
                "Keep a list of emergency numbers, including 911 and the barangay and LDRRMO hotlines, and pick an out-of-town relative everyone can contact."
              ] },
            { heading: "The go-bag",
              body: ["A go-bag, or emergency survival kit, holds what the family needs to survive for at least 72 hours (three days), the period when help may not yet arrive. Keep it in a place that is easy to grab, and check it every few months to replace expired items."],
              list: [
                "Drinking water (a common guide is about 4 liters per person per day) and ready-to-eat food such as canned goods and biscuits.",
                "First aid kit and maintenance medicines.",
                "Flashlight, extra batteries, whistle, battery-operated radio, and a charged power bank.",
                "Clothes, blanket, raincoat, hygiene items and face masks.",
                "Copies of important documents in a waterproof envelope, and some cash in small bills."
              ] }
          ],
          examples: [
            { title: "Water for a 72-hour kit",
              problem: "A family of 5 follows the guide of about 4 liters of water per person per day. How much water should their go-bag supply hold for 72 hours?",
              steps: [
                "72 hours = 3 days.",
                "Water per day for the family = 5 persons × 4 liters = 20 liters.",
                "Water for 3 days = 20 liters × 3 = 60 liters.",
                "Because 60 liters is heavy, the family can store it in several containers and carry the first day's supply in the bags."
              ],
              answer: "About 60 liters for three days." },
            { title: "Finding the weak link",
              problem: "A river gauge in Barangay Malinis showed danger level at midnight, and the watcher rang the bell. But many residents did not evacuate because they did not know what the bell meant. Which element of the early warning system failed?",
              steps: [
                "The river was being watched, so monitoring worked.",
                "The bell was rung and heard, so the signal was sent out.",
                "Residents did not understand the signal or know what action to take.",
                "Understanding the hazard and knowing how to act are risk knowledge and response capability, built through orientation and drills."
              ],
              answer: "Response capability (with risk knowledge) failed. The barangay needs to teach the meaning of its signals and hold evacuation drills." }
          ],
          terms: [
            ["CBDRRM", "An approach in which community members themselves assess risks and plan and carry out DRRM actions."],
            ["early warning system", "The set of tools and steps that give people timely information so they can act before a hazard hits."],
            ["evacuation", "Moving people from a dangerous place to a safer one."],
            ["go-bag", "A ready kit of supplies to keep a family going for at least 72 hours."],
            ["contingency plan", "A plan prepared ahead that says what to do if a specific emergency happens."]
          ],
          points: [
            "CBDRRM puts residents at the center of assessing and reducing their own risks.",
            "Early warning has four parts: risk knowledge, monitoring, communication and response capability.",
            "A family plan names meeting places, routes, tasks and emergency contacts.",
            "A go-bag should support the family for at least 72 hours and be checked regularly.",
            "Evacuate early; do not wait for the water to rise."
          ]
        }
      ],
      questions: [
        ["Which three elements make up the fire triangle?", "Fuel, heat and oxygen", "Fuel, smoke and oxygen", "Heat, water and carbon dioxide", "Flame, smoke and ash", 0, "Fire needs fuel, heat and oxygen together; removing any one puts it out."],
        ["Why should you never pour water on burning cooking oil?", "The water turns to steam and throws burning oil around", "The water makes the oil burn with a colder flame", "The water conducts electricity from the stove", "The water adds more fuel to the burning oil", 0, "Water sinks under hot oil, flashes into steam and splatters burning oil, spreading the fire."],
        ["In the PASS method for a fire extinguisher, where should you aim?", "At the base of the fire", "At the top of the flames", "At the thickest smoke", "At the ceiling above the fire", 0, "Aiming at the base hits the burning fuel, which is where the fire can be put out."],
        ["Which is a warning sign that a landslide may be about to happen?", "New cracks in the ground and tilting trees on a slope", "A sudden drop in air temperature at night", "A strong smell of sulfur near the seashore", "A rapid pulling back of seawater from the coast", 0, "Fresh cracks, leaning trees or posts and muddy seepage show that the soil on a slope has begun to move."],
        ["What is the main change brought by RA 10121?", "A shift from reactive response to proactive risk reduction", "A shift from local control to purely national control", "A transfer of weather forecasting to the barangays", "A ban on living in any coastal municipality", 1, "RA 10121 requires planning, preparedness and risk reduction before disasters, not only relief afterward."],
        ["Who chairs the National Disaster Risk Reduction and Management Council?", "The Secretary of National Defense", "The Secretary of Science and Technology", "The Secretary of Social Welfare and Development", "The Secretary of the Interior and Local Government", 1, "Under RA 10121 the Secretary of National Defense is the NDRRMC chairperson; the others are vice-chairpersons."],
        ["Conducting a community fire drill belongs to which thematic area?", "Disaster Preparedness", "Disaster Response", "Disaster Rehabilitation and Recovery", "Disaster Prevention and Mitigation", 1, "Drills get people ready before a hazard strikes, which is preparedness."],
        ["A city expects ₱200,000,000 in regular revenue. What is its minimum Local DRRM Fund and Quick Response Fund?", "₱10,000,000 fund; ₱3,000,000 Quick Response Fund", "₱10,000,000 fund; ₱7,000,000 Quick Response Fund", "₱20,000,000 fund; ₱6,000,000 Quick Response Fund", "₱6,000,000 fund; ₱3,000,000 Quick Response Fund", 1, "5% of ₱200,000,000 is ₱10,000,000, and 30% of that is ₱3,000,000."],
        ["For how long should a go-bag be able to support a family at the least?", "72 hours", "12 hours", "24 hours", "2 weeks", 2, "A go-bag is planned for at least 72 hours, or three days, when outside help may not yet arrive."],
        ["What makes DRRM community-based?", "Residents themselves assess risks and plan the actions", "National agencies make every decision for the barangay", "Only trained soldiers are allowed to join the drills", "Foreign groups fund and manage all the projects", 2, "In CBDRRM the community members are the main actors in identifying risks and carrying out solutions."],
        ["A family of 4 stores 4 liters of water per person per day. How much is needed for 72 hours?", "48 liters", "16 liters", "32 liters", "96 liters", 2, "4 persons × 4 liters × 3 days = 48 liters."],
        ["A siren sounds on time, but residents do not know where to go. Which part of the early warning system is weak?", "Response capability", "Monitoring of the hazard", "The sound of the siren", "Weather forecasting", 2, "The warning was given, but people lacked the knowledge and practice to act, which is response capability."]
      ]
    }
  }
});

registerSubject({
  id: "appecon",
  name: "Applied Economics",
  icon: "📊",
  desc: "Using economics in business and daily life",
  strands: ["gas", "abm"],
  grades: {
    11: {
      course: "Applied Economics: Economics as an Applied Science",
      lessons: [
        {
          title: "Economics as an Applied Science and Philippine Economic Issues",
          summary: "What economics studies, why it is both a social science and an applied science, and how its tools describe unemployment, poverty and inflation.",
          sections: [
            { heading: "Scarcity and choice",
              body: [
                "Economics is the study of how people and societies use limited resources to satisfy unlimited wants. The gap between limited resources and unlimited wants is called scarcity. Because of scarcity, every person, business and government must choose.",
                "Every choice has an opportunity cost: the value of the next best alternative that was given up. If you spend ₱150 on mobile data instead of a school lunch, the lunch is the opportunity cost of the data."
              ] },
            { heading: "A social science and an applied science",
              body: [
                "Economics is a social science because it studies human behavior: how people decide to work, buy, sell and save. It is an applied science when its theories are used to solve real problems, such as setting a price, choosing a business location or designing a government program.",
                "Economics has two main branches. Microeconomics looks at single units: one consumer, one firm, one market (for example, the price of onions in the palengke). Macroeconomics looks at the whole economy: total output, the general price level and employment. Economists also separate positive statements, which describe what is and can be tested with data, from normative statements, which say what ought to be and depend on values."
              ] },
            { heading: "The basic economic problems",
              body: ["Because resources are scarce, every society must answer three questions."],
              list: [
                "What to produce and how much? Rice or corn, houses or roads.",
                "How to produce? With more workers or more machines, with which materials.",
                "For whom to produce? Who gets the goods and services, and on what basis."
              ] },
            { heading: "Reading Philippine economic issues",
              body: ["Applied economics gives clear meanings to problems you hear about in the news."],
              list: [
                "Unemployment: people in the labor force (those aged 15 and over who are working or looking for work) who have no job. Unemployment rate = unemployed ÷ labor force × 100.",
                "Underemployment: people who have work but want more hours or a better-fitting job.",
                "Poverty: a family's income is below the poverty threshold, the minimum amount needed to meet basic food and non-food needs.",
                "Inflation: the general rise in prices over time. Inflation rate = (new price level − old price level) ÷ old price level × 100. Inflation lowers purchasing power: each peso buys less."
              ] }
          ],
          examples: [
            { title: "Unemployment rate",
              problem: "A town has a labor force of 50,000 people. Of these, 2,500 have no job and are looking for work. What is the unemployment rate?",
              steps: [
                "Unemployment rate = unemployed ÷ labor force × 100.",
                "= 2,500 ÷ 50,000 × 100.",
                "2,500 ÷ 50,000 = 0.05.",
                "0.05 × 100 = 5%."
              ],
              answer: "The unemployment rate is 5%." },
            { title: "Inflation and a fixed allowance",
              problem: "A basket of goods that cost ₱1,000 last year costs ₱1,060 this year. What is the inflation rate? If your allowance stayed at ₱1,000, what happened to your purchasing power?",
              steps: [
                "Inflation rate = (1,060 − 1,000) ÷ 1,000 × 100.",
                "= 60 ÷ 1,000 × 100 = 6%.",
                "Your ₱1,000 can no longer buy the whole basket, because the basket now costs ₱60 more.",
                "Your money income is the same, but your real income (what it can buy) has fallen."
              ],
              answer: "Inflation is 6%. With an unchanged allowance, purchasing power went down." }
          ],
          terms: [
            ["scarcity", "The condition of having limited resources but unlimited wants."],
            ["opportunity cost", "The value of the next best alternative given up when a choice is made."],
            ["microeconomics", "The branch that studies individual consumers, firms and markets."],
            ["macroeconomics", "The branch that studies the economy as a whole."],
            ["inflation", "A general and continuing rise in the prices of goods and services."],
            ["labor force", "People aged 15 and over who are either working or looking for work."]
          ],
          points: [
            "Scarcity forces choice, and every choice has an opportunity cost.",
            "Economics is a social science that becomes applied when used to solve real problems.",
            "Every society answers: what, how and for whom to produce.",
            "Unemployment rate = unemployed ÷ labor force × 100.",
            "Inflation reduces the purchasing power of money."
          ]
        },
        {
          title: "Demand, Supply and Market Equilibrium in Action",
          summary: "How buyers and sellers together set prices, how to compute the equilibrium price and quantity, and what happens when government fixes a price above or below it.",
          sections: [
            { heading: "Demand and supply",
              body: [
                "Demand is the quantity of a good that buyers are willing and able to buy at different prices. The law of demand says that, other things being equal, when price rises the quantity demanded falls, and when price falls the quantity demanded rises.",
                "Supply is the quantity that sellers are willing and able to sell at different prices. The law of supply says that when price rises the quantity supplied rises, because selling becomes more profitable, and when price falls the quantity supplied falls."
              ] },
            { heading: "Equilibrium, shortage and surplus",
              body: [
                "The market is in equilibrium at the price where quantity demanded equals quantity supplied. At this price there are no unsold goods and no unsatisfied buyers.",
                "If the price is above equilibrium, sellers offer more than buyers want, and a surplus results. If the price is below equilibrium, buyers want more than sellers offer, and a shortage results. In a free market, a surplus pushes price down and a shortage pushes price up until equilibrium returns."
              ] },
            { heading: "What shifts the curves",
              body: ["A change in the good's own price moves us along a curve. Other factors shift the whole curve, creating a new equilibrium."],
              list: [
                "Demand shifters: income, tastes and preferences, prices of substitutes and complements, expectations, and number of buyers.",
                "Supply shifters: cost of inputs, technology, number of sellers, taxes and subsidies, weather, and expectations.",
                "Demand increases: price and quantity both rise. Demand decreases: both fall.",
                "Supply increases: price falls and quantity rises. Supply decreases: price rises and quantity falls."
              ] },
            { heading: "Price controls",
              body: [
                "Sometimes government sets a legal limit on price. A price ceiling is a maximum price, set below equilibrium to protect consumers; an example is a price freeze on basic goods during a calamity. Its side effect is a shortage, because buyers want more while sellers offer less.",
                "A price floor is a minimum price, set above equilibrium to protect sellers; examples are a support price for farmers' palay and the minimum wage for workers. Its side effect is a surplus."
              ] }
          ],
          examples: [
            { title: "Finding equilibrium",
              problem: "In a town market, the weekly demand for rice is Qd = 400 − 4P and the supply is Qs = 4P, where P is the price in pesos per kilo and Q is in sacks. Find the equilibrium price and quantity.",
              steps: [
                "At equilibrium, Qd = Qs.",
                "400 − 4P = 4P.",
                "400 = 8P, so P = 50.",
                "Substitute: Qd = 400 − 4(50) = 400 − 200 = 200.",
                "Check with supply: Qs = 4(50) = 200. The two agree."
              ],
              answer: "Equilibrium price is ₱50 per kilo and equilibrium quantity is 200 sacks." },
            { title: "Effect of a price ceiling and a price floor",
              problem: "Using the same market, what happens if government sets (a) a price ceiling of ₱45 and (b) a price floor of ₱55?",
              steps: [
                "(a) At P = 45: Qd = 400 − 4(45) = 400 − 180 = 220. Qs = 4(45) = 180.",
                "Qd is greater than Qs by 220 − 180 = 40. This is a shortage of 40 sacks.",
                "(b) At P = 55: Qd = 400 − 4(55) = 400 − 220 = 180. Qs = 4(55) = 220.",
                "Qs is greater than Qd by 220 − 180 = 40. This is a surplus of 40 sacks."
              ],
              answer: "The ₱45 ceiling causes a shortage of 40 sacks; the ₱55 floor causes a surplus of 40 sacks." }
          ],
          terms: [
            ["law of demand", "As price rises, quantity demanded falls, other things being equal."],
            ["law of supply", "As price rises, quantity supplied rises, other things being equal."],
            ["equilibrium price", "The price at which quantity demanded equals quantity supplied."],
            ["shortage", "Quantity demanded is greater than quantity supplied at the current price."],
            ["surplus", "Quantity supplied is greater than quantity demanded at the current price."],
            ["price ceiling", "A legal maximum price, usually set below the equilibrium price."]
          ],
          points: [
            "Price and quantity demanded move in opposite directions; price and quantity supplied move together.",
            "Equilibrium is found by setting Qd equal to Qs.",
            "A price below equilibrium creates a shortage; a price above it creates a surplus.",
            "A price ceiling protects buyers but may cause shortage; a price floor protects sellers but may cause surplus.",
            "Factors other than the good's own price shift the whole demand or supply curve."
          ]
        },
        {
          title: "Elasticity and Market Structures",
          summary: "How strongly buyers react to a price change, what that means for a seller's revenue, and how the number and power of sellers shape a market.",
          sections: [
            { heading: "Price elasticity of demand",
              body: [
                "The law of demand says quantity falls when price rises, but by how much? Price elasticity of demand (PED) measures this response. PED = percentage change in quantity demanded ÷ percentage change in price. We ignore the negative sign and look at the size.",
                "In this lesson, a percentage change is computed simply as (new − old) ÷ old × 100."
              ],
              list: [
                "PED greater than 1: elastic. Buyers react strongly. Typical of goods with many substitutes or that are luxuries, such as milk tea or a brand of shampoo.",
                "PED less than 1: inelastic. Buyers react weakly. Typical of necessities with few substitutes, such as rice, salt, electricity and maintenance medicine.",
                "PED equal to 1: unit elastic. Quantity changes by the same percentage as price."
              ] },
            { heading: "Elasticity and total revenue",
              body: ["Total revenue is price × quantity sold. Elasticity tells a seller what a price change will do to revenue."],
              list: [
                "If demand is elastic, raising the price lowers total revenue, and cutting the price raises it.",
                "If demand is inelastic, raising the price raises total revenue, and cutting the price lowers it."
              ] },
            { heading: "Four market structures",
              body: ["A market structure describes how many sellers there are, how alike their products are, and how easy it is for new sellers to enter."],
              list: [
                "Perfect competition: very many small sellers of an identical product, easy entry, and no seller can set the price (price takers). Vegetable vendors selling the same kangkong in a big palengke come close.",
                "Monopolistic competition: many sellers of similar but differentiated products, with some control over price through branding. Examples: carinderias, salons, milk tea shops.",
                "Oligopoly: a few large sellers that watch each other's moves; entry is hard because of high capital. Examples: telecommunications and oil companies.",
                "Monopoly: one seller of a product with no close substitute and very high barriers to entry; it is a price maker and is usually regulated. Example: the single electric distribution utility in an area."
              ] }
          ],
          examples: [
            { title: "Elastic demand: milk tea",
              problem: "A shop raises its milk tea price from ₱100 to ₱120. Daily sales fall from 200 cups to 150 cups. Compute the PED and the change in revenue.",
              steps: [
                "Percentage change in price = (120 − 100) ÷ 100 × 100 = 20%.",
                "Percentage change in quantity = (150 − 200) ÷ 200 × 100 = −25%.",
                "PED = 25 ÷ 20 = 1.25 (ignoring the sign). This is greater than 1, so demand is elastic.",
                "Revenue before = 100 × 200 = ₱20,000. Revenue after = 120 × 150 = ₱18,000.",
                "Revenue fell by ₱2,000."
              ],
              answer: "PED is 1.25 (elastic), and the price increase reduced daily revenue from ₱20,000 to ₱18,000." },
            { title: "Inelastic demand: rice",
              problem: "A rice dealer raises the price from ₱50 to ₱55 per kilo. Daily sales fall from 100 kilos to 98 kilos. Compute the PED and the change in revenue.",
              steps: [
                "Percentage change in price = (55 − 50) ÷ 50 × 100 = 10%.",
                "Percentage change in quantity = (98 − 100) ÷ 100 × 100 = −2%.",
                "PED = 2 ÷ 10 = 0.2. This is less than 1, so demand is inelastic.",
                "Revenue before = 50 × 100 = ₱5,000. Revenue after = 55 × 98 = ₱5,390.",
                "Revenue rose by ₱390."
              ],
              answer: "PED is 0.2 (inelastic), and revenue rose from ₱5,000 to ₱5,390." }
          ],
          terms: [
            ["price elasticity of demand", "A measure of how much quantity demanded responds to a change in price."],
            ["elastic demand", "Demand in which quantity changes by a larger percentage than price (PED greater than 1)."],
            ["inelastic demand", "Demand in which quantity changes by a smaller percentage than price (PED less than 1)."],
            ["total revenue", "Price multiplied by quantity sold."],
            ["oligopoly", "A market dominated by a few large sellers."],
            ["monopoly", "A market with only one seller of a product that has no close substitute."]
          ],
          points: [
            "PED = % change in quantity demanded ÷ % change in price.",
            "Goods with many substitutes tend to be elastic; necessities tend to be inelastic.",
            "With elastic demand a price increase lowers revenue; with inelastic demand it raises revenue.",
            "The four market structures are perfect competition, monopolistic competition, oligopoly and monopoly.",
            "The fewer the sellers and the higher the entry barriers, the more control a seller has over price."
          ]
        }
      ],
      questions: [
        ["Jun uses his free Saturday to help in the family store instead of joining a paid tutoring job. What is the opportunity cost of helping in the store?", "The pay he would have earned from tutoring", "The sales the store earned that Saturday", "The money he spent on fare going to the store", "The allowance his parents give every week", 0, "Opportunity cost is the value of the next best alternative given up, which here is the tutoring pay."],
        ["Which topic belongs to macroeconomics?", "The inflation rate of the whole country", "The price of tilapia in one wet market", "The pricing decision of one bakery", "The budget of one college student", 0, "Macroeconomics studies the economy as a whole, such as the general price level."],
        ["A province has a labor force of 80,000, of whom 4,800 are unemployed. What is the unemployment rate?", "6%", "4.8%", "8%", "16.7%", 0, "4,800 ÷ 80,000 × 100 = 6%."],
        ["Prices rise by 5% in a year while a worker's wage stays the same. What happens to the worker's purchasing power?", "It falls, because the same wage buys fewer goods", "It rises, because prices and wages move together", "It stays the same, because the wage did not change", "It doubles, because money becomes more valuable", 0, "Inflation with an unchanged money wage means each peso buys less, so real income falls."],
        ["Given Qd = 120 − 2P and Qs = 4P, what are the equilibrium price and quantity?", "P = 20 and Q = 80", "P = 30 and Q = 60", "P = 20 and Q = 40", "P = 60 and Q = 240", 1, "120 − 2P = 4P gives 120 = 6P, so P = 20; then Q = 4 × 20 = 80."],
        ["Government sets a maximum price for a good below its equilibrium price. What is the likely result?", "A shortage, because buyers want more than sellers offer", "A surplus, because sellers offer more than buyers want", "Equilibrium, because the price is now fixed by law", "No effect, because prices cannot be controlled", 1, "A price ceiling below equilibrium raises quantity demanded and lowers quantity supplied, creating a shortage."],
        ["A typhoon destroys many vegetable farms. Other things equal, what happens in the vegetable market?", "Supply decreases, so price rises and quantity falls", "Supply increases, so price falls and quantity rises", "Demand decreases, so price and quantity both fall", "Demand increases, so price and quantity both rise", 1, "Bad weather is a supply shifter; lower supply raises the equilibrium price and lowers the quantity sold."],
        ["Which is an example of a price floor?", "A minimum wage set by law for workers", "A price freeze on canned goods after a typhoon", "A discount for buying goods in bulk", "A suggested retail price cap on medicine", 1, "A price floor is a legal minimum price; the minimum wage is the lowest pay employers may give."],
        ["Price rises by 10% and quantity demanded falls by 30%. What is the price elasticity of demand?", "3, so demand is elastic", "0.33, so demand is inelastic", "3, so demand is inelastic", "20, so demand is elastic", 2, "PED = 30 ÷ 10 = 3, which is greater than 1, so demand is elastic."],
        ["A seller knows the demand for her product is inelastic. What will a price increase do to total revenue?", "Increase it, because quantity falls by a smaller percentage", "Decrease it, because quantity falls by a larger percentage", "Leave it the same, because quantity does not change", "Reduce it to zero, because buyers will all leave", 2, "With inelastic demand the percentage fall in quantity is smaller than the percentage rise in price, so revenue rises."],
        ["A town has dozens of carinderias, each offering its own recipes and prices. Which market structure is this?", "Monopolistic competition", "Perfect competition", "Oligopoly", "Monopoly", 2, "Many sellers with similar but differentiated products describe monopolistic competition."],
        ["Which feature best describes an oligopoly?", "A few large firms that watch each other's actions", "One firm selling a product with no substitute", "Very many firms selling an identical product", "Many small firms selling differentiated products", 2, "An oligopoly has only a few dominant sellers, so each one's decisions affect the others."]
      ]
    },
    12: {
      course: "Applied Economics: Industry and Business Analysis",
      lessons: [
        {
          title: "Industry and Environmental Analysis: SWOT, Five Forces and PEST",
          summary: "Three standard tools for sizing up a business opportunity: one that looks inside and outside the firm, one that studies competition in the industry, and one that scans the wider environment.",
          sections: [
            { heading: "Why analyze before investing",
              body: ["A business does not operate alone. It belongs to an industry, a group of firms selling similar products, and it is affected by forces it cannot control. Industry and environmental analysis is the careful study of these forces so that an entrepreneur can find a business opportunity and avoid costly mistakes."] },
            { heading: "SWOT analysis",
              body: ["SWOT stands for Strengths, Weaknesses, Opportunities and Threats. Strengths and weaknesses are internal: they are found inside the business and can be controlled. Opportunities and threats are external: they come from outside and can only be responded to."],
              list: [
                "Strengths: internal advantages, such as a good location, a secret recipe or skilled staff.",
                "Weaknesses: internal disadvantages, such as small capital or no delivery service.",
                "Opportunities: outside conditions the business can use, such as a new school opening nearby.",
                "Threats: outside conditions that may hurt the business, such as a new competitor or rising prices of ingredients."
              ] },
            { heading: "Porter's Five Forces",
              body: ["Michael Porter's model explains how attractive and profitable an industry is by looking at five competitive forces. The stronger the forces, the harder it is to earn profit."],
              list: [
                "Rivalry among existing competitors: how many firms there are and how hard they fight for customers.",
                "Threat of new entrants: how easily new firms can come in. Low capital and few permits mean a high threat.",
                "Threat of substitutes: other products that meet the same need, such as bottled juice for milk tea.",
                "Bargaining power of buyers: how easily customers can demand lower prices or switch sellers.",
                "Bargaining power of suppliers: how easily suppliers can raise input prices, which is high when suppliers are few."
              ] },
            { heading: "PEST analysis",
              body: ["PEST scans the macro-environment, the big forces affecting all businesses. Some versions add Legal and Environmental factors and are called PESTLE."],
              list: [
                "Political: laws, taxes, permits, government stability and trade policy.",
                "Economic: inflation, interest rates, exchange rates, income levels and unemployment.",
                "Social: population, age groups, lifestyle, culture and health awareness.",
                "Technological: new machines, the internet, e-wallets and online selling platforms."
              ] }
          ],
          examples: [
            { title: "SWOT of a school-gate food cart",
              problem: "Ana plans a siomai cart beside a public high school. She cooks very well but has only ₱8,000 capital. The school is adding 500 senior high students next year. Two other food carts already sell near the gate. Build her SWOT.",
              steps: [
                "Cooking skill is inside the business and helps it: Strength.",
                "Capital of only ₱8,000 is inside the business and limits it: Weakness.",
                "The 500 additional students are outside her control and mean more possible buyers: Opportunity.",
                "The two existing carts are outside her control and may take customers: Threat."
              ],
              answer: "S: cooking skill. W: small capital. O: 500 more students. T: two competing carts." },
            { title: "Five Forces of a sari-sari store",
              problem: "Use the five forces to judge how easy it is to earn large profits from a sari-sari store in a crowded barangay.",
              steps: [
                "Rivalry: there are several stores on the same street selling the same goods — strong.",
                "New entrants: a neighbor can open a store with small capital — high threat.",
                "Substitutes: convenience stores, groceries and online shops — present.",
                "Buyers: customers can walk to the next store if the price is a peso higher — strong power.",
                "Suppliers: the store buys from large distributors and groceries and cannot dictate their prices — suppliers have the upper hand.",
                "All five forces press on profit."
              ],
              answer: "Profit margins are thin. The owner must compete through location, service, trust and product mix rather than high prices." }
          ],
          terms: [
            ["industry", "A group of firms that produce or sell similar goods or services."],
            ["SWOT analysis", "A study of a business's internal strengths and weaknesses and external opportunities and threats."],
            ["Porter's Five Forces", "A model that uses five competitive forces to judge how attractive an industry is."],
            ["barriers to entry", "Obstacles, such as high capital or permits, that make it hard for new firms to enter an industry."],
            ["PEST analysis", "A scan of political, economic, social and technological factors affecting business."],
            ["substitute", "A different product that satisfies the same need."]
          ],
          points: [
            "In SWOT, strengths and weaknesses are internal; opportunities and threats are external.",
            "Porter's Five Forces: rivalry, new entrants, substitutes, buyer power and supplier power.",
            "Stronger competitive forces mean lower profit potential in the industry.",
            "PEST looks at political, economic, social and technological factors.",
            "Analysis comes before investment, to find opportunities and avoid avoidable losses."
          ]
        },
        {
          title: "Principles of Business Analysis: Cost, Revenue, Profit and Break-Even",
          summary: "The basic arithmetic of any business: what it spends, what it earns, how many units it must sell before it stops losing money, and why accounting profit is not the whole story.",
          sections: [
            { heading: "Kinds of cost",
              body: ["Cost is the money value of everything used to produce and sell a product."],
              list: [
                "Fixed costs (FC): costs that stay the same no matter how many units are made, such as stall rent, business permit and a monthly salary.",
                "Variable costs (VC): costs that rise and fall with the number of units, such as ingredients, packaging and cooking gas.",
                "Total cost (TC) = fixed costs + total variable costs.",
                "Average cost = total cost ÷ number of units."
              ] },
            { heading: "Revenue and profit",
              body: [
                "Total revenue (TR) is the money received from sales: price × quantity sold. Profit is total revenue − total cost. If the result is negative, it is a loss.",
                "The contribution margin per unit is the selling price minus the variable cost per unit. It is the amount each unit contributes toward paying the fixed costs first and, after those are covered, toward profit."
              ] },
            { heading: "Break-even analysis",
              body: [
                "The break-even point is the level of sales at which total revenue equals total cost. Profit is exactly zero: no gain, no loss. Selling less than this means a loss; selling more means a profit.",
                "Break-even quantity = fixed costs ÷ (price − variable cost per unit). Break-even sales in pesos = break-even quantity × price."
              ] },
            { heading: "Accounting profit and economic profit",
              body: [
                "Explicit costs are actual payments, such as rent and wages. Implicit costs are opportunity costs that are not paid in cash, such as the salary the owner gave up to run the business, or the interest the owner's capital could have earned.",
                "Accounting profit = total revenue − explicit costs. Economic profit = total revenue − explicit costs − implicit costs. A business with positive accounting profit can still have negative economic profit, which means the owner's resources would earn more in their next best use."
              ] }
          ],
          examples: [
            { title: "Break-even of a banana cue stall",
              problem: "A stall pays ₱6,000 a month in fixed costs. Each stick of banana cue has a variable cost of ₱9 and sells for ₱15. (a) How many sticks must be sold to break even? (b) What is the profit if 1,500 sticks are sold?",
              steps: [
                "Contribution margin per stick = 15 − 9 = ₱6.",
                "(a) Break-even quantity = 6,000 ÷ 6 = 1,000 sticks.",
                "Check: revenue = 1,000 × 15 = ₱15,000; total cost = 6,000 + (1,000 × 9) = ₱15,000. Equal.",
                "(b) Revenue at 1,500 sticks = 1,500 × 15 = ₱22,500.",
                "Total cost = 6,000 + (1,500 × 9) = 6,000 + 13,500 = ₱19,500.",
                "Profit = 22,500 − 19,500 = ₱3,000."
              ],
              answer: "(a) 1,000 sticks per month. (b) Profit of ₱3,000." },
            { title: "Accounting versus economic profit",
              problem: "Carlo left a job paying ₱12,000 a month to open a printing shop. In its first year the shop earned ₱300,000 in revenue and paid ₱180,000 in explicit costs. Find the accounting profit and the economic profit.",
              steps: [
                "Accounting profit = 300,000 − 180,000 = ₱120,000.",
                "Implicit cost = salary given up = 12,000 × 12 = ₱144,000.",
                "Economic profit = 300,000 − 180,000 − 144,000 = −₱24,000.",
                "The negative sign means Carlo earned ₱24,000 less than he would have in his old job."
              ],
              answer: "Accounting profit is ₱120,000, but economic profit is −₱24,000." }
          ],
          terms: [
            ["fixed cost", "A cost that does not change with the number of units produced."],
            ["variable cost", "A cost that changes with the number of units produced."],
            ["total revenue", "Price multiplied by quantity sold."],
            ["contribution margin", "Selling price per unit minus variable cost per unit."],
            ["break-even point", "The sales level where total revenue equals total cost and profit is zero."],
            ["implicit cost", "An opportunity cost that involves no cash payment, such as the owner's forgone salary."]
          ],
          points: [
            "Total cost = fixed costs + variable costs; profit = total revenue − total cost.",
            "Break-even quantity = fixed costs ÷ (price − variable cost per unit).",
            "Below break-even there is a loss; above it there is a profit.",
            "Economic profit subtracts implicit costs as well as explicit costs.",
            "Positive accounting profit does not guarantee positive economic profit."
          ]
        },
        {
          title: "Socioeconomic Impact of Business",
          summary: "A business affects far more people than its owner. This lesson traces its effects on consumers, suppliers and investors, government, households and international trade.",
          sections: [
            { heading: "Stakeholders of a business",
              body: ["A stakeholder is any person or group affected by what a business does. A socioeconomic impact study asks who gains, who loses and how, before or after a business is put up."],
              list: [
                "Consumers gain more choices, better quality and often lower prices when businesses compete. They can be harmed by unsafe products, false advertising or overpricing, which is why consumer protection laws exist.",
                "Suppliers gain steady buyers for their materials. A restaurant that buys vegetables from local farmers gives those farmers regular income.",
                "Investors and lenders provide capital and expect a return in the form of profit, dividends or interest."
              ] },
            { heading: "Government and households",
              body: [
                "Government collects taxes and fees from business: income tax, value-added tax, business permits and real property tax. This revenue pays for roads, schools, health centers and other public services. Government in turn regulates business to protect workers, consumers and the environment.",
                "Households supply labor to businesses and receive wages. They spend these wages on goods and services, which becomes income for other businesses. This flow of money between households and firms is called the circular flow of income. One new employer can therefore raise income across a whole community."
              ] },
            { heading: "Externalities",
              body: ["An externality is an effect of a business activity on people who are not its buyers or sellers. A positive externality benefits others: a new mall brings street lighting and more passengers for tricycle drivers. A negative externality harms others: smoke, noise, traffic or polluted water. Responsible businesses reduce negative externalities, and government may require them to do so."] },
            { heading: "International trade",
              body: [
                "Businesses that sell abroad are exporters; those that buy from abroad are importers. Exports bring in foreign currency and create jobs. Imports give consumers and producers access to goods and materials not made locally, but they also compete with local producers.",
                "The exchange rate is the price of one currency in terms of another. When the peso depreciates (more pesos are needed for each US dollar), exporters and families receiving remittances get more pesos, while importers pay more. When the peso appreciates, the opposite happens."
              ] }
          ],
          examples: [
            { title: "Exchange rate winners and losers",
              problem: "Suppose the exchange rate moves from ₱56 to ₱58 per US dollar. (a) A dried-mango exporter earns $1,000. (b) A phone-accessories importer must pay $1,000. How is each affected?",
              steps: [
                "(a) Exporter before: 1,000 × 56 = ₱56,000. After: 1,000 × 58 = ₱58,000.",
                "The exporter receives 58,000 − 56,000 = ₱2,000 more for the same dollar sales.",
                "(b) Importer before: 1,000 × 56 = ₱56,000. After: 1,000 × 58 = ₱58,000.",
                "The importer pays ₱2,000 more for the same goods and may pass this on as higher prices."
              ],
              answer: "A weaker peso gives the exporter ₱2,000 more but costs the importer ₱2,000 more." },
            { title: "Impact of a new factory",
              problem: "A fish-canning factory opens in a coastal town and hires 200 residents. List its likely socioeconomic effects, both positive and negative.",
              steps: [
                "Households: 200 families gain wage income and spend more in local stores.",
                "Suppliers: fishers gain a steady buyer for their catch; transport and packaging suppliers gain orders.",
                "Government: the municipality collects permit fees and taxes for public services.",
                "Consumers: canned fish may become more available and cheaper.",
                "Negative externalities: possible foul odor, wastewater and heavier truck traffic, which must be controlled."
              ],
              answer: "The factory raises income, sales and tax revenue, but its wastes and traffic must be managed so the community does not bear the cost." }
          ],
          terms: [
            ["stakeholder", "Any person or group affected by the actions of a business."],
            ["circular flow of income", "The continuous movement of money between households and businesses."],
            ["externality", "An effect of business activity on people outside the transaction."],
            ["export", "A good or service sold to buyers in another country."],
            ["exchange rate", "The price of one currency in terms of another."],
            ["depreciation of the peso", "A fall in the peso's value, so that more pesos are needed to buy one unit of foreign currency."]
          ],
          points: [
            "Businesses affect consumers, suppliers, investors, government, households and other countries.",
            "Wages paid to households return to businesses as spending, in a circular flow.",
            "Taxes from business fund public services; regulation protects the public.",
            "Externalities can be positive or negative, and negative ones should be reduced.",
            "A weaker peso helps exporters and remittance receivers but raises the cost of imports."
          ]
        }
      ],
      questions: [
        ["In a SWOT analysis, which pair is internal to the business?", "Strengths and weaknesses", "Opportunities and threats", "Strengths and opportunities", "Weaknesses and threats", 0, "Strengths and weaknesses are found inside the business and can be controlled; opportunities and threats come from outside."],
        ["A bakery learns that a large supermarket with its own bakeshop will open across the street. In SWOT, this is a", "threat", "weakness", "strength", "opportunity", 0, "A new competitor is an outside condition that may hurt the business, so it is a threat."],
        ["Only two companies supply the flour that all bakeries in a province need. Which of Porter's forces is strong?", "Bargaining power of suppliers", "Bargaining power of buyers", "Threat of substitutes", "Threat of new entrants", 0, "When suppliers are few, they can dictate prices and terms, so supplier power is high."],
        ["A rise in bank interest rates is studied under which part of a PEST analysis?", "Economic", "Political", "Social", "Technological", 0, "Interest rates, inflation and exchange rates are economic factors."],
        ["Which is a fixed cost for a small bakery?", "Monthly rent of the shop", "Flour used for each loaf", "Paper bags for each sale", "LPG used in each baking", 1, "Rent stays the same whatever the number of loaves baked, so it is a fixed cost."],
        ["Fixed costs are ₱12,000 a month, price is ₱40 per unit and variable cost is ₱25 per unit. What is the break-even quantity?", "800 units", "300 units", "480 units", "1,200 units", 1, "Contribution margin = 40 − 25 = ₱15; 12,000 ÷ 15 = 800 units."],
        ["Using the same figures (FC ₱12,000, price ₱40, VC ₱25), what is the profit when 1,000 units are sold?", "₱3,000", "₱15,000", "₱28,000", "₱40,000", 1, "Revenue = ₱40,000; total cost = 12,000 + 25,000 = ₱37,000; profit = ₱3,000."],
        ["A shop has revenue of ₱500,000, explicit costs of ₱350,000, and the owner gave up a salary of ₱180,000. What is the economic profit?", "−₱30,000", "₱150,000", "₱330,000", "−₱180,000", 1, "Economic profit = 500,000 − 350,000 − 180,000 = −₱30,000."],
        ["Households receive wages from firms and spend them on goods sold by firms. What is this movement called?", "The circular flow of income", "The balance of foreign trade", "The law of supply and demand", "The break-even point of firms", 2, "Money moving from firms to households as wages and back as spending is the circular flow of income."],
        ["A piggery's smell bothers neighbors who neither buy from nor work for it. What is this an example of?", "A negative externality", "A positive externality", "An implicit cost", "A price ceiling", 2, "It is a harmful effect on people outside the transaction, which is a negative externality."],
        ["The exchange rate changes from ₱55 to ₱57 per US dollar. An exporter earns $2,000. How many more pesos does the exporter receive?", "₱4,000 more", "₱2,000 more", "₱114,000 more", "₱110,000 more", 2, "2,000 × 57 = ₱114,000 and 2,000 × 55 = ₱110,000; the difference is ₱4,000."],
        ["How does business activity mainly help government provide public services?", "Through the taxes and fees that businesses pay", "Through the profits businesses keep for owners", "Through the wages businesses pay to managers", "Through the imports businesses buy from abroad", 2, "Taxes, permits and fees collected from businesses are government revenue used for public services."]
      ]
    }
  }
});

registerSubject({
  id: "research",
  name: "Practical Research",
  icon: "🔎",
  desc: "Qualitative and quantitative research",
  grades: {
    11: {
      course: "Practical Research 1 (Qualitative)",
      lessons: [
        {
          title: "Inquiry, Research and Research Ethics",
          summary: "What research is, how qualitative research differs from quantitative research, and the ethical rules that protect the people who take part in a study.",
          sections: [
            { heading: "From inquiry to research",
              body: [
                "Inquiry is the act of asking questions to understand something. You do it every day: Why is the jeepney fare higher this month? Research is inquiry done in a careful, organized way. It is the systematic collection and analysis of information to answer a question or solve a problem.",
                "Research matters in daily life because it replaces guessing with evidence. A barangay that surveys residents before buying equipment, or a student who interviews vendors before proposing a canteen menu, is doing research."
              ] },
            { heading: "Characteristics of good research",
              list: [
                "Systematic: it follows orderly steps, from problem to conclusion.",
                "Empirical: it is based on observation and actual data, not on opinion alone.",
                "Logical: its conclusions follow from the evidence.",
                "Objective: the researcher tries to keep personal bias from changing the results.",
                "Replicable: the procedure is described clearly enough for others to repeat it.",
                "Ethical: it respects and protects the people involved."
              ] },
            { heading: "Qualitative and quantitative research",
              body: [
                "Qualitative research seeks to understand experiences, meanings and reasons. Its data are words, stories, images and observations. It usually studies a small number of participants in depth, in their natural setting, and the researcher is the main instrument for gathering data. It answers questions of how and why.",
                "Quantitative research measures things. Its data are numbers, analyzed with statistics. It usually involves many respondents and uses instruments such as questionnaires and tests. It answers questions of how many, how much and how strongly things are related.",
                "Neither is better. The research question decides which fits. Practical Research 1 focuses on qualitative research."
              ] },
            { heading: "Research ethics",
              body: ["Ethics are the rules of right conduct in research. In the Philippines, the Data Privacy Act of 2012 (Republic Act No. 10173) also requires researchers to protect personal information."],
              list: [
                "Informed consent: participants are told the purpose, procedures, risks and benefits and then agree freely. For minors, a parent or guardian must also consent.",
                "Voluntary participation: no one is forced, and anyone may withdraw at any time.",
                "Confidentiality and anonymity: identities and personal data are kept private; false names (pseudonyms) or codes are used in the report.",
                "No harm: the study must not cause physical, emotional or social harm.",
                "Honesty: data are never invented (fabrication) or changed (falsification), and the ideas of others are always credited to avoid plagiarism."
              ] }
          ],
          examples: [
            { title: "Qualitative or quantitative?",
              problem: "Classify each study: (a) 'Lived experiences of working students in a night high school' and (b) 'Relationship between hours of sleep and quiz scores of Grade 11 students'.",
              steps: [
                "(a) asks about experiences and meanings. The data will be stories gathered through interviews.",
                "Words and in-depth understanding point to qualitative research.",
                "(b) involves two things that can be counted: hours and scores.",
                "Numbers and a relationship to be tested with statistics point to quantitative research."
              ],
              answer: "(a) is qualitative; (b) is quantitative." },
            { title: "Spotting ethical problems",
              problem: "A student records classmates' private conversations without telling them, then writes their real names in the paper. Which ethical principles were violated?",
              steps: [
                "The classmates were not told about the study and did not agree: no informed consent.",
                "They had no chance to refuse: participation was not voluntary.",
                "Real names were published: confidentiality and anonymity were broken.",
                "Exposing private talk could embarrass them: the no-harm principle was ignored."
              ],
              answer: "The student violated informed consent, voluntary participation, confidentiality and the duty to avoid harm." }
          ],
          terms: [
            ["research", "The systematic collection and analysis of information to answer a question or solve a problem."],
            ["qualitative research", "Research that uses words and observations to understand experiences and meanings."],
            ["quantitative research", "Research that uses numbers and statistics to measure and test relationships."],
            ["informed consent", "Free agreement to join a study after being told its purpose, procedures, risks and benefits."],
            ["confidentiality", "Keeping participants' identities and personal information private."],
            ["plagiarism", "Presenting another person's words or ideas as your own."]
          ],
          points: [
            "Research is inquiry that is systematic, empirical, logical, objective, replicable and ethical.",
            "Qualitative research uses words to explore how and why; quantitative research uses numbers to measure.",
            "The research question determines the approach.",
            "Participants must give informed consent, join voluntarily and be protected from harm.",
            "Fabrication, falsification and plagiarism are serious forms of dishonesty."
          ]
        },
        {
          title: "The Research Problem, Title and Review of Related Literature",
          summary: "How to narrow a broad interest into a researchable problem, write the title and questions, set the scope, and build a review of related literature with proper citations.",
          sections: [
            { heading: "From topic to problem",
              body: [
                "A research topic is a broad area of interest, such as online selling. A research problem is a specific issue within it that needs study, such as how student online sellers manage their time. Good problems come from personal experience, community concerns, earlier studies and gaps in what is known.",
                "A good problem is interesting to you, relevant to others, specific, and feasible: it can be finished with the time, money, skills and access to participants that you actually have."
              ] },
            { heading: "Title, questions, scope and significance",
              list: [
                "Research title: a short, clear statement of the study, usually naming the main idea, the participants and the place. Avoid vague words and overly long titles.",
                "Statement of the problem: one general question followed by two to four specific questions. Qualitative questions are open-ended and often begin with What or How; they cannot be answered by yes or no.",
                "Scope: what the study covers — topic, participants, place and time period.",
                "Delimitation: the boundaries the researcher chooses on purpose — what is left out and why.",
                "Significance of the study: who will benefit from the results and how, such as students, teachers, parents and future researchers."
              ] },
            { heading: "Review of related literature",
              body: [
                "The review of related literature (RRL) is an organized discussion of what books, journals, theses and reliable websites already say about your topic. It shows what is already known, reveals the research gap your study will fill, helps you avoid repeating old work, and gives ideas for your method.",
                "A good RRL is a synthesis, not a list of summaries. Synthesizing means grouping sources by theme and showing how they agree, differ or connect to your problem. Prefer recent and credible sources, such as peer-reviewed journals and official reports."
              ] },
            { heading: "Citing sources",
              body: ["Every borrowed idea must be credited in two places: in the text and in the reference list. Many schools use the APA style (American Psychological Association), which follows the author–date system."],
              list: [
                "In-text citation, at the end of the sentence: (Reyes, 2021). As part of the sentence: Reyes (2021) found that ...",
                "Two authors: (Reyes & Cruz, 2021). Three or more authors: (Reyes et al., 2021).",
                "Direct quotation: use quotation marks and add the page, as in (Reyes, 2021, p. 15).",
                "Reference entry for a book: Author, A. A. (Year). Title of the book. Publisher.",
                "Paraphrasing means restating an idea in your own words and sentence structure. It still needs a citation."
              ] }
          ],
          examples: [
            { title: "Narrowing a topic into a title",
              problem: "Turn the broad topic 'social media' into a feasible qualitative research title for a Grade 11 class in Iloilo City.",
              steps: [
                "Choose a specific issue within the topic: how social media affects study habits.",
                "Choose participants you can actually reach: Grade 11 students.",
                "Choose a place: one public senior high school in Iloilo City.",
                "State what will be explored in qualitative terms: experiences.",
                "Combine: main idea + participants + place."
              ],
              answer: "A possible title: 'Experiences of Grade 11 Students in Managing Social Media Use and Study Habits in a Public Senior High School in Iloilo City'." },
            { title: "Fixing a citation",
              problem: "A student copies this sentence into the RRL with no credit: Peer tutoring improves the confidence of struggling readers. It came from page 42 of a 2020 book by Maria Santos. Show two correct ways to use it.",
              steps: [
                "Using it with no credit is plagiarism, even if it is only one sentence.",
                "Option 1, direct quotation: put the exact words in quotation marks and cite author, year and page: (Santos, 2020, p. 42).",
                "Option 2, paraphrase: restate in your own words, for example: According to Santos (2020), learners who find reading difficult become more self-assured when classmates tutor them.",
                "In both options, add the full entry to the reference list."
              ],
              answer: "Either quote it exactly with (Santos, 2020, p. 42) or paraphrase it and cite Santos (2020); then list the book in the references." }
          ],
          terms: [
            ["research problem", "A specific issue or question that a study sets out to answer."],
            ["scope", "The coverage of a study: its topic, participants, place and time."],
            ["delimitation", "The boundaries a researcher deliberately sets on a study."],
            ["review of related literature", "An organized discussion of what earlier sources say about the topic."],
            ["research gap", "Something not yet studied or answered by earlier research."],
            ["paraphrase", "To restate another's idea in your own words, with a citation."]
          ],
          points: [
            "Narrow a broad topic into a specific, relevant and feasible problem.",
            "Qualitative research questions are open-ended, often starting with What or How.",
            "Scope says what is covered; delimitation says what is deliberately left out.",
            "An RRL synthesizes sources by theme and points out the research gap.",
            "Cite every borrowed idea in the text and in the reference list, even when paraphrased."
          ]
        },
        {
          title: "Qualitative Designs, Sampling, Data Collection and Thematic Analysis",
          summary: "The main kinds of qualitative study, how participants are chosen, how data are gathered through interviews and observation, and how raw words are turned into themes.",
          sections: [
            { heading: "Qualitative research designs",
              body: ["A research design is the overall plan of a study. Choose the design that matches your question."],
              list: [
                "Phenomenology: describes the lived experience of people who went through the same event, such as surviving a typhoon.",
                "Ethnography: studies the culture and daily life of a group by spending extended time with them.",
                "Case study: examines one person, group, school or event in depth.",
                "Grounded theory: builds a new theory from the data gathered.",
                "Narrative research: tells and analyzes the life stories of one or a few individuals.",
                "Historical research: studies past events using documents, records and accounts."
              ] },
            { heading: "Choosing participants",
              body: ["Qualitative studies use non-probability sampling, because the aim is depth of understanding and not counting. The researcher keeps gathering data until saturation, the point where new participants no longer give new information."],
              list: [
                "Purposive sampling: choosing participants because they meet set criteria and can best answer the question.",
                "Snowball sampling: asking each participant to refer others who qualify; useful for hard-to-find groups.",
                "Convenience sampling: taking those who are easiest to reach; the weakest of the three."
              ] },
            { heading: "Collecting data",
              list: [
                "Interview: a conversation with a purpose. A structured interview follows fixed questions; an unstructured interview flows freely; a semi-structured interview uses a guide but allows follow-up (probing) questions.",
                "Observation: watching and recording behavior in its natural setting. In participant observation the researcher joins the activity; in non-participant observation the researcher only watches.",
                "Focus group discussion (FGD): a guided discussion with a small group, usually about 6 to 10 people.",
                "Document analysis: studying letters, records, photos, posts and other materials.",
                "Always ask permission before recording, take field notes, and ask open-ended questions that do not lead the participant toward an answer."
              ] },
            { heading: "Thematic analysis and reporting",
              body: [
                "Thematic analysis finds patterns of meaning in the data. First, transcribe the recordings word for word and read them several times. Second, code: attach short labels to meaningful statements. Third, group similar codes into themes. Fourth, review the themes against the data. Fifth, define and name each theme. Sixth, write the report, supporting each theme with direct quotations from participants.",
                "To make findings trustworthy, researchers use triangulation (checking with more than one source or method) and member checking (asking participants if the interpretation is accurate). Conclusions answer the research questions, and recommendations suggest actions based on the findings."
              ] }
          ],
          examples: [
            { title: "Matching design and sampling",
              problem: "A group wants to understand what it was like for Grade 12 students in their school to care for younger siblings while studying at home. Which design and sampling method fit?",
              steps: [
                "The aim is to describe a shared lived experience, which points to phenomenology.",
                "Participants must have had that experience, so they should be chosen by criteria: Grade 12, enrolled in the school, cared for siblings while studying.",
                "Choosing by criteria is purposive sampling.",
                "In-depth, semi-structured interviews suit the aim, continuing until saturation."
              ],
              answer: "Phenomenology with purposive sampling, using semi-structured interviews." },
            { title: "From statements to a theme",
              problem: "Three working students said: 'I do my modules at 11 p.m. after my shift.' 'I sleep only four hours on school days.' 'I review notes on the jeepney because there is no other time.' Code these and form a theme.",
              steps: [
                "Statement 1 code: studying late at night after work.",
                "Statement 2 code: lack of sleep.",
                "Statement 3 code: studying while commuting.",
                "What the codes share: every participant is squeezing study into very limited hours.",
                "Name the theme in a short phrase that captures this shared meaning."
              ],
              answer: "A fitting theme is 'Struggling to find time', supported by the three quotations." }
          ],
          terms: [
            ["research design", "The overall plan for answering the research question."],
            ["phenomenology", "A design that describes the lived experience of people who share an experience."],
            ["purposive sampling", "Choosing participants who meet criteria set by the researcher."],
            ["data saturation", "The point where additional participants give no new information."],
            ["coding", "Labeling parts of the data with short words or phrases that capture their meaning."],
            ["triangulation", "Using more than one source or method to check the findings."]
          ],
          points: [
            "Common qualitative designs: phenomenology, ethnography, case study, grounded theory, narrative and historical.",
            "Qualitative sampling is non-probability, often purposive, and continues until saturation.",
            "Interviews, observation, FGDs and documents are the main data sources.",
            "Thematic analysis moves from transcripts to codes to themes to a written report.",
            "Triangulation and member checking make findings more trustworthy."
          ]
        }
      ],
      questions: [
        ["Which characteristic of research means that it is based on observation and actual data?", "Empirical", "Replicable", "Logical", "Ethical", 0, "Empirical research rests on evidence that is observed or gathered, not on opinion alone."],
        ["Which study is best done as qualitative research?", "Exploring how fisherfolk describe life after a typhoon", "Measuring the average height of Grade 7 students", "Counting the vehicles that pass a road each hour", "Testing whether fertilizer increases crop yield", 0, "Describing experiences and meanings in words is the aim of qualitative research."],
        ["A participant decides to stop answering in the middle of an interview. What should the researcher do?", "Respect the decision and end the interview", "Insist that the interview must be finished", "Deduct points from the participant's grade", "Use the participant's real name in the paper", 0, "Participation is voluntary, so a participant may withdraw at any time without penalty."],
        ["A researcher invents interview answers to finish a paper on time. What is this called?", "Fabrication", "Paraphrasing", "Triangulation", "Anonymity", 0, "Fabrication is making up data, a serious violation of honesty in research."],
        ["Which is written correctly as a qualitative research question?", "How do student athletes balance training and schoolwork?", "Do student athletes have high grades, yes or no?", "How many student athletes passed the quarterly exam?", "Is there a significant difference in athletes' scores?", 1, "Qualitative questions are open-ended, often beginning with How or What, and cannot be answered by yes or no."],
        ["What is the main purpose of the review of related literature?", "To show what is already known and reveal the research gap", "To present the answers given by the study's participants", "To list the names and ages of all the respondents", "To state the researcher's recommendations to schools", 1, "The RRL discusses earlier work so the researcher can identify what is still unanswered."],
        ["Which is a correct APA in-text citation for a paraphrased idea from a 2022 work by Lopez?", "(Lopez, 2022)", "(2022, Lopez)", "(Lopez – 2022 – book)", "[Lopez / 2022]", 1, "APA uses the author–date format inside parentheses: (Author, Year)."],
        ["A study will include only Grade 11 students of one school and will not cover teachers. This statement describes the study's", "delimitation", "significance", "literature review", "conclusion", 1, "Delimitation states the boundaries the researcher deliberately sets, including what is left out."],
        ["A researcher lives with a farming community for several months to study its culture and daily life. Which design is this?", "Ethnography", "Case study", "Grounded theory", "Historical research", 2, "Ethnography studies the culture of a group through extended time spent with them."],
        ["A researcher asks each participant to refer other people who meet the criteria. What sampling method is this?", "Snowball sampling", "Purposive sampling", "Convenience sampling", "Stratified sampling", 2, "In snowball sampling, participants recommend other qualified participants."],
        ["In thematic analysis, what is coding?", "Labeling meaningful statements with short words or phrases", "Typing the recorded interview word for word", "Computing the average of the participants' answers", "Asking participants to sign a consent form", 2, "Coding attaches short labels to parts of the data; similar codes are later grouped into themes."],
        ["Interviews no longer produce new information after the twelfth participant. What has been reached?", "Data saturation", "Member checking", "Informed consent", "Delimitation", 2, "Saturation is the point where more participants add nothing new, signaling that data gathering can stop."]
      ]
    },
    12: {
      course: "Practical Research 2 (Quantitative)",
      lessons: [
        {
          title: "Quantitative Research: Kinds and Variables",
          summary: "The features and kinds of quantitative research, and the variables it measures — what they are, how they are classified and how they are measured.",
          sections: [
            { heading: "Characteristics of quantitative research",
              body: ["Quantitative research answers questions by collecting numerical data and analyzing them with statistics."],
              list: [
                "Objective: it relies on measurement, not on the researcher's feelings.",
                "Clearly defined questions: the problem is stated before data gathering begins.",
                "Structured instruments: questionnaires, tests and checklists that give numerical data.",
                "Large sample sizes: many respondents, so results can be generalized to the population.",
                "Numerical data: results are shown in tables, graphs and statistics.",
                "Replicable: the study can be repeated to check the results."
              ] },
            { heading: "Kinds of quantitative research",
              list: [
                "Descriptive: describes a situation as it is, such as the study habits of Grade 12 students. It does not test cause and effect.",
                "Correlational: measures whether and how strongly two variables are related, without manipulating them.",
                "Causal-comparative (ex post facto): compares groups that already differ to look for possible causes, after the fact.",
                "Quasi-experimental: tests a treatment on existing groups, such as two intact class sections, without random assignment.",
                "Experimental: the researcher manipulates a variable and randomly assigns participants to treatment and control groups. It gives the strongest evidence of cause and effect."
              ] },
            { heading: "Variables",
              body: ["A variable is any characteristic that can take different values, such as age, strand or test score."],
              list: [
                "Independent variable (IV): the presumed cause; the variable that is manipulated or used to group participants.",
                "Dependent variable (DV): the presumed effect; the outcome that is measured.",
                "Extraneous variable: any other variable that might affect the DV. If it is not controlled, it becomes a confounding variable that confuses the results.",
                "Control variable: a variable kept the same for all groups so it cannot affect the result."
              ] },
            { heading: "Levels of measurement",
              body: ["The level of measurement tells what kind of numbers the data are and which statistics may be used."],
              list: [
                "Nominal: names or categories with no order, such as sex, strand or religion.",
                "Ordinal: categories with order but unequal gaps, such as class rank, honors level or a satisfaction rating.",
                "Interval: ordered numbers with equal gaps but no true zero, such as temperature in degrees Celsius.",
                "Ratio: equal gaps with a true zero, so ratios make sense, such as height, weight, age, allowance and number of siblings."
              ] }
          ],
          examples: [
            { title: "Identifying IV and DV",
              problem: "Title: 'Effect of Peer Tutoring on the Mathematics Performance of Grade 12 Students'. Identify the independent and dependent variables and the best kind of research.",
              steps: [
                "Ask: which is the presumed cause? Peer tutoring is what the researcher introduces. It is the independent variable.",
                "Ask: which is the outcome measured? Mathematics performance, measured by test scores. It is the dependent variable.",
                "The researcher gives a treatment and compares results, so the study is experimental in nature.",
                "If two existing sections are used without random assignment, it is quasi-experimental."
              ],
              answer: "IV: peer tutoring. DV: mathematics performance. Design: quasi-experimental when intact sections are used." },
            { title: "Naming the level of measurement",
              problem: "Give the level of measurement of each: (a) strand (STEM, ABM, HUMSS, GAS), (b) rank in class, (c) temperature in °C, (d) daily allowance in pesos.",
              steps: [
                "(a) Strands are names with no order: nominal.",
                "(b) Ranks have order (1st, 2nd, 3rd) but the gaps between ranks are not equal: ordinal.",
                "(c) Celsius has equal gaps, but 0 °C does not mean no temperature: interval.",
                "(d) ₱0 means no allowance at all, and ₱100 is twice ₱50: ratio."
              ],
              answer: "(a) nominal, (b) ordinal, (c) interval, (d) ratio." }
          ],
          terms: [
            ["variable", "A characteristic that can take different values."],
            ["independent variable", "The presumed cause; the variable manipulated or used for grouping."],
            ["dependent variable", "The presumed effect; the outcome that is measured."],
            ["confounding variable", "An uncontrolled variable that may be the real reason for the result."],
            ["nominal scale", "A level of measurement that only names categories."],
            ["ratio scale", "A level of measurement with equal intervals and a true zero."]
          ],
          points: [
            "Quantitative research is objective, structured, numerical and replicable.",
            "Kinds: descriptive, correlational, causal-comparative, quasi-experimental and experimental.",
            "Only experimental designs with random assignment give strong evidence of cause and effect.",
            "The independent variable is the presumed cause; the dependent variable is the measured effect.",
            "Levels of measurement, from lowest to highest: nominal, ordinal, interval, ratio."
          ]
        },
        {
          title: "Hypotheses, Framework, Sampling and Instruments",
          summary: "How a quantitative study is planned: stating hypotheses, drawing the conceptual framework, computing and selecting a sample, and making sure the instrument is valid and reliable.",
          sections: [
            { heading: "Research questions and hypotheses",
              body: [
                "Quantitative research questions are specific and measurable, such as: Is there a significant relationship between hours of study and the general average of Grade 12 students?",
                "A hypothesis is a testable prediction about the answer. The null hypothesis (H₀) states that there is no significant relationship or difference. The alternative hypothesis (Hₐ) states that there is one. Statistics test the null hypothesis: the researcher either rejects it or fails to reject it."
              ] },
            { heading: "Conceptual framework",
              body: ["The conceptual framework is the researcher's own map of how the variables in the study are connected. It is usually shown as a diagram called the research paradigm. A common form places the independent variable in a box on the left with an arrow pointing to the dependent variable on the right. Another form is the Input–Process–Output (IPO) model. A theoretical framework, in contrast, is based on an existing theory that supports the study."] },
            { heading: "Population, sample and sampling",
              body: [
                "The population is the whole group being studied. A sample is the part of the population that actually answers. When the population size is known, Slovin's formula gives a sample size: n = N ÷ (1 + N × e²), where n is the sample size, N is the population size and e is the margin of error, often 0.05 (5%). If the result has a decimal, round it up to the next whole number.",
                "Quantitative studies prefer probability sampling, in which every member has a known chance of being chosen."
              ],
              list: [
                "Simple random sampling: draw names by lottery or random numbers.",
                "Systematic sampling: pick every kth name from a list, where k = N ÷ n.",
                "Stratified sampling: divide the population into groups (strata) such as grade levels, then draw from each group in proportion to its size.",
                "Cluster sampling: randomly choose whole groups, such as entire sections."
              ] },
            { heading: "Instruments, validity and reliability",
              body: [
                "The instrument is the tool for gathering data, most often a questionnaire. Many questionnaires use a Likert scale, where respondents rate statements, for example from 5 (Strongly Agree) to 1 (Strongly Disagree).",
                "Validity means the instrument measures what it is supposed to measure. Content validity is usually checked by experts who review the items. Reliability means the instrument gives consistent results. It may be checked by test–retest or by internal consistency using Cronbach's alpha, where a value of about 0.70 or higher is commonly accepted. A pilot test with a small group outside the sample is done before the real survey."
              ] }
          ],
          examples: [
            { title: "Slovin's formula and stratified sampling",
              problem: "A senior high school has 1,200 students: 720 in Grade 11 and 480 in Grade 12. Using a 5% margin of error, find the sample size and how many to take from each grade.",
              steps: [
                "n = N ÷ (1 + N × e²) = 1,200 ÷ (1 + 1,200 × 0.05²).",
                "0.05² = 0.0025. Then 1,200 × 0.0025 = 3.",
                "n = 1,200 ÷ (1 + 3) = 1,200 ÷ 4 = 300.",
                "Grade 11 share = 720 ÷ 1,200 = 0.60, so 0.60 × 300 = 180 students.",
                "Grade 12 share = 480 ÷ 1,200 = 0.40, so 0.40 × 300 = 120 students.",
                "Check: 180 + 120 = 300."
              ],
              answer: "Sample size is 300: 180 from Grade 11 and 120 from Grade 12." },
            { title: "Writing hypotheses and a sampling interval",
              problem: "A researcher asks whether study hours and general average are related among 400 Grade 12 students. Write H₀ and Hₐ, compute the Slovin sample at e = 0.05, and give the interval for systematic sampling.",
              steps: [
                "H₀: There is no significant relationship between hours of study and general average.",
                "Hₐ: There is a significant relationship between hours of study and general average.",
                "n = 400 ÷ (1 + 400 × 0.0025) = 400 ÷ (1 + 1) = 400 ÷ 2 = 200.",
                "Sampling interval k = N ÷ n = 400 ÷ 200 = 2.",
                "So from an alphabetical list, choose a random start and then take every 2nd student."
              ],
              answer: "Sample size is 200; with systematic sampling, select every 2nd name on the list." }
          ],
          terms: [
            ["hypothesis", "A testable prediction about the relationship or difference between variables."],
            ["null hypothesis", "The statement that there is no significant relationship or difference."],
            ["conceptual framework", "The researcher's map of how the study's variables are connected."],
            ["Slovin's formula", "n = N ÷ (1 + N × e²), used to estimate sample size from a known population."],
            ["validity", "The degree to which an instrument measures what it is meant to measure."],
            ["reliability", "The consistency of the results an instrument gives."]
          ],
          points: [
            "The null hypothesis says no significant relationship or difference; the alternative says there is.",
            "The research paradigm is a diagram of how the variables are linked.",
            "Slovin's formula: n = N ÷ (1 + N × e²).",
            "Probability sampling includes simple random, systematic, stratified and cluster sampling.",
            "A good instrument is both valid (accurate) and reliable (consistent), and is pilot-tested first."
          ]
        },
        {
          title: "Analyzing Data and Drawing Conclusions",
          summary: "How to summarize numerical data with descriptive statistics, what the common inferential tests are used for, and how to write conclusions and recommendations that follow from the findings.",
          sections: [
            { heading: "Descriptive statistics",
              body: ["Descriptive statistics summarize the data collected from the sample."],
              list: [
                "Frequency and percentage: how many respondents fall in each category. Percentage = frequency ÷ total × 100.",
                "Mean: the average; the sum of all values divided by the number of values.",
                "Median: the middle value when the data are arranged in order.",
                "Mode: the value that appears most often.",
                "Standard deviation: how spread out the values are around the mean. A small value means the scores are close together.",
                "Weighted mean: used for Likert-scale items; multiply each rating by the number of respondents who chose it, add the products, and divide by the total number of respondents."
              ] },
            { heading: "Inferential statistics",
              body: ["Inferential statistics use sample data to decide about the population by testing the null hypothesis. Each test has a specific use."],
              list: [
                "t-test: compares the means of two groups, such as the scores of a tutored class and a non-tutored class.",
                "Analysis of variance (ANOVA): compares the means of three or more groups.",
                "Pearson r (correlation): measures the strength and direction of the relationship between two numerical variables. It ranges from −1 to +1; values near 0 mean a weak or no linear relationship.",
                "Chi-square test: checks whether two categorical variables, such as strand and preferred college course, are associated."
              ] },
            { heading: "Deciding with the p-value",
              body: [
                "Before testing, the researcher sets a level of significance, usually α = 0.05. Statistical software then gives a p-value, the probability of getting a result at least this extreme if the null hypothesis were true.",
                "Decision rule: if the p-value is less than or equal to 0.05, reject the null hypothesis; the result is statistically significant. If the p-value is greater than 0.05, fail to reject the null hypothesis; the result is not significant. Remember also that a significant correlation shows that two variables move together; it does not prove that one causes the other."
              ] },
            { heading: "Conclusions and recommendations",
              body: [
                "Findings are the results stated with numbers. Conclusions are the general answers to the research questions, drawn from the findings, without repeating the numbers and without adding anything the data did not show. There should be one conclusion for each research question.",
                "Recommendations are practical suggestions based on the conclusions, addressed to those who can act on them (students, teachers, school heads) and to future researchers."
              ] }
          ],
          examples: [
            { title: "Mean, median, mode and standard deviation",
              problem: "Five students scored 12, 15, 15, 18 and 20 in a quiz. Find the mean, median, mode and sample standard deviation.",
              steps: [
                "Mean = (12 + 15 + 15 + 18 + 20) ÷ 5 = 80 ÷ 5 = 16.",
                "Median: the scores are already in order; the middle (3rd) score is 15.",
                "Mode: 15 appears twice, more than any other score.",
                "Deviations from the mean: −4, −1, −1, 2, 4. Squares: 16, 1, 1, 4, 16. Sum = 38.",
                "Sample variance = 38 ÷ (5 − 1) = 9.5. Standard deviation = √9.5 ≈ 3.08."
              ],
              answer: "Mean = 16, median = 15, mode = 15, standard deviation ≈ 3.08." },
            { title: "Weighted mean and a decision",
              problem: "For the statement 'The library has enough books', 40 respondents answered: 10 chose 5, 16 chose 4, 8 chose 3, 4 chose 2 and 2 chose 1. Find the weighted mean. Separately, a t-test in the same study gave p = 0.03 at α = 0.05. What is the decision?",
              steps: [
                "Products: 10 × 5 = 50; 16 × 4 = 64; 8 × 3 = 24; 4 × 2 = 8; 2 × 1 = 2.",
                "Sum of products = 50 + 64 + 24 + 8 + 2 = 148.",
                "Weighted mean = 148 ÷ 40 = 3.70, which is closest to 4 (Agree).",
                "For the t-test: 0.03 is less than 0.05.",
                "So the null hypothesis is rejected; the difference between the two groups is significant."
              ],
              answer: "Weighted mean = 3.70 (Agree). With p = 0.03, reject the null hypothesis." }
          ],
          terms: [
            ["mean", "The sum of the values divided by the number of values."],
            ["standard deviation", "A measure of how spread out values are around the mean."],
            ["t-test", "A statistical test that compares the means of two groups."],
            ["Pearson r", "A statistic from −1 to +1 showing the strength and direction of a linear relationship."],
            ["chi-square test", "A test of association between two categorical variables."],
            ["p-value", "The probability of a result at least as extreme as the one observed if the null hypothesis were true."]
          ],
          points: [
            "Descriptive statistics summarize; inferential statistics test hypotheses.",
            "t-test for two means, ANOVA for three or more, Pearson r for relationships, chi-square for categories.",
            "If p ≤ 0.05, reject the null hypothesis; if p > 0.05, fail to reject it.",
            "Correlation does not prove causation.",
            "Conclusions answer the research questions; recommendations come from the conclusions."
          ]
        }
      ],
      questions: [
        ["In the study 'Effect of Background Music on the Typing Speed of Grade 12 Students', what is the dependent variable?", "Typing speed", "Background music", "Grade 12 students", "The computer used", 0, "Typing speed is the outcome being measured; background music is the presumed cause, the independent variable."],
        ["Which kind of quantitative research gives the strongest evidence of cause and effect?", "Experimental research", "Descriptive research", "Correlational research", "Causal-comparative research", 0, "Experimental research manipulates a variable and randomly assigns participants, which controls other explanations."],
        ["What level of measurement is a student's monthly allowance in pesos?", "Ratio", "Nominal", "Ordinal", "Interval", 0, "Allowance has equal intervals and a true zero, so ratios such as twice as much are meaningful."],
        ["A study measures how strongly screen time and hours of sleep are related, without changing either one. What kind of research is it?", "Correlational", "Experimental", "Quasi-experimental", "Historical", 0, "Correlational research measures the relationship between variables without manipulating them."],
        ["Using Slovin's formula with N = 800 and e = 0.05, what is the sample size?", "About 267", "About 400", "About 200", "About 320", 1, "n = 800 ÷ (1 + 800 × 0.0025) = 800 ÷ 3 ≈ 266.7, rounded up to 267."],
        ["Which statement is a null hypothesis?", "There is no significant difference in the scores of the two groups.", "There is a significant difference in the scores of the two groups.", "What is the average score of each of the two groups?", "The two groups should be given the same lessons.", 1, "The null hypothesis states that there is no significant difference or relationship."],
        ["A researcher divides students by strand and draws from each strand in proportion to its size. What sampling method is this?", "Stratified sampling", "Cluster sampling", "Systematic sampling", "Snowball sampling", 1, "Stratified sampling divides the population into strata and samples from every stratum proportionally."],
        ["A questionnaire gives nearly the same results when answered twice by the same people two weeks apart. What quality does this show?", "Reliability", "Validity", "Significance", "Objectivity", 1, "Reliability is the consistency of an instrument's results, checked here by test–retest."],
        ["What is the mean of the scores 8, 10, 10, 12 and 15?", "11", "10", "12", "55", 2, "The sum is 55, and 55 ÷ 5 = 11."],
        ["Which test should be used to compare the mean scores of two class sections?", "t-test", "Chi-square test", "Pearson r", "Slovin's formula", 2, "The t-test compares the means of two groups."],
        ["A correlation test gives p = 0.20 at α = 0.05. What is the correct decision?", "Fail to reject the null hypothesis", "Reject the null hypothesis", "Accept the alternative hypothesis", "Repeat the test until p is smaller", 2, "Because 0.20 is greater than 0.05, the result is not significant and the null hypothesis is not rejected."],
        ["A study finds a strong positive correlation between ice cream sales and drowning cases. What is the best interpretation?", "The two rise together, but one does not necessarily cause the other", "Eating ice cream is the direct cause of drowning", "Drowning cases cause people to buy ice cream", "The result proves the data were fabricated", 2, "Correlation shows that variables move together, not that one causes the other; here hot weather may drive both."]
      ]
    }
  }
});

registerSubject({
  id: "emptech",
  name: "Empowerment Tech and Entrepreneurship",
  icon: "💡",
  desc: "ICT skills and starting a small business",
  grades: {
    11: {
      course: "Empowerment Technologies",
      lessons: [
        {
          title: "ICT Today, Online Safety and Smart Searching",
          summary: "The state of information and communication technology, how to stay safe and behave well online, and how to search the internet so you find reliable information fast.",
          sections: [
            { heading: "The evolving web",
              body: ["Information and Communication Technology (ICT) covers the tools used to find, store, send and share information: phones, computers, the internet and the software that runs on them. The World Wide Web has passed through stages."],
              list: [
                "Web 1.0: static, read-only pages. Users could only view what the site owner posted.",
                "Web 2.0: dynamic, interactive pages. Users create and share content, comment, tag and rate. Social media, blogs, wikis and video-sharing sites belong here.",
                "Web 3.0: often called the semantic web. Its goal is for machines to understand the meaning of data so they can give more personalized and intelligent results."
              ] },
            { heading: "Trends in ICT",
              list: [
                "Convergence: different technologies working together in one device or task. A smartphone is a phone, camera, music player and web browser in one.",
                "Social media: platforms where users create, share and discuss content. Kinds include social networks, media-sharing sites, microblogs, blogs and forums, bookmarking sites and social news sites.",
                "Mobile technologies: smartphones and tablets running operating systems such as Android and iOS, able to do tasks once done only on computers.",
                "Assistive media: tools and services that help people with disabilities use information, such as screen readers and audio recordings for people with visual impairment."
              ] },
            { heading: "Online safety, security and netiquette",
              body: ["Everything you post, search and click leaves a digital footprint that can be traced and may stay online for years. Protect yourself and respect others. Serious online offenses such as hacking, identity theft and cyber libel are punishable under the Cybercrime Prevention Act of 2012 (Republic Act No. 10175)."],
              list: [
                "Use long, unique passwords and turn on two-factor authentication. Never share one-time PINs (OTPs).",
                "Beware of phishing: fake messages or websites that trick you into giving passwords or bank details. Check the sender and the web address before clicking.",
                "Guard against malware (harmful software) such as viruses, worms, trojans, spyware and ransomware. Install updates and download only from trusted sources.",
                "Do not post your home address, phone number, school schedule or ID photos in public.",
                "Follow netiquette: be respectful, think before you click, do not spread unverified posts, and credit the owner of any work you use. Copying without permission may violate copyright."
              ] },
            { heading: "Contextualized online search",
              body: ["Good research skills save time and filter out false information."],
              list: [
                "Use specific keywords instead of whole questions.",
                "Put exact phrases inside quotation marks.",
                "Put a minus sign before a word to exclude it.",
                "Type site: followed by a web address to search inside one website or domain, such as site:gov.ph.",
                "Evaluate each source: Who is the author? Is it current? Is it an official, educational or reputable news site? Do other reliable sources say the same thing?"
              ] }
          ],
          examples: [
            { title: "Is it phishing?",
              problem: "You receive a text: 'Your e-wallet account will be closed today. Verify now at bit-link.example/verify and enter your MPIN and OTP.' How should you analyze and respond?",
              steps: [
                "Check urgency: the message pressures you to act today. Scammers create panic.",
                "Check the link: it is not the official website or app of the e-wallet.",
                "Check what is asked: legitimate companies never ask for your MPIN or OTP by text or link.",
                "These three signs point to phishing.",
                "Do not click or reply. Report the number through the official app or hotline, then delete the message."
              ],
              answer: "It is a phishing attempt. Do not click; never give your MPIN or OTP; report and delete." },
            { title: "Building a better search",
              problem: "You need official Philippine government information about dengue prevention, not blog posts. Write an effective search query.",
              steps: [
                "Start with the keywords: dengue prevention.",
                "Keep the phrase together with quotation marks: \"dengue prevention\".",
                "Limit the results to government websites using the site: operator with the gov.ph domain.",
                "Final query: \"dengue prevention\" site:gov.ph",
                "Open results from the health department first and check the date of each page."
              ],
              answer: "Search for \"dengue prevention\" site:gov.ph and choose recent pages from official health agencies." }
          ],
          terms: [
            ["ICT", "Information and Communication Technology: tools for handling and sharing information."],
            ["Web 2.0", "The stage of the web where users interact with pages and create content."],
            ["convergence", "The joining of different technologies to work toward one task or in one device."],
            ["phishing", "A trick that uses fake messages or sites to steal personal information."],
            ["malware", "Software designed to harm a device or steal data."],
            ["digital footprint", "The trail of data a person leaves when using the internet."]
          ],
          points: [
            "Web 1.0 is read-only, Web 2.0 is interactive and user-generated, Web 3.0 aims to understand meaning.",
            "Convergence, social media, mobile technologies and assistive media are major ICT trends.",
            "Strong passwords, two-factor authentication and caution with links protect your accounts.",
            "Never share OTPs or passwords; legitimate companies do not ask for them.",
            "Use quotation marks, the minus sign and site: to search precisely, then evaluate the source."
          ]
        },
        {
          title: "Productivity Tools: Mail Merge, Spreadsheets and Presentations",
          summary: "Advanced uses of the three everyday office programs: sending personalized letters to many people at once, letting a spreadsheet compute for you, and designing slides that communicate.",
          sections: [
            { heading: "Mail merge in a word processor",
              body: [
                "Mail merge creates many personalized copies of one document automatically. It is used for letters, certificates, envelopes and ID cards.",
                "It needs two files. The main document contains the text that is the same for everyone. The data source is a list, usually a table or spreadsheet, where each row is one person and each column is one kind of information, such as Name or Address. In the main document you insert merge fields, placeholders that show where each piece of data will go. When you finish the merge, the program produces one copy for every row."
              ] },
            { heading: "Spreadsheet basics and formulas",
              body: [
                "A spreadsheet is a grid of columns (lettered A, B, C ...) and rows (numbered 1, 2, 3 ...). Each box is a cell, named by its column and row, such as B2. A range is a block of cells, written with a colon: B2:B6 means B2 through B6.",
                "A formula always begins with an equals sign (=). It uses + to add, − to subtract, * to multiply and / to divide, and it follows the usual order of operations. Use cell references rather than typed numbers so the result updates when the data change."
              ],
              list: [
                "=SUM(B2:B6) adds the values in the range.",
                "=AVERAGE(B2:B6) gives their mean.",
                "=MAX(B2:B6) and =MIN(B2:B6) give the highest and lowest values.",
                "=COUNT(B2:B6) counts the cells that contain numbers.",
                "=COUNTIF(B2:B6,\">=85\") counts the cells that meet a condition.",
                "=IF(B2>=75,\"Passed\",\"Failed\") shows one result when the condition is true and another when it is false."
              ] },
            { heading: "Relative and absolute references",
              body: ["When a formula is copied to another cell, a relative reference such as B2 adjusts automatically (it becomes B3 one row down). An absolute reference such as $E$1 has dollar signs and stays fixed wherever the formula is copied. Use it for a single value that all rows share, such as a discount rate or a tax rate."] },
            { heading: "Presentations that communicate",
              list: [
                "Keep it minimal: a few short lines per slide. Slides support the speaker; they are not the script.",
                "Clarity: use large, readable fonts and avoid decorative typefaces.",
                "Contrast: dark text on a light background or light text on a dark one.",
                "Consistency: the same fonts, colors and layout throughout.",
                "Visuals: use pictures, charts and diagrams in place of long text.",
                "Restraint: use animations and transitions sparingly, and hyperlinks to jump to related slides or websites."
              ] }
          ],
          examples: [
            { title: "Functions on a grade list",
              problem: "Cells B2 to B6 contain the grades 85, 90, 78, 92 and 80. Give the result of =SUM(B2:B6), =AVERAGE(B2:B6), =MAX(B2:B6), =COUNTIF(B2:B6,\">=85\") and =IF(B4>=75,\"Passed\",\"Failed\").",
              steps: [
                "SUM: 85 + 90 + 78 + 92 + 80 = 425.",
                "AVERAGE: 425 ÷ 5 = 85.",
                "MAX: the highest grade is 92.",
                "COUNTIF with >=85: the grades 85, 90 and 92 meet the condition, so the count is 3.",
                "IF: B4 is the third grade, 78. Since 78 is at least 75, the condition is true and the result is Passed."
              ],
              answer: "425, 85, 92, 3 and Passed." },
            { title: "Absolute reference for a discount",
              problem: "In a store's sheet, B2 holds the price ₱25, C2 holds the quantity 12 and E1 holds the discount rate 10%. Write a formula in D2 for the discounted total that can be copied down for other items, and compute its value.",
              steps: [
                "Total before discount = price × quantity, or B2*C2.",
                "The discounted total keeps (1 − discount rate) of that amount.",
                "The discount rate is in one cell shared by all rows, so it must be absolute: $E$1.",
                "Formula: =B2*C2*(1-$E$1).",
                "Value: 25 × 12 = 300; 300 × (1 − 0.10) = 300 × 0.90 = 270."
              ],
              answer: "=B2*C2*(1-$E$1), which gives ₱270. Copied to D3 it becomes =B3*C3*(1-$E$1)." }
          ],
          terms: [
            ["mail merge", "A feature that combines one document with a list of data to produce personalized copies."],
            ["data source", "The list of names and details used in a mail merge."],
            ["cell", "One box in a spreadsheet, named by its column letter and row number."],
            ["function", "A built-in spreadsheet formula such as SUM or AVERAGE."],
            ["absolute reference", "A cell reference with dollar signs that does not change when copied."],
            ["hyperlink", "A clickable link to another slide, file or web page."]
          ],
          points: [
            "Mail merge = main document + data source, joined by merge fields.",
            "Every spreadsheet formula starts with =.",
            "SUM, AVERAGE, MAX, MIN, COUNT, COUNTIF and IF handle most everyday computations.",
            "Relative references change when copied; absolute references ($E$1) stay fixed.",
            "Good slides are minimal, clear, consistent, visual and high in contrast."
          ]
        },
        {
          title: "Imaging and Design, Online Platforms and ICT for Social Change",
          summary: "The principles behind good visual design, the right image format for each job, the online platforms used to publish content, and how ICT projects can improve a community.",
          sections: [
            { heading: "Principles of design",
              body: ["Whether you are making a poster, an infographic or a web page, the same principles guide the layout."],
              list: [
                "Balance: visual weight is spread evenly so the design does not look heavy on one side.",
                "Emphasis: one element stands out as the first thing the eye sees.",
                "Movement: lines, shapes and placement lead the viewer's eye from one part to the next.",
                "Pattern, repetition and rhythm: repeated colors, shapes and fonts tie the design together.",
                "Proportion: the sizes of elements relate sensibly to one another.",
                "Variety: differences in shape, color or size keep the design interesting.",
                "Unity: all parts look like they belong together."
              ] },
            { heading: "Images and file formats",
              body: ["A raster image is made of tiny squares called pixels and becomes blurry when enlarged too much. A vector image is made of mathematical lines and curves and stays sharp at any size. Resolution is the number of pixels in an image, given as width × height. An infographic combines images, charts and short text to explain information quickly."],
              list: [
                "JPEG (.jpg): best for photographs; small files through lossy compression, which discards some detail; no transparency.",
                "PNG (.png): lossless compression and support for transparent backgrounds; good for logos and screenshots.",
                "GIF (.gif): limited to 256 colors; supports simple animation.",
                "SVG (.svg): a vector format for logos and icons that scales without losing quality."
              ] },
            { heading: "Online platforms and web pages",
              body: [
                "Online platforms are web-based services for creating and sharing content. They include social media platforms, blogging platforms, cloud storage and file-sharing services, presentation and design tools, and website builders. Many are WYSIWYG (What You See Is What You Get): you design the page visually and the platform writes the code.",
                "Behind every web page is HTML (HyperText Markup Language), which marks up the structure of content such as headings, paragraphs, links and images. CSS (Cascading Style Sheets) controls appearance such as colors, fonts and layout. A good web page is easy to navigate, loads quickly, works on mobile screens and gives credit for borrowed materials."
              ] },
            { heading: "ICT for social change",
              body: [
                "ICT gives ordinary people a voice. Social media campaigns, online petitions, crowdfunding and citizen journalism have been used to raise funds for calamity victims, report local problems and promote advocacies. The digital divide, the gap between people with and without access to technology, remains a challenge.",
                "An ICT project for social change usually follows these stages: planning (write a concept paper stating the purpose, target audience, tools and timeline), development (create the content), release and promotion (publish and share it), and maintenance (respond to feedback and keep it updated)."
              ] }
          ],
          examples: [
            { title: "Choosing the file format",
              problem: "Choose the best format for each: (a) a class photo to post online, (b) a school logo that needs a transparent background, (c) a logo that will be printed on both a small ID and a large tarpaulin.",
              steps: [
                "(a) Photographs have many colors and should have small file sizes for uploading: JPEG.",
                "(b) Transparency is needed, and JPEG does not support it: PNG.",
                "(c) The logo must be enlarged greatly without becoming blurry, which requires a vector format: SVG."
              ],
              answer: "(a) JPEG, (b) PNG, (c) SVG." },
            { title: "Resolution and proportion",
              problem: "A phone photo measures 4,000 × 3,000 pixels. (a) How many pixels is that? (b) You resize the width to 1,200 pixels for a web page. What height keeps the proportion?",
              steps: [
                "(a) 4,000 × 3,000 = 12,000,000 pixels, or 12 megapixels.",
                "(b) The ratio of height to width is 3,000 ÷ 4,000 = 0.75.",
                "New height = 1,200 × 0.75 = 900 pixels.",
                "Check: 1,200 ÷ 900 and 4,000 ÷ 3,000 both equal about 1.33, so the picture is not stretched."
              ],
              answer: "(a) 12,000,000 pixels (12 megapixels). (b) 1,200 × 900 pixels." }
          ],
          terms: [
            ["pixel", "One of the tiny squares of color that make up a raster image."],
            ["vector image", "An image made of mathematical lines and curves that stays sharp at any size."],
            ["infographic", "A visual that combines images, charts and short text to explain information."],
            ["WYSIWYG", "What You See Is What You Get: an editor that shows the page as it will appear."],
            ["HTML", "HyperText Markup Language, which gives a web page its structure."],
            ["digital divide", "The gap between those who have access to technology and those who do not."]
          ],
          points: [
            "Design principles: balance, emphasis, movement, pattern, proportion, variety and unity.",
            "JPEG for photos, PNG for transparency, GIF for simple animation, SVG for scalable graphics.",
            "Raster images blur when enlarged; vector images do not.",
            "HTML structures a web page; CSS styles it.",
            "An ICT project moves through planning, development, release and promotion, and maintenance."
          ]
        }
      ],
      questions: [
        ["Which feature best describes Web 2.0?", "Users interact with pages and create their own content", "Users can only read pages posted by the site owner", "Machines fully understand the meaning of all data", "Pages can be opened only on desktop computers", 0, "Web 2.0 is the interactive web of user-generated content such as social media, blogs and wikis."],
        ["A smartphone that works as a camera, music player, phone and web browser shows which ICT trend?", "Convergence", "Assistive media", "Phishing", "Digital divide", 0, "Convergence is the joining of different technologies in one device or task."],
        ["An email claiming to be from your bank asks you to type your password and OTP on a linked page. What should you do?", "Do not click the link and report the message", "Reply with the OTP only and keep the password", "Click the link to check if the page looks real", "Forward the message to all your contacts", 0, "This is phishing; legitimate banks never ask for passwords or OTPs through links."],
        ["Which search query finds the exact phrase disaster preparedness only on Philippine government websites?", "\"disaster preparedness\" site:gov.ph", "disaster preparedness -gov.ph", "site:disaster preparedness gov.ph", "\"gov.ph\" -disaster -preparedness", 0, "Quotation marks keep the exact phrase, and site:gov.ph limits results to that domain."],
        ["What two files does a mail merge need?", "A main document and a data source", "A spreadsheet and a slide presentation", "A web page and an image file", "A template and a printer driver", 1, "Mail merge combines the main document with a data source through merge fields."],
        ["Cells A1 to A4 contain 10, 20, 30 and 40. What does =AVERAGE(A1:A4) return?", "25", "100", "40", "4", 1, "The sum is 100, and 100 ÷ 4 = 25."],
        ["Cell C5 contains 68. What does =IF(C5>=75,\"Passed\",\"Failed\") display?", "Failed", "Passed", "68", "75", 1, "68 is not greater than or equal to 75, so the condition is false and the formula shows Failed."],
        ["Why is the reference written as $E$1 in the formula =B2*$E$1?", "So it stays on cell E1 when the formula is copied", "So the result is shown with a peso sign", "So the cell is multiplied by itself twice", "So the formula is hidden from other users", 1, "Dollar signs make an absolute reference, which does not change when the formula is copied."],
        ["Which image format should be used for a logo that needs a transparent background?", "PNG", "JPEG", "MP3", "DOCX", 2, "PNG supports transparency and lossless compression; JPEG does not support transparency."],
        ["A poster's title is made much larger and brighter than everything else so it is seen first. Which design principle is applied?", "Emphasis", "Balance", "Pattern", "Movement", 2, "Emphasis makes one element stand out as the focal point."],
        ["An image of 2,000 × 1,500 pixels is resized to a width of 800 pixels. What height keeps its proportion?", "600 pixels", "500 pixels", "750 pixels", "1,000 pixels", 2, "Height ÷ width = 1,500 ÷ 2,000 = 0.75, and 800 × 0.75 = 600."],
        ["In an ICT project for social change, what is written during the planning stage?", "A concept paper stating purpose, audience and timeline", "A list of replies to comments from the audience", "A final report on the number of views and shares", "A set of updates to fix problems after release", 2, "Planning produces the concept paper; development, release and maintenance come afterward."]
      ]
    },
    12: {
      course: "Entrepreneurship",
      lessons: [
        {
          title: "The Entrepreneur, Opportunities and Market Research",
          summary: "What entrepreneurship is, the traits of successful entrepreneurs, how business opportunities are found and tested, and how to learn about your market before spending capital.",
          sections: [
            { heading: "Entrepreneurship and the entrepreneur",
              body: [
                "Entrepreneurship is the process of creating something of value by spotting an opportunity, gathering resources and taking the risk of starting and running a business. An entrepreneur is the person who does this.",
                "Entrepreneurship matters to the country: it creates jobs, offers new products and services, uses local materials and pays taxes. Most businesses in the Philippines are micro, small and medium enterprises (MSMEs), such as sari-sari stores, carinderias, repair shops and online shops."
              ] },
            { heading: "Personal entrepreneurial competencies",
              body: ["Studies of successful entrepreneurs group their common traits, called personal entrepreneurial competencies (PECs), into three clusters. These can be learned and practiced."],
              list: [
                "Achievement cluster: opportunity seeking, persistence, commitment to the work contract, risk-taking (moderate and calculated, not gambling), and demand for quality and efficiency.",
                "Planning cluster: goal setting, information seeking, and systematic planning and monitoring.",
                "Power cluster: persuasion and networking, and self-confidence."
              ] },
            { heading: "Seeking, screening and seizing opportunities",
              body: ["A business idea is only a thought. A business opportunity is an idea that customers will actually pay for and that can earn a profit."],
              list: [
                "Opportunity seeking: look for unmet needs and problems. Sources include changes in the environment (new technology, laws, lifestyles), the industry (competitors' weaknesses), customers' complaints, and your own skills and hobbies.",
                "Opportunity screening: test each idea. Is there enough demand? Can I make it with my skills and capital? Will it earn more than it costs? Is it legal and safe? Drop the ideas that fail.",
                "Opportunity seizing: act on the best idea by preparing a plan and starting, usually small."
              ] },
            { heading: "Market research",
              body: ["Market research is gathering information about customers, competitors and the market. Primary data are collected first-hand through surveys, interviews, focus group discussions and observation. Secondary data already exist in government statistics, reports and websites. Because no business can serve everyone, the market is divided into segments, and the entrepreneur chooses a target market."],
              list: [
                "Geographic segmentation: by location, such as barangay or city.",
                "Demographic segmentation: by age, sex, income, education or occupation.",
                "Psychographic segmentation: by lifestyle, values and interests.",
                "Behavioral segmentation: by buying habits, such as occasion or frequency of purchase."
              ] }
          ],
          examples: [
            { title: "Screening three ideas",
              problem: "Liza has ₱5,000 and bakes well. She is choosing among (a) a bakery with a rented shop, (b) made-to-order cupcakes sold online, and (c) a franchise food cart costing ₱80,000. Screen the ideas.",
              steps: [
                "Capital test: (a) rent, ovens and display shelves need far more than ₱5,000. (c) needs ₱80,000. Both fail for now.",
                "(b) needs only ingredients and packaging, and she can use the home oven: passes.",
                "Skills test: all three use her baking, but (b) fits her present skill without hiring staff.",
                "Demand test: she should survey neighbors and classmates to confirm that people will order.",
                "Risk: made-to-order means she buys ingredients only when there are orders, so losses are limited."
              ],
              answer: "Idea (b), made-to-order cupcakes, is the best opportunity for her current resources. She should confirm demand with a quick survey." },
            { title: "Estimating market size from a survey",
              problem: "A school has 800 students. Mark surveys 100 of them, and 40 say they would buy his fruit shake once a week at ₱50. Estimate the potential customers and weekly sales.",
              steps: [
                "Share willing to buy = 40 ÷ 100 = 0.40, or 40%.",
                "Potential customers = 40% of 800 = 0.40 × 800 = 320 students.",
                "Potential weekly sales = 320 × ₱50 = ₱16,000.",
                "This is an upper estimate; some who said yes may not buy, so Mark should plan with a lower figure."
              ],
              answer: "About 320 potential customers and up to ₱16,000 in weekly sales." }
          ],
          terms: [
            ["entrepreneur", "A person who starts and runs a business, taking on its risks to create value."],
            ["personal entrepreneurial competencies", "The traits and skills commonly found in successful entrepreneurs."],
            ["business opportunity", "A business idea with real demand that can earn a profit."],
            ["opportunity screening", "Testing ideas to select the one most likely to succeed."],
            ["market research", "Gathering and studying information about customers, competitors and the market."],
            ["target market", "The specific group of customers a business chooses to serve."]
          ],
          points: [
            "Entrepreneurship creates value by turning opportunities into businesses.",
            "PECs fall into achievement, planning and power clusters.",
            "The three S's: opportunity seeking, screening and seizing.",
            "Primary data are gathered first-hand; secondary data already exist.",
            "Markets are segmented by geographic, demographic, psychographic and behavioral factors."
          ]
        },
        {
          title: "The Business Plan, Value Proposition and the 4Ms of Operations",
          summary: "How a business idea is written into a plan: what makes the product worth buying, how it will be developed, and the people, materials, machines and methods needed to produce it.",
          sections: [
            { heading: "The business plan",
              body: ["A business plan is a written document that describes the business, its goals and how it will reach them. It guides the owner and convinces lenders and partners. Its usual parts are listed below."],
              list: [
                "Executive summary: a one-page overview, written last but placed first.",
                "Business description: the name, product or service, location and form of ownership.",
                "Market analysis and marketing plan: the target market, competitors and the marketing mix of product, price, place and promotion.",
                "Operations plan: how the product will be made and delivered (the 4Ms).",
                "Organization and management plan: who does what.",
                "Financial plan: start-up capital, projected costs, sales and profit, and break-even."
              ] },
            { heading: "Value proposition and unique selling proposition",
              body: [
                "The value proposition (VP) is a clear statement of the benefit customers get from your product and why they should buy it. It answers: what problem do you solve, and for whom?",
                "The unique selling proposition (USP) states what makes your offer different from and better than competitors'. A laundry shop's VP may be clean clothes without the work; its USP may be free pick-up and delivery within three hours."
              ] },
            { heading: "The 4Ms of operations",
              list: [
                "Manpower: the people who will do the work, their skills and their pay.",
                "Materials: the raw materials and supplies, their quality, cost and suppliers.",
                "Machines: the equipment and tools needed, their cost and capacity.",
                "Methods: the step-by-step process of turning materials into the finished product or service."
              ] },
            { heading: "Product development and legal forms",
              body: [
                "A new product usually moves through stages: generating ideas, screening them, developing and testing the concept, making a prototype (a sample or first working version), test-marketing it with a few customers, improving it from feedback, and finally launching it.",
                "The owner must also choose a form of business. A sole proprietorship has one owner and its business name is registered with the Department of Trade and Industry (DTI). Partnerships and corporations are registered with the Securities and Exchange Commission (SEC), and cooperatives with the Cooperative Development Authority (CDA). A business also needs a barangay clearance, a mayor's or business permit from the city or municipality, and registration with the Bureau of Internal Revenue (BIR) for taxes."
              ] }
          ],
          examples: [
            { title: "Writing a value proposition and USP",
              problem: "Ben plans to sell packed lunches to night-shift call center workers in Cebu City. Nearby eateries close at 9 p.m. Write his VP and USP.",
              steps: [
                "Identify the customer: night-shift workers.",
                "Identify their problem: no affordable hot meals are available late at night.",
                "State the benefit: freshly cooked, affordable meals when they need them. This is the value proposition.",
                "Find what competitors do not offer: delivery to the office lobby between 10 p.m. and 2 a.m. This is the unique selling proposition."
              ],
              answer: "VP: hot, affordable home-cooked meals for night-shift workers. USP: delivered to the office from 10 p.m. to 2 a.m., when other eateries are closed." },
            { title: "Applying the 4Ms",
              problem: "Classify these needs of a small peanut butter business: (a) a grinder and a stove, (b) roasted peanuts, sugar and jars, (c) two part-time helpers, (d) roast, grind, mix, bottle and label.",
              steps: [
                "(a) Equipment used in production: Machines.",
                "(b) Ingredients and packaging that become part of the product: Materials.",
                "(c) People who do the work: Manpower.",
                "(d) The sequence of production steps: Methods."
              ],
              answer: "(a) Machines, (b) Materials, (c) Manpower, (d) Methods." }
          ],
          terms: [
            ["business plan", "A written document describing a business, its goals and how they will be achieved."],
            ["value proposition", "A statement of the benefit a product gives customers and why they should buy it."],
            ["unique selling proposition", "The feature that makes a product different from and better than competitors'."],
            ["4Ms of operations", "Manpower, Materials, Machines and Methods."],
            ["prototype", "A sample or first working version of a product, made for testing."],
            ["sole proprietorship", "A business owned by one person."]
          ],
          points: [
            "A business plan covers the summary, description, marketing, operations, organization and finances.",
            "The value proposition states the benefit; the USP states the difference from competitors.",
            "The 4Ms are Manpower, Materials, Machines and Methods.",
            "Products are prototyped and tested with customers before a full launch.",
            "Sole proprietors register the business name with DTI, get local permits and register with BIR."
          ]
        },
        {
          title: "Bookkeeping, Costing, Pricing and Profit",
          summary: "The money side of a small business: recording every peso, computing the cost of one unit, setting a price, finding break-even and target sales, and reading a simple income statement.",
          sections: [
            { heading: "Simple bookkeeping",
              body: [
                "Bookkeeping is the orderly recording of all money that comes in and goes out of the business. Even the smallest business should keep a cash receipts record (money received from sales), a cash disbursements record (money paid out) and a list of amounts owed by customers and owed to suppliers. Business money must be kept separate from personal money.",
                "The basic accounting equation is Assets = Liabilities + Owner's Equity. Assets are what the business owns (cash, stocks of goods, equipment). Liabilities are what it owes to others. Owner's equity is the owner's share."
              ] },
            { heading: "Costing and pricing",
              body: ["To set a price you must first know the cost of one unit."],
              list: [
                "Direct materials: ingredients and packaging that become part of the product.",
                "Direct labor: pay for those who make the product.",
                "Overhead: other production costs such as gas, electricity and water.",
                "Unit cost = total cost of a batch ÷ number of units in the batch.",
                "Markup pricing: selling price = unit cost + (unit cost × markup percentage).",
                "Also check competitors' prices and what customers are willing to pay before fixing the price."
              ] },
            { heading: "Break-even and target profit",
              body: [
                "Fixed costs, such as stall rent, stay the same each month. Variable costs change with the number of units made. The contribution margin per unit is the selling price minus the variable cost per unit.",
                "Break-even units = fixed costs ÷ contribution margin per unit. To find the sales needed for a desired profit: required units = (fixed costs + target profit) ÷ contribution margin per unit."
              ] },
            { heading: "The income statement and implementation",
              body: [
                "An income statement shows whether the business gained or lost in a period. Sales − cost of goods sold = gross profit. Gross profit − operating expenses = net profit (or net loss). Net profit margin = net profit ÷ sales × 100.",
                "A business model explains how the business creates, delivers and earns from value. A common tool is the business model canvas, with nine blocks: customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships and cost structure. Implementing the business means carrying out the plan, keeping records, and using those records to improve."
              ] }
          ],
          examples: [
            { title: "Unit cost, price and break-even",
              problem: "A batch of 100 jars of chili garlic oil costs ₱3,500 for materials, ₱1,000 for labor and ₱500 for overhead. The owner adds a 40% markup. Fixed costs are ₱4,000 a month for a stall. Find (a) the unit cost, (b) the selling price, and (c) the break-even quantity, treating the unit cost as the variable cost.",
              steps: [
                "(a) Total batch cost = 3,500 + 1,000 + 500 = ₱5,000. Unit cost = 5,000 ÷ 100 = ₱50.",
                "(b) Markup = 40% of 50 = ₱20. Selling price = 50 + 20 = ₱70.",
                "(c) Contribution margin = 70 − 50 = ₱20 per jar.",
                "Break-even units = 4,000 ÷ 20 = 200 jars.",
                "Check: sales 200 × 70 = ₱14,000; costs 4,000 + (200 × 50) = ₱14,000."
              ],
              answer: "(a) ₱50 per jar, (b) ₱70 per jar, (c) 200 jars a month." },
            { title: "Target profit and income statement",
              problem: "Using the same business, (a) how many jars must be sold to earn a ₱6,000 monthly profit? (b) In one month 600 jars were sold. Prepare a simple income statement and compute the net profit margin.",
              steps: [
                "(a) Required units = (4,000 + 6,000) ÷ 20 = 10,000 ÷ 20 = 500 jars.",
                "(b) Sales = 600 × 70 = ₱42,000.",
                "Cost of goods sold = 600 × 50 = ₱30,000.",
                "Gross profit = 42,000 − 30,000 = ₱12,000.",
                "Operating expenses (stall rent) = ₱4,000. Net profit = 12,000 − 4,000 = ₱8,000.",
                "Net profit margin = 8,000 ÷ 42,000 × 100 ≈ 19%."
              ],
              answer: "(a) 500 jars. (b) Net profit is ₱8,000, a margin of about 19%." }
          ],
          terms: [
            ["bookkeeping", "The systematic recording of a business's money transactions."],
            ["asset", "Anything of value that the business owns."],
            ["markup", "The amount added to the cost of a product to arrive at its selling price."],
            ["gross profit", "Sales minus the cost of goods sold."],
            ["net profit", "Gross profit minus operating expenses."],
            ["business model canvas", "A one-page tool with nine blocks describing how a business creates and earns from value."]
          ],
          points: [
            "Record every peso received and paid, and keep business money separate from personal money.",
            "Assets = Liabilities + Owner's Equity.",
            "Unit cost = batch cost ÷ units; price = unit cost + markup.",
            "Break-even units = fixed costs ÷ (price − variable cost per unit); add target profit to fixed costs to find required sales.",
            "Sales − cost of goods sold = gross profit; gross profit − operating expenses = net profit."
          ]
        }
      ],
      questions: [
        ["Which personal entrepreneurial competency belongs to the planning cluster?", "Goal setting", "Persistence", "Self-confidence", "Risk-taking", 0, "The planning cluster includes goal setting, information seeking, and systematic planning and monitoring."],
        ["Carla lists five business ideas and removes those that need too much capital or have too little demand. Which step is she doing?", "Opportunity screening", "Opportunity seeking", "Opportunity seizing", "Market segmentation", 0, "Screening tests ideas against demand, resources and profitability to pick the best one."],
        ["Which is an example of primary data in market research?", "Answers from a survey you conducted among neighbors", "Population figures from a government website", "A newspaper report on food prices last year", "An industry study published by a university", 0, "Primary data are gathered first-hand by the researcher, such as through one's own survey."],
        ["In a survey of 50 residents from a barangay of 2,000, 15 say they would buy a product. What is the estimated number of potential customers?", "600", "300", "150", "1,500", 0, "15 ÷ 50 = 30%, and 30% of 2,000 is 600."],
        ["What does a value proposition state?", "The benefit customers get and why they should buy", "The total capital needed to open the business", "The list of permits required by the city hall", "The salaries of the workers in the business", 1, "The value proposition explains what problem the product solves for customers and why it is worth buying."],
        ["In the 4Ms of operations, the step-by-step process of making the product is called", "Methods", "Machines", "Materials", "Manpower", 1, "Methods refers to the process that turns materials into the finished product or service."],
        ["Where does a sole proprietor register a business name?", "Department of Trade and Industry", "Securities and Exchange Commission", "Cooperative Development Authority", "Department of Science and Technology", 1, "Sole proprietorships register their business names with DTI; partnerships and corporations register with SEC."],
        ["A first sample of a product made to test with a few customers before the launch is a", "prototype", "franchise", "ledger", "segment", 1, "A prototype is a sample or first working version used for testing and improvement."],
        ["A batch of 50 pastillas packs costs ₱1,000 in all. With a 50% markup, what is the selling price per pack?", "₱30", "₱20", "₱25", "₱40", 2, "Unit cost = 1,000 ÷ 50 = ₱20; markup = 50% of 20 = ₱10; price = ₱30."],
        ["Fixed costs are ₱9,000, the price is ₱60 and the variable cost is ₱45 per unit. How many units must be sold to earn a profit of ₱3,000?", "800 units", "600 units", "200 units", "267 units", 2, "(9,000 + 3,000) ÷ (60 − 45) = 12,000 ÷ 15 = 800 units."],
        ["Sales are ₱50,000, cost of goods sold is ₱32,000 and operating expenses are ₱10,000. What is the net profit?", "₱8,000", "₱18,000", "₱28,000", "₱40,000", 2, "Gross profit = 50,000 − 32,000 = ₱18,000; net profit = 18,000 − 10,000 = ₱8,000."],
        ["Which is the basic accounting equation?", "Assets = Liabilities + Owner's Equity", "Assets = Sales − Operating Expenses", "Liabilities = Assets + Owner's Equity", "Owner's Equity = Sales + Liabilities", 2, "What a business owns (assets) is financed by what it owes (liabilities) and the owner's share (equity)."]
      ]
    }
  }
});
