/* Senior High School HUMSS strand: specialized subjects (Grades 11–12). */

registerSubject({
  id: "diss",
  name: "Social Sciences (DISS and DIASS)",
  icon: "🧭",
  desc: "How society works and how to help people",
  strands: ["humss", "gas"],
  grades: {
    11: {
      course: "Disciplines and Ideas in the Social Sciences",
      lessons: [
        {
          title: "The Social Sciences and Their Disciplines",
          summary: "The social sciences study people and the societies they build. This lesson introduces nine disciplines and shows how each one looks at the same human world from a different angle.",
          sections: [
            {
              heading: "What are the social sciences?",
              body: [
                "Science is a careful, organized way of finding knowledge through observation and evidence. The natural sciences (biology, chemistry, physics) study the physical world. The social sciences use the same careful attitude to study human beings: how we live together, make decisions, use resources, govern ourselves and give meaning to our lives.",
                "The humanities (literature, philosophy, the arts) also study human life, but they mostly interpret and appreciate human expression. The social sciences try to describe, explain and sometimes predict human behavior using methods such as surveys, interviews, observation, experiments and the study of records."
              ]
            },
            {
              heading: "Nine disciplines to know",
              body: ["A discipline is a branch of knowledge with its own questions and methods. The Senior High curriculum introduces these nine."],
              list: [
                "Anthropology: the study of humankind and culture, past and present. Its well-known method is fieldwork: living with a community to observe its way of life.",
                "Economics: the study of how people use scarce (limited) resources to satisfy unlimited wants. It asks what to produce, how, and for whom.",
                "Geography: the study of places and of the relationship between people and their environment.",
                "History: the study of past events and changes over time, based on sources such as documents, artifacts and oral accounts.",
                "Linguistics: the scientific study of language: its sounds, structure, meaning and use.",
                "Political science: the study of government, power, laws and how public decisions are made.",
                "Psychology: the scientific study of the mind and behavior of individuals.",
                "Sociology: the study of society, social groups and patterns of social interaction.",
                "Demography: the statistical study of human populations: their size, structure and change through births, deaths and migration."
              ]
            },
            {
              heading: "One event, many lenses",
              body: [
                "The disciplines are not rivals. Each is like a different pair of eyeglasses. A single event, such as a strong typhoon hitting a coastal barangay, can be studied by all of them, and each one will notice something the others miss.",
                "This is why social scientists often work together. Using several disciplines at once is called an interdisciplinary approach."
              ]
            }
          ],
          examples: [
            {
              title: "Matching a question to a discipline",
              problem: "A student wonders: (a) Why did rice prices in the palengke rise this month? (b) Why do so many young people leave our province for Metro Manila? (c) Why do Cebuano and Tagalog share many similar words? Which discipline best fits each question?",
              steps: [
                "Question (a) is about prices, supply and limited goods. Scarce resources and prices belong to economics.",
                "Question (b) is about migration, which is a change in population. Counting and explaining population movement belongs to demography (sociology and geography can also help).",
                "Question (c) is about the structure and history of languages. That is the work of linguistics."
              ],
              answer: "(a) economics, (b) demography, (c) linguistics."
            },
            {
              title: "A typhoon through different lenses",
              problem: "A typhoon floods a fishing barangay. Give one question each that a geographer, a psychologist and a political scientist would ask.",
              steps: [
                "Geographer: think of place and environment. Which low-lying areas flood first, and how does the shape of the coast affect the damage?",
                "Psychologist: think of the individual mind. How do survivors cope with fear and loss after the flood?",
                "Political scientist: think of government and power. How did the barangay and municipal officials decide who receives relief goods first?"
              ],
              answer: "Each discipline asks a different but equally useful question about the same event; together they give a fuller picture."
            }
          ],
          terms: [
            ["social sciences", "fields of study that use evidence to explain human behavior and society"],
            ["discipline", "a branch of knowledge with its own questions and methods"],
            ["culture", "the shared way of life of a group: beliefs, customs, language, tools and arts"],
            ["scarcity", "the condition of having limited resources but unlimited wants"],
            ["migration", "the movement of people from one place to live in another"],
            ["interdisciplinary", "combining ideas and methods from two or more disciplines"]
          ],
          points: [
            "Social sciences study people and society using evidence; natural sciences study the physical world.",
            "The nine disciplines are anthropology, economics, geography, history, linguistics, political science, psychology, sociology and demography.",
            "Psychology focuses on the individual; sociology focuses on groups and society.",
            "One social issue can be studied by many disciplines, and combining them gives a fuller explanation."
          ]
        },
        {
          title: "Three Dominant Approaches: Structural-Functionalism, Marxism and Symbolic Interactionism",
          summary: "An approach is a general way of explaining how society works. This lesson explains three classic approaches and practices using them on everyday situations.",
          sections: [
            {
              heading: "What is a theoretical approach?",
              body: [
                "A theory is a set of connected ideas that explains why something happens. In the social sciences, a theoretical approach (also called a perspective) is a broad starting point for explaining society. It tells the researcher what to look at first.",
                "No single approach explains everything. Macro-level approaches look at large structures such as the economy or the school system. Micro-level approaches look at small, face-to-face interactions."
              ]
            },
            {
              heading: "Structural-functionalism",
              body: [
                "This approach sees society as a system of connected parts, like the organs of a body. Each part (family, school, religion, government, economy) has a function, meaning a job that helps society stay stable. Émile Durkheim, Talcott Parsons and Robert Merton are thinkers linked to this view.",
                "Merton added useful words. A manifest function is the intended and recognized result of a social pattern. A latent function is an unintended or hidden result. A dysfunction is a result that disturbs stability."
              ]
            },
            {
              heading: "Marxism (conflict approach)",
              body: [
                "Karl Marx, writing in the 1800s, argued that the way a society produces goods shapes everything else. In capitalism he described two main classes: the bourgeoisie, who own the means of production (factories, land, machines), and the proletariat, who own only their labor and work for wages.",
                "Because the two classes have opposing interests, Marxism sees society as marked by conflict and inequality rather than harmony. A researcher using this approach asks: Who benefits? Who has less power, and why?"
              ]
            },
            {
              heading: "Symbolic interactionism",
              body: [
                "This micro-level approach says society is built from everyday interactions in which people use symbols (words, gestures, objects) that carry shared meanings. George Herbert Mead laid its foundations, and his student Herbert Blumer gave the approach its name.",
                "Its key idea: people act toward things based on the meanings those things have for them, and those meanings come from social interaction and can change."
              ]
            }
          ],
          examples: [
            {
              title: "Manifest and latent functions of school",
              problem: "Using structural-functionalism, identify one manifest and one latent function of a public high school.",
              steps: [
                "Ask what the school is openly meant to do. It is meant to teach knowledge and skills. That is intended and recognized, so it is a manifest function.",
                "Ask what else happens without being the official goal. Students form friendships and learn to follow schedules, and parents are free to work while children are in class. These are unintended, so they are latent functions."
              ],
              answer: "Manifest: teaching knowledge and skills. Latent: building friendships (or giving parents time to work)."
            },
            {
              title: "Three views of a school uniform",
              problem: "Explain the school uniform using each of the three approaches.",
              steps: [
                "Structural-functionalism: ask what job it does for the whole. A uniform promotes order and a sense of belonging, helping the school run smoothly.",
                "Marxism: ask about inequality. A uniform may hide differences between rich and poor students, but its cost can also be a burden on low-income families.",
                "Symbolic interactionism: ask about meaning. The uniform is a symbol; to people who see it, it means 'student of this school', and wearers may act according to that meaning."
              ],
              answer: "The same object is explained as a tool for stability, a site of inequality, and a symbol with shared meaning."
            }
          ],
          terms: [
            ["theoretical approach", "a broad way of looking at and explaining society"],
            ["manifest function", "the intended and recognized result of a social pattern"],
            ["latent function", "an unintended or hidden result of a social pattern"],
            ["bourgeoisie", "in Marxism, the class that owns the means of production"],
            ["proletariat", "in Marxism, the working class that sells its labor for wages"],
            ["symbol", "anything that carries a shared meaning, such as a word, gesture or object"]
          ],
          points: [
            "Structural-functionalism: society is a system of parts that work together for stability.",
            "Marxism: society is shaped by conflict between classes with unequal power and resources.",
            "Symbolic interactionism: society is created through everyday interaction and shared meanings.",
            "The first two are macro-level approaches; symbolic interactionism is micro-level."
          ]
        },
        {
          title: "More Approaches and Filipino Social Thought",
          summary: "This lesson adds four more approaches (psychoanalysis, rational choice, institutionalism and feminist theory) and introduces Filipino scholars who developed social ideas rooted in our own culture.",
          sections: [
            {
              heading: "Psychoanalysis and rational choice",
              body: [
                "Psychoanalysis was founded by Sigmund Freud. It holds that much of human behavior is driven by the unconscious: wishes, fears and memories we are not aware of. Freud described three parts of personality. The id seeks immediate pleasure. The superego is the inner voice of moral rules learned from parents and society. The ego is the realistic part that balances the two.",
                "Rational choice theory takes almost the opposite view. It assumes people are rational actors who compare the costs and benefits of their options and pick the one that gives them the greatest net benefit. It is widely used in economics and political science."
              ]
            },
            {
              heading: "Institutionalism and feminist theory",
              body: [
                "Institutionalism studies institutions: the lasting rules, formal and informal, that guide behavior. Formal institutions are written, such as the Constitution, laws and school policies. Informal institutions are unwritten, such as customs and traditions. This approach argues that people's choices are shaped by the rules around them.",
                "Feminist theory studies how gender shapes people's lives and opportunities. It examines gender inequality and patriarchy, a system in which men hold more power, and it works toward equal rights and opportunities for all genders. It also distinguishes sex (biological) from gender (the roles society attaches to being male or female)."
              ]
            },
            {
              heading: "Filipino social thinkers and indigenous ideas",
              body: [
                "Many theories came from Europe and North America. Filipino scholars asked whether these fully fit Philippine life, and built ideas from local experience and language. This effort is often called indigenization."
              ],
              list: [
                "Sikolohiyang Pilipino (Filipino Psychology), led by Virgilio Enriquez, studies the Filipino mind using Filipino concepts. Its core concept is kapwa, a shared identity: seeing the other person as not separate from oneself.",
                "Pantayong Pananaw, developed by historian Zeus Salazar, calls for Filipinos to discuss their history and culture among themselves, in their own language and from their own point of view.",
                "Pilipinolohiya, advanced by anthropologist Prospero Covar, is the systematic study of Filipino thought, culture and society from within.",
                "Everyday values such as bayanihan (helping one another as a community), pakikisama (getting along with the group), hiya (a sense of propriety or shame) and utang na loob (debt of gratitude) are often studied as keys to Filipino social behavior."
              ]
            }
          ],
          examples: [
            {
              title: "Riding the jeepney or the tricycle",
              problem: "Ana can ride a jeepney for ₱13 (25 minutes) or a tricycle for ₱40 (10 minutes). She is not in a hurry and chooses the jeepney. Explain her decision with rational choice theory.",
              steps: [
                "List the costs: the jeepney costs ₱13 and more time; the tricycle costs ₱40 and less time.",
                "List the benefit that matters to her: she is not in a hurry, so the 15 minutes saved has little value today.",
                "Compare: paying ₱27 more for time she does not need is a cost greater than the benefit."
              ],
              answer: "She weighed costs and benefits and chose the option with the greater net benefit for her: the jeepney."
            },
            {
              title: "Which approach fits?",
              problem: "A researcher asks why barangay residents line up properly at a relief distribution when a clear posted rule and a numbered-ticket system are used, but crowd when there is none. Which approach fits best?",
              steps: [
                "Notice the difference between the two cases: it is the presence or absence of a rule.",
                "An approach that explains behavior through rules, written or unwritten, is institutionalism.",
                "The posted rule and ticket system are a formal institution shaping how people behave."
              ],
              answer: "Institutionalism, because behavior changes when the rules change."
            }
          ],
          terms: [
            ["unconscious", "the part of the mind holding wishes and memories we are not aware of"],
            ["rational actor", "a person assumed to choose by weighing costs and benefits"],
            ["institution", "a lasting set of formal or informal rules that guides behavior"],
            ["patriarchy", "a social system in which men hold more power than women"],
            ["kapwa", "shared identity; the core concept of Sikolohiyang Pilipino"],
            ["indigenization", "building knowledge from a people's own culture, language and experience"]
          ],
          points: [
            "Psychoanalysis (Freud) explains behavior through the unconscious and the id, ego and superego.",
            "Rational choice theory says people weigh costs and benefits; institutionalism says rules shape choices.",
            "Feminist theory examines gender inequality and seeks equality.",
            "Enriquez (Sikolohiyang Pilipino), Salazar (Pantayong Pananaw) and Covar (Pilipinolohiya) built social ideas from Filipino experience."
          ]
        }
      ],
      questions: [
        ["Which discipline is the statistical study of population size, births, deaths and migration?", "Demography", "Anthropology", "Linguistics", "Geography", 0, "Demography measures and explains changes in human populations."],
        ["A researcher lives for a year with an upland community to observe its customs and beliefs. Which discipline is she most likely practicing?", "Anthropology", "Economics", "Political science", "Demography", 0, "Anthropology studies culture, and its well-known method is fieldwork in a community."],
        ["What is the main difference between psychology and sociology?", "Psychology studies the individual; sociology studies groups", "Psychology studies the past; sociology studies the present", "Psychology uses evidence; sociology uses only opinion", "Psychology studies prices; sociology studies language", 0, "Psychology focuses on the mind and behavior of individuals, while sociology focuses on society and groups."],
        ["Why did the price of onions rise sharply when supply was low? This question belongs mainly to which discipline?", "Economics", "History", "Linguistics", "Psychology", 0, "Economics studies scarce resources, supply and prices."],
        ["In structural-functionalism, society is compared to what?", "A body whose parts work together", "A battlefield between two classes", "A stage where meanings are acted", "A market of costs and benefits", 1, "Structural-functionalism sees society as a system of connected parts, like organs of a body."],
        ["Students making lifelong friends in school, although this is not the school's official goal, is an example of what?", "A latent function", "A manifest function", "A class conflict", "A shared symbol", 1, "A latent function is an unintended or hidden result of a social pattern."],
        ["In Marxism, who are the proletariat?", "Workers who sell their labor for wages", "Owners of factories, land and machines", "Officials who write and enforce laws", "Scholars who study shared symbols", 1, "The proletariat is the working class; the bourgeoisie owns the means of production."],
        ["A researcher studies what the 'mano po' gesture means to grandparents and grandchildren. Which approach is she using?", "Symbolic interactionism", "Structural-functionalism", "Marxism", "Rational choice theory", 1, "Symbolic interactionism studies the shared meanings of symbols and gestures in everyday interaction."],
        ["In Freud's theory, which part of personality acts as the inner voice of moral rules?", "The superego", "The id", "The ego", "The unconscious", 2, "The superego holds the moral rules learned from parents and society; the id seeks pleasure and the ego balances them."],
        ["A vendor compares the cost of renting a market stall with the extra income it would bring before deciding. Which approach best describes this?", "Rational choice theory", "Psychoanalysis", "Feminist theory", "Symbolic interactionism", 2, "Rational choice theory assumes people weigh costs and benefits and pick the greatest net benefit."],
        ["What is the core concept of Sikolohiyang Pilipino as developed by Virgilio Enriquez?", "Kapwa", "Hiya", "Pakikisama", "Bayanihan", 2, "Enriquez identified kapwa, or shared identity, as the core concept of Filipino Psychology."],
        ["Which of these is an example of a formal institution?", "The Philippine Constitution", "The custom of pagmamano", "The habit of sharing food", "The tradition of the fiesta", 2, "Formal institutions are written rules such as constitutions and laws; customs and traditions are informal."]
      ]
    },
    12: {
      course: "Disciplines and Ideas in the Applied Social Sciences",
      lessons: [
        {
          title: "Counseling: Goals, Principles, Roles and Ethics",
          summary: "Applied social sciences use social science knowledge to help people solve real problems. This lesson explains counseling: what it aims to do, the principles and ethics behind it, and where counselors work.",
          sections: [
            {
              heading: "From pure to applied social science",
              body: [
                "The social sciences you met in Grade 11 mainly seek to understand society. The applied social sciences use that understanding to help individuals, groups and communities. The three applied fields in this course are counseling, social work and communication.",
                "Counseling is a professional helping relationship in which a trained counselor helps a client understand himself or herself, cope with problems and make decisions. The client is the person seeking help. In the Philippines, the practice is regulated by Republic Act 9258, the Guidance and Counseling Act of 2004, which requires guidance counselors to be licensed."
              ]
            },
            {
              heading: "Goals and principles",
              body: ["Counseling is not giving advice or scolding. The counselor helps the client find his or her own answers."],
              list: [
                "Goals: greater self-understanding, better decision-making, healthier coping with stress and loss, positive change in behavior, and improved relationships.",
                "Respect and acceptance: every client has dignity and is received without judgment.",
                "Confidentiality: what the client shares is kept private.",
                "Client self-determination: the client has the right to make his or her own choices.",
                "Empathy: the counselor tries to understand the client's feelings from the client's point of view."
              ]
            },
            {
              heading: "Roles and areas of specialization",
              body: [
                "A counselor does several kinds of work: individual counseling, group counseling, assessment (using interviews and tests to understand a client), career guidance, and referral, which means sending the client to another professional, such as a psychiatrist, when the need is beyond the counselor's training.",
                "Counselors specialize in different areas: school counseling, career counseling, marriage and family counseling, mental health counseling, and rehabilitation or substance-abuse counseling. They work in schools, hospitals, companies, community centers and private practice."
              ]
            },
            {
              heading: "Ethics in counseling",
              body: [
                "Ethics are the standards of right conduct of a profession. Counselors must obtain informed consent (the client understands and agrees to the process), practice only within their competence, and avoid dual relationships, such as counseling a close friend or business partner, that could harm their judgment.",
                "Confidentiality has limits. If a client is in serious danger of harming himself, herself or another person, or if the law requires it, the counselor must act to protect life, even if this means informing the proper persons."
              ]
            }
          ],
          examples: [
            {
              title: "Advice or counseling?",
              problem: "Marco tells the school counselor he cannot choose between HUMSS and STEM. Response A: 'Take STEM, it pays more.' Response B: 'Tell me what subjects you enjoy and what kind of work you imagine doing.' Which response follows counseling principles?",
              steps: [
                "Recall the principle of self-determination: the client makes the choice.",
                "Response A decides for Marco. It is plain advice and ignores his interests.",
                "Response B helps Marco explore his own interests so he can decide for himself."
              ],
              answer: "Response B, because it respects self-determination and builds self-understanding."
            },
            {
              title: "A limit of confidentiality",
              problem: "During a session, a student tells the counselor she plans to seriously hurt herself tonight and begs the counselor to tell no one. What should the counselor do?",
              steps: [
                "Confidentiality is a key principle, so the counselor normally keeps what is shared private.",
                "But there is a recognized limit: serious danger to the client or to others.",
                "Protecting life comes first, so the counselor must inform the proper persons, such as the parents or guardians and appropriate professionals, and explain this to the student with care."
              ],
              answer: "The counselor must break confidentiality in a limited, careful way to keep the student safe."
            }
          ],
          terms: [
            ["applied social sciences", "fields that use social science knowledge to solve practical human problems"],
            ["counseling", "a professional helping relationship between a trained counselor and a client"],
            ["confidentiality", "the duty to keep a client's information private"],
            ["self-determination", "the client's right to make his or her own decisions"],
            ["referral", "sending a client to another professional better able to help"],
            ["informed consent", "a client's agreement given after understanding what the process involves"]
          ],
          points: [
            "Counseling helps clients understand themselves and make their own decisions; it is not simply giving advice.",
            "Core principles: respect, confidentiality, empathy and self-determination.",
            "Confidentiality may be set aside when there is serious danger to the client or others.",
            "RA 9258 (2004) regulates guidance and counseling in the Philippines."
          ]
        },
        {
          title: "Social Work: Goals, Principles, Functions and Clientele",
          summary: "Social work is the profession that helps people and communities overcome difficulties in living. This lesson covers its goals, guiding principles, functions and methods, and the people it serves.",
          sections: [
            {
              heading: "What is social work?",
              body: [
                "Social work is a helping profession that works to improve people's social functioning, meaning their ability to carry out daily roles as parent, student, worker or community member. Counseling focuses mainly on a person's inner concerns. Social work also looks at the person's environment: family, income, housing, and access to services.",
                "In the Philippines, the practice of social work has been regulated since 1965 by Republic Act 4373. Social workers must hold a degree in social work and pass a licensure examination. Many work in the Department of Social Welfare and Development (DSWD), in city and municipal social welfare offices, hospitals, schools, courts and non-government organizations (NGOs)."
              ]
            },
            {
              heading: "Goals and principles",
              body: ["The broad goals are to help people meet basic needs, to protect the vulnerable, and to promote social justice. A widely taught set of principles for working with clients includes the following."],
              list: [
                "Acceptance: receive the client as a person of worth, whatever the situation.",
                "Individualization: treat each client as unique, not as 'just another case'.",
                "Non-judgmental attitude: do not blame or condemn the client.",
                "Client self-determination: let the client take part in decisions about his or her own life.",
                "Confidentiality: protect private information.",
                "Purposeful expression of feelings and controlled emotional involvement: allow the client to express feelings freely, while the worker responds with understanding but stays professional."
              ]
            },
            {
              heading: "Functions and methods",
              body: ["Social work has three commonly cited functions."],
              list: [
                "Remedial (curative or restorative): solving a problem that already exists, such as helping an abandoned child find a safe home.",
                "Preventive: stopping problems before they happen, such as parenting seminars that reduce the risk of child neglect.",
                "Developmental: building people's capacities so they can improve their own lives, such as livelihood skills training.",
                "Three traditional methods: casework (with one person or family), group work (with a small group), and community organization (with a whole community)."
              ]
            },
            {
              heading: "Clientele",
              body: [
                "The clientele of social work are individuals, families, groups and communities, especially those who are disadvantaged or at risk: children in need of protection, out-of-school youth, persons with disabilities, senior citizens, survivors of abuse or disaster, and families in poverty."
              ]
            }
          ],
          examples: [
            {
              title: "Naming the function",
              problem: "Classify each activity as remedial, preventive or developmental: (a) a seminar teaching Grade 7 students how to avoid illegal drugs; (b) placing a neglected child in foster care; (c) training mothers in a barangay to run a small food business.",
              steps: [
                "(a) The problem has not yet happened; the goal is to stop it from starting. That is preventive.",
                "(b) The problem already exists and must be solved now. That is remedial.",
                "(c) The goal is to build new skills so people can improve their own lives. That is developmental."
              ],
              answer: "(a) preventive, (b) remedial, (c) developmental."
            },
            {
              title: "Applying a principle",
              problem: "After a fire, a social worker interviews 40 families. A colleague says, 'They are all the same; just give each one the same package.' Which principle does this ignore, and why does it matter?",
              steps: [
                "Check the principles: the one about treating each client as unique is individualization.",
                "The families differ: one has a newborn, another has a grandparent who uses a wheelchair, another lost its sari-sari store and its income.",
                "Identical help would miss these different needs."
              ],
              answer: "It ignores individualization; each family's situation must be assessed so the help fits its real needs."
            }
          ],
          terms: [
            ["social work", "a helping profession that improves the social functioning of people and communities"],
            ["social functioning", "a person's ability to carry out daily roles and relationships"],
            ["individualization", "treating each client as a unique person with unique needs"],
            ["casework", "the social work method of helping one person or family at a time"],
            ["community organization", "the method of helping a community identify and act on its own problems"],
            ["clientele", "the people a profession serves"]
          ],
          points: [
            "Social work looks at both the person and the person's environment.",
            "Its three functions are remedial, preventive and developmental.",
            "Its three traditional methods are casework, group work and community organization.",
            "RA 4373 (1965) regulates social work in the Philippines; practitioners must be licensed."
          ]
        },
        {
          title: "Communication: Elements, Levels, Functions and Careers",
          summary: "Communication is the applied social science of sharing meaning. This lesson breaks down the communication process, its levels and functions, and the careers open to graduates of the applied social sciences.",
          sections: [
            {
              heading: "Elements of the communication process",
              body: ["Communication is the process of sharing meaning through messages. It works well only when the receiver understands the message close to the way the sender intended."],
              list: [
                "Sender (source): the one who starts the message.",
                "Message: the idea or feeling being shared.",
                "Encoding: putting the idea into words, images or gestures.",
                "Channel: the means that carries the message, such as voice, paper, radio or a chat app.",
                "Receiver: the one who gets the message.",
                "Decoding: the receiver's act of interpreting the message.",
                "Feedback: the receiver's response, which tells the sender whether the message was understood.",
                "Noise: anything that blocks or distorts the message. It may be physical (a loud videoke), psychological (worry, bias) or semantic (unfamiliar words).",
                "Context: the situation and setting in which communication happens."
              ]
            },
            {
              heading: "Levels of communication",
              body: ["Levels are classified by the number of people involved."],
              list: [
                "Intrapersonal: communication with oneself, such as reflecting or writing in a diary.",
                "Interpersonal: between two people or a very small number, usually face to face.",
                "Group: among members of a small group with a shared goal, such as a committee meeting.",
                "Public: one speaker addressing a live audience, such as a speech at a barangay assembly.",
                "Mass: messages sent to a very large, scattered audience through media such as television, radio, newspapers and the internet."
              ]
            },
            {
              heading: "Functions of communication",
              body: [
                "Communication serves several purposes: to inform (share facts), to persuade (change beliefs or actions), to entertain, to regulate or control behavior (rules and instructions), to express emotion, and to build social relationships. One message can serve more than one function."
              ]
            },
            {
              heading: "Careers in the applied social sciences",
              body: [
                "Communication graduates work as journalists, broadcasters, public relations and advertising practitioners, development communicators and communication researchers. Counseling leads to work as a guidance counselor, career counselor or life coach. Social work leads to posts in social welfare offices, hospitals, NGOs and community development programs. All these careers share one aim: using knowledge about people to improve lives."
              ]
            }
          ],
          examples: [
            {
              title: "Labeling the elements",
              problem: "A barangay captain announces a vaccination schedule over the public address system. A passing truck drowns out the time. A resident later texts the barangay hall to ask what time it starts. Identify the sender, channel, noise and feedback.",
              steps: [
                "Who started the message? The barangay captain, so he or she is the sender.",
                "What carried it? The public address system is the channel.",
                "What distorted it? The sound of the truck is physical noise.",
                "What response came back? The resident's text asking for the time is feedback."
              ],
              answer: "Sender: barangay captain; channel: public address system; noise: the truck; feedback: the resident's text."
            },
            {
              title: "Level and function",
              problem: "A health office airs a radio spot urging listeners across the province to clean out stagnant water to prevent dengue. What level and main function of communication is this?",
              steps: [
                "Count the audience: thousands of scattered listeners reached through radio. That is mass communication.",
                "Look at the purpose: it urges people to act in a certain way. That is to persuade (it also informs)."
              ],
              answer: "Mass communication, with the main function of persuading."
            }
          ],
          terms: [
            ["encoding", "turning an idea into words, images or gestures"],
            ["decoding", "the receiver's interpretation of a message"],
            ["channel", "the means by which a message travels"],
            ["feedback", "the receiver's response to a message"],
            ["noise", "anything that blocks or distorts a message"],
            ["mass communication", "sending messages to a large, scattered audience through media"]
          ],
          points: [
            "The communication process includes sender, message, encoding, channel, receiver, decoding, feedback, noise and context.",
            "The five levels are intrapersonal, interpersonal, group, public and mass communication.",
            "Communication informs, persuades, entertains, regulates, expresses emotion and builds relationships.",
            "Feedback shows whether the message was understood; noise can be physical, psychological or semantic."
          ]
        }
      ],
      questions: [
        ["Which statement best describes counseling?", "A helping relationship that guides clients to their own decisions", "A meeting where an expert tells clients exactly what to do", "A program that gives cash aid to families in need", "A media campaign that persuades a large audience", 0, "Counseling is a professional helping relationship that respects the client's right to decide."],
        ["A counselor realizes a client needs medical treatment beyond the counselor's training and sends the client to a psychiatrist. What is this called?", "Referral", "Assessment", "Informed consent", "Group counseling", 0, "Referral means sending the client to another professional better able to help."],
        ["When may a counselor set aside confidentiality?", "When the client or another person is in serious danger", "When a classmate is curious about the session", "When the counselor finds the story interesting", "When the client arrives late for an appointment", 0, "Protecting life is a recognized limit of confidentiality."],
        ["Which Philippine law regulates the practice of guidance and counseling?", "Republic Act 9258", "Republic Act 4373", "Republic Act 7610", "Republic Act 10533", 0, "RA 9258 is the Guidance and Counseling Act of 2004; RA 4373 covers social work."],
        ["A livelihood training program that helps out-of-school youth gain skills to earn a living shows which function of social work?", "Developmental", "Remedial", "Preventive", "Regulatory", 1, "The developmental function builds people's capacities so they can improve their own lives."],
        ["Which social work principle means treating every client as a unique person with unique needs?", "Individualization", "Confidentiality", "Acceptance", "Self-determination", 1, "Individualization recognizes that no two clients or situations are exactly alike."],
        ["A social worker helps the residents of a sitio identify their water problem and plan a solution together. Which method is this?", "Community organization", "Casework", "Group work", "Mass communication", 1, "Community organization works with a whole community to act on its own problems."],
        ["How does social work differ most clearly from counseling?", "It also addresses the person's environment and resources", "It never keeps the client's information private", "It is done only through radio and television", "It makes all the decisions for the client", 1, "Social work looks at the person together with family, income, housing and access to services."],
        ["In the communication process, what is the receiver's act of interpreting the message called?", "Decoding", "Encoding", "Feedback", "Channel", 2, "Decoding is how the receiver makes sense of the message; encoding is done by the sender."],
        ["A student cannot follow a lecture because the speaker uses many technical words she does not know. What kind of noise is this?", "Semantic noise", "Physical noise", "Psychological noise", "Mass noise", 2, "Semantic noise comes from words or symbols the receiver does not understand."],
        ["Writing your thoughts in a private journal to understand your own feelings is which level of communication?", "Intrapersonal", "Interpersonal", "Public", "Group", 2, "Intrapersonal communication is communication with oneself."],
        ["A school posts the sign 'Wear your ID at all times.' What is the main function of this message?", "To regulate behavior", "To entertain readers", "To express emotion", "To build friendship", 2, "Rules and instructions regulate or control behavior."]
      ]
    }
  }
});

