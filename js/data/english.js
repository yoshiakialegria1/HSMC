registerSubject({
  id: "english", name: "English", icon: "📖", desc: "Grammar, literature, reading and writing",
  grades: {
    7: {
      course: "English 7: Language Foundations and Philippine Literature",
      lessons: [
        {
          title: "Parts of Speech, Subject-Verb Agreement and Sentence Structure",
          summary: "Every sentence is built from words that do different jobs. Knowing these jobs, and how subjects and verbs must match, lets you write sentences that are correct and clear.",
          sections: [
            { heading: "The eight parts of speech",
              body: ["A part of speech is the job a word does in a sentence. English has eight of them. The same word can change jobs: in ‘I water the plants’, water is a verb, but in ‘The water is cold’, it is a noun. Always look at how the word is used."],
              list: [
                "Noun: names a person, place, thing or idea (vendor, Cebu, jeepney, honesty).",
                "Pronoun: takes the place of a noun (she, they, it, ours).",
                "Verb: shows an action or a state of being (run, cook, is, seem).",
                "Adjective: describes a noun or pronoun (fresh fish, three pesos).",
                "Adverb: describes a verb, an adjective or another adverb; it often tells how, when or where (quickly, yesterday, here, very).",
                "Preposition: shows the relationship of a noun to another word (in, on, under, beside).",
                "Conjunction: joins words or groups of words (and, but, or, because).",
                "Interjection: expresses sudden feeling (Wow! Ouch!)."
              ] },
            { heading: "Subject-verb agreement",
              body: ["The subject is who or what the sentence is about. The verb must agree with it in number: a singular subject (one) takes a singular verb, and a plural subject (more than one) takes a plural verb. In the present tense, singular verbs usually end in -s: ‘The dog barks’ but ‘The dogs bark’."],
              list: [
                "Ignore words between the subject and the verb: ‘The box of mangoes is heavy.’ The subject is box, not mangoes.",
                "Subjects joined by and are plural: ‘Ana and Ben are cousins.’",
                "With or and nor, the verb agrees with the nearer subject: ‘Either the teacher or the students are bringing snacks.’",
                "Each, every, everyone, anyone, nobody and somebody are singular: ‘Everyone has a ticket.’"
              ] },
            { heading: "Sentence structure",
              body: ["A clause is a group of words with a subject and a verb. An independent clause can stand alone as a sentence. A dependent clause cannot stand alone because it begins with a word such as because, when, if or although."],
              list: [
                "Simple sentence: one independent clause. ‘Liza cooked adobo.’",
                "Compound sentence: two independent clauses joined by and, but, or, so. ‘Liza cooked adobo, and her brother washed the dishes.’",
                "Complex sentence: one independent clause plus at least one dependent clause. ‘Liza cooked adobo because her lola was visiting.’"
              ] }
          ],
          examples: [
            { title: "Choosing the correct verb", problem: "Choose the verb: ‘The price of the vegetables (is, are) high this week.’",
              steps: ["Find the subject by asking what is high. The answer is the price.", "The phrase ‘of the vegetables’ only describes price, so ignore it.", "Price is singular, so it needs a singular verb."],
              answer: "The price of the vegetables is high this week." },
            { title: "Naming the sentence structure", problem: "What kind of sentence is this? ‘When the rain stopped, we walked to the plaza.’",
              steps: ["Look for clauses. ‘When the rain stopped’ has a subject (rain) and a verb (stopped), but it cannot stand alone because of when. It is dependent.", "‘We walked to the plaza’ can stand alone. It is independent.", "One independent clause plus one dependent clause makes a complex sentence."],
              answer: "It is a complex sentence." }
          ],
          terms: [
            ["part of speech", "the job a word does in a sentence, such as noun or verb"],
            ["subject", "the person or thing the sentence is about"],
            ["agreement", "the matching of subject and verb in number"],
            ["clause", "a group of words that has a subject and a verb"],
            ["independent clause", "a clause that can stand alone as a sentence"],
            ["dependent clause", "a clause that cannot stand alone as a sentence"]
          ],
          points: [
            "Identify a word's part of speech by its job in the sentence, not by its spelling.",
            "Singular subjects take singular verbs; plural subjects take plural verbs.",
            "Do not be fooled by words that come between the subject and the verb.",
            "Simple, compound and complex sentences differ in the number and kind of clauses they contain."
          ]
        },
        {
          title: "Reading Philippine Folk Literature",
          summary: "Long before books were printed, Filipinos passed on stories and sayings by word of mouth. Learning the kinds of folk literature, and how to find the main idea and theme, helps you understand what our ancestors valued.",
          sections: [
            { heading: "What is folk literature?",
              body: ["Folk literature is the body of stories, poems and sayings that a community hands down from one generation to the next, mostly by speaking rather than writing. This passing on by word of mouth is called oral tradition. Because the stories were retold many times, they usually have no known author, and one story may have several versions."] },
            { heading: "Kinds of Philippine folk literature",
              body: ["Each kind has its own purpose."],
              list: [
                "Myth: a story about gods, goddesses and the beginning of the world or of people. In one Filipino creation myth, the first man and woman, Malakas and Maganda, come out of a split bamboo.",
                "Legend (alamat): a story that explains how a place, plant, animal or thing came to be or got its name, such as the legend of the pineapple.",
                "Folktale (kuwentong-bayan): a story about ordinary people and their adventures, told mainly to entertain and to teach.",
                "Fable: a short story, usually with animals that talk and act like people, that teaches a moral. ‘The Monkey and the Turtle’ is a well-known example.",
                "Epic: a very long narrative poem about the brave deeds of a hero, such as Biag ni Lam-ang of the Ilocanos.",
                "Proverb (salawikain): a short, wise saying that gives advice about life.",
                "Riddle (bugtong): a puzzling description that the listener must guess."
              ] },
            { heading: "Main idea and theme",
              body: ["The main idea is what a text is mostly about. You can usually state it in one sentence by asking, ‘Who or what is this about, and what happens?’ The theme is the message about life that the reader can learn from the text. The main idea belongs to one story; the theme can apply to anyone.",
                "For example, the main idea of a fable may be ‘A slow turtle wins a race against a proud rabbit.’ Its theme is ‘Steady effort beats overconfidence.’ A theme that is stated directly as a lesson is called a moral."] }
          ],
          examples: [
            { title: "Identifying the kind of story", problem: "A story tells of a lazy girl who always said she could not find things. Her tired mother wished she had many eyes. The girl vanished, and a fruit with many ‘eyes’ grew in the yard. What kind of folk literature is this?",
              steps: ["Ask what the story does. It explains where a fruit, the pineapple, came from.", "A story that explains the origin of a plant, place or thing is a legend.", "It is not a fable because the characters are people, not talking animals."],
              answer: "It is a legend (alamat)." },
            { title: "Explaining a proverb", problem: "What does this proverb mean? ‘Kung ano ang itinanim, siya ring aanihin’ (What you plant is what you will harvest).",
              steps: ["Read the literal meaning: a farmer who plants rice harvests rice, not corn.", "Think of what planting and harvesting stand for: our actions and their results.", "State the advice: good actions bring good results, and bad actions bring bad ones."],
              answer: "Our actions have matching consequences, so we should act well." }
          ],
          terms: [
            ["oral tradition", "the passing on of stories and sayings by word of mouth"],
            ["legend", "a story that explains the origin of a place or thing"],
            ["epic", "a long narrative poem about a hero's great deeds"],
            ["proverb", "a short, wise saying that gives advice"],
            ["main idea", "what a text is mostly about"],
            ["theme", "the message about life in a text"]
          ],
          points: [
            "Folk literature was handed down by word of mouth and usually has no known author.",
            "Myths deal with gods and creation; legends explain origins of places and things; fables teach morals through animals.",
            "The main idea tells what the text is about; the theme tells what it teaches about life.",
            "Proverbs use simple pictures from daily life to give advice."
          ]
        },
        {
          title: "Writing a Good Paragraph",
          summary: "A paragraph is the basic building block of all writing. If you can write one clear, well-organized paragraph, you can write letters, reports and essays.",
          sections: [
            { heading: "What is a paragraph?",
              body: ["A paragraph is a group of sentences that develops one main idea. The first line is usually indented or separated from the paragraph before it. A good paragraph has three parts, just like a sandwich: the top bread, the filling and the bottom bread."],
              list: [
                "Topic sentence: states the main idea of the paragraph. It is often the first sentence.",
                "Supporting details: sentences that explain or prove the topic sentence with facts, examples, reasons or descriptions.",
                "Concluding sentence: closes the paragraph by restating the main idea in different words or giving a final thought."
              ] },
            { heading: "Unity and coherence",
              body: ["A paragraph has unity when every sentence is about the main idea. A sentence that talks about something else is called an irrelevant sentence and should be removed.",
                "A paragraph has coherence when its sentences are arranged in a logical order and are smoothly connected, so the reader can follow from one sentence to the next without getting lost."] },
            { heading: "Transitions",
              body: ["Transitions, also called transitional devices or signal words, are words and phrases that connect ideas. Choose a transition that matches the relationship between your sentences."],
              list: [
                "To add an idea: also, in addition, moreover.",
                "To show order or time: first, next, then, finally.",
                "To give an example: for example, for instance.",
                "To show contrast: however, but, on the other hand.",
                "To show result: so, therefore, as a result."
              ] },
            { heading: "Steps in writing a paragraph",
              body: ["Follow a simple process each time you write."],
              list: [
                "Choose one topic and decide what you want to say about it.",
                "Write a topic sentence that states this idea clearly.",
                "List three or more details that support it, and put them in order.",
                "Write the sentences, joining them with transitions.",
                "End with a concluding sentence, then reread and correct your work."
              ] }
          ],
          examples: [
            { title: "Finding the sentence that breaks unity", problem: "Which sentence does not belong? (1) The palengke is the busiest place in our town every Sunday. (2) Vendors shout their prices from dawn. (3) Buyers crowd the fish and vegetable stalls. (4) My cousin lives in Davao. (5) By noon, most of the goods are sold.",
              steps: ["Find the topic sentence. Sentence 1 says the palengke is busy on Sundays.", "Check each sentence against it. Sentences 2, 3 and 5 all show how busy the market is.", "Sentence 4 is about a cousin in Davao, which has nothing to do with the market."],
              answer: "Sentence 4 is irrelevant and should be removed." },
            { title: "Choosing a transition", problem: "Fill in the blank: ‘Carlo studied for two weeks. ____, he passed the test easily.’",
              steps: ["Ask how the two sentences are related. Studying caused him to pass.", "The second sentence is a result of the first.", "Pick a result transition such as ‘As a result’ or ‘Therefore’."],
              answer: "As a result, he passed the test easily." }
          ],
          terms: [
            ["paragraph", "a group of sentences about one main idea"],
            ["topic sentence", "the sentence that states the main idea of a paragraph"],
            ["supporting details", "facts, examples or reasons that explain the topic sentence"],
            ["unity", "the quality of having all sentences about one idea"],
            ["coherence", "the logical order and smooth connection of sentences"],
            ["transition", "a word or phrase that links ideas"]
          ],
          points: [
            "One paragraph develops one main idea only.",
            "A paragraph has a topic sentence, supporting details and a concluding sentence.",
            "Remove any sentence that does not support the topic sentence.",
            "Use transitions that match the relationship between ideas."
          ]
        }
      ],
      questions: [
        ["In the sentence ‘The vendor quickly wrapped the fresh fish’, which word is an adverb?", "quickly", "vendor", "fresh", "wrapped", 0, "Quickly tells how the vendor wrapped the fish, so it describes the verb. A word that describes a verb is an adverb."],
        ["Which sentence shows correct subject-verb agreement?", "The box of mangoes is on the table.", "The box of mangoes are on the table.", "The boxes of mangoes is on the table.", "The box of mangoes were on the table.", 0, "The subject is box, which is singular, so it takes the singular verb is. The phrase ‘of mangoes’ does not change the number of the subject."],
        ["Choose the correct verb: ‘Each of the students ____ a notebook.’", "has", "have", "are having", "were having", 0, "Each is always singular, so it takes the singular verb has, even when a plural noun such as students comes after it."],
        ["What kind of sentence is ‘Liza cooked adobo, and her brother washed the dishes’?", "Compound sentence", "Simple sentence", "Complex sentence", "Dependent clause", 0, "It has two independent clauses joined by the conjunction and, which makes it a compound sentence."],
        ["A story explains how a mountain in a certain province got its name. What kind of folk literature is it?", "Legend", "Fable", "Riddle", "Proverb", 1, "A legend, or alamat, explains how a place, plant or thing came to be or got its name."],
        ["Which kind of folk literature is a very long narrative poem about the brave deeds of a hero?", "Epic", "Legend", "Fable", "Riddle", 1, "An epic, such as Biag ni Lam-ang, is a long narrative poem that tells of a hero's great deeds."],
        ["A fable tells of a slow turtle that wins a race against a proud rabbit. Which statement is its theme?", "Steady effort beats overconfidence.", "A turtle and a rabbit have a race.", "The rabbit sleeps under a tree.", "Turtles walk slower than rabbits.", 1, "A theme is a message about life that applies to anyone. The other options only retell events or facts from the story."],
        ["Why does folk literature usually have no known author?", "It was passed on by word of mouth over many generations.", "Its writers chose to hide their names from readers.", "It was copied from old books printed in other countries.", "Its authors' names were removed by later publishers.", 1, "Folk literature comes from oral tradition. Stories were retold by many people over a long time, so no single author is known."],
        ["Which part of a paragraph states its main idea?", "Topic sentence", "Supporting detail", "Transition word", "Concluding sentence", 2, "The topic sentence tells the reader what the whole paragraph is about. It is often the first sentence."],
        ["A paragraph is about the benefits of planting trees. Which sentence would break its unity?", "My favorite basketball team won last night.", "Trees give shade on hot afternoons.", "Tree roots help hold the soil in place.", "Trees provide homes for many birds.", 2, "Unity means every sentence supports the main idea. A sentence about a basketball team has nothing to do with planting trees."],
        ["Which transition best fills the blank? ‘Mia wanted to buy the bag. ____, she did not have enough money.’", "However", "Therefore", "For example", "In addition", 2, "The second sentence contrasts with the first, so a contrast transition such as however is needed."],
        ["A paragraph has coherence when its sentences are", "arranged logically and connected smoothly.", "all very short and easy to spell.", "written with many difficult words.", "each about a different main idea.", 2, "Coherence means the sentences follow a logical order and are linked so the reader can move easily from one to the next."]
      ]
    },
    8: {
      course: "English 8: Afro-Asian Literature and Communication Skills",
      lessons: [
        {
          title: "Verb Tenses, Modals, Conditionals and Cohesive Devices",
          summary: "Verbs tell when something happens and how sure, possible or necessary it is. This lesson shows how to choose the right tense, modal and conditional form, and how to link sentences smoothly.",
          sections: [
            { heading: "Verb tenses",
              body: ["Tense is the form of a verb that shows time. The simple tenses place an action in the past, present or future. The perfect tenses use have, has or had plus the past participle to connect one time to another."],
              list: [
                "Simple present: habits and facts. ‘She walks to school every day.’",
                "Simple past: an action finished in the past. ‘She walked to school yesterday.’",
                "Simple future: an action still to come. ‘She will walk to school tomorrow.’",
                "Present perfect: an action that started in the past and still matters now. ‘She has lived in Iloilo since 2020.’",
                "Past perfect: an action finished before another past action. ‘The bus had left when we arrived.’",
                "Progressive forms (be + -ing): an action in progress. ‘She is walking now.’"
              ] },
            { heading: "Modals",
              body: ["A modal is a helping verb that adds a meaning such as ability, permission or obligation to the main verb. A modal is always followed by the base form of the verb: ‘She can swim’, never ‘She can swims’."],
              list: [
                "Ability: can, could. ‘I can drive.’",
                "Permission: may, can. ‘You may sit down.’",
                "Possibility: may, might, could. ‘It might rain later.’",
                "Obligation or necessity: must, have to. ‘Students must wear their ID.’",
                "Advice: should, ought to. ‘You should rest.’"
              ] },
            { heading: "Conditionals",
              body: ["A conditional sentence has an if-clause (the condition) and a main clause (the result)."],
              list: [
                "Zero conditional, for facts that are always true: if + present, present. ‘If you heat ice, it melts.’",
                "First conditional, for real possibilities in the future: if + present, will + base verb. ‘If it rains, we will stay home.’",
                "Second conditional, for unreal or imagined situations now: if + past, would + base verb. ‘If I had wings, I would fly.’",
                "Third conditional, for unreal past situations: if + had + past participle, would have + past participle. ‘If she had studied, she would have passed.’"
              ] },
            { heading: "Cohesive devices",
              body: ["Cohesive devices are words that tie sentences together so a text reads as one whole. They include connectors (and, however, because, therefore), pronouns that point back to earlier nouns, and repeated key words. Use however or but for contrast, because for reason, and therefore for result."] }
          ],
          examples: [
            { title: "Choosing a tense", problem: "Complete the sentence: ‘By the time we reached the terminal, the last jeepney (leave).’",
              steps: ["There are two past actions: reaching the terminal and the jeepney leaving.", "The jeepney left first, before we reached the terminal.", "The earlier of two past actions takes the past perfect: had + past participle."],
              answer: "By the time we reached the terminal, the last jeepney had left." },
            { title: "Building a second conditional", problem: "Complete the sentence about an imagined situation: ‘If I (be) the barangay captain, I (plant) more trees.’",
              steps: ["The speaker is not the barangay captain, so the situation is unreal in the present.", "Unreal present situations use the second conditional: if + past, would + base verb.", "In formal English, the past form of be in this if-clause is were for all subjects."],
              answer: "If I were the barangay captain, I would plant more trees." }
          ],
          terms: [
            ["tense", "the form of a verb that shows time"],
            ["past participle", "the verb form used after have, has or had, such as eaten or walked"],
            ["modal", "a helping verb that shows ability, permission, possibility or obligation"],
            ["conditional", "a sentence that states a condition and its result"],
            ["cohesive device", "a word or phrase that links sentences and ideas"]
          ],
          points: [
            "Use the past perfect for the earlier of two past actions.",
            "A modal is always followed by the base form of the verb.",
            "The second conditional (if + past, would + base verb) is for unreal present situations.",
            "Choose connectors that match the relationship: contrast, reason, addition or result."
          ]
        },
        {
          title: "Figurative Language, Afro-Asian Texts, and Bias and Propaganda",
          summary: "Writers from Africa and Asia use rich images to share their cultures. This lesson teaches you to understand figures of speech, to recognize some Afro-Asian literary forms, and to detect bias and propaganda in what you read and watch.",
          sections: [
            { heading: "Figurative language",
              body: ["Literal language means exactly what it says. Figurative language uses words in a special way to create a picture or feeling in the reader's mind. The common kinds are called figures of speech."],
              list: [
                "Simile: compares two unlike things using like or as. ‘Her voice is as sweet as honey.’",
                "Metaphor: compares two unlike things directly, without like or as. ‘The classroom was a zoo.’",
                "Personification: gives human qualities to a thing or animal. ‘The wind whispered through the bamboo.’",
                "Hyperbole: an extreme exaggeration for effect. ‘I have told you a million times.’",
                "Onomatopoeia: a word that imitates a sound. ‘The bees buzzed.’",
                "Irony: saying the opposite of what is meant, or an outcome opposite to what is expected."
              ] },
            { heading: "Afro-Asian literature",
              body: ["Afro-Asian literature is the writing and oral tradition of the peoples of Africa and Asia. It reflects their beliefs, history and ways of life, many of which are close to our own as Asians.",
                "Some well-known forms are worth remembering. The haiku is a Japanese poem of three lines with 5, 7 and 5 syllables, usually about nature. The Thousand and One Nights, also called the Arabian Nights, is a collection of tales from the Middle East and nearby regions, held together by a frame story: a queen named Scheherazade tells the king a story every night. In many African communities, stories, proverbs and songs were kept alive by storytellers who performed them aloud. India gave the world two great epics, the Ramayana and the Mahabharata."] },
            { heading: "Bias and propaganda",
              body: ["Bias is an unfair leaning for or against a person, group or idea. A biased text shows only one side, uses emotionally loaded words, or leaves out important facts. Propaganda is information spread on purpose to make people think or act in a certain way. Advertisements and campaigns often use these propaganda techniques."],
              list: [
                "Bandwagon: says you should do it because everyone else does.",
                "Testimonial: uses a famous person to endorse a product or idea.",
                "Name-calling: attaches a negative label to an opponent instead of giving reasons.",
                "Glittering generalities: uses attractive but vague words such as ‘the best’ or ‘world-class’.",
                "Plain folks: presents the speaker as an ordinary person just like you.",
                "Card stacking: presents only the good points and hides the bad."
              ] }
          ],
          examples: [
            { title: "Naming the figure of speech", problem: "What figure of speech is used in ‘The sun smiled on the farmers as they planted rice’?",
              steps: ["Ask whether the sentence is literally true. The sun cannot smile.", "Smiling is something only people do, but here it is given to the sun.", "Giving a human action or quality to a non-human thing is personification."],
              answer: "Personification." },
            { title: "Spotting a propaganda technique", problem: "An advertisement says, ‘Nine out of ten families in your barangay already use Sparkle soap. Don't be left behind!’ What technique is this?",
              steps: ["Look at the reason the ad gives for buying. It does not describe the soap itself.", "It says that almost everyone already uses it and warns you not to be left out.", "Persuading people to join the crowd is the bandwagon technique."],
              answer: "Bandwagon." }
          ],
          terms: [
            ["figurative language", "words used in a non-literal way to create an image or effect"],
            ["simile", "a comparison that uses like or as"],
            ["metaphor", "a direct comparison without like or as"],
            ["haiku", "a Japanese poem with three lines of 5, 7 and 5 syllables"],
            ["bias", "an unfair leaning for or against something"],
            ["propaganda", "information spread to push people toward a belief or action"]
          ],
          points: [
            "A simile uses like or as; a metaphor does not.",
            "Personification gives human qualities to non-human things.",
            "A haiku has 17 syllables arranged 5-7-5 in three lines.",
            "A biased text shows only one side; check what facts have been left out.",
            "Propaganda techniques persuade through feelings and pressure, not through sound reasons."
          ]
        },
        {
          title: "Persuasive and Argumentative Writing",
          summary: "To persuade is to move a reader to agree with you or to act. This lesson shows how to state an opinion clearly and support it with reasons and evidence that a careful reader will accept.",
          sections: [
            { heading: "Fact and opinion",
              body: ["A fact is a statement that can be proven true or false, such as ‘Our school has 1,200 students.’ An opinion is a statement of belief or feeling that cannot be proven, such as ‘Our school is the friendliest in the city.’ Opinions often contain words like best, should, beautiful or believe. Good persuasive writing states an opinion and supports it with facts."] },
            { heading: "Parts of an argument",
              body: ["An argument in writing is not a quarrel. It is a set of statements that leads the reader to accept a position."],
              list: [
                "Claim: the writer's position on an issue. ‘Our school should have a reading hour every Friday.’",
                "Reasons: statements that explain why the claim should be accepted.",
                "Evidence: facts, statistics, examples or statements from experts that prove the reasons.",
                "Counterargument: the view of people who disagree with the claim.",
                "Rebuttal: the writer's reply that shows why the counterargument is weak."
              ] },
            { heading: "Organizing the essay",
              body: ["A persuasive or argumentative essay has three main parts."],
              list: [
                "Introduction: get the reader's attention, give background on the issue and state your claim.",
                "Body: give one reason in each paragraph and support it with evidence. Include a paragraph that states a counterargument and answers it.",
                "Conclusion: restate the claim in new words and end with a call to action, which tells the reader what to do."
              ] },
            { heading: "Persuasive language",
              body: ["Use a confident but respectful tone. Modals such as should and must show how strongly you feel. Connectors such as because, therefore and for this reason show your logic. Avoid insults and exaggeration, because readers stop trusting a writer who is unfair. Answering the other side politely actually makes your own position stronger."] }
          ],
          examples: [
            { title: "Telling a claim from evidence", problem: "Label each sentence as claim or evidence: (A) ‘Students should bring reusable water bottles.’ (B) ‘Our canteen throws away about 300 plastic bottles every day.’",
              steps: ["Sentence A uses should and states what the writer wants. It is a position that people can agree or disagree with.", "Sentence B gives a number that can be checked by counting. It is a fact.", "The fact in B supports the position in A."],
              answer: "A is the claim; B is evidence that supports it." },
            { title: "Writing a rebuttal", problem: "Claim: ‘The barangay should set a 10 p.m. curfew for minors.’ Counterargument: ‘Some students have evening classes.’ Write a rebuttal.",
              steps: ["Accept what is true in the counterargument: some students do go home late.", "Show that the problem can be solved without dropping the claim.", "Offer the solution: students with a school ID or class schedule can be exempted."],
              answer: "‘It is true that some students have evening classes; however, the ordinance can exempt those who show a school ID and class schedule.’" }
          ],
          terms: [
            ["claim", "the position a writer wants the reader to accept"],
            ["evidence", "facts, numbers or examples that support a reason"],
            ["counterargument", "the opposing view on an issue"],
            ["rebuttal", "the reply that answers the opposing view"],
            ["call to action", "a closing statement that tells readers what to do"]
          ],
          points: [
            "A fact can be proven; an opinion cannot.",
            "A strong argument has a clear claim, good reasons and solid evidence.",
            "Presenting and answering the counterargument makes your essay more convincing.",
            "Stay respectful; unfair language weakens your credibility."
          ]
        }
      ],
      questions: [
        ["Choose the correct verb form: ‘By the time we arrived, the program ____.’", "had already started", "has already started", "already starts", "will already start", 0, "The program started before we arrived. The earlier of two past actions takes the past perfect: had + past participle."],
        ["Which sentence uses a modal correctly?", "She can speak three languages.", "She can speaks three languages.", "She can speaking three languages.", "She cans speak three languages.", 0, "A modal is followed by the base form of the verb, and the modal itself never takes -s."],
        ["Complete the unreal situation: ‘If I ____ a million pesos, I would build a library for our barangay.’", "had", "have", "will have", "would have", 0, "The second conditional uses if + past tense in the if-clause and would + base verb in the main clause."],
        ["Which cohesive device best fills the blank? ‘The road was flooded. ____, the delivery truck arrived on time.’", "However", "Therefore", "Because", "For example", 0, "An on-time arrival is unexpected after a flooded road, so the sentences are in contrast. However signals contrast."],
        ["What figure of speech is used in ‘The moon smiled down on the rice fields’?", "Personification", "Simile", "Hyperbole", "Onomatopoeia", 1, "Smiling is a human action given to the moon. Giving human qualities to a non-human thing is personification."],
        ["How many syllables does a traditional haiku have in its three lines, in order?", "5, 7 and 5", "7, 5 and 7", "5, 5 and 7", "7, 7 and 5", 1, "A haiku is a Japanese poem of three lines with 5, 7 and 5 syllables, a total of 17."],
        ["An advertisement shows a famous basketball player saying, ‘I drink this milk every morning.’ Which propaganda technique is used?", "Testimonial", "Bandwagon", "Name-calling", "Plain folks", 1, "A testimonial uses a famous person to endorse a product so that the person's fans will trust it."],
        ["Which of these is a sign that a news article may be biased?", "It presents only one side of the issue.", "It names the sources of its information.", "It reports the date and place of the event.", "It quotes people from both sides.", 1, "Bias is an unfair leaning. A text that shows only one side and leaves out the other is likely to be biased."],
        ["Which statement is an opinion?", "Mangoes are the most delicious fruit.", "Mangoes grow on trees.", "Mangoes contain vitamin C.", "Mangoes are sold in the palengke.", 2, "‘Most delicious’ is a judgment of taste that cannot be proven. The other statements can be checked and proven."],
        ["In an argumentative essay, what is a rebuttal?", "The writer's reply to an opposing view", "The writer's main position on the issue", "The background information on the issue", "The opposing view held by other people", 2, "A rebuttal answers the counterargument and shows why it is weak or can be solved."],
        ["Which sentence is a claim that could begin a persuasive essay?", "Our school should start a vegetable garden.", "Our school was built in the year 1985.", "Our school has two buildings and a gym.", "Our school is located beside the plaza.", 2, "A claim is a position people can agree or disagree with. The other sentences are facts that need no argument."],
        ["Where does a call to action usually appear in a persuasive essay?", "In the conclusion", "In the title", "In the first body paragraph", "In the counterargument", 2, "The conclusion restates the claim and ends with a call to action that tells the reader what to do."]
      ]
    },
    9: {
      course: "English 9: Anglo-American Literature and Effective Expression",
      lessons: [
        {
          title: "Clauses, Punctuation, Voice and Reported Speech",
          summary: "Skilled writers control how their sentences are built. This lesson covers the kinds of clauses, the punctuation marks that join them, the active and passive voice, and how to report what someone said.",
          sections: [
            { heading: "Kinds of clauses",
              body: ["A clause has a subject and a verb. An independent clause expresses a complete thought. A dependent (subordinate) clause does not, and it works inside a sentence as a single part of speech."],
              list: [
                "Noun clause: acts as a noun. ‘I know that she is honest.’",
                "Adjective (relative) clause: describes a noun and begins with who, whom, whose, which or that. ‘The boy who won the contest is my neighbor.’",
                "Adverb clause: tells when, why, how or under what condition, and begins with a word like because, when, if or although. ‘We left because it was late.’"
              ] },
            { heading: "Punctuation that joins and separates",
              body: ["Joining two independent clauses with only a comma is an error called a comma splice. Use one of the correct patterns below."],
              list: [
                "Comma + coordinating conjunction (for, and, nor, but, or, yet, so): ‘The rain stopped, and the children ran outside.’",
                "Semicolon between two closely related independent clauses: ‘The rain stopped; the children ran outside.’",
                "Comma after a dependent clause that begins a sentence: ‘When the rain stopped, the children ran outside.’",
                "Colon after a complete sentence to introduce a list or explanation: ‘Bring three things: a pen, paper and your ID.’",
                "Apostrophe for possession and contractions: ‘Maria's bag’, ‘don't’."
              ] },
            { heading: "Active and passive voice",
              body: ["In the active voice, the subject does the action: ‘The committee approved the plan.’ In the passive voice, the subject receives the action: ‘The plan was approved by the committee.’ The passive is formed with a form of be + past participle, and it keeps the same tense as the active sentence. The active voice is usually clearer and more direct. Use the passive when the doer is unknown or unimportant: ‘My phone was stolen.’"] },
            { heading: "Direct and reported speech",
              body: ["Direct speech gives the speaker's exact words inside quotation marks. Reported (indirect) speech tells what was said without quotation marks. When the reporting verb is in the past, three things usually change."],
              list: [
                "Tense moves one step back: am/is → was, will → would, can → could, simple past → past perfect.",
                "Pronouns change to fit the new speaker: I → he or she, my → his or her.",
                "Time and place words change: now → then, today → that day, tomorrow → the next day, here → there."
              ] }
          ],
          examples: [
            { title: "Active to passive", problem: "Change to the passive voice: ‘The students cleaned the classroom.’",
              steps: ["Find the object of the active sentence: the classroom. It becomes the new subject.", "The verb cleaned is simple past, so use was + past participle: was cleaned.", "Put the original subject after by: by the students."],
              answer: "The classroom was cleaned by the students." },
            { title: "Direct to reported speech", problem: "Change to reported speech: Paolo said, ‘I will visit my lola tomorrow.’",
              steps: ["Remove the quotation marks and add that after said.", "Change the pronouns to fit: I → he, my → his.", "Move the tense back: will → would.", "Change the time word: tomorrow → the next day."],
              answer: "Paolo said that he would visit his lola the next day." }
          ],
          terms: [
            ["subordinate clause", "another name for a dependent clause"],
            ["comma splice", "the error of joining two sentences with only a comma"],
            ["active voice", "the form in which the subject does the action"],
            ["passive voice", "the form in which the subject receives the action"],
            ["reported speech", "telling what someone said without using the exact words"]
          ],
          points: [
            "Dependent clauses act as nouns, adjectives or adverbs.",
            "Never join two independent clauses with a comma alone; add a conjunction or use a semicolon.",
            "Passive voice = form of be + past participle, in the same tense as the active sentence.",
            "In reported speech after a past reporting verb, shift the tense back and adjust pronouns and time words."
          ]
        },
        {
          title: "Elements of Fiction, Poetry and Drama",
          summary: "Anglo-American literature comes from Britain and the United States. To enjoy and analyze it, you need the basic tools for reading its three main forms: fiction, poetry and drama.",
          sections: [
            { heading: "Elements of fiction",
              body: ["Fiction is a story from the writer's imagination, such as a short story or a novel."],
              list: [
                "Setting: the time and place of the story.",
                "Characters: the people in the story. The protagonist is the main character; the antagonist opposes the protagonist.",
                "Plot: the chain of events. It usually moves through exposition (introduction), rising action, climax (turning point of highest tension), falling action and resolution.",
                "Conflict: the struggle that drives the plot. It may be internal (within a character's mind) or external (against another person, society or nature).",
                "Point of view: who tells the story. First person uses I; third person uses he, she or they.",
                "Theme: the message about life."
              ] },
            { heading: "Elements of poetry",
              body: ["A poem is written in lines, which are grouped into stanzas. Rhyme is the repetition of end sounds, and the pattern of rhymes is the rhyme scheme, marked with letters such as abab. Meter is the regular pattern of stressed and unstressed syllables. Imagery is language that appeals to the five senses.",
                "A sonnet is a poem of 14 lines. The English or Shakespearean sonnet is written in iambic pentameter, which means each line has ten syllables arranged in five pairs, with the stress on the second syllable of each pair. It has three quatrains (four-line stanzas) and a final couplet (two rhyming lines), with the rhyme scheme abab cdcd efef gg. The couplet usually sums up the poem or gives it a twist."] },
            { heading: "Elements and conventions of drama",
              body: ["Drama is a story written to be performed by actors on a stage. The written text is called a script. It is divided into acts and scenes and is made up of dialogue (the characters' spoken words) and stage directions (instructions for the actors). The plays of William Shakespeare, the most famous English dramatist, are divided into five acts. A tragedy such as Romeo and Juliet ends in the downfall or death of the main characters; a comedy ends happily. Shakespearean drama uses special kinds of speech."],
              list: [
                "Soliloquy: a speech in which a character, alone on stage, speaks his or her thoughts aloud.",
                "Aside: a short remark spoken to the audience that the other characters are supposed not to hear.",
                "Monologue: a long speech by one character addressed to other characters."
              ] }
          ],
          examples: [
            { title: "Locating the climax", problem: "A girl loses her mother's ring (1). She searches the house and blames her brother (2). She finally admits the truth to her mother in tears (3). Her mother forgives her (4). They find the ring in the garden and she promises to be more careful (5). Which event is the climax?",
              steps: ["The climax is the turning point, the moment of highest tension.", "Events 1 and 2 build the problem, so they are exposition and rising action.", "Event 3, the confession, is the moment when the conflict is faced. After it, the tension goes down."],
              answer: "Event 3 is the climax; events 4 and 5 are the falling action and resolution." },
            { title: "Working out a rhyme scheme", problem: "Four lines of a poem end with the words day, light, way, night. What is the rhyme scheme?",
              steps: ["Label the first end sound, day, as a.", "Light does not rhyme with day, so label it b.", "Way rhymes with day, so it is a. Night rhymes with light, so it is b."],
              answer: "The rhyme scheme is abab, the pattern of a quatrain in a Shakespearean sonnet." }
          ],
          terms: [
            ["protagonist", "the main character of a story"],
            ["climax", "the turning point and moment of highest tension in a plot"],
            ["sonnet", "a poem of 14 lines"],
            ["couplet", "two lines of poetry that rhyme with each other"],
            ["soliloquy", "a speech of a character's thoughts, spoken while alone on stage"],
            ["stage directions", "instructions in a script that tell actors what to do"]
          ],
          points: [
            "Plot moves from exposition to rising action, climax, falling action and resolution.",
            "A Shakespearean sonnet has 14 lines: three quatrains and a couplet, rhyming abab cdcd efef gg.",
            "Drama is meant to be performed and is told through dialogue and stage directions.",
            "In a soliloquy the character is alone; an aside is a brief remark the other characters do not hear."
          ]
        },
        {
          title: "Making Judgments and Writing Informative and Argumentative Essays",
          summary: "Every day you read and hear claims that may or may not be true. This lesson shows how to judge ideas fairly and how to write two important kinds of essays: one that explains and one that argues.",
          sections: [
            { heading: "Judging what you read and hear",
              body: ["To make a judgment is to form a careful opinion after examining the evidence. Before accepting a claim, test it with three questions."],
              list: [
                "Is it relevant? Relevance means the information is connected to the issue being discussed.",
                "Is it true? Truthfulness means the information is accurate and can be confirmed by reliable sources.",
                "Is the reasoning sound? Sound reasoning means the conclusion follows logically from the evidence."
              ] },
            { heading: "Common errors in reasoning",
              body: ["A fallacy is a mistake in reasoning that makes an argument weak, even if it sounds convincing."],
              list: [
                "Hasty generalization: a conclusion based on too few examples. ‘Two tricycle drivers overcharged me, so all drivers are dishonest.’",
                "Ad hominem: attacking the person instead of the argument. ‘Don't listen to her idea; she failed Math.’",
                "False cause: assuming that because one event came first, it caused the second. ‘I wore my red shirt and we won, so the shirt brought the win.’"
              ] },
            { heading: "The informative essay",
              body: ["An informative (expository) essay explains a topic. Its purpose is to help the reader understand, not to take sides. It uses facts, definitions, examples and steps, and it keeps an objective tone, which means it leaves out the writer's personal feelings. Example topic: ‘How a typhoon forms.’"] },
            { heading: "The argumentative essay",
              body: ["An argumentative essay takes a position on a debatable issue and defends it with reasons and evidence. Both essay types share the same basic structure: an introduction that ends with a thesis statement (the one sentence that states the main point of the whole essay), body paragraphs that each develop one supporting idea, and a conclusion. The difference is the thesis. An informative thesis states what will be explained: ‘A typhoon forms in three stages.’ An argumentative thesis states a position that others may reject: ‘Classes should be suspended earlier when a typhoon approaches.’ The argumentative essay must also answer opposing views."] }
          ],
          examples: [
            { title: "Testing the soundness of a claim", problem: "A classmate says, ‘My cousin never studies and still gets high grades, so studying is useless.’ Is the reasoning sound?",
              steps: ["Check the evidence: it is only one person, the cousin.", "Check the conclusion: it is about studying in general, for everyone.", "One example is far too little to support a general statement. This is a hasty generalization."],
              answer: "The reasoning is not sound; it is a hasty generalization." },
            { title: "Informative or argumentative?", problem: "Which essay type fits each thesis? (A) ‘Recycling plastic involves collecting, sorting and melting.’ (B) ‘Single-use plastic bags should be banned in our city.’",
              steps: ["Thesis A lists steps in a process. No one would disagree with it; it only needs explaining.", "Thesis B uses should and takes a side on an issue that people disagree about.", "A thesis that explains is informative; a thesis that takes a position is argumentative."],
              answer: "A is informative; B is argumentative." }
          ],
          terms: [
            ["judgment", "a careful opinion formed after weighing evidence"],
            ["relevance", "the quality of being connected to the issue"],
            ["fallacy", "an error in reasoning"],
            ["objective", "based on facts, not on personal feelings"],
            ["thesis statement", "the sentence that states the main point of an essay"]
          ],
          points: [
            "Judge a claim by its relevance, its truthfulness and the soundness of its reasoning.",
            "A fallacy can sound convincing but does not prove the conclusion.",
            "An informative essay explains; an argumentative essay takes a side and defends it.",
            "Both essay types need an introduction with a thesis statement, body paragraphs and a conclusion."
          ]
        }
      ],
      questions: [
        ["Which group of words is a dependent clause?", "because the jeepney was full", "the jeepney was full", "we waited for the next one", "the next jeepney arrived", 0, "It has a subject and a verb but begins with because, so it cannot stand alone as a sentence."],
        ["Which sentence is punctuated correctly?", "The rain stopped; the children ran outside.", "The rain stopped, the children ran outside.", "The rain stopped the children; ran outside.", "The rain; stopped the children ran outside.", 0, "A semicolon correctly joins two closely related independent clauses. Using only a comma is a comma splice."],
        ["Which is the correct passive form of ‘The barangay captain announced the new schedule’?", "The new schedule was announced by the barangay captain.", "The new schedule is announcing by the barangay captain.", "The new schedule announced the barangay captain.", "The barangay captain was announced the new schedule.", 0, "The object becomes the subject, and the simple past verb becomes was + past participle (was announced), followed by by + the doer."],
        ["Ana said, ‘I am tired.’ Which is the correct reported speech?", "Ana said that she was tired.", "Ana said that I was tired.", "Ana said that she will tired.", "Ana said that was she tired.", 0, "After the past reporting verb said, am shifts back to was, and I changes to she to refer to Ana."],
        ["How many lines does a sonnet have?", "14", "12", "16", "10", 1, "A sonnet is a 14-line poem. The Shakespearean sonnet divides them into three quatrains and a couplet."],
        ["In a play, a character stands alone on stage and speaks his private thoughts aloud. What is this speech called?", "Soliloquy", "Aside", "Dialogue", "Stage direction", 1, "A soliloquy is a speech given by a character who is alone on stage, revealing inner thoughts to the audience."],
        ["Which part of the plot is the turning point with the highest tension?", "Climax", "Exposition", "Resolution", "Falling action", 1, "The climax is the moment when the conflict reaches its peak; after it, the tension falls toward the resolution."],
        ["In a story, a boy cannot decide whether to tell his teacher that his best friend cheated. What kind of conflict is this?", "Internal conflict", "Conflict with nature", "Conflict with society", "Conflict with the antagonist", 1, "The struggle takes place within the boy's own mind as he tries to decide, so it is an internal conflict."],
        ["‘Two students from that school were rude to me, so all students there are rude.’ What error in reasoning is this?", "Hasty generalization", "Ad hominem", "False cause", "Comma splice", 2, "The speaker draws a conclusion about all students from only two examples, which is a hasty generalization."],
        ["Which thesis statement belongs to an argumentative essay?", "Schools should require students to join one sport.", "Basketball is played by two teams of five players.", "There are three main steps in planting rice.", "A typhoon forms over warm ocean water.", 2, "An argumentative thesis takes a position that others may disagree with. The other statements only explain facts."],
        ["What is the main purpose of an informative essay?", "To explain a topic clearly", "To defend one side of an issue", "To attack an opposing view", "To share personal feelings", 2, "An informative essay helps the reader understand a topic using facts and an objective tone, without taking sides."],
        ["During a debate on school uniforms, a speaker talks about his favorite food. Which test of a good claim does his statement fail?", "Relevance", "Grammar", "Truthfulness", "Rhyme scheme", 2, "Relevance means being connected to the issue. A favorite food has no connection to school uniforms."]
      ]
    },
    10: {
      course: "English 10: World Literature and Critical Thinking",
      lessons: [
        {
          title: "Pronouns, Modifiers and Parallelism",
          summary: "Small errors with pronouns and modifiers can confuse a reader or even change your meaning. This lesson shows how to use pronouns correctly, place modifiers properly and keep your sentences balanced.",
          sections: [
            { heading: "Pronoun case and agreement",
              body: ["A pronoun changes form, called case, depending on its job. Use the subjective case (I, he, she, we, they) for subjects and the objective case (me, him, her, us, them) for objects of verbs and prepositions. A quick test: remove the other person from the sentence. ‘The coach chose Marco and me’ is correct because you would say ‘The coach chose me’, not ‘The coach chose I’.",
                "The antecedent is the noun a pronoun replaces. A pronoun must agree with its antecedent in number: ‘The students submitted their projects’ and ‘The girl forgot her umbrella’. The antecedent must also be clear. In ‘Ana told Bea that she was late’, the reader cannot tell who she is."] },
            { heading: "Reflexive and intensive pronouns",
              body: ["Pronouns ending in -self or -selves have two uses. A reflexive pronoun is needed when the subject and the object are the same person: ‘She cut herself.’ An intensive pronoun only adds emphasis and can be removed without changing the meaning: ‘The mayor herself opened the clinic.’ Do not use these pronouns in place of I or me: say ‘Send it to Carla or me’, not ‘to Carla or myself’."] },
            { heading: "Misplaced and dangling modifiers",
              body: ["A modifier is a word or phrase that describes another word. Place it next to the word it describes.",
                "A misplaced modifier is too far from the word it describes: ‘She served pancit to the guests on paper plates’ sounds as if the guests were on paper plates. Corrected: ‘She served pancit on paper plates to the guests.’",
                "A dangling modifier describes a word that is missing from the sentence: ‘Walking to school, a rainbow appeared.’ The rainbow was not walking. Corrected: ‘Walking to school, I saw a rainbow.’ The doer must come right after the opening phrase."] },
            { heading: "Parallelism",
              body: ["Parallelism, or parallel structure, means using the same grammatical form for items that are joined or listed. Not parallel: ‘He likes swimming, to jog and basketball.’ Parallel: ‘He likes swimming, jogging and playing basketball.’ Parallelism is also needed with pairs such as both ... and, either ... or, and not only ... but also: ‘She is not only smart but also hardworking.’"] }
          ],
          examples: [
            { title: "Fixing a dangling modifier", problem: "Correct this sentence: ‘After finishing the exam, the bell rang.’",
              steps: ["Ask who finished the exam. The sentence says the bell did, which is impossible.", "The real doer, the students, is missing, so the modifier dangles.", "Put the doer right after the opening phrase."],
              answer: "After finishing the exam, the students heard the bell ring." },
            { title: "Making a list parallel", problem: "Correct this sentence: ‘The job requires honesty, patience and to work hard.’",
              steps: ["List the items: honesty (noun), patience (noun), to work hard (infinitive phrase).", "The third item has a different form from the first two.", "Change it to a noun so that all three match."],
              answer: "The job requires honesty, patience and hard work." }
          ],
          terms: [
            ["antecedent", "the noun that a pronoun refers to"],
            ["case", "the form of a pronoun that shows whether it is a subject or an object"],
            ["reflexive pronoun", "a -self pronoun used when subject and object are the same"],
            ["intensive pronoun", "a -self pronoun used only for emphasis"],
            ["dangling modifier", "a modifier whose described word is missing from the sentence"],
            ["parallelism", "the use of the same grammatical form for joined items"]
          ],
          points: [
            "Use I, he, she, we, they as subjects and me, him, her, us, them as objects.",
            "A pronoun must agree with a clear antecedent.",
            "Keep modifiers next to the words they describe, and make sure the described word is in the sentence.",
            "Items in a list or pair must have the same grammatical form."
          ]
        },
        {
          title: "Rhetorical Appeals and Critical Approaches to Literature",
          summary: "World literature can be read in many ways. This lesson explains the three appeals that speakers and writers use to persuade, and the different lenses critics use to interpret a literary work.",
          sections: [
            { heading: "The three rhetorical appeals",
              body: ["Rhetoric is the art of using language to persuade. The ancient Greek philosopher Aristotle described three ways a speaker can win over an audience."],
              list: [
                "Ethos: appeal to credibility. The audience believes the speaker because of his or her character, experience or expertise. ‘As a doctor for twenty years, I recommend this.’",
                "Pathos: appeal to emotion. The speaker stirs feelings such as pity, fear, pride or hope. ‘Imagine a child going to bed hungry tonight.’",
                "Logos: appeal to logic. The speaker uses facts, statistics and reasoning. ‘Dengue cases dropped by 40% after the clean-up drive.’"
              ] },
            { heading: "What is a critical approach?",
              body: ["A critical approach is a lens, or point of view, for analyzing a literary work. Each lens asks different questions, so the same story can yield different but equally valid readings. A good critique always supports its reading with evidence from the text."] },
            { heading: "Common critical approaches",
              body: ["These are the approaches you will meet most often."],
              list: [
                "Formalist (structuralist): studies the text itself, including its structure, language, imagery and symbols, without looking at the author's life or history.",
                "Moralist: asks what lessons or values the work teaches and whether it makes readers better people.",
                "Historical: studies the time and society in which the work was written and how these shaped it.",
                "Marxist: examines social classes, money and power, especially the struggle between rich and poor.",
                "Feminist: examines how women are portrayed and how gender roles and inequality appear in the work.",
                "Reader-response: focuses on the reader's own reaction and the meaning the reader creates from personal experience."
              ] },
            { heading: "Choosing an approach",
              body: ["Start with what stands out in the work. If the wording and symbols are striking, use the formalist lens. If the story turns on a gap between rich and poor, the Marxist lens fits. If a female character is limited by what society expects of women, try the feminist lens. Often you can combine two approaches."] }
          ],
          examples: [
            { title: "Identifying the appeals", problem: "A candidate for the student council says: (A) ‘I served as class president for three years.’ (B) ‘Our survey shows that 8 out of 10 students want longer library hours.’ Which appeal does each sentence use?",
              steps: ["Sentence A points to the speaker's experience so that listeners will trust her. Trust in the speaker is ethos.", "Sentence B gives a number from a survey. Facts and statistics appeal to reason, which is logos.", "Neither sentence tries mainly to stir feelings, so pathos is not used."],
              answer: "A uses ethos; B uses logos." },
            { title: "Matching a critique to its approach", problem: "A student writes: ‘In this folktale, the princess is given no voice in choosing her husband; she is treated as a prize for the winner.’ Which approach is used?",
              steps: ["Look at what the student pays attention to: the treatment of a female character.", "The student points out that the woman has no power over her own life.", "An analysis of how women are portrayed and limited is the feminist approach."],
              answer: "The feminist approach." }
          ],
          terms: [
            ["rhetoric", "the art of using language to persuade"],
            ["ethos", "an appeal to the speaker's credibility"],
            ["pathos", "an appeal to the audience's emotions"],
            ["logos", "an appeal to logic and evidence"],
            ["critical approach", "a lens or point of view for analyzing literature"],
            ["formalist approach", "analysis that focuses only on the text's form and language"]
          ],
          points: [
            "Ethos builds trust, pathos stirs feelings and logos gives reasons.",
            "Strong persuasion often combines all three appeals.",
            "Each critical approach asks a different question about the same text.",
            "Whatever lens you use, support your reading with evidence from the text."
          ]
        },
        {
          title: "Research Basics, Citing Evidence and Writing a Critique",
          summary: "Grade 10 students are expected to investigate questions and back up what they say. This lesson introduces the research process, how to use and credit sources, and how to write a fair critique.",
          sections: [
            { heading: "The research process",
              body: ["Research is a careful, organized search for answers to a question. It follows a series of steps."],
              list: [
                "Choose a topic that interests you and narrow it down. ‘Social media’ is too broad; ‘the effect of social media use on the study time of Grade 10 students’ is workable.",
                "Write a research question that your study will answer.",
                "Gather information from reliable sources and take notes.",
                "Organize your notes with an outline.",
                "Write the draft, crediting every source you used.",
                "Revise, edit and prepare the list of references."
              ] },
            { heading: "Kinds of sources and their reliability",
              body: ["A primary source is first-hand information, such as an interview, a survey you conducted, a diary or an original document. A secondary source discusses or interprets primary sources, such as a textbook, an encyclopedia or a news analysis.",
                "Not every source can be trusted, especially online. Check who the author is and whether he or she is an expert, how recent the information is, whether the content is supported by evidence, and whether the purpose is to inform or to sell and persuade."] },
            { heading: "Citing evidence",
              body: ["Evidence is the information that supports your statements. When you use an idea or words from a source, you must cite it, which means telling the reader where it came from. You may quote (copy the exact words inside quotation marks), paraphrase (restate a passage in your own words) or summarize (give only the main points briefly). All three need a citation. Using another person's words or ideas without credit is plagiarism, a serious form of dishonesty.",
                "When writing about literature, your evidence is the text itself. Make a statement, quote or describe the line that proves it, and then explain the connection."] },
            { heading: "Writing a critique",
              body: ["A critique is a careful evaluation of a work such as a story, film or article. It is not simply fault-finding; it weighs both strengths and weaknesses and gives reasons."],
              list: [
                "Introduction: name the work and its author, and state your overall judgment.",
                "Summary: tell briefly what the work is about, without retelling everything.",
                "Evaluation: discuss strengths and weaknesses using clear standards, such as plot, characters, style and message, with evidence from the work.",
                "Conclusion: restate your overall judgment and recommendation."
              ] }
          ],
          examples: [
            { title: "Narrowing a topic", problem: "Narrow the broad topic ‘pollution’ into a research question for a school project.",
              steps: ["Limit the kind: choose plastic waste.", "Limit the place and people: your own school and its canteen.", "Turn it into a question that can be answered by gathering data."],
              answer: "‘How much plastic waste does our school canteen produce in one week?’" },
            { title: "Supporting a statement with textual evidence", problem: "You want to say that a story's main character is generous. How do you support this?",
              steps: ["State the claim: ‘Mang Tino is a generous man.’", "Give evidence from the text: he gives his last ₱50 to a stranded student for her fare.", "Explain the link: giving away his last money, with nothing left for himself, shows that he puts others first."],
              answer: "Claim + evidence from the text + explanation makes a well-supported statement." }
          ],
          terms: [
            ["research", "an organized search for answers to a question"],
            ["primary source", "first-hand or original information"],
            ["secondary source", "a source that discusses or interprets primary sources"],
            ["cite", "to tell the reader where information came from"],
            ["plagiarism", "using another's words or ideas without giving credit"],
            ["critique", "a reasoned evaluation of a work's strengths and weaknesses"]
          ],
          points: [
            "Narrow a broad topic into a specific question you can answer.",
            "Check a source's author, date, evidence and purpose before trusting it.",
            "Quotes, paraphrases and summaries all need citations.",
            "A critique judges both strengths and weaknesses and supports every judgment with evidence."
          ]
        }
      ],
      questions: [
        ["Choose the correct pronoun: ‘The teacher gave the certificates to Marco and ____.’", "me", "I", "myself", "mine", 0, "The pronoun is the object of the preposition to, so the objective case me is needed. Test it: ‘gave the certificates to me’."],
        ["Which sentence is free of dangling and misplaced modifiers?", "Walking to school, I saw a rainbow over the plaza.", "Walking to school, a rainbow appeared over the plaza.", "Walking to school, the plaza had a rainbow over it.", "Walking to school, the rainbow was seen over the plaza.", 0, "The doer of walking must come right after the opening phrase. Only ‘I’ can walk to school; a rainbow or a plaza cannot."],
        ["Which sentence has parallel structure?", "She likes singing, dancing and painting.", "She likes singing, dancing and to paint.", "She likes to sing, dancing and painting.", "She likes singing, to dance and paintings.", 0, "All three items are -ing forms, so the list is parallel. The other sentences mix different grammatical forms."],
        ["In ‘The mayor herself opened the new health center’, what kind of pronoun is herself?", "Intensive", "Reflexive", "Relative", "Objective", 0, "Herself only emphasizes the mayor and can be removed without changing the meaning, so it is intensive."],
        ["A speaker says, ‘Think of the children who walk five kilometers barefoot just to reach school.’ Which appeal is mainly used?", "Pathos", "Ethos", "Logos", "Formalism", 1, "The sentence aims to stir pity and concern in the audience. An appeal to emotion is pathos."],
        ["Which critical approach studies only the text itself, such as its structure, imagery and symbols?", "Formalist", "Historical", "Reader-response", "Moralist", 1, "The formalist approach analyzes the form and language of the work without considering the author's life or the historical period."],
        ["A critic studies how a novel shows the struggle between poor farm workers and a wealthy landowner. Which approach is this?", "Marxist", "Feminist", "Formalist", "Reader-response", 1, "The Marxist approach examines social classes, wealth and power, especially conflict between rich and poor."],
        ["‘As a nurse with fifteen years of experience, I can tell you this vaccine is safe.’ Which appeal does the speaker use?", "Ethos", "Pathos", "Logos", "Irony", 1, "The speaker points to her profession and experience to earn the audience's trust. An appeal to credibility is ethos."],
        ["Which of the following is a primary source?", "An interview you conducted with a farmer", "A textbook chapter about farming", "An encyclopedia entry on rice", "A news analysis of farm prices", 2, "A primary source gives first-hand information. An interview you conducted is original; the others discuss information gathered by someone else."],
        ["A student copies two paragraphs from a website into his report and does not mention the website. What is this called?", "Plagiarism", "Paraphrasing", "Summarizing", "Critiquing", 2, "Plagiarism is using another person's words or ideas without giving credit to the source."],
        ["Which research topic is the most suitably narrowed for a school project?", "Effects of mobile games on the sleep of Grade 10 students in our school", "Mobile games and technology in the modern world", "The history of all games played by people", "Problems of young people around the world", 2, "A good topic is limited to a specific subject, group and place so it can be studied with the time and resources available."],
        ["Which part of a critique discusses the strengths and weaknesses of the work?", "Evaluation", "Summary", "Title", "References", 2, "The evaluation weighs the work's strengths and weaknesses against clear standards and supports each judgment with evidence."]
      ]
    },
    11: {
      course: "Oral Communication in Context; Reading and Writing Skills",
      lessons: [
        {
          title: "Oral Communication: Models, Functions, Speech Contexts, Styles and Acts",
          summary: "Communication is more than talking. This lesson explains how communication works, why we communicate, and how the situation changes the way we should speak.",
          sections: [
            { heading: "Elements and models of communication",
              body: ["Communication is the process of sharing meaning through words (verbal) and through gestures, facial expressions and tone (nonverbal). Its elements are the sender, the message, the channel (the medium, such as voice or text message), the receiver, feedback (the receiver's response) and noise (anything that blocks the message, such as loud traffic or a wandering mind). A model is a simple picture of this process."],
              list: [
                "Linear model: communication flows one way, from sender to receiver, with no feedback. The Shannon-Weaver model is the best-known example, and it introduced the idea of noise.",
                "Interactive model: adds feedback, so the sender and receiver take turns. Schramm's model also shows that people understand each other only where their fields of experience overlap.",
                "Transactional model: both people send and receive messages at the same time, as in a face-to-face conversation where you speak while reading the other person's expression."
              ] },
            { heading: "Functions of communication",
              body: ["We communicate for five main purposes."],
              list: [
                "Regulation or control: to direct behavior. ‘Please fall in line.’",
                "Social interaction: to build relationships. ‘Kumusta? Let's eat together.’",
                "Motivation: to encourage. ‘You can do it!’",
                "Information: to give or get facts. ‘Classes start at 7:30.’",
                "Emotional expression: to share feelings. ‘I'm so proud of you.’"
              ] },
            { heading: "Speech contexts and speech styles",
              body: ["Speech context is the situation in which communication happens. Intrapersonal communication is talking to yourself in your mind. Interpersonal communication is between people; it is a dyad when there are two and a small group when there are roughly three to twelve working toward a goal. Public communication is one speaker addressing an audience. Mass communication reaches a very large audience through media such as television, radio, newspapers and the internet.",
                "Speech style is the level of formality. From most to least formal: frozen (fixed wording that never changes, as in a pledge or prayer), formal (one-way and prepared, as in a graduation speech), consultative (professional two-way talk, as between doctor and patient), casual (relaxed talk among friends) and intimate (private talk between very close people)."] },
            { heading: "Speech acts",
              body: ["A speech act is an action performed by speaking. According to the philosopher J. L. Austin, every utterance has three levels."],
              list: [
                "Locutionary act: the actual words said. ‘It's hot in here.’",
                "Illocutionary act: the speaker's intention. The speaker is requesting that someone open the window.",
                "Perlocutionary act: the effect on the listener. Someone opens the window."
              ] }
          ],
          examples: [
            { title: "Naming the speech style", problem: "A patient describes her cough, and the doctor asks questions and gives advice. What speech style is used?",
              steps: ["The talk is two-way: both speak and respond to each other.", "The setting is professional and polite, but the words are not fixed or memorized.", "Semi-formal, two-way communication between a professional and a client is consultative."],
              answer: "Consultative style." },
            { title: "Analyzing a speech act", problem: "At dinner, a father says, ‘Is there any more rice?’ and his daughter passes him the rice. Identify the three acts.",
              steps: ["Locutionary: the literal words, a question about whether rice is left.", "Illocutionary: his real intention, a polite request for more rice.", "Perlocutionary: the result, his daughter passes the rice."],
              answer: "The utterance is a question in form but a request in intention, and it produces the action of passing the rice." }
          ],
          terms: [
            ["feedback", "the receiver's response to a message"],
            ["noise", "anything that interferes with a message"],
            ["channel", "the medium through which a message travels"],
            ["dyad", "communication between two people"],
            ["speech style", "the level of formality used in speaking"],
            ["illocutionary act", "the intention behind an utterance"]
          ],
          points: [
            "Linear models are one-way; interactive models add feedback; transactional models show sending and receiving at the same time.",
            "The five functions are control, social interaction, motivation, information and emotional expression.",
            "Speech context depends on the number of people and the setting; speech style depends on formality.",
            "Every utterance has locution (words), illocution (intention) and perlocution (effect)."
          ]
        },
        {
          title: "Reading and Writing: Patterns of Development, Text Properties and Claims",
          summary: "Good writers arrange ideas in recognizable patterns, and good readers notice what a text is claiming. This lesson gives you tools to do both.",
          sections: [
            { heading: "Patterns of development",
              body: ["A pattern of development is the way a writer organizes ideas in a paragraph or essay. Recognizing the pattern helps you follow the text; choosing one helps you write it."],
              list: [
                "Narration: tells events in time order (first, then, finally).",
                "Description: gives details that appeal to the senses.",
                "Definition: explains what a term means.",
                "Exemplification and classification: gives examples, or sorts items into groups.",
                "Comparison and contrast: shows similarities and differences (likewise, however).",
                "Cause and effect: explains why something happens and what results (because, as a result).",
                "Problem-solution: presents a problem and proposes ways to solve it.",
                "Persuasion: convinces the reader to accept an opinion."
              ] },
            { heading: "Properties of a well-written text",
              body: ["A well-written text has four properties."],
              list: [
                "Organization: ideas are arranged logically, with a clear beginning, middle and end.",
                "Coherence and cohesion: coherence is the connection of ideas across the whole text; cohesion is the connection between sentences, made by transitions, pronouns and repeated key words.",
                "Appropriate language use: the words fit the audience and purpose; they are clear, concise, and free of slang and biased terms in formal writing.",
                "Proper mechanics: correct spelling, capitalization, punctuation and format."
              ] },
            { heading: "Explicit and implicit information",
              body: ["Explicit information is stated directly in the text. Implicit information is only suggested, and the reader must infer it from clues. If a text says ‘Lito came in dripping and shook out his umbrella’, the fact that he has an umbrella is explicit, while the fact that it is raining outside is implicit."] },
            { heading: "Types of claims",
              body: ["A claim is a statement that a writer puts forward and must support. There are three types."],
              list: [
                "Claim of fact: states that something is, was or will be true, and can be checked with evidence. ‘Regular exercise lowers the risk of heart disease.’",
                "Claim of value: judges something as good or bad, right or wrong, better or worse. ‘Honesty is more important than popularity.’",
                "Claim of policy: says that an action should or should not be taken. ‘The city should build more bicycle lanes.’"
              ] }
          ],
          examples: [
            { title: "Identifying a pattern of development", problem: "A paragraph begins: ‘Because many residents throw garbage into the creek, the water cannot flow. As a result, the streets flood after even a short rain.’ What pattern is used?",
              steps: ["Look at the signal words: ‘because’ and ‘as a result’.", "The paragraph explains why something happens (blocked creek) and what follows (flooding).", "Explaining reasons and results is the cause-and-effect pattern."],
              answer: "Cause and effect." },
            { title: "Classifying claims", problem: "Classify: (A) ‘Senior high schools should offer free review classes.’ (B) ‘Reading printed books is better than reading on a phone.’",
              steps: ["Statement A uses should and calls for an action, so it is a claim of policy.", "Statement B makes a judgment using better, so it is a claim of value.", "Neither simply states something that can be verified, so neither is a claim of fact."],
              answer: "A is a claim of policy; B is a claim of value." }
          ],
          terms: [
            ["pattern of development", "the way ideas are organized in a text"],
            ["cohesion", "the connection between sentences in a text"],
            ["mechanics", "the technical rules of writing, such as spelling and punctuation"],
            ["explicit", "stated directly"],
            ["implicit", "suggested but not stated directly"],
            ["claim", "a statement the writer must support with evidence"]
          ],
          points: [
            "Signal words reveal the pattern of development.",
            "A well-written text has organization, coherence and cohesion, appropriate language and proper mechanics.",
            "A claim of fact can be verified; a claim of value judges; a claim of policy says what should be done.",
            "Readers must infer implicit information from clues in the text."
          ]
        },
        {
          title: "Writing a Résumé, an Application Letter and a Position Paper",
          summary: "Senior high school prepares you for college and work. This lesson teaches three practical kinds of writing: two that help you apply for a job or a school, and one that states your stand on an issue.",
          sections: [
            { heading: "The résumé",
              body: ["A résumé is a short document, usually one page for a new graduate, that summarizes your qualifications. An employer may look at it for only a few seconds, so it must be neat, honest and easy to scan."],
              list: [
                "Contact information: full name, address, mobile number and a professional-looking email address.",
                "Objective: one sentence stating the position you want.",
                "Education: schools attended, with the most recent first.",
                "Experience: work immersion, part-time jobs or volunteer work, most recent first.",
                "Skills, awards and activities relevant to the job.",
                "Character references: people, not relatives, who can vouch for you, listed with their permission."
              ] },
            { heading: "The application letter",
              body: ["An application letter, also called a cover letter, is sent together with the résumé. The résumé lists your qualifications; the letter explains why you are the right person and asks for an interview. It follows the business-letter format: heading, date, inside address, salutation, body, complimentary close and signature."],
              list: [
                "Opening paragraph: name the position and say how you learned about it.",
                "Middle paragraph or paragraphs: connect your skills and experience to what the job needs.",
                "Closing paragraph: request an interview, give your contact details and thank the reader."
              ] },
            { heading: "The position paper",
              body: ["A position paper presents your stand on a debatable issue and defends it with evidence. Its purpose is to convince readers that your position is reasonable."],
              list: [
                "Introduction: introduce the issue, explain why it matters and state your position in a thesis statement.",
                "Body: give arguments supported by evidence such as facts, statistics and expert opinion; present counterarguments and refute them.",
                "Conclusion: restate your position and suggest a course of action."
              ] },
            { heading: "Tone and language",
              body: ["All three documents call for formal, courteous and concise language. Use action verbs in a résumé, such as organized, led and assisted. Avoid text-speak, slang and exaggeration. Proofread carefully, because a single spelling error can make an employer or reader doubt your carefulness. In a position paper, rely on evidence and logic and do not insult the opposing side."] }
          ],
          examples: [
            { title: "Résumé or application letter?", problem: "Bea wants to explain, in full sentences, how her work immersion at a bank prepared her for a cashier position and to ask for an interview. Which document should she use?",
              steps: ["A résumé uses short phrases and bullet points to list facts. It does not explain or make requests.", "An application letter is written in paragraphs and connects the applicant's experience to the job.", "Its closing paragraph is where the applicant requests an interview."],
              answer: "She should write this in her application letter, and attach her résumé." },
            { title: "Building a position paper thesis", problem: "Issue: Should senior high school students be allowed to use phones in class? Write a thesis for the ‘yes, with limits’ side.",
              steps: ["State the stand clearly: phones should be allowed.", "Add the limit: only for learning activities directed by the teacher.", "Give the main reason: they provide quick access to information and learning tools."],
              answer: "‘Senior high school students should be allowed to use phones in class for teacher-directed activities because phones give quick access to learning resources.’" }
          ],
          terms: [
            ["résumé", "a short summary of a person's qualifications"],
            ["application letter", "a letter that introduces an applicant and requests an interview"],
            ["character reference", "a person who can vouch for an applicant"],
            ["salutation", "the greeting of a letter, such as ‘Dear Ms. Reyes:’"],
            ["position paper", "an essay that presents and defends a stand on an issue"]
          ],
          points: [
            "A résumé lists qualifications; an application letter explains them and asks for an interview.",
            "List education and experience with the most recent first.",
            "A position paper states a stand, supports it with evidence and answers counterarguments.",
            "Be formal, concise, honest and error-free in all professional writing."
          ]
        }
      ],
      questions: [
        ["Which model shows communication as a one-way process without feedback?", "Linear model", "Interactive model", "Transactional model", "Field-of-experience model", 0, "In a linear model, the message travels in one direction from sender to receiver, and feedback is not shown."],
        ["A teacher says, ‘Submit your projects on Friday and write in blue ink only.’ Which function of communication is shown?", "Regulation or control", "Emotional expression", "Social interaction", "Motivation", 0, "The teacher is directing the students' behavior, which is the regulation or control function."],
        ["Students recite the Panatang Makabayan during the flag ceremony. Which speech style is this?", "Frozen", "Casual", "Consultative", "Intimate", 0, "The frozen style uses fixed wording that does not change, as in pledges, oaths and prayers."],
        ["A guest says, ‘It's rather warm in this room,’ hoping the host will turn on the fan. The hope that the fan will be turned on belongs to which speech act?", "Illocutionary act", "Locutionary act", "Perlocutionary act", "Intrapersonal act", 0, "The illocutionary act is the speaker's intention, here a request. The locutionary act is the words; the perlocutionary act is the host's actual response."],
        ["Which pattern of development is signaled by words such as ‘similarly’, ‘likewise’ and ‘on the other hand’?", "Comparison and contrast", "Narration", "Definition", "Problem-solution", 1, "These signal words point out similarities and differences, which is the comparison-and-contrast pattern."],
        ["‘The government should provide free internet in all public schools.’ What type of claim is this?", "Claim of policy", "Claim of fact", "Claim of value", "Claim of cause", 1, "A claim of policy argues that an action should or should not be taken. The word should is a common signal."],
        ["Which property of a well-written text deals with correct spelling, punctuation and capitalization?", "Mechanics", "Organization", "Coherence", "Language use", 1, "Mechanics covers the technical rules of writing: spelling, capitalization, punctuation and format."],
        ["A text says, ‘Rina yawned, rubbed her eyes and looked at the clock for the fifth time.’ That Rina is sleepy or bored is", "implicit information.", "explicit information.", "a claim of policy.", "a pattern of development.", 1, "The text never states her feeling directly; the reader infers it from clues. Information that is only suggested is implicit."],
        ["What is the main purpose of an application letter?", "To explain why you fit the job and to request an interview", "To list all your grades from elementary to high school", "To state your stand on a debatable public issue", "To give the employer the names of your relatives", 2, "The application letter connects your qualifications to the position and asks for an interview; the résumé lists the details."],
        ["In a résumé, how should schools attended and work experience be arranged?", "Most recent first", "Oldest first", "In alphabetical order", "From nearest to farthest", 2, "Employers want to see your latest education and experience first, so both are listed starting with the most recent."],
        ["Which part of a position paper states the writer's stand on the issue?", "The thesis statement in the introduction", "The list of sources at the end", "The counterargument in the body", "The salutation at the beginning", 2, "The introduction presents the issue and ends with a thesis statement that declares the writer's position."],
        ["Who is the most suitable character reference for a student applying for a first job?", "A former teacher or work immersion supervisor", "The student's mother or father", "The student's younger sibling", "The student's best friend in class", 2, "Character references should be non-relatives, such as teachers or supervisors, who can vouch for your character and work habits."]
      ]
    },
    12: {
      course: "English for Academic and Professional Purposes; 21st Century Literature",
      lessons: [
        {
          title: "Academic Language, Thesis Statements and Using Sources",
          summary: "College and professional work require a special way of writing. This lesson explains the features of academic language, how to write a thesis statement, and how to use other people's ideas honestly.",
          sections: [
            { heading: "Features of academic language",
              body: ["An academic text is written by experts or students for a scholarly purpose, such as a textbook, journal article or research paper. Its language differs from everyday conversation in four ways."],
              list: [
                "Formal: it avoids slang, contractions and chatty expressions. Write ‘children’, not ‘kids’; ‘cannot’, not ‘can't’.",
                "Objective: it focuses on facts and evidence, not on the writer's feelings. It usually avoids ‘I think’ and emotional words.",
                "Precise: it uses exact words and figures. Write ‘35% of the respondents’, not ‘a lot of people’.",
                "Cautious: it uses hedging words such as may, might, suggests and tends to, because research findings are rarely absolutely certain."
              ] },
            { heading: "The thesis statement",
              body: ["A thesis statement is the sentence, usually at the end of the introduction, that states the main point of the whole paper. A good thesis has a topic plus a claim or controlling idea about that topic. It is specific, it can be supported with evidence, and it is not a question, a title or a simple announcement.",
                "Weak: ‘This paper is about online learning.’ Strong: ‘Online learning benefits working students because it offers flexible schedules, lower costs and wider course choices.’ The strong version tells the reader exactly what the paper will show."] },
            { heading: "Summarizing, paraphrasing and quoting",
              body: ["There are three ways to bring a source into your paper."],
              list: [
                "Summarizing: stating only the main ideas of a text in your own words. A summary is much shorter than the original.",
                "Paraphrasing: restating a specific passage in your own words and sentence structure. A paraphrase is about as long as the original and keeps all its details.",
                "Direct quoting: copying the exact words and enclosing them in quotation marks. Use it only when the exact wording matters."
              ] },
            { heading: "Citation and plagiarism",
              body: ["A citation tells the reader where an idea came from. Every summary, paraphrase and quotation needs one. In the APA style used in many schools, the in-text citation gives the author's surname and the year of publication, for example (Reyes, 2021), and the full details appear in a reference list at the end.",
                "Plagiarism is presenting another person's words or ideas as your own. It includes copying without quotation marks, paraphrasing without a citation, and merely swapping a few words of the original with synonyms. Plagiarism can lead to a failing grade or heavier penalties. To avoid it, take careful notes, write from your own understanding, and cite every source."] }
          ],
          examples: [
            { title: "Making a sentence academic", problem: "Rewrite in academic language: ‘I think lots of kids can't focus because they're always on their phones.’",
              steps: ["Remove the personal opening ‘I think’ to make the sentence objective.", "Replace informal words: kids → students; lots of → many; remove the contractions can't and they're.", "Add a hedge, since the cause is not proven for every student: may."],
              answer: "‘Many students may have difficulty concentrating because of frequent mobile phone use.’" },
            { title: "Checking a paraphrase", problem: "Original (Santos, 2020): ‘Students who sleep fewer than six hours perform worse on memory tests.’ A student writes: ‘Students who sleep less than six hours do worse on memory tests.’ with no citation. Is this acceptable?",
              steps: ["Compare the wording. Only two words were changed; the sentence structure is the same.", "A true paraphrase uses your own words and structure, not just synonyms.", "There is also no citation, so the idea appears to be the student's own."],
              answer: "No. It is plagiarism. An acceptable version: ‘Getting under six hours of sleep is linked to weaker results in memory tests among students (Santos, 2020).’" }
          ],
          terms: [
            ["academic text", "writing produced for scholarly study, such as a research paper"],
            ["hedging", "using cautious words such as may or suggests to avoid overclaiming"],
            ["thesis statement", "the sentence stating the main point of a paper"],
            ["paraphrase", "a restatement of a passage in one's own words and structure"],
            ["citation", "a note that identifies the source of an idea"],
            ["plagiarism", "presenting another's words or ideas as one's own"]
          ],
          points: [
            "Academic language is formal, objective, precise and cautious.",
            "A thesis statement gives the topic and a specific, supportable claim about it.",
            "A summary is shorter than the original; a paraphrase is about the same length.",
            "Summaries, paraphrases and quotations all require citations."
          ]
        },
        {
          title: "21st-Century Literary Genres and Close Reading",
          summary: "Literature keeps changing with technology and society. This lesson introduces the new forms that have appeared or grown popular since 2001 and teaches close reading, the skill of examining a text carefully.",
          sections: [
            { heading: "What is 21st-century literature?",
              body: ["Twenty-first-century literature refers to works written from 2001 to the present. Writers today still produce poems, stories, novels and plays, but they also mix genres, combine words with images, and publish on phones and the internet. Common subjects include technology, migration and overseas work, identity, the environment and city life. Philippine writers contribute in English, Filipino and the regional languages."] },
            { heading: "Emerging genres",
              body: ["A genre is a category of literature. These are some of the genres you will meet."],
              list: [
                "Flash fiction: a complete story told in very few words, often under 1,000.",
                "Graphic novel: a book-length story told in comics form, combining drawings and text.",
                "Manga: comics in the Japanese style; in Japan they are read from right to left.",
                "Chick lit: light, often humorous fiction about the lives and relationships of modern women.",
                "Creative nonfiction: true stories told with the techniques of fiction, such as memoirs and personal essays.",
                "Speculative fiction: stories set in imagined worlds, including science fiction, fantasy and horror.",
                "Blog: an online journal with regular posts by a writer.",
                "Text tula: a short poem composed and shared through mobile phone messages.",
                "Hyperpoetry: digital poetry that uses links, images, sound or movement and is read on a screen.",
                "Spoken word poetry: poetry written to be performed aloud before an audience."
              ] },
            { heading: "Close reading",
              body: ["Close reading is the slow, careful study of a short text or passage in order to understand not only what it says but how it says it. It follows three steps."],
              list: [
                "Read for understanding: What is happening? Who is speaking? Look up unfamiliar words.",
                "Reread and annotate: mark striking words, images, repetitions and shifts in tone. Annotating means writing notes on or beside the text.",
                "Interpret: ask why the writer made these choices and what they suggest about the theme. Support each idea with a line from the text."
              ] },
            { heading: "Reading in context",
              body: ["A text also makes more sense when you consider its context, which is the set of circumstances around it. Biographical context is the author's life; sociocultural context is the society and culture of the time; linguistic context is the language and style used. A flash fiction piece about a mother working abroad, for instance, means more to a reader who knows how many Filipino families have a parent overseas."] }
          ],
          examples: [
            { title: "Identifying a genre", problem: "A writer publishes a true account of her childhood in a fishing village in Samar, using dialogue, scenes and vivid description like a short story. What genre is it?",
              steps: ["Ask whether the events are real or invented. They are true events from the writer's life.", "Ask how they are told. The writer uses fiction techniques: scenes, dialogue and description.", "True content plus literary technique is creative nonfiction; an account of one's own life is a memoir."],
              answer: "Creative nonfiction, specifically a memoir." },
            { title: "Close reading a line", problem: "Read closely: ‘Every Sunday, Lola set six plates on the table, though only two of us were left to eat.’ What does the line suggest?",
              steps: ["First reading: a grandmother sets more plates than there are people.", "Notice the details: ‘every Sunday’ shows a habit; ‘six’ against ‘two’ shows four people missing; ‘left’ hints that the others have gone away.", "Interpret: Lola keeps the routine because she misses the absent family members and hopes for their return."],
              answer: "The line implies longing for absent family and suggests a theme of separation, without stating it directly." }
          ],
          terms: [
            ["genre", "a category or type of literature"],
            ["flash fiction", "a very short but complete story"],
            ["graphic novel", "a book-length story told in comics form"],
            ["creative nonfiction", "factual writing that uses literary techniques"],
            ["close reading", "careful, detailed analysis of a short text"],
            ["context", "the circumstances surrounding a text"]
          ],
          points: [
            "21st-century literature covers works written from 2001 onward.",
            "New genres often blend forms and use digital technology and images.",
            "Close reading means reading, rereading with annotations and interpreting with evidence.",
            "Knowing the author's life and society can deepen your understanding of a text."
          ]
        },
        {
          title: "Writing a Reaction Paper, a Concept Paper and a Research Report",
          summary: "These three papers are common requirements in senior high school and college. Each has its own purpose and structure, and knowing them saves time and improves your grades.",
          sections: [
            { heading: "The reaction paper",
              body: ["A reaction paper, also called a review or critique, gives your informed evaluation of something you read, watched or attended, such as a book, film, article or seminar. It is not just ‘I liked it’; each judgment must have a reason and an example from the work."],
              list: [
                "Introduction: identify the work, its creator and its topic, and state your overall reaction as a thesis.",
                "Summary: briefly present the main points of the work. Keep it short, about a third of the paper or less.",
                "Reaction: evaluate the work. Discuss strengths and weaknesses, and whether it achieved its purpose, with evidence.",
                "Conclusion: restate your overall judgment and give a recommendation."
              ] },
            { heading: "The concept paper",
              body: ["A concept paper is a short document that explains an idea. In school it takes two forms. One clarifies a concept, such as ‘bayanihan’ or ‘digital citizenship’, through definition (stating what it is), explication (explaining a passage or statement in detail) and clarification (giving examples and distinguishing it from similar ideas). The other proposes a project and is written to gain approval or funding."],
              list: [
                "Introduction or rationale: the problem or need and why the project matters.",
                "Objectives: what the project aims to achieve.",
                "Project description or methodology: the activities and how they will be carried out.",
                "Timeline: when each activity will happen.",
                "Budget: the estimated costs.",
                "Contact information of the proponent, the person or group proposing the project."
              ] },
            { heading: "The research report",
              body: ["A research report presents the process and results of an investigation. Most follow the IMRaD structure, which stands for Introduction, Methods, Results and Discussion."],
              list: [
                "Title and abstract: the abstract is a short summary of the whole study, usually one paragraph.",
                "Introduction: background, the research problem and the purpose of the study.",
                "Methods: who the participants were, what instruments were used, and how data were gathered and analyzed.",
                "Results: the findings, often shown in tables and graphs, reported without interpretation.",
                "Discussion: what the results mean, followed by conclusions and recommendations.",
                "References: the full list of sources cited."
              ] },
            { heading: "Choosing the right paper",
              body: ["Ask what you need to do. To evaluate an existing work, write a reaction paper. To explain an idea or propose something not yet done, write a concept paper. To report a study you have already carried out, write a research report."] }
          ],
          examples: [
            { title: "Selecting the paper type", problem: "The Supreme Student Government wants to ask the principal to approve and fund a weekend reading program for Grade 7 learners. Which paper should it submit?",
              steps: ["The program has not happened yet, so there are no results to report. It is not a research report.", "The officers are not evaluating an existing book or film, so it is not a reaction paper.", "They are proposing a project and need approval and funds, which is the purpose of a concept paper."],
              answer: "A concept paper with a rationale, objectives, description, timeline and budget." },
            { title: "Placing information in a research report", problem: "Where does this sentence belong? ‘A 20-item questionnaire was given to 120 Grade 12 students chosen by random sampling.’",
              steps: ["The sentence tells who the participants were (120 students), the instrument (questionnaire) and how they were chosen.", "It describes how the study was done, not what was found.", "The section that explains how data were gathered is Methods."],
              answer: "It belongs in the Methods section." }
          ],
          terms: [
            ["reaction paper", "a paper that evaluates a work with supported judgments"],
            ["concept paper", "a short paper that explains an idea or proposes a project"],
            ["rationale", "the reason why a project or study is needed"],
            ["abstract", "a brief summary of an entire research report"],
            ["IMRaD", "Introduction, Methods, Results and Discussion"],
            ["proponent", "the person or group proposing a project"]
          ],
          points: [
            "A reaction paper combines a brief summary with a supported evaluation.",
            "A concept paper clarifies an idea or proposes a project that still needs approval.",
            "A research report usually follows IMRaD: Introduction, Methods, Results and Discussion.",
            "Results state the findings; the Discussion explains what they mean."
          ]
        }
      ],
      questions: [
        ["Which sentence is written in academic language?", "The results suggest that sleep may affect memory.", "I think sleep totally messes up your memory.", "Lots of kids can't remember stuff without sleep.", "Sleep is super important for memory, you know.", 0, "It is formal, objective and cautious, using the hedging words suggest and may. The others use slang, contractions or personal opinion."],
        ["Which is the strongest thesis statement?", "School gardens improve students' nutrition, science skills and teamwork.", "This paper is about school gardens in the Philippines.", "Are school gardens really good for the students?", "School Gardens: A Study of Three Public Schools", 0, "A strong thesis states a topic and a specific, supportable claim. The others are an announcement, a question and a title."],
        ["How does a summary differ from a paraphrase?", "A summary is much shorter and gives only the main ideas.", "A summary copies the exact words inside quotation marks.", "A summary does not need any citation of the source.", "A summary is longer and adds the writer's own opinion.", 0, "A summary condenses a text to its main ideas, while a paraphrase restates a passage in full at about the same length. Both need citations."],
        ["Which is a correct APA-style in-text citation for a 2021 work by Maria Reyes?", "(Reyes, 2021)", "(Maria, 2021)", "(2021, Reyes)", "(Reyes, Maria)", 0, "APA in-text citations give the author's surname followed by the year of publication."],
        ["A complete story is told in only 300 words. What genre is it?", "Flash fiction", "Graphic novel", "Chick lit", "Hyperpoetry", 1, "Flash fiction is a complete story told in very few words, often under 1,000."],
        ["Which genre tells a book-length story through a combination of drawings and text in comics form?", "Graphic novel", "Flash fiction", "Text tula", "Blog", 1, "A graphic novel is a book-length narrative in comics form, where images and words work together."],
        ["During close reading, what does it mean to annotate a text?", "To write notes and mark important details on it", "To read it once as quickly as possible", "To copy it word for word into a notebook", "To replace its difficult words with easy ones", 1, "Annotating means marking striking words and writing notes beside the text during rereading, to prepare for interpretation."],
        ["A reader studies the life of an author to better understand her poem. Which context is the reader using?", "Biographical context", "Linguistic context", "Sociocultural context", "Digital context", 1, "Biographical context refers to the author's life and experiences and how these may be reflected in the work."],
        ["Which section of a research report explains how the data were gathered?", "Methods", "Results", "Discussion", "Abstract", 2, "The Methods section describes the participants, instruments and procedures used to gather and analyze data."],
        ["A student must evaluate a documentary film shown in class. Which paper should the student write?", "Reaction paper", "Concept paper", "Research report", "Application letter", 2, "A reaction paper gives an informed, supported evaluation of an existing work such as a film, book or article."],
        ["In a concept paper for a project, what does the rationale explain?", "Why the project is needed", "How much the project will cost", "When each activity will happen", "Who can be called about the project", 2, "The rationale presents the problem or need and explains why the project matters."],
        ["What do the letters in IMRaD stand for?", "Introduction, Methods, Results and Discussion", "Introduction, Materials, References and Data", "Issue, Methods, Review and Discussion", "Introduction, Meaning, Results and Design", 2, "IMRaD names the standard sections of a research report: Introduction, Methods, Results and Discussion."]
      ]
    }
  }
});