registerSubject({
  id: "creative",
  name: "Creative Writing and Nonfiction",
  icon: "✍️",
  desc: "Write poems, stories and true stories well",
  strands: ["humss", "gas"],
  grades: {
    11: {
      course: "Creative Writing",
      lessons: [
        {
          title: "Imaginative Writing: Imagery, Diction and Figures of Speech",
          summary: "Creative writing uses language to make readers see, hear and feel. This lesson separates imaginative from technical writing and teaches the three basic tools of the creative writer.",
          sections: [
            {
              heading: "Imaginative writing versus technical writing",
              body: [
                "Technical writing gives information or instructions as clearly and directly as possible. A user manual, a laboratory report and a barangay memo are technical writing. Its language is literal and exact, and every reader should understand it in the same way.",
                "Imaginative (creative) writing expresses experience, thought and feeling in an artistic way. Poems, short stories, plays and personal essays belong here. It aims to move the reader, not only to inform, so it uses suggestive language, and different readers may find different meanings in it."
              ]
            },
            {
              heading: "Imagery: writing for the senses",
              body: ["Imagery is language that appeals to the senses. The basic advice is 'show, don't tell': instead of naming a feeling, give the sensory details that let the reader feel it."],
              list: [
                "Visual (sight): the tricycle's yellow roof flashing between mango trees.",
                "Auditory (hearing): the tok-tok-tok of a knife on a wooden chopping board.",
                "Olfactory (smell): the smoke of dried fish frying next door.",
                "Gustatory (taste): the sharp sourness of green mango dipped in bagoong.",
                "Tactile (touch): sweat cooling on the back of the neck."
              ]
            },
            {
              heading: "Diction: choosing the right word",
              body: [
                "Diction is the writer's choice of words. Every word has a denotation, its dictionary meaning, and may also have a connotation, the feelings and ideas attached to it. 'House' and 'home' denote the same building, but 'home' connotes warmth and belonging.",
                "Good diction is specific. 'She walked to the market' is weak. 'She trudged to the palengke' tells us she was tired and tells us where we are."
              ]
            },
            {
              heading: "Figures of speech",
              body: ["A figure of speech uses words in a non-literal way to create a fresh effect."],
              list: [
                "Simile: a comparison using 'like' or 'as'. Her laugh was like coins spilling on tile.",
                "Metaphor: a direct comparison without 'like' or 'as'. The classroom was an oven.",
                "Personification: giving human qualities to non-human things. The old gate complained every time we opened it.",
                "Hyperbole: deliberate exaggeration. I have told you a million times.",
                "Onomatopoeia: a word that imitates a sound. Splash, buzz, tik-tak.",
                "Irony: saying the opposite of what is meant, or an outcome opposite to what is expected."
              ]
            }
          ],
          examples: [
            {
              title: "From telling to showing",
              problem: "Revise the flat sentence 'The market was busy and noisy' using imagery and specific diction.",
              steps: [
                "Ask which senses a busy market touches: sight, hearing and smell.",
                "Collect concrete details: vendors calling out prices, wet floors, the smell of fish, shoppers squeezing past each other.",
                "Replace general words with specific ones: 'vendors' becomes 'the fish vendor'; 'noisy' becomes the actual sound.",
                "Write: 'Suki, suki! the fish vendor shouted over the slap of bangus on wet tile, while shoppers squeezed sideways through aisles that smelled of salt and ginger.'"
              ],
              answer: "The revision never says 'busy' or 'noisy', yet the reader sees, hears and smells a crowded market."
            },
            {
              title: "Naming the figure",
              problem: "Identify the figure of speech in each: (a) 'The afternoon sun was a hot iron pressed on our backs.' (b) 'The wind whispered through the bamboo.' (c) 'He ran as fast as a startled chicken.'",
              steps: [
                "(a) The sun is directly called a hot iron, with no 'like' or 'as'. That is a metaphor.",
                "(b) Wind cannot whisper; it is given a human action. That is personification.",
                "(c) The comparison uses 'as ... as'. That is a simile."
              ],
              answer: "(a) metaphor, (b) personification, (c) simile."
            }
          ],
          terms: [
            ["imagery", "language that appeals to the five senses"],
            ["diction", "a writer's choice of words"],
            ["denotation", "the literal, dictionary meaning of a word"],
            ["connotation", "the feelings and ideas associated with a word"],
            ["figure of speech", "a non-literal use of words for artistic effect"],
            ["technical writing", "writing that gives exact information or instructions in literal language"]
          ],
          points: [
            "Technical writing informs literally; imaginative writing expresses and moves the reader.",
            "Imagery may be visual, auditory, olfactory, gustatory or tactile.",
            "Choose specific words and mind their connotations.",
            "A simile uses 'like' or 'as'; a metaphor compares directly."
          ]
        },
        {
          title: "Reading and Writing Poetry",
          summary: "Poetry packs meaning and feeling into few words. This lesson explains the elements of a poem, common forms including the Filipino tanaga, and techniques you can use in your own verses.",
          sections: [
            {
              heading: "Elements of poetry",
              body: ["A poem is arranged in lines, not sentences and paragraphs. These are the parts to look for."],
              list: [
                "Line and stanza: a line is one row of words; a stanza is a group of lines, like a paragraph of a poem. A two-line stanza is a couplet; a four-line stanza is a quatrain.",
                "Speaker (persona): the voice that talks in the poem. The speaker is not always the poet.",
                "Theme: the central idea or insight about life.",
                "Tone and mood: tone is the speaker's attitude; mood is the feeling created in the reader.",
                "Rhyme: the repetition of similar end sounds, as in 'rain' and 'lane'. The pattern of rhymes is the rhyme scheme, marked with letters such as ABAB.",
                "Rhythm and meter: rhythm is the beat made by stressed and unstressed syllables; meter is a regular, measured pattern of that beat."
              ]
            },
            {
              heading: "Forms of poetry",
              body: ["A form is a set pattern for a poem. Some forms have strict rules; others are free."],
              list: [
                "Haiku: a Japanese form with three unrhymed lines of 5, 7 and 5 syllables, usually about nature and a single moment.",
                "Tanaga: a traditional Tagalog form with four lines of seven syllables each, traditionally rhymed.",
                "Sonnet: a 14-line poem with a set rhyme scheme, often about love or a deep reflection.",
                "Free verse: poetry with no fixed meter or rhyme scheme. It still uses imagery, line breaks and rhythm.",
                "Narrative poetry tells a story (for example, an epic or ballad); lyric poetry expresses personal feeling."
              ]
            },
            {
              heading: "Techniques: sound and line",
              body: [
                "Poets use sound devices. Alliteration repeats beginning consonant sounds ('silver sea-salt'). Assonance repeats vowel sounds inside words ('low, slow road'). Repetition of a word or line adds emphasis.",
                "A line break is where the poet ends a line. When a sentence runs over to the next line without a pause, it is called enjambment; it pulls the reader forward. A line that ends with punctuation is end-stopped; it makes the reader pause."
              ]
            }
          ],
          examples: [
            {
              title: "Checking a haiku",
              problem: "Does this poem follow the haiku form? 'Rain on the tin roof / the carabao stands so still / steam lifts from the field'",
              steps: [
                "Count line 1: Rain (1) on (1) the (1) tin (1) roof (1) = 5 syllables.",
                "Count line 2: the (1) ca-ra-bao (3) stands (1) so (1) still (1) = 7 syllables.",
                "Count line 3: steam (1) lifts (1) from (1) the (1) field (1) = 5 syllables.",
                "Check content: three unrhymed lines about one moment in nature."
              ],
              answer: "Yes. It has the 5-7-5 syllable pattern and a single nature image."
            },
            {
              title: "Finding the rhyme scheme and devices",
              problem: "Give the rhyme scheme of this quatrain and name one sound device: 'The boats come back at break of day, / Their bellies bright with silver fish; / The children run along the bay, / Each mother makes a quiet wish.'",
              steps: [
                "Label the end sound of line 1 (day) as A.",
                "Line 2 ends in 'fish', a new sound: B.",
                "Line 3 ends in 'bay', which rhymes with 'day': A. Line 4 ends in 'wish', which rhymes with 'fish': B.",
                "Look for repeated beginning consonants: 'boats', 'back', 'break', and 'bellies bright' repeat the b sound."
              ],
              answer: "The rhyme scheme is ABAB, and the repeated b sound is alliteration."
            }
          ],
          terms: [
            ["stanza", "a group of lines in a poem"],
            ["persona", "the speaker or voice of a poem"],
            ["rhyme scheme", "the pattern of end rhymes, shown with letters"],
            ["meter", "a regular pattern of stressed and unstressed syllables"],
            ["free verse", "poetry without fixed meter or rhyme scheme"],
            ["enjambment", "running a sentence past the end of a line without a pause"]
          ],
          points: [
            "The speaker of a poem is a persona and may differ from the poet.",
            "Haiku: 3 lines of 5-7-5 syllables. Tanaga: 4 lines of 7 syllables each. Sonnet: 14 lines.",
            "Free verse has no fixed rhyme or meter but still uses poetic techniques.",
            "Sound devices such as alliteration, assonance and repetition give a poem its music."
          ]
        },
        {
          title: "Fiction and Drama: Building Stories for Page and Stage",
          summary: "Fiction tells an invented story in prose; drama tells a story through performance. This lesson covers character, plot, point of view, setting, dialogue and staging.",
          sections: [
            {
              heading: "Character and setting",
              body: [
                "A character is a person (or animal or being) in a story. The protagonist is the main character; the antagonist is the character or force that opposes the protagonist. A round character has many sides, like a real person; a flat character shows only one or two traits. A dynamic character changes during the story; a static character stays the same.",
                "Characterization is how the writer reveals a character: through actions, speech, thoughts, appearance and what others say. Setting is the time and place of the story. A good setting also creates atmosphere and can shape what characters can do."
              ]
            },
            {
              heading: "Plot and conflict",
              body: ["Plot is the sequence of connected events in a story. It is driven by conflict, a struggle between opposing forces. Conflict may be internal (within a character's own mind) or external (against another person, society or nature). A traditional plot has five parts."],
              list: [
                "Exposition: introduces the characters, setting and situation.",
                "Rising action: complications build as the conflict develops.",
                "Climax: the turning point and moment of highest tension.",
                "Falling action: events that follow the climax.",
                "Resolution (denouement): the conflict is settled and the story ends."
              ]
            },
            {
              heading: "Point of view",
              body: ["Point of view (POV) is the position from which the story is told."],
              list: [
                "First person: the narrator is a character and uses 'I' or 'we'.",
                "Second person: the narrator addresses 'you' as the character. This is rare.",
                "Third person limited: the narrator uses 'he', 'she' or 'they' and knows the thoughts of only one character.",
                "Third person omniscient: the narrator knows the thoughts and feelings of all characters."
              ]
            },
            {
              heading: "Dialogue and staging in drama",
              body: [
                "Drama is written as a script to be performed. The playwright cannot explain what characters think, so the story is carried by dialogue, the words the characters speak. A monologue is a long speech by one character to others; a soliloquy is a speech in which a character alone on stage speaks his or her thoughts aloud.",
                "Stage directions are the playwright's instructions about movement, tone, lights and sound, usually printed in parentheses or italics. Staging also includes the set, props, costumes and blocking, which is the planned movement and position of actors. Plays are divided into acts, and acts into scenes."
              ]
            }
          ],
          examples: [
            {
              title: "Mapping a plot",
              problem: "Label the plot parts of this story: Liza, a Grade 11 student in Iloilo, sells banana cue after class to help her lola. A new stall opens beside hers and takes her customers. She tries lower prices, then a new recipe, and nearly gives up. On fiesta day she offers free tastes and a long line forms at her stall. Sales recover over the next weeks. She and the neighbor agree to sell different snacks.",
              steps: [
                "Exposition: we meet Liza, the place and her reason for selling.",
                "Rising action: the rival stall opens and her attempts to compete fail one after another.",
                "Climax: the fiesta day when her free-taste idea draws a long line; this is the turning point.",
                "Falling action: sales recover in the following weeks.",
                "Resolution: she and the neighbor agree to sell different snacks, settling the conflict."
              ],
              answer: "Exposition, rising action, climax (fiesta day), falling action and resolution are all present; the conflict is external."
            },
            {
              title: "Identifying point of view",
              problem: "What is the point of view? 'Ben counted the coins twice. Forty-two pesos. He wondered if Mara would notice he had skipped lunch again. Mara only smiled and handed him the notebook.'",
              steps: [
                "Check the pronouns: 'he', not 'I' or 'you', so it is third person.",
                "Check whose thoughts we are given: only Ben's ('He wondered').",
                "We see Mara only from outside, through her actions."
              ],
              answer: "Third person limited, because the narrator enters only Ben's mind."
            }
          ],
          terms: [
            ["protagonist", "the main character of a story"],
            ["conflict", "the struggle between opposing forces that drives the plot"],
            ["climax", "the turning point and moment of highest tension"],
            ["point of view", "the position from which a story is told"],
            ["dialogue", "the words spoken by characters"],
            ["stage directions", "a playwright's instructions on movement, tone, lights and sound"]
          ],
          points: [
            "Plot parts in order: exposition, rising action, climax, falling action, resolution.",
            "Conflict may be internal or external.",
            "First person uses 'I'; third person limited follows one mind; omniscient knows all minds.",
            "Drama tells its story through dialogue and staging, guided by stage directions."
          ]
        }
      ],
      questions: [
        ["Which of the following is an example of technical writing?", "An instruction manual for a rice cooker", "A short story about a rice farmer", "A poem praising the rainy season", "A one-act play set in a rice mill", 0, "Technical writing gives exact, literal information or instructions, as a manual does."],
        ["'The smell of garlic rice drifted up the stairs.' Which type of imagery is used?", "Olfactory", "Auditory", "Tactile", "Gustatory", 0, "Olfactory imagery appeals to the sense of smell."],
        ["'Thin' and 'scrawny' have nearly the same dictionary meaning, but 'scrawny' suggests something unpleasant. This difference is one of what?", "Connotation", "Denotation", "Imagery", "Hyperbole", 0, "Connotation is the feeling or idea attached to a word beyond its literal meaning."],
        ["'The jeepney coughed and groaned up the hill.' What figure of speech is this?", "Personification", "Simile", "Hyperbole", "Irony", 0, "The jeepney is given human actions (coughing and groaning), which is personification."],
        ["How many lines and syllables per line does a traditional tanaga have?", "Four lines of seven syllables each", "Three lines of 5, 7 and 5 syllables", "Fourteen lines of ten syllables each", "Two lines of twelve syllables each", 1, "The tanaga is a Tagalog form of four seven-syllable lines; 5-7-5 describes the haiku."],
        ["A four-line stanza's lines end with the words 'sea', 'stone', 'free', 'alone'. What is its rhyme scheme?", "ABAB", "AABB", "ABBA", "ABCB", 1, "'Sea' rhymes with 'free' (A) and 'stone' with 'alone' (B), giving ABAB."],
        ["A poem has no regular meter and no rhyme scheme but uses strong imagery and careful line breaks. What form is it?", "Free verse", "Sonnet", "Haiku", "Ballad", 1, "Free verse has no fixed meter or rhyme scheme."],
        ["Which line shows alliteration?", "Dusty drums drone in the dark", "The moon is a silver coin", "I waited for a thousand years", "The rooster crows at dawn", 1, "Alliteration repeats beginning consonant sounds, here the d sound."],
        ["Which part of the plot is the turning point with the highest tension?", "Climax", "Exposition", "Resolution", "Falling action", 2, "The climax is the turning point of the story."],
        ["A story begins: 'I never told my mother where the money went.' What is the point of view?", "First person", "Second person", "Third person limited", "Third person omniscient", 2, "The narrator is a character who uses 'I', so it is first person."],
        ["A shy character learns to speak up for herself by the end of the story. What kind of character is she?", "Dynamic", "Static", "Flat", "Antagonist", 2, "A dynamic character changes in the course of the story."],
        ["In a script, the line '(She crosses to the window and lowers her voice.)' is an example of what?", "Stage directions", "Soliloquy", "Monologue", "Exposition", 2, "Stage directions are the playwright's instructions about movement and tone."]
      ]
    },
    12: {
      course: "Creative Nonfiction",
      lessons: [
        {
          title: "What Is Creative Nonfiction?",
          summary: "Creative nonfiction tells true stories using the tools of literature. This lesson defines the genre, sets its one firm rule, and shows the literary elements it borrows from fiction and poetry.",
          sections: [
            {
              heading: "True stories, artfully told",
              body: [
                "Nonfiction is writing about real people, places and events. Ordinary nonfiction, such as a news report or a textbook, aims mainly to inform. Creative nonfiction (CNF) is also factual, but it is written with the craft of a story or poem so that the reader experiences the truth and does not only receive it.",
                "The word 'creative' describes how the piece is written, not what happened. The writer may choose which scenes to show, where to begin and what to leave out, but may not invent events, people or quotations. If you make things up, the piece becomes fiction."
              ]
            },
            {
              heading: "How it differs from fiction and from reports",
              list: [
                "Fiction: events and characters are imagined. CNF: events and people are real.",
                "News report: facts in a neutral voice, with the most important information first. CNF: facts shaped into scenes, with a personal voice and reflection.",
                "Academic essay: argues a thesis with formal evidence. CNF: explores an experience or subject and what it means."
              ]
            },
            {
              heading: "Literary elements used in creative nonfiction",
              body: ["CNF borrows the elements you learned in Creative Writing."],
              list: [
                "Scene: a moment shown in real time with action and detail, as opposed to summary, which tells quickly what happened over a longer time.",
                "Characters: real people made vivid through what they do and say.",
                "Setting and sensory detail: the time and place, described through the senses.",
                "Dialogue: what people actually said, recalled as faithfully as possible.",
                "Point of view and voice: usually first person; voice is the writer's personality on the page.",
                "Theme and reflection: the writer steps back to think about what the experience means. Reflection is what turns an anecdote into an essay.",
                "Structure: the order of telling, which may be chronological (in time order) or may use flashback or separate sections."
              ]
            },
            {
              heading: "The writer's responsibilities",
              body: [
                "Because readers trust that CNF is true, the writer must check facts, dates and names; be honest when memory is uncertain (for example, 'as I remember it'); and treat real people fairly, respecting their privacy and dignity."
              ]
            }
          ],
          examples: [
            {
              title: "Report or creative nonfiction?",
              problem: "Passage A: 'Typhoon winds damaged 40 houses in the barangay on Tuesday. No casualties were reported.' Passage B: 'At two in the morning the roof began to drum. Tatay tied the door shut with the clothesline and told us to sit under the table. I held my little brother's slippers so the water would not take them.' Which is creative nonfiction, and why?",
              steps: [
                "Both are factual, so both are nonfiction.",
                "Passage A summarizes facts in a neutral voice. That is a news report.",
                "Passage B puts us inside one moment (a scene), uses sensory detail ('the roof began to drum'), real characters and a first-person voice."
              ],
              answer: "Passage B is creative nonfiction: a true event told with scene, detail and a personal voice."
            },
            {
              title: "Adding reflection",
              problem: "A student writes a true account of her first day working at her aunt's carinderia but it ends flatly: 'Then I went home.' How can she turn the anecdote into creative nonfiction?",
              steps: [
                "Identify what is missing: the piece tells what happened but not what it meant.",
                "Ask reflective questions: What surprised me? What did I understand afterward that I did not know that morning?",
                "Add a reflective passage, for example on realizing how tired her aunt must have been every night for ten years, and never once showing it."
              ],
              answer: "Add reflection that draws meaning from the events without changing any facts."
            }
          ],
          terms: [
            ["creative nonfiction", "factual writing that uses literary techniques to tell true stories"],
            ["scene", "a moment shown in real time with action, detail and often dialogue"],
            ["summary", "a brief telling that covers a longer period quickly"],
            ["voice", "the writer's personality as it comes through in the writing"],
            ["reflection", "the writer's thinking about what an experience means"],
            ["chronological", "arranged in the order in which events happened"]
          ],
          points: [
            "Creative nonfiction must be true; 'creative' refers to how it is written.",
            "It uses scene, character, setting, dialogue, voice and theme.",
            "Reflection gives meaning to the events narrated.",
            "The writer must verify facts and treat real people fairly."
          ]
        },
        {
          title: "Forms of Creative Nonfiction",
          summary: "Creative nonfiction comes in many forms. This lesson describes the common ones (memoir, personal essay, travelogue, biography and profile, literary journalism and blog) so you can recognize each and choose the right one for your material.",
          sections: [
            {
              heading: "Writing about the self",
              list: [
                "Autobiography: the writer's account of his or her whole life, usually in time order.",
                "Memoir: the writer's account of one period, relationship or theme from his or her life, not the whole life. A memoir about one's years as a working student is an example.",
                "Personal essay: a short piece in which the writer explores one experience or idea and reflects on its meaning. It is usually much shorter than a memoir and built around a single insight.",
                "Diary or journal: a dated, private record written day by day."
              ]
            },
            {
              heading: "Writing about other people",
              list: [
                "Biography: the story of a real person's life written by someone else, based on research such as interviews, letters and records.",
                "Profile: a short portrait of a person (or sometimes a place or group) at one point in time, often based on interviews and observation. A feature on the oldest boat-builder in your town is a profile.",
                "Testimonio: a first-person account by a witness to an important social event, told to give voice to a community's experience."
              ]
            },
            {
              heading: "Writing about places and events",
              list: [
                "Travelogue (travel writing): an account of a journey that describes the place and its people and also the traveler's experience and insight. It is more than a list of tourist spots.",
                "Literary journalism (reportage): a factual report on real events written with storytelling techniques. The writer does careful research and often spends long periods observing, and usually keeps the focus on the subject and not on himself or herself.",
                "Food writing and nature writing: essays that explore culture and experience through food or the natural world."
              ]
            },
            {
              heading: "Creative nonfiction online",
              body: [
                "A blog (short for 'web log') is a website where a writer regularly posts entries, usually shown with the newest first. Blog posts may be personal essays, travel accounts or reviews. Online writing reaches readers at once and allows comments, so the same duties apply: be truthful, credit your sources and photos, and think carefully before posting about other people."
              ]
            }
          ],
          examples: [
            {
              title: "Naming the form",
              problem: "Identify the form: (a) Carlo writes 1,200 words about the afternoon he taught his grandfather to use a cellphone and what it showed him about patience. (b) Dina interviews and observes a 70-year-old taho vendor for a week and writes a portrait of him for the school paper. (c) A retired teacher writes a book only about her ten years teaching in an island school.",
              steps: [
                "(a) Short, one experience, one insight, written by the person who lived it: a personal essay.",
                "(b) A short portrait of another person based on interviews and observation: a profile.",
                "(c) Book-length, by the person herself, but about one period and not her whole life: a memoir."
              ],
              answer: "(a) personal essay, (b) profile, (c) memoir."
            },
            {
              title: "Improving a travelogue",
              problem: "A draft reads: 'We went to Vigan. We saw Calle Crisologo. We ate empanada. It was fun.' Why is this weak as a travelogue, and how can it be improved?",
              steps: [
                "A travelogue must convey both the place and the traveler's experience and insight. The draft is only a list.",
                "Add sensory detail of the place: the clatter of the kalesa on cobblestones, the orange crust of the empanada cracking in the hand.",
                "Add people and a moment: a short exchange with the empanada vendor.",
                "Add reflection: what walking a centuries-old street made the writer think about."
              ],
              answer: "Turn the list into scenes with detail, people and reflection, keeping every fact true."
            }
          ],
          terms: [
            ["memoir", "a writer's true account of one period or theme of his or her own life"],
            ["personal essay", "a short piece exploring one experience or idea and its meaning"],
            ["biography", "a real person's life story written by someone else"],
            ["profile", "a short written portrait of a person, place or group"],
            ["travelogue", "an account of a journey, combining description with the traveler's insight"],
            ["literary journalism", "factual reporting written with storytelling techniques"]
          ],
          points: [
            "An autobiography covers a whole life; a memoir covers a part or theme of it.",
            "A biography is written by someone other than the subject; a profile is a shorter portrait.",
            "A travelogue needs insight and experience, not just a list of places.",
            "Literary journalism rests on careful research; a blog is a place of publication, with the same duty to be truthful."
          ]
        },
        {
          title: "Drafting, Revising and Critiquing a Piece",
          summary: "Good creative nonfiction is rewritten, not just written. This lesson walks through the writing process from first idea to final draft, and teaches how to give and receive helpful critique.",
          sections: [
            {
              heading: "Before the draft: finding and gathering",
              body: [
                "Start with a subject that matters to you and that you know or can find out about. Narrow it. 'My childhood' is too wide; 'the summer our family sold halo-halo to pay for my brother's tuition' is a workable focus.",
                "Then gather material. List memories and sensory details. Check facts: dates, places, the spelling of names. Look at photos or messages. Interview relatives who were there. Finally, ask the key question: What is this piece really about? The answer, such as sacrifice, growing up or belonging, is your theme and guides what to include."
              ]
            },
            {
              heading: "Writing the first draft",
              list: [
                "Open with a hook: a scene, an image or a surprising statement, not a dictionary definition.",
                "Choose a structure. Chronological order is the simplest. You may also begin near the end and use flashback.",
                "Write key moments as scenes and connect them with brief summary.",
                "Include reflection, especially near the end.",
                "Do not stop to polish. The aim of a first draft is to get the whole story down."
              ]
            },
            {
              heading: "Revising, editing and proofreading",
              body: ["These are three different jobs, best done in this order."],
              list: [
                "Revising deals with big matters: focus, structure, missing or unnecessary scenes, whether the reflection is earned. You may cut or move whole paragraphs.",
                "Editing deals with sentences: clearer wording, stronger verbs, removing repeated ideas, a consistent tense and point of view.",
                "Proofreading is the final check for spelling, punctuation, grammar and typing errors.",
                "Helpful habits: rest the draft for a day, then read it aloud; you will hear what is awkward."
              ]
            },
            {
              heading: "Critiquing: giving and receiving feedback",
              body: [
                "A critique is a careful evaluation that helps the writer improve. Comment on the writing, never on the person or on the life choices described. Be specific: point to the line or paragraph. Balance strengths with suggestions, and phrase suggestions as a reader's response ('I was confused when...').",
                "When your own work is critiqued, listen and take notes without defending. Look for comments that several readers share. You remain the author and decide which suggestions to follow."
              ]
            }
          ],
          examples: [
            {
              title: "Which stage of rewriting?",
              problem: "Jun has a finished draft about his father's work as a jeepney driver. He notices three problems: (a) the best scene, the 4 a.m. start, is buried in the middle while the opening is a general statement about fathers; (b) 'very very tired' appears four times; (c) 'jeepny' is misspelled twice. Which stage handles each, and in what order?",
              steps: [
                "(a) Moving a scene to the opening changes structure. That is revising, and it comes first.",
                "(b) Replacing repeated, weak wording is sentence-level work. That is editing, done second.",
                "(c) Correcting spelling is proofreading, done last.",
                "The order matters: there is no point fixing the spelling of a paragraph that may later be cut."
              ],
              answer: "(a) revising, then (b) editing, then (c) proofreading."
            },
            {
              title: "Making a critique useful",
              problem: "A classmate comments on your essay: 'It's boring. I didn't like it.' Rewrite this as helpful critique.",
              steps: [
                "Find something that works and name it specifically: 'The scene where your lola counts the coins is vivid; I could hear them on the table.'",
                "Locate the problem precisely: 'In paragraphs 2 and 3, I lost interest because they summarize several years with few details.'",
                "Offer a suggestion as a reader: 'Could you show one day from those years as a scene?'"
              ],
              answer: "A helpful critique is specific, balanced and about the writing: a named strength, a located problem and a concrete suggestion."
            }
          ],
          terms: [
            ["draft", "a version of a piece of writing that is not yet final"],
            ["hook", "an opening that catches the reader's interest"],
            ["revising", "improving the content, focus and structure of a draft"],
            ["editing", "improving sentences and word choice"],
            ["proofreading", "the final check for spelling, punctuation and grammar errors"],
            ["critique", "a careful, constructive evaluation of a piece of writing"]
          ],
          points: [
            "Narrow the subject and decide what the piece is really about before drafting.",
            "Rewrite in order: revise (big changes), edit (sentences), proofread (errors).",
            "Reading a draft aloud reveals awkward or unclear parts.",
            "Good critique is specific, balanced, respectful and focused on the writing."
          ]
        }
      ],
      questions: [
        ["In the term 'creative nonfiction', what does the word 'creative' refer to?", "The artful way the true story is written", "The freedom to invent events and people", "The use of rhyme and meter in every piece", "The fact that it is posted on the internet", 0, "The facts must be true; creativity lies in the craft of telling, not in inventing."],
        ["A writer adds an exciting event that never happened to make her memoir more interesting. What has she done?", "Turned the piece into fiction", "Improved the piece's reflection", "Used summary in place of scene", "Followed the rules of the genre", 0, "Inventing events breaks the one firm rule of creative nonfiction, which is truthfulness."],
        ["Which element turns a simple anecdote into an essay with meaning?", "Reflection", "Rhyme scheme", "Stage directions", "Exaggeration", 0, "Reflection is the writer's thinking about what the experience means."],
        ["'For three years we lived in Davao.' Compared with a scene, this sentence is an example of what?", "Summary", "Dialogue", "Imagery", "Flashback", 0, "Summary tells quickly what happened over a long period; a scene shows one moment in real time."],
        ["A nurse writes a book only about her two years working in a hospital abroad. What form is this?", "Memoir", "Biography", "Autobiography", "Profile", 1, "A memoir covers one period or theme of the writer's own life, not the whole life."],
        ["What is the key difference between a biography and an autobiography?", "A biography is written by someone other than the subject", "A biography may freely include invented events", "A biography is always shorter than a profile", "A biography is written only in verse form", 1, "A biography is another person's researched account of someone's life; an autobiography is self-written."],
        ["A writer spends months observing and interviewing fishers, then writes a factual, story-like report focused on them and not on himself. What form is this?", "Literary journalism", "Personal essay", "Diary entry", "Travelogue", 1, "Literary journalism is researched factual reporting told with storytelling techniques."],
        ["What makes a travelogue more than a list of tourist spots?", "The traveler's experience and insight", "A complete schedule of bus fares", "A formal thesis with citations", "A set rhyme scheme and meter", 1, "A travelogue combines description of the place with the traveler's own experience and reflection."],
        ["Which task belongs to proofreading?", "Correcting a misspelled name", "Moving the best scene to the opening", "Cutting an unnecessary section", "Deciding the theme of the piece", 2, "Proofreading is the final check for spelling, punctuation and grammar errors."],
        ["Which subject is narrowed enough for a personal essay?", "The night our family waited out a flood on the roof", "Everything that happened in my childhood", "The history of typhoons in the Philippines", "Family life in all the countries of Asia", 2, "A workable subject is one specific experience the writer knows well."],
        ["Which comment is the most helpful critique?", "The ending felt rushed; could you add the talk with your sister?", "I did not really like this essay at all.", "You should not have made that choice in life.", "This is perfect; do not change anything.", 2, "Good critique is specific, about the writing, and offers a concrete suggestion."],
        ["In what order should the three rewriting jobs be done?", "Revising, editing, proofreading", "Proofreading, editing, revising", "Editing, proofreading, revising", "Proofreading, revising, editing", 2, "Fix big matters first, then sentences, then small errors, so no effort is wasted on text that may be cut."]
      ]
    }
  }
});

registerSubject({
  id: "religions",
  name: "World Religions and Trends",
  icon: "🕊️",
  desc: "World faiths, global trends and community",
  strands: ["humss"],
  grades: {
    11: {
      course: "Introduction to World Religions and Belief Systems",
      lessons: [
        {
          title: "Religion, Spirituality, Belief Systems and Worldviews",
          summary: "Before studying particular religions, we need clear words for talking about them. This lesson defines the basic concepts, describes the main kinds of belief about the divine, and shows where the major world religions began.",
          sections: [
            {
              heading: "Key concepts",
              body: ["This course studies religions as a scholar does: to understand what each community believes and practices, in its own terms, without judging which is right. These four words are the starting point."],
              list: [
                "Worldview: a person's or group's overall picture of reality: where the world came from, what a human being is, what is right and wrong, and what happens after death. Everyone has a worldview, religious or not.",
                "Belief system: an organized set of beliefs that a group holds about the world and how to live.",
                "Religion: an organized system of beliefs, practices and worship, usually shared by a community and centered on what it holds sacred. It commonly includes sacred texts or stories, rituals, moral rules and places of worship.",
                "Spirituality: a person's own search for meaning and for connection with something greater than the self. It may be practiced inside a religion or outside one."
              ]
            },
            {
              heading: "Kinds of belief about the divine",
              list: [
                "Monotheism: belief in one God. Judaism, Christianity and Islam are monotheistic.",
                "Polytheism: belief in many gods.",
                "Monism: the belief that all reality is ultimately one.",
                "Animism: the belief that spirits dwell in natural things such as trees, rivers and mountains. Many early Filipino communities honored such spirits, often called anito.",
                "Atheism: the position that there is no god.",
                "Agnosticism: the position that the existence of God cannot be known for certain."
              ]
            },
            {
              heading: "Where the major religions began",
              body: [
                "Geography and culture shaped the birth of religions. Scholars often group the major traditions by place of origin.",
                "Dates in this course use BCE (Before the Common Era) and CE (Common Era), which match the years of BC and AD."
              ],
              list: [
                "West Asia (the region often called the Middle East): Judaism, Christianity and Islam. They are called Abrahamic religions because all three honor the patriarch Abraham.",
                "The Indian subcontinent: Hinduism and Buddhism. They are called Dharmic religions because of the shared idea of dharma.",
                "East Asia: Confucianism and Taoism in China, and Shinto in Japan."
              ]
            },
            {
              heading: "Studying religions respectfully",
              body: [
                "Religion affects culture, law, art, food and festivals, so understanding it helps us understand our neighbors. Good practice is simple: describe a tradition the way its own followers would recognize; use its own terms; avoid stereotypes; and remember that members of one religion do not all believe and practice in exactly the same way."
              ]
            }
          ],
          examples: [
            {
              title: "Religion or spirituality?",
              problem: "Classify each: (a) Mia belongs to a congregation, attends weekly worship and follows its teachings. (b) Paolo belongs to no organized group but spends quiet time each dawn by the sea reflecting on his purpose and feeling connected to something greater.",
              steps: [
                "Recall that religion is organized and shared: community, worship and teachings.",
                "Mia's practice has all three, so (a) shows religion. She may also be spiritual within it.",
                "Paolo's practice is a personal search for meaning without an organized community, so (b) shows spirituality outside a religion."
              ],
              answer: "(a) religion; (b) spirituality. The two can overlap, but spirituality does not require an organized group."
            },
            {
              title: "Classifying beliefs",
              problem: "Name the type of belief: (a) a community worships a sky god, a sea goddess and a god of harvest; (b) a villager leaves an offering to the spirit of an old balete tree; (c) a person says, 'No one can really know whether God exists.'",
              steps: [
                "(a) Several gods are worshipped: polytheism.",
                "(b) A spirit is believed to dwell in a natural object: animism.",
                "(c) The claim is about what cannot be known, not that there is no god: agnosticism."
              ],
              answer: "(a) polytheism, (b) animism, (c) agnosticism."
            }
          ],
          terms: [
            ["worldview", "an overall picture of reality and of how to live"],
            ["religion", "an organized, shared system of beliefs, practices and worship"],
            ["spirituality", "a personal search for meaning and connection with something greater"],
            ["monotheism", "belief in one God"],
            ["polytheism", "belief in many gods"],
            ["animism", "belief that spirits dwell in natural things"]
          ],
          points: [
            "Religion is organized and communal; spirituality is a personal search that may exist with or without religion.",
            "Monotheism is belief in one God; polytheism is belief in many gods.",
            "Abrahamic religions began in West Asia, Dharmic religions in the Indian subcontinent, and Confucianism, Taoism and Shinto in East Asia.",
            "The aim of the course is understanding, not ranking religions."
          ]
        },
        {
          title: "The Abrahamic Religions: Judaism, Christianity and Islam",
          summary: "Three world religions trace their roots to Abraham and worship one God. This lesson describes the origins, sacred texts, core beliefs and main practices of each.",
          sections: [
            {
              heading: "Judaism",
              body: [
                "Judaism is the oldest of the three. Jews trace their beginnings to Abraham, with whom God made a covenant, a sacred agreement. Later, Moses led the Israelites out of slavery in Egypt and, according to Jewish tradition, received God's law, including the Ten Commandments, at Mount Sinai.",
                "The Jewish scriptures are called the Tanakh (the Hebrew Bible). Its first and most important part is the Torah, the five books of the law. Jews believe in one God and in living according to God's commandments."
              ],
              list: [
                "Place of worship: the synagogue. Teacher and leader: the rabbi.",
                "Shabbat (Sabbath): a weekly day of rest and prayer from Friday sunset to Saturday nightfall.",
                "Important observances include Passover, which recalls the Exodus from Egypt, and Yom Kippur, the Day of Atonement."
              ]
            },
            {
              heading: "Christianity",
              body: [
                "Christianity began in the 1st century CE in the Roman province of Judea, among the followers of Jesus of Nazareth. Christians believe Jesus is the Christ (Messiah) and the Son of God, and that his death and resurrection bring salvation. Most Christians believe in the Trinity: one God in three persons, the Father, the Son and the Holy Spirit.",
                "The sacred text is the Bible, made up of the Old Testament and the New Testament. The New Testament includes the four Gospels, which tell of the life and teachings of Jesus."
              ],
              list: [
                "Place of worship: the church. Leaders include priests, pastors and ministers.",
                "Key practices: baptism, the Eucharist (also called Holy Communion or the Lord's Supper), and prayer.",
                "Major celebrations: Christmas (the birth of Jesus) and Easter (his resurrection).",
                "Three large branches are Roman Catholicism, Eastern Orthodoxy and Protestantism."
              ]
            },
            {
              heading: "Islam",
              body: [
                "Islam began in the 7th century CE in Arabia. Muslims believe that the Prophet Muhammad, born in Mecca around 570 CE, received revelations from God (Allah, the Arabic word for God) beginning around 610 CE. In 622 CE Muhammad and his followers moved from Mecca to Medina; this migration, the Hijra, marks the start of the Islamic calendar. Muslims regard Muhammad as the final prophet.",
                "The sacred text is the Qur'an. The place of worship is the mosque (masjid). The two largest branches are Sunni and Shia. The core duties of a Muslim are the Five Pillars."
              ],
              list: [
                "Shahada: the declaration of faith that there is no god but God and Muhammad is God's messenger.",
                "Salat: prayer five times a day.",
                "Zakat: giving a set share of one's wealth to those in need.",
                "Sawm: fasting from dawn to sunset during the month of Ramadan.",
                "Hajj: pilgrimage to Mecca at least once in a lifetime for those who are able."
              ]
            },
            {
              heading: "Shared roots",
              body: [
                "All three religions are monotheistic, honor Abraham, have sacred scriptures, teach moral responsibility, and value prayer and care for the needy. Each also has its own distinct beliefs and practices. In the Philippines, most people are Christian, and there is a long-established Muslim community, especially in Mindanao."
              ]
            }
          ],
          examples: [
            {
              title: "Matching texts and places of worship",
              problem: "Complete the table in words: for Judaism, Christianity and Islam, give the main sacred text and the place of worship.",
              steps: [
                "Judaism: the scriptures are the Tanakh, whose core is the Torah; worship is in the synagogue.",
                "Christianity: the Bible (Old and New Testaments); worship is in the church.",
                "Islam: the Qur'an; worship is in the mosque."
              ],
              answer: "Judaism: Torah (Tanakh), synagogue. Christianity: Bible, church. Islam: Qur'an, mosque."
            },
            {
              title: "Recognizing a pillar",
              problem: "During Ramadan, Amir's Muslim classmate Yusuf does not eat or drink from dawn until sunset, and his family sets aside money for poor families. Which two of the Five Pillars are described?",
              steps: [
                "Not eating or drinking from dawn to sunset in Ramadan is fasting: sawm.",
                "Giving a share of wealth to those in need is almsgiving: zakat.",
                "Knowing this helps Amir be considerate, for example by not insisting that Yusuf join the merienda."
              ],
              answer: "Sawm (fasting) and zakat (almsgiving)."
            }
          ],
          terms: [
            ["covenant", "a sacred agreement between God and a people"],
            ["Torah", "the five books of the law; the first part of the Hebrew Bible"],
            ["Gospels", "the four New Testament books on the life and teachings of Jesus"],
            ["Trinity", "the Christian belief in one God in three persons"],
            ["Qur'an", "the sacred text of Islam"],
            ["Five Pillars", "the five core duties of a Muslim"]
          ],
          points: [
            "Judaism, Christianity and Islam are monotheistic and all honor Abraham.",
            "Sacred texts: Torah (within the Tanakh), Bible, Qur'an.",
            "Places of worship: synagogue, church, mosque.",
            "The Five Pillars are shahada, salat, zakat, sawm and hajj."
          ]
        },
        {
          title: "Dharmic and East Asian Traditions",
          summary: "This lesson describes Hinduism and Buddhism, which began in the Indian subcontinent, and Confucianism, Taoism and Shinto, which began in East Asia: their origins, texts, main ideas and practices.",
          sections: [
            {
              heading: "Hinduism",
              body: [
                "Hinduism is one of the oldest living religions. It developed in the Indian subcontinent over thousands of years and has no single founder. Its oldest sacred texts are the Vedas; other important texts include the Upanishads and the Bhagavad Gita.",
                "Hinduism is very diverse. Many Hindus understand the many gods and goddesses, such as Brahma, Vishnu and Shiva, as forms of one ultimate reality called Brahman."
              ],
              list: [
                "Atman: the inner self or soul.",
                "Dharma: one's duty and right way of living.",
                "Karma: the principle that actions have consequences that return to the doer.",
                "Samsara: the cycle of birth, death and rebirth.",
                "Moksha: release from samsara, the highest goal.",
                "Practices include worship (puja) at home and in temples, yoga and meditation, and festivals such as Diwali, the festival of lights."
              ]
            },
            {
              heading: "Buddhism",
              body: [
                "Buddhism was founded by Siddhartha Gautama, who was born a prince in Lumbini, in what is now Nepal, around the 6th to 5th century BCE. After seeing sickness, old age and death, he left the palace to seek the end of suffering. After his enlightenment he became known as the Buddha, the 'Awakened One'.",
                "His central teaching is the Four Noble Truths: life involves suffering (dukkha); suffering is caused by craving; suffering can end; and the way to end it is the Noble Eightfold Path, a guide to right understanding, conduct and mental discipline. The goal is nirvana, freedom from suffering and from rebirth. The earliest collection of scriptures is the Tripitaka (Pali Canon)."
              ],
              list: [
                "Theravada ('Teaching of the Elders') is the main tradition in Sri Lanka, Thailand, Myanmar, Cambodia and Laos. It holds up the arhat, a person who has attained nirvana.",
                "Mahayana ('Great Vehicle') is the main tradition in China, Korea, Japan and Vietnam. It holds up the bodhisattva, one who seeks enlightenment in order to help all beings."
              ]
            },
            {
              heading: "Confucianism and Taoism",
              body: [
                "Confucianism comes from the teachings of Confucius (551–479 BCE), a Chinese teacher. His sayings were collected by his followers in the Analects. It is chiefly a system of ethics for a harmonious society. Key ideas are ren (humaneness or kindness), li (proper conduct and ritual) and xiao (filial piety: respect and care for parents and elders). It stresses five relationships, such as parent and child or ruler and subject, each with mutual duties.",
                "Taoism (also spelled Daoism) is traditionally traced to the sage Laozi and the text called the Tao Te Ching. The Tao means 'the Way', the natural order of the universe. Taoism teaches living simply and in harmony with the Tao; wu wei, acting naturally without forcing things; and the balance of yin and yang, opposite forces that complete each other."
              ]
            },
            {
              heading: "Shinto",
              body: [
                "Shinto, 'the way of the kami', is the indigenous tradition of Japan. It has no single founder. Kami are sacred spirits or powers associated with nature, places and ancestors. Early myths are recorded in the Kojiki and the Nihon Shoki. Worship takes place at shrines, whose entrance is marked by a gate called a torii. Shinto emphasizes purity, so visitors rinse their hands and mouth before praying, and it celebrates seasonal festivals called matsuri."
              ]
            }
          ],
          examples: [
            {
              title: "Sorting key terms",
              problem: "Assign each term to its tradition: moksha, bodhisattva, filial piety, wu wei, kami.",
              steps: [
                "Moksha is release from the cycle of rebirth: Hinduism.",
                "A bodhisattva seeks enlightenment to help all beings: Mahayana Buddhism.",
                "Filial piety (xiao), respect for parents and elders: Confucianism.",
                "Wu wei, acting naturally without forcing: Taoism.",
                "Kami, sacred spirits honored at shrines: Shinto."
              ],
              answer: "Moksha: Hinduism; bodhisattva: Buddhism (Mahayana); filial piety: Confucianism; wu wei: Taoism; kami: Shinto."
            },
            {
              title: "Applying the Four Noble Truths",
              problem: "Rico is miserable because he keeps wanting the newest phone each time a model comes out. Explain his situation the way the Four Noble Truths would.",
              steps: [
                "First truth: there is suffering. Rico is unhappy and dissatisfied.",
                "Second truth: suffering has a cause, craving. His unhappiness comes from constant wanting.",
                "Third truth: suffering can end. If the craving is let go, the dissatisfaction eases.",
                "Fourth truth: there is a path. The Noble Eightfold Path trains understanding, conduct and the mind to reduce craving."
              ],
              answer: "Rico's suffering is traced to craving, and the remedy is to let go of craving by following the Eightfold Path."
            }
          ],
          terms: [
            ["karma", "the principle that actions bring consequences to the doer"],
            ["samsara", "the cycle of birth, death and rebirth"],
            ["nirvana", "in Buddhism, freedom from suffering and rebirth"],
            ["filial piety", "respect and care for parents and elders (xiao)"],
            ["Tao", "'the Way'; the natural order of the universe in Taoism"],
            ["kami", "sacred spirits or powers honored in Shinto"]
          ],
          points: [
            "Hinduism has no single founder; its oldest texts are the Vedas and its highest goal is moksha.",
            "Buddhism was founded by Siddhartha Gautama; its core teachings are the Four Noble Truths and the Eightfold Path.",
            "Theravada and Mahayana are the two major Buddhist traditions.",
            "Confucianism stresses ethical relationships, Taoism harmony with the Way, and Shinto reverence for the kami."
          ]
        }
      ],
      questions: [
        ["Which term means a person's overall picture of reality and of how to live?", "Worldview", "Ritual", "Animism", "Covenant", 0, "A worldview is one's overall picture of reality, held by everyone, religious or not."],
        ["What most clearly separates religion from spirituality?", "Religion is organized and shared by a community", "Religion is always older than any spirituality", "Religion never involves a search for meaning", "Religion is practiced only inside buildings", 0, "Religion is an organized, communal system; spirituality is a personal search that may be inside or outside religion."],
        ["A person says, 'We cannot know for certain whether God exists.' What is this position called?", "Agnosticism", "Atheism", "Monotheism", "Polytheism", 0, "Agnosticism holds that the existence of God cannot be known for certain."],
        ["Why are Judaism, Christianity and Islam called Abrahamic religions?", "All three honor the patriarch Abraham", "All three began in the Indian subcontinent", "All three share the idea of dharma", "All three were founded by Abraham", 0, "The three religions trace their roots to Abraham and began in West Asia."],
        ["What is the Torah?", "The five books of the law in the Hebrew Bible", "The four books on the life of Jesus", "The declaration of faith in Islam", "The oldest sacred texts of Hinduism", 1, "The Torah is the first and most important part of the Tanakh, the Jewish scriptures."],
        ["Which pillar of Islam is the pilgrimage to Mecca?", "Hajj", "Salat", "Zakat", "Sawm", 1, "Hajj is the pilgrimage to Mecca made at least once by those who are able."],
        ["Which Christian celebration commemorates the resurrection of Jesus?", "Easter", "Christmas", "Passover", "Ramadan", 1, "Easter celebrates the resurrection; Christmas celebrates the birth of Jesus."],
        ["A family lights candles and rests from work from Friday sunset to Saturday nightfall each week. Which observance is this?", "Shabbat in Judaism", "Sawm in Islam", "Eucharist in Christianity", "Diwali in Hinduism", 1, "Shabbat is the weekly Jewish day of rest from Friday sunset to Saturday nightfall."],
        ["In Hinduism, what is moksha?", "Release from the cycle of rebirth", "The duty and right way of living", "The inner self or soul of a person", "The worship offered in a temple", 2, "Moksha is liberation from samsara, the cycle of birth, death and rebirth."],
        ["According to the Four Noble Truths, what is the cause of suffering?", "Craving", "Karma", "Ritual", "Nature", 2, "The second Noble Truth teaches that suffering is caused by craving."],
        ["A teacher stresses that children should respect and care for their parents and elders, calling it the root of a good society. Which tradition does this idea of filial piety belong to?", "Confucianism", "Taoism", "Shinto", "Buddhism", 2, "Filial piety (xiao) is a central virtue in Confucianism."],
        ["A visitor in Japan walks through a torii gate and rinses her hands before praying. Which tradition's place of worship is she visiting?", "Shinto", "Hinduism", "Taoism", "Theravada Buddhism", 2, "A torii marks the entrance to a Shinto shrine, where purification comes before prayer."]
      ]
    },
    12: {
      course: "Trends, Networks and Critical Thinking; Community Engagement",
      lessons: [
        {
          title: "Trends, Critical Thinking and Global Networks",
          summary: "The 21st century changes quickly. This lesson teaches how to tell a trend from a fad, how to think about decisions strategically and intuitively, and how globalization links people into networks.",
          sections: [
            {
              heading: "Trends and fads",
              body: [
                "A trend is a general direction of change that lasts a long time, is followed by many people and affects many areas of life. Online shopping and cashless payment through e-wallets are trends. A fad is something that becomes very popular very quickly and fades just as fast, such as a dance challenge that everyone posts for a month.",
                "To judge whether something is a trend, examine its elements."
              ],
              list: [
                "Number of participants: many people in many places take part.",
                "Pattern of behavior: the behavior is repeated and can be observed.",
                "Duration: it continues for a long period, often years.",
                "Cause: there is a real need or driving force behind it, such as new technology.",
                "Consequence: it has lasting effects on how people live, work or do business."
              ]
            },
            {
              heading: "Strategic analysis and intuitive thinking",
              body: [
                "Critical thinking means judging information carefully before accepting or acting on it. Two ways of thinking help in decisions.",
                "Strategic analysis is slow, systematic and step by step. It gathers data, compares options and looks at long-term effects. One common tool is SWOT analysis: listing Strengths and Weaknesses (inside factors) and Opportunities and Threats (outside factors).",
                "Intuitive thinking is quick and based on feeling, experience and instinct, without step-by-step reasoning. It is useful when time is short or when a person has deep experience, but it can be wrong when the situation is unfamiliar. Good decision-makers use both: intuition to sense, analysis to check."
              ]
            },
            {
              heading: "Globalization and networks",
              body: [
                "Globalization is the growing interconnection of countries through trade, travel, migration, media and technology. Goods, money, people and ideas now cross borders easily. A phone may be designed in one country, assembled in another and sold in a third.",
                "A network is a set of points, called nodes, joined by connections, called links. In a global network the nodes may be people, companies or countries, and the links may be trade, communication or family ties. Overseas Filipino workers show both ideas: labor moves across borders, and families are linked by video calls and remittances, the money sent home.",
                "Globalization brings benefits such as wider markets, jobs and cultural exchange. It also brings concerns: local producers face stronger competition, problems such as disease or financial crisis spread faster, and families may be separated by work abroad."
              ]
            }
          ],
          examples: [
            {
              title: "Trend or fad?",
              problem: "Classify: (a) Over the past several years, more and more sari-sari stores and tricycle drivers across the country accept e-wallet payments. (b) A milk-tea flavor is sold out everywhere for two months, then shops stop offering it.",
              steps: [
                "Test (a) against the elements: many participants nationwide, a repeated pattern, a duration of years, a clear cause (smartphones and convenience) and lasting consequences for business. It passes.",
                "Test (b): many participants, but it lasted only two months and left no lasting effect."
              ],
              answer: "(a) is a trend; (b) is a fad."
            },
            {
              title: "A SWOT for a small business",
              problem: "Aling Nena plans to sell her kakanin online. Sort these into SWOT: her puto recipe is well loved; she does not know how to use delivery apps; many office workers nearby order snacks online; two big bakeries already sell online.",
              steps: [
                "Inside and helpful: the well-loved recipe is a Strength.",
                "Inside and harmful: not knowing delivery apps is a Weakness.",
                "Outside and helpful: nearby workers who order online are an Opportunity.",
                "Outside and harmful: competing bakeries are a Threat."
              ],
              answer: "Strength: recipe; Weakness: no app skills; Opportunity: online-ordering workers; Threat: big bakeries. She can then plan, for example by learning the app to turn the weakness around."
            }
          ],
          terms: [
            ["trend", "a long-lasting, widely followed direction of change"],
            ["fad", "a short-lived craze that rises and fades quickly"],
            ["strategic analysis", "systematic, step-by-step study of options using data"],
            ["intuitive thinking", "quick judgment based on feeling and experience"],
            ["globalization", "the growing interconnection of countries and peoples"],
            ["network", "a set of nodes joined by links"]
          ],
          points: [
            "A trend lasts long and has lasting consequences; a fad is intense but brief.",
            "Strategic analysis is slow and data-based; intuitive thinking is fast and experience-based.",
            "In SWOT, strengths and weaknesses are internal; opportunities and threats are external.",
            "Globalization connects the world through networks of trade, people and information, with both benefits and risks."
          ]
        },
        {
          title: "Democracy, ICT, Networks and the Planet",
          summary: "This lesson looks at trends shaping public life: how citizens take part in democracy, how information technology and networks connect minds and people, and how climate change calls for shared action.",
          sections: [
            {
              heading: "Democratic interventions",
              body: [
                "Democracy is a system of government in which power comes from the people. In a representative democracy, citizens elect officials to decide for them. In a participatory democracy, citizens also take a direct part in decisions that affect them.",
                "Democratic interventions are actions and arrangements that widen people's participation and make government more accountable. Examples include voting in free elections, attending the barangay assembly, taking part in public consultations, joining civil society organizations, and youth participation through the Sangguniang Kabataan. Problems that weaken democracy include vote buying, corruption, unequal access to information and low participation."
              ]
            },
            {
              heading: "ICT and social networks",
              body: [
                "Information and communication technology (ICT) covers the tools used to create, store and share information: computers, mobile phones, the internet and social media. ICT lets people keep relationships across distance, organize groups quickly, access government services and voice opinions.",
                "It also brings risks. Disinformation is false information spread on purpose to deceive; misinformation is false information shared without intent to deceive. Other risks are cyberbullying, loss of privacy and the digital divide, the gap between those who have access to ICT and those who do not. A critical thinker checks the source, the date and the evidence, and compares with other reliable sources before sharing."
              ]
            },
            {
              heading: "Neural and social networks",
              body: [
                "The human brain is itself a network. It contains billions of nerve cells called neurons, which pass signals to one another across connections called synapses. Learning strengthens the connections that are used often. This is why practice improves a skill.",
                "A social network is similar in shape: people are the nodes and relationships are the links. Information, habits and help travel along these links. Artificial neural networks, used in artificial intelligence, are computer systems inspired by the way neurons connect."
              ]
            },
            {
              heading: "Planetary networks and climate change",
              body: [
                "The Earth's air, water, land and living things form connected systems, so an action in one place can affect another. Climate change is the long-term change in the Earth's temperature and weather patterns. Its main present cause is the increase of greenhouse gases, such as carbon dioxide and methane, from burning fossil fuels (coal, oil and gas), cutting forests and other human activities. These gases trap heat in the atmosphere.",
                "Effects include stronger typhoons, rising sea levels, droughts and floods, which matter greatly to an island country like the Philippines. Responses are of two kinds. Mitigation reduces the cause, for example by saving energy, using renewable sources and planting trees. Adaptation prepares for the effects, for example by building flood defenses and planting drought-resistant crops."
              ]
            }
          ],
          examples: [
            {
              title: "Checking a viral post",
              problem: "A post in your class group chat says, 'Classes nationwide are suspended for one month starting tomorrow!' It has no source. Apply critical thinking before sharing.",
              steps: [
                "Check the source: none is given. An official announcement would come from the Department of Education or the local government.",
                "Check official channels: look at their verified pages or ask your adviser.",
                "Check the date and wording: 'nationwide' and 'one month' are extreme claims that would be widely reported by news outlets.",
                "Decide: without confirmation, do not forward it. Tell the group it is unverified."
              ],
              answer: "Do not share until an official source confirms it; passing it on could spread misinformation."
            },
            {
              title: "Mitigation or adaptation?",
              problem: "A coastal barangay does four things: (a) plants mangroves to shield homes from storm surges; (b) switches its street lamps to solar power; (c) raises the floor of the evacuation center; (d) starts a bike-to-school program to cut vehicle use. Classify each.",
              steps: [
                "Ask of each: does it reduce greenhouse gases (mitigation) or prepare for the effects (adaptation)?",
                "(a) Shielding homes prepares for stronger storms: adaptation. (Mangroves also absorb carbon dioxide, a mitigation bonus.)",
                "(b) Solar lamps avoid burning fossil fuels: mitigation.",
                "(c) A raised floor prepares for floods: adaptation.",
                "(d) Less vehicle use means fewer emissions: mitigation."
              ],
              answer: "(a) adaptation, (b) mitigation, (c) adaptation, (d) mitigation."
            }
          ],
          terms: [
            ["participatory democracy", "a democracy in which citizens take a direct part in decisions"],
            ["ICT", "information and communication technology"],
            ["disinformation", "false information spread on purpose to deceive"],
            ["neuron", "a nerve cell that passes signals in the brain's network"],
            ["greenhouse gas", "a gas, such as carbon dioxide, that traps heat in the atmosphere"],
            ["mitigation", "action that reduces the causes of climate change"]
          ],
          points: [
            "Democratic interventions widen citizen participation and make leaders accountable.",
            "ICT strengthens connection and participation but carries risks such as disinformation and the digital divide.",
            "Brains and societies are both networks: neurons linked by synapses, people linked by relationships.",
            "Mitigation reduces the causes of climate change; adaptation prepares for its effects."
          ]
        },
        {
          title: "Community Engagement, Solidarity and Citizenship",
          summary: "A community grows stronger when its members act together. This lesson explains what a community is, what community action, solidarity and citizenship mean, and the steps in carrying out a community project.",
          sections: [
            {
              heading: "Understanding community",
              body: [
                "A community is a group of people who share something in common and interact with one another. What they share may be a place, an interest or an identity."
              ],
              list: [
                "Geographic community: people living in the same area, such as a barangay or sitio.",
                "Community of interest or identity: people joined by a shared concern, occupation, faith or culture, such as a fisherfolk association.",
                "Virtual community: people who interact mainly online.",
                "Communities are also described as urban (city) or rural (countryside), each with different needs and resources.",
                "Every community has structures: leaders and power relations (political), livelihoods (economic), and customs and beliefs (cultural)."
              ]
            },
            {
              heading: "Community action, solidarity and citizenship",
              list: [
                "Community action: collective effort by people to address their shared problems and improve their conditions.",
                "Community engagement: working together with a community, as partners and not as outsiders who simply give, on matters that affect its well-being.",
                "Solidarity: unity and mutual support among people, especially standing with those who are disadvantaged. The Filipino spirit of bayanihan is a familiar form of it.",
                "Citizenship: membership in a nation or community, with both rights (such as education and the vote) and duties (such as obeying the law and caring for the common good). Active citizenship means taking part, not just watching."
              ]
            },
            {
              heading: "Steps in a community project",
              body: ["A project done with the community, not just for it, follows a cycle."],
              list: [
                "1. Community profiling and needs assessment: get to know the community. Gather data through observation, interviews and surveys, and identify needs and existing resources together with the residents.",
                "2. Planning: choose a priority problem, set objectives, list activities, assign persons responsible, prepare a budget and timeline. Objectives should be SMART: Specific, Measurable, Attainable, Relevant and Time-bound.",
                "3. Implementation: carry out the plan, with community members taking part in the work.",
                "4. Monitoring and evaluation: monitoring is checking progress while the project is running; evaluation is judging at the end whether the objectives were met and what can be improved."
              ]
            },
            {
              heading: "Why participation matters",
              body: [
                "Projects designed without the residents often fail because they miss the real need or are not maintained after the organizers leave. When people take part in deciding and doing, they own the project and are more likely to continue it. This lasting quality is called sustainability."
              ]
            }
          ],
          examples: [
            {
              title: "Ordering the steps",
              problem: "A HUMSS class did these: (A) held a Saturday clean-up and set up segregated bins with residents; (B) interviewed households and found that uncollected garbage was the top concern; (C) counted after two months how many households were segregating waste; (D) met with barangay officials and residents to set objectives, tasks and a budget. Put them in the correct order and name each step.",
              steps: [
                "First comes knowing the community: (B) is community profiling and needs assessment.",
                "Next is deciding what to do: (D) is planning.",
                "Then the work itself: (A) is implementation.",
                "Finally checking results: (C) is monitoring and evaluation."
              ],
              answer: "B (needs assessment), D (planning), A (implementation), C (monitoring and evaluation)."
            },
            {
              title: "Making an objective SMART",
              problem: "Improve this objective: 'To help the barangay with reading.'",
              steps: [
                "Specific: who and what? Grade 1 to 3 pupils of the barangay who struggle with reading.",
                "Measurable: how many and how much? 20 pupils, each attending at least 8 tutorial sessions.",
                "Attainable and Relevant: the class has 25 volunteers, and reading difficulty was a need named by parents.",
                "Time-bound: by when? Within two months, every Saturday morning."
              ],
              answer: "SMART version: 'To hold Saturday reading tutorials for 20 Grade 1–3 pupils of the barangay, at least 8 sessions each, within two months.'"
            }
          ],
          terms: [
            ["community", "a group of people who share something in common and interact"],
            ["community action", "collective effort to address shared problems"],
            ["solidarity", "unity and mutual support among people"],
            ["citizenship", "membership in a nation or community, with rights and duties"],
            ["needs assessment", "the process of identifying a community's needs and resources"],
            ["sustainability", "the ability of a project to continue over the long term"]
          ],
          points: [
            "A community may be based on place, on interest or identity, or online.",
            "Solidarity is standing together in mutual support; citizenship carries both rights and duties.",
            "Project steps: needs assessment, planning, implementation, monitoring and evaluation.",
            "Projects last when the community takes part in deciding and doing."
          ]
        }
      ],
      questions: [
        ["Which feature best distinguishes a trend from a fad?", "It lasts long and has lasting effects", "It becomes popular almost overnight", "It is followed mainly by teenagers", "It always begins on social media", 0, "A trend continues over a long period and changes how people live; a fad fades quickly."],
        ["An experienced fisher looks at the sky and at once decides not to sail, without checking any data. What kind of thinking is this?", "Intuitive thinking", "Strategic analysis", "SWOT analysis", "Network analysis", 0, "Intuitive thinking is a quick judgment based on experience and instinct."],
        ["In a SWOT analysis of a school canteen, a new food stall opening just outside the gate is classified as what?", "A threat", "A weakness", "A strength", "An opportunity", 0, "A competitor is an outside factor that can harm the canteen, so it is a threat."],
        ["In a network, what are the connections between nodes called?", "Links", "Trends", "Fads", "Remittances", 0, "A network is made of nodes joined by links."],
        ["Residents attend a barangay assembly to discuss and vote on how a fund should be used. This is an example of what?", "Participatory democracy", "The digital divide", "Intuitive thinking", "Climate adaptation", 1, "In participatory democracy, citizens take a direct part in decisions that affect them."],
        ["What is the difference between disinformation and misinformation?", "Disinformation is spread on purpose to deceive", "Disinformation is always about the weather", "Disinformation is shared only by mistake", "Disinformation is found only in newspapers", 1, "Both are false, but disinformation is deliberate while misinformation is shared without intent to deceive."],
        ["What are the connections between neurons in the brain called?", "Synapses", "Nodes", "Remittances", "Emissions", 1, "Neurons pass signals to each other across synapses."],
        ["A city replaces diesel buses with electric buses charged by solar power. What kind of climate response is this?", "Mitigation", "Adaptation", "Evaluation", "Profiling", 1, "Mitigation reduces greenhouse gas emissions, the cause of climate change."],
        ["Which is the first step in a community project?", "Community profiling and needs assessment", "Implementation of the activities", "Monitoring and evaluation", "Preparing the final report", 2, "Organizers must first know the community and its needs before planning."],
        ["Neighbors pool money and labor to rebuild the house of a family that lost everything in a fire. Which concept does this best show?", "Solidarity", "Virtual community", "Representative democracy", "Strategic analysis", 2, "Solidarity is unity and mutual support, as in the Filipino spirit of bayanihan."],
        ["Which objective is SMART?", "Plant 100 mangrove seedlings along the shore by June 30", "Make the whole barangay a better place", "Help the environment as much as we can", "Do some activities for the youth soon", 2, "It is specific, measurable and time-bound; the others are vague."],
        ["Why should residents take part in planning and carrying out a community project?", "They will own the project and help sustain it", "They can be blamed if the project fails", "The organizers can then leave much earlier", "The project then needs no evaluation", 2, "Participation builds ownership, which makes the project more likely to last."]
      ]
    }
  }
});
