registerSubject({
  id: "mapeh", name: "MAPEH", icon: "🎨", desc: "Music, Arts, PE and Health",
  grades: {
    7: {
      course: "Philippine Music and Arts, Physical Fitness, and Holistic Health",
      lessons: [
        {
          title: "Music: Music of the Philippines",
          summary: "Every region of the Philippines has its own songs and instruments. This lesson tours Luzon, the Visayas and Mindanao, and teaches the elements of music you need to describe what you hear.",
          sections: [
            { heading: "Music of the Luzon lowlands",
              body: [
                "A folk song is a song handed down by ordinary people from one generation to the next, usually by ear and not by writing. Nobody knows who composed most folk songs. They talk about daily life: farming, fishing, courtship, and children's games.",
                "Lowland Luzon music shows Spanish influence: it uses the guitar, Western scales, and clear, singable melodies. Two important song types are the harana and the kundiman. A harana is a serenade: a young man sings outside a young woman's window at night, usually with a guitar. A kundiman is a slow, heartfelt love song in triple time (three beats in each measure). It often begins in a sad-sounding minor key and moves to a brighter major key."
              ],
              list: [
                "Bahay Kubo – Tagalog folk song about a nipa hut and the vegetables around it",
                "Pamulinawen – Ilocano folk song",
                "Atin Cu Pung Singsing – Kapampangan folk song",
                "Sarung Banggi – Bicolano song"
              ] },
            { heading: "Cordillera, Mindoro, Palawan and the Visayas",
              body: [
                "In the Cordillera highlands of northern Luzon, music is part of community rituals and celebrations. The best-known instrument is the gangsa, a flat gong played by hand or with a stick. Bamboo is also widely used, as in the tongali (nose flute) and the bungkaka (bamboo buzzer).",
                "The Hanunuo Mangyan of Mindoro chant the ambahan, a poem with seven syllables in every line. In the Visayas, folk songs such as Dandansoy and Si Pilemon are well loved, and the rondalla is popular. A rondalla is an ensemble (a group that plays together) of plucked string instruments such as the bandurria, laud, octavina, guitar and bass."
              ] },
            { heading: "Music of Mindanao",
              body: [
                "Many Muslim Filipino communities in Mindanao play the kulintang, a row of eight small bossed gongs (gongs with a raised knob in the middle) laid on a wooden frame and struck with two sticks. It carries the melody. In a kulintang ensemble it is supported by larger hanging gongs such as the agung and gandingan, the timekeeping gong called babandil, and a drum called the dabakan. Another Mindanao instrument is the kudyapi, a two-stringed boat-shaped lute."
              ] },
            { heading: "The elements of music",
              body: ["To describe any piece of music, use these elements."],
              list: [
                "Rhythm – the pattern of long and short sounds and silences",
                "Melody – the tune; a line of pitches that go up and down",
                "Harmony – two or more pitches sounding together",
                "Tempo – how fast or slow the music is",
                "Dynamics – how loud or soft the music is",
                "Timbre – the special quality of a sound that tells a guitar from a gong",
                "Texture – how many layers of sound there are",
                "Form – how the parts of the music are arranged"
              ] }
          ],
          examples: [
            { title: "Identifying a song type",
              problem: "You hear a slow love song with three beats per measure. It starts in a sad minor key, then turns major. What type of song is it?",
              steps: [
                "Note the clues: a love song, slow tempo, triple time.",
                "The change from minor to major is typical of one lowland Luzon song type.",
                "A harana is defined by its setting (a serenade at night), while this description is about the musical style."
              ],
              answer: "It is a kundiman." },
            { title: "Describing with the elements",
              problem: "Describe a kulintang ensemble performance using three elements of music.",
              steps: [
                "Timbre: the sound is metallic and ringing because gongs are made of metal.",
                "Texture: there are several layers – the kulintang melody, the bigger gongs, and the dabakan drum.",
                "Rhythm: the drum and babandil keep a steady repeating pattern under the melody."
              ],
              answer: "The music has a metallic timbre, a layered texture, and a steady repeating rhythm." }
          ],
          terms: [
            ["folk song", "a traditional song passed down by ear whose composer is usually unknown"],
            ["harana", "a serenade sung at night outside the home of the person being courted"],
            ["kundiman", "a slow Filipino love song in triple time"],
            ["kulintang", "a row of eight small bossed gongs that plays the melody"],
            ["gangsa", "a flat gong of the Cordillera"],
            ["timbre", "the quality or ‘color’ of a sound"]
          ],
          points: [
            "Lowland Luzon music shows Spanish influence; harana and kundiman are its famous love-song types.",
            "The Cordillera uses the gangsa and bamboo instruments; Mindanao is known for the kulintang ensemble.",
            "A rondalla is an ensemble of plucked string instruments.",
            "Rhythm, melody, harmony, tempo, dynamics, timbre, texture and form are the elements of music."
          ]
        },
        {
          title: "Arts: Arts and Crafts of Luzon, Visayas and Mindanao",
          summary: "Filipino communities turn local materials into cloth, pottery, carvings and mats. You will learn famous crafts from each island group and the elements and principles of art used to study them.",
          sections: [
            { heading: "Crafts of Luzon",
              body: [
                "A craft is a useful or decorative object made by hand with skill. Crafts depend on the materials found nearby, so each place develops its own specialty.",
                "In the Ilocos region, weavers make inabel, a strong cotton cloth woven on a wooden loom. Vigan in Ilocos Sur is known for burnay, sturdy clay jars. Paete in Laguna is famous for woodcarving and for taka, figures made of papier-mâché (paper pulp and paste). In Lucban, Quezon, houses are decorated with colorful leaf-shaped rice wafers called kiping during the Pahiyas festival. San Fernando, Pampanga is known for giant parol (lanterns). In the Cordillera, the Ifugao carve the bulul, a wooden figure that guards the rice granary."
              ] },
            { heading: "Crafts of the Visayas and Mindanao",
              body: [
                "Aklan in Panay is known for piña cloth, a fine, sheer fabric woven from pineapple-leaf fibers and used for the barong Tagalog. Iloilo weavers make hablon. Basey in Samar is known for banig, mats woven from dyed tikog grass.",
                "In Mindanao, the T'boli of South Cotabato weave t'nalak from abaca fibers. The weavers are called dreamweavers because the patterns are said to come to them in dreams. The Maranao of Lanao are known for okir, flowing designs based on leaves, vines and curves, carved on wood or metal. Okir decorates the panolong, the carved beam-ends of the torogan (royal house). The sarimanok, a colorful legendary bird, is another Maranao symbol. The Yakan of Basilan weave cloth with bright geometric patterns."
              ] },
            { heading: "Elements and principles of art",
              body: [
                "The elements of art are the basic ingredients an artist uses. The principles of art are the ways the artist arranges those ingredients."
              ],
              list: [
                "Elements: line, shape, form (3-D shape), color, value (lightness or darkness), texture (how a surface feels or looks like it feels), and space",
                "Balance – visual weight is spread evenly",
                "Emphasis – one part stands out and catches the eye first",
                "Rhythm or pattern – elements are repeated",
                "Proportion – the sizes of parts relate well to each other",
                "Contrast – differences are placed side by side, such as light and dark",
                "Unity or harmony – all parts look like they belong together"
              ] }
          ],
          examples: [
            { title: "Matching craft and place",
              problem: "A cousin sends you a fine, almost see-through cloth made from pineapple-leaf fiber. Where in the Philippines was it most likely woven?",
              steps: [
                "Cloth from pineapple-leaf fiber is called piña.",
                "The lesson names Aklan in Panay as the place known for piña weaving.",
                "Inabel is cotton from Ilocos and t'nalak is abaca from South Cotabato, so those do not match."
              ],
              answer: "It is piña cloth, most likely from Aklan in the Visayas." },
            { title: "Analyzing a design",
              problem: "A Yakan cloth shows the same diamond shape repeated in rows of red, yellow and green. Which element and which principle are most obvious?",
              steps: [
                "The diamond is a shape, and red, yellow and green are colors – these are elements.",
                "The diamonds are repeated across the cloth.",
                "Repeating an element creates the principle called rhythm or pattern."
              ],
              answer: "Elements: shape and color. Principle: rhythm (pattern) through repetition." }
          ],
          terms: [
            ["inabel", "handwoven cotton cloth of the Ilocos region"],
            ["piña", "fine cloth woven from pineapple-leaf fibers"],
            ["t'nalak", "abaca cloth woven by the T'boli of South Cotabato"],
            ["okir", "flowing plant-like design of the Maranao"],
            ["texture", "how a surface feels or appears to feel"],
            ["emphasis", "the principle that makes one part of an artwork stand out"]
          ],
          points: [
            "Crafts grow from local materials: cotton in Ilocos, pineapple fiber in Aklan, abaca in South Cotabato.",
            "Okir and the sarimanok are symbols of Maranao art.",
            "Elements are the ingredients of art; principles are how the ingredients are arranged.",
            "Repetition creates rhythm; difference creates contrast."
          ]
        },
        {
          title: "PE: Physical Fitness and Individual and Dual Sports",
          summary: "Physical fitness is the ability to do daily tasks with energy and still have strength left over. You will learn its components, how to plan exercise with FITT, and the basics of individual and dual sports.",
          sections: [
            { heading: "Health-related and skill-related fitness",
              body: [
                "Fitness has two groups of components. Health-related components protect you from illness and help you get through the day. Skill-related components help you perform well in sports and games."
              ],
              list: [
                "Health-related: cardiorespiratory endurance (heart and lungs supplying oxygen for a long time), muscular strength (how much force a muscle can produce once), muscular endurance (how long a muscle can keep working), flexibility (how far a joint can move), and body composition (the amount of fat compared with muscle, bone and other tissues)",
                "Skill-related: agility (changing direction quickly), balance, coordination (senses and body parts working together), power (strength used with speed), reaction time (how fast you respond to a signal), and speed"
              ] },
            { heading: "The FITT principle",
              body: [
                "FITT is a guide for planning exercise. F is Frequency: how often you exercise. I is Intensity: how hard you work. T is Time: how long each session lasts. The last T is Type: what kind of activity you do.",
                "To improve, change one FITT part a little at a time. Always begin with a warm-up of 5 to 10 minutes of light movement and end with a cool-down and gentle stretching. If you feel chest pain, dizziness or trouble breathing, stop and tell a teacher, parent or health professional."
              ] },
            { heading: "Body mass index",
              body: [
                "Body mass index (BMI) is a quick screening number for body composition. BMI = weight in kilograms ÷ (height in meters)². For teenagers the result is compared with charts for age and sex, so let the school nurse or a health worker interpret it."
              ] },
            { heading: "Individual and dual sports",
              body: [
                "In an individual sport you compete alone, as in running events, swimming and arnis forms. In a dual sport you play against one opponent or with one partner, as in badminton and table tennis.",
                "In badminton, a game is played to 21 points and a match is the best of three games. A point is scored on every rally. In table tennis, a game is played to 11 points. In both sports, a side must lead by 2 points to win a close game."
              ] }
          ],
          examples: [
            { title: "Computing BMI",
              problem: "Carlo weighs 50 kg and is 1.60 m tall. Compute his BMI.",
              steps: [
                "Square the height: 1.60 × 1.60 = 2.56.",
                "Divide the weight by this number: 50 ÷ 2.56 = 19.53 (rounded).",
                "The BMI has units of kg/m²."
              ],
              answer: "Carlo's BMI is about 19.5 kg/m²." },
            { title: "Reading a FITT plan",
              problem: "Mia jogs every Monday, Wednesday and Friday for 20 minutes at an easy pace. Identify each FITT part.",
              steps: [
                "Frequency: three times a week.",
                "Intensity: easy (light to moderate) pace.",
                "Time: 20 minutes per session.",
                "Type: jogging, an activity for cardiorespiratory endurance."
              ],
              answer: "F = 3 days a week, I = easy pace, T = 20 minutes, T = jogging." }
          ],
          terms: [
            ["physical fitness", "the ability to do daily tasks with energy and without getting too tired"],
            ["cardiorespiratory endurance", "the ability of the heart and lungs to supply oxygen during long activity"],
            ["flexibility", "the ability of a joint to move through its full range"],
            ["agility", "the ability to change direction quickly"],
            ["FITT", "Frequency, Intensity, Time and Type – a guide for planning exercise"],
            ["dual sport", "a sport played one against one or in pairs"]
          ],
          points: [
            "There are five health-related and six skill-related fitness components.",
            "FITT stands for Frequency, Intensity, Time and Type.",
            "BMI = weight (kg) ÷ height (m)².",
            "Warm up before and cool down after every exercise session."
          ]
        },
        {
          title: "Health: Holistic Health, Adolescent Changes and Nutrition",
          summary: "Health is more than not being sick. This lesson explains the dimensions of holistic health, the changes of adolescence, and how to eat well during your growing years.",
          sections: [
            { heading: "Dimensions of holistic health",
              body: [
                "Holistic health means the health of the whole person. The dimensions are connected: a problem in one affects the others. For example, a student who is always fighting with friends (social) may feel sad (emotional) and lose sleep (physical)."
              ],
              list: [
                "Physical – a body that works well: enough sleep, exercise, good food, hygiene",
                "Mental or intellectual – the ability to learn, think clearly and make decisions",
                "Emotional – understanding and expressing feelings in healthy ways",
                "Social – getting along with family, friends and other people",
                "Moral-spiritual – living by your values and beliefs, and knowing right from wrong"
              ] },
            { heading: "Changes during adolescence",
              body: [
                "Adolescence is the stage between childhood and adulthood. It begins with puberty, the time when the body becomes sexually mature. Chemical messengers called hormones cause a growth spurt (a fast increase in height and weight), changes in voice and body shape, body hair, oily skin and more sweat.",
                "There are also emotional and social changes: stronger feelings, mood swings, wanting more independence, and caring more about what friends think. These changes are normal and happen at a different pace for each person. If a change worries you, talk to a parent, guardian, teacher, school nurse or doctor."
              ] },
            { heading: "Nutrition for teenagers",
              body: [
                "Because you are growing fast, you need the right kinds and amounts of food. Foods can be grouped by what they do. Go foods such as rice, bread and kamote give energy. Grow foods such as fish, eggs, meat, milk and beans build and repair the body. Glow foods – vegetables and fruits – supply vitamins and minerals that protect you from sickness.",
                "The Pinggang Pinoy food guide shows one healthy meal on a plate: about half the plate is vegetables and fruits, and the rest is shared by rice (or another Go food) and fish or meat (Grow food), with water to drink.",
                "Malnutrition means poor nutrition. It includes undernutrition (too little food or nutrients), overnutrition (too much, which can lead to obesity), and a lack of specific nutrients. Too little iron can cause anemia, too little vitamin A can cause night blindness, and too little iodine can cause goiter."
              ] }
          ],
          examples: [
            { title: "Naming the dimension",
              problem: "Ana studies hard and gets good grades, but she has no one to talk to at school and eats lunch alone every day. Which dimension of health needs attention?",
              steps: [
                "Good grades show her mental or intellectual health is doing well.",
                "Her problem is about relationships with other people.",
                "Relationships belong to the social dimension."
              ],
              answer: "Her social health needs attention; she could join a club or talk to the guidance counselor." },
            { title: "Checking a meal",
              problem: "Ben's lunch is two cups of rice, fried chicken and a soft drink. How can he improve it using Pinggang Pinoy?",
              steps: [
                "Rice is a Go food and chicken is a Grow food, so two groups are present.",
                "There are no Glow foods: no vegetables or fruits.",
                "The soft drink adds sugar but few nutrients.",
                "Cut the rice to one cup, add vegetables such as pinakbet and a banana, and drink water."
              ],
              answer: "Add vegetables and fruit to fill about half the plate, reduce the rice, and replace the soft drink with water." }
          ],
          terms: [
            ["holistic health", "the health of the whole person in all dimensions"],
            ["adolescence", "the stage of life between childhood and adulthood"],
            ["puberty", "the time when the body becomes sexually mature"],
            ["hormones", "chemical messengers that control growth and body changes"],
            ["malnutrition", "poor nutrition from too little, too much or the wrong balance of nutrients"]
          ],
          points: [
            "The dimensions of health are physical, mental, emotional, social and moral-spiritual, and they affect one another.",
            "Changes in puberty are normal and come at a different pace for each person.",
            "Go foods give energy, Grow foods build the body, Glow foods protect it.",
            "In Pinggang Pinoy, about half the plate is vegetables and fruits."
          ]
        }
      ],
      questions: [
        ["Which song type is a slow Filipino love song in triple time that often moves from a minor key to a major key?", "Kundiman", "Ambahan", "Rondalla", "Kulintang", 0, "The kundiman is a slow love song with three beats per measure that often begins in minor and ends in major."],
        ["In a kulintang ensemble, which instrument carries the melody?", "The kulintang, a row of eight small gongs", "The dabakan, a single-headed drum", "The gangsa, a flat Cordillera gong", "The kudyapi, a two-stringed lute", 0, "The kulintang's eight small bossed gongs play the melody while the larger gongs and the dabakan support it."],
        ["A student says, “I can tell it is a guitar and not a flute even when they play the same note.” Which element of music is the student describing?", "Timbre", "Tempo", "Dynamics", "Form", 0, "Timbre is the quality of sound that lets us tell one instrument or voice from another."],
        ["Which instrument belongs to the Cordillera highlands?", "Gangsa", "Bandurria", "Agung", "Octavina", 0, "The gangsa is the flat gong of the Cordillera; the bandurria and octavina are rondalla instruments and the agung is from Mindanao."],
        ["T'nalak cloth of the T'boli is woven from which material?", "Abaca fibers", "Pineapple-leaf fibers", "Cotton threads", "Tikog grass", 1, "T'nalak is woven from abaca; pineapple fiber is used for piña, cotton for inabel and tikog for Basey mats."],
        ["Okir, a flowing design based on leaves and vines, is associated with which group?", "The Maranao of Lanao", "The Ifugao of the Cordillera", "The Ilocano of Ilocos Sur", "The Yakan of Basilan", 1, "Okir is the curving plant-like design of the Maranao, seen on the panolong of the torogan."],
        ["A poster has one large bright red sun while everything else is small and gray. Which principle of art is used most strongly?", "Emphasis", "Rhythm", "Proportion", "Unity", 1, "The sun stands out and catches the eye first, which is emphasis."],
        ["Which of these is an element of art, not a principle?", "Texture", "Balance", "Contrast", "Emphasis", 1, "Texture is one of the elements (ingredients) of art; balance, contrast and emphasis are principles of arrangement."],
        ["Which is a health-related component of physical fitness?", "Flexibility", "Agility", "Reaction time", "Coordination", 2, "Flexibility is health-related; agility, reaction time and coordination are skill-related components."],
        ["Liza weighs 45 kg and is 1.50 m tall. What is her BMI?", "20 kg/m²", "30 kg/m²", "15 kg/m²", "25 kg/m²", 2, "1.50² = 2.25, and 45 ÷ 2.25 = 20."],
        ["Jun changes his workout from 20 minutes to 30 minutes per session. Which part of FITT did he change?", "Time", "Frequency", "Intensity", "Type", 2, "Time is how long each session lasts; frequency is how often and intensity is how hard."],
        ["Which pair are both dual sports?", "Badminton and table tennis", "Swimming and basketball", "Volleyball and running", "Arnis forms and softball", 2, "Badminton and table tennis are played against one opponent or with one partner, which makes them dual sports."],
        ["Paolo knows how to calm himself down and talk about his feelings when he is angry. Which dimension of health does this show?", "Emotional health", "Physical health", "Social health", "Intellectual health", 3, "Understanding and expressing feelings in healthy ways is emotional health."],
        ["What causes the growth spurt and other body changes during puberty?", "Hormones", "Vitamins", "Go foods", "Exercise", 3, "Hormones are chemical messengers that trigger the growth spurt and other changes of puberty."],
        ["According to Pinggang Pinoy, about how much of the plate should be vegetables and fruits?", "About one half", "About one tenth", "About one fifth", "The whole plate", 3, "Pinggang Pinoy shows about half the plate filled with vegetables and fruits (Glow foods)."],
        ["A lack of which nutrient can cause anemia?", "Iron", "Iodine", "Vitamin A", "Sugar", 3, "Too little iron can cause anemia; lack of iodine can cause goiter and lack of vitamin A can cause night blindness."]
      ]
    },
    8: {
      course: "Asian Music and Arts, Team Sports, and Family and Community Health",
      lessons: [
        {
          title: "Music: Music of Southeast, East and South Asia",
          summary: "Our Asian neighbors have rich musical traditions. You will meet their famous ensembles and instruments and learn to classify any instrument by how it makes sound.",
          sections: [
            { heading: "Classifying instruments by how sound is made",
              body: [
                "All sound comes from vibration, a fast back-and-forth movement. A widely used system groups instruments by what vibrates."
              ],
              list: [
                "Aerophone – air vibrates, as in flutes and trumpets",
                "Chordophone – a stretched string vibrates, as in guitars and zithers",
                "Idiophone – the body of the instrument itself vibrates, as in gongs, xylophones and bamboo clappers",
                "Membranophone – a stretched skin (membrane) vibrates, as in drums"
              ] },
            { heading: "Southeast Asian ensembles",
              body: [
                "The gamelan of Indonesia is an ensemble made mostly of bronze gongs and metallophones (instruments with metal bars struck with mallets), together with drums. Javanese gamelan is generally slower and softer, while Balinese gamelan is faster, louder and more brilliant. Like the Philippine kulintang, it belongs to the gong traditions of Southeast Asia.",
                "The piphat of Thailand combines the pi, a reed wind instrument, with xylophones such as the ranat ek, circles of small gongs, and drums. It accompanies court ceremonies, dance and theater. A similar ensemble in Cambodia is called the pinpeat."
              ] },
            { heading: "East and South Asian instruments",
              body: [
                "Much East Asian music uses the pentatonic scale, a scale of five notes. Familiar folk songs include Sakura from Japan, Mo Li Hua (Jasmine Flower) from China and Arirang from Korea."
              ],
              list: [
                "Japan: koto (13-string zither), shamisen (3-string plucked lute), shakuhachi (bamboo flute), taiko (drums)",
                "China: erhu (2-string bowed fiddle), pipa (4-string plucked lute), dizi (bamboo flute)",
                "Korea: gayageum (zither), janggu (hourglass-shaped drum)",
                "India: sitar (long-necked plucked lute), tabla (pair of hand drums)"
              ] },
            { heading: "Raga and tala",
              body: [
                "Indian classical music is built on two ideas. A raga is a melodic framework: a set of notes and typical phrases linked to a mood. A tala is a rhythmic cycle: a fixed number of beats that repeats. The performer improvises (creates on the spot) inside these rules."
              ] }
          ],
          examples: [
            { title: "Classifying instruments",
              problem: "Classify the koto, shakuhachi, tabla and a gamelan gong.",
              steps: [
                "Koto: its strings vibrate, so it is a chordophone.",
                "Shakuhachi: it is a flute, so the air inside vibrates – an aerophone.",
                "Tabla: a stretched skin is struck – a membranophone.",
                "Gong: the metal body itself vibrates – an idiophone."
              ],
              answer: "Koto – chordophone; shakuhachi – aerophone; tabla – membranophone; gong – idiophone." },
            { title: "Comparing two gamelan styles",
              problem: "You listen to two gamelan recordings. Recording A is calm, slow and soft. Recording B is fast, loud and has sudden changes. Which is more likely Javanese and which Balinese?",
              steps: [
                "Javanese gamelan is described as generally slower and softer.",
                "Balinese gamelan is described as faster, louder and more brilliant.",
                "Match each description to the recording."
              ],
              answer: "Recording A is more likely Javanese; Recording B is more likely Balinese." }
          ],
          terms: [
            ["gamelan", "Indonesian ensemble of gongs, metallophones and drums"],
            ["piphat", "Thai ensemble of a reed wind instrument with xylophones, gongs and drums"],
            ["idiophone", "an instrument whose own body vibrates to make sound"],
            ["pentatonic scale", "a scale with five notes"],
            ["raga", "a melodic framework in Indian music"],
            ["tala", "a repeating rhythmic cycle in Indian music"]
          ],
          points: [
            "Instruments are classified by what vibrates: air, string, the body itself, or a skin.",
            "Gamelan is from Indonesia; piphat is from Thailand.",
            "The koto, erhu, pipa, gayageum and sitar are chordophones.",
            "Raga organizes melody and tala organizes rhythm in Indian music."
          ]
        },
        {
          title: "Arts: Arts of Southeast and East Asia",
          summary: "From wax-dyed cloth to folded paper, Asian arts combine beauty, skill and meaning. This lesson explains how five famous art forms are made and what they express.",
          sections: [
            { heading: "Batik: drawing with wax",
              body: [
                "Batik is a way of decorating cloth that is practiced in Indonesia and Malaysia, among other places. It uses the wax-resist method. Hot wax is applied to the parts of the cloth that should keep their color. The cloth is dipped in dye, and the waxed parts resist the dye. When the wax is removed, the pattern appears. The steps can be repeated with other colors.",
                "Hand-drawn batik uses a small pen-like tool with a spout, called a canting, to draw fine wax lines. Patterns can also be stamped with a metal block."
              ] },
            { heading: "Wayang kulit: shadow puppet theater",
              body: [
                "Wayang kulit is the shadow puppet theater of Indonesia. The puppets are flat figures cut from leather and mounted on rods. A lamp throws their shadows onto a white screen. One master puppeteer, the dalang, moves all the puppets and speaks all the voices, usually with gamelan music. The stories often come from old epics."
              ] },
            { heading: "Calligraphy and painting in East Asia",
              body: [
                "Calligraphy is the art of beautiful writing. In China, Japan and Korea it is done with a brush and ink, and it is respected as highly as painting. The brush, ink, paper and inkstone are called the Four Treasures of the Study. A calligrapher controls the thickness, speed and energy of every stroke, so the writing shows the writer's character as well as the words.",
                "Traditional East Asian painting uses the same tools. Favorite subjects are landscapes, flowers, birds and bamboo, often with empty space left on purpose."
              ] },
            { heading: "Ukiyo-e and origami of Japan",
              body: [
                "Ukiyo-e means ‘pictures of the floating world’. These are Japanese woodblock prints. A design is carved on wooden blocks, one block for each color; the blocks are inked and pressed on paper, so many copies can be made. A famous example is The Great Wave off Kanagawa by Katsushika Hokusai.",
                "Origami is the art of paper folding; the name comes from the Japanese words for ‘fold’ and ‘paper’. In traditional origami a single sheet is folded into a figure such as a crane, without cutting or gluing."
              ] }
          ],
          examples: [
            { title: "Explaining the batik process",
              problem: "On a blue batik cloth there are white flowers. How did the flowers stay white?",
              steps: [
                "Batik uses wax to resist dye.",
                "Before dyeing, the artist covered the flower shapes with hot wax.",
                "The cloth was dipped in blue dye; the dye could not reach the waxed parts.",
                "The wax was removed, showing the original white cloth."
              ],
              answer: "The flower areas were covered with wax, which blocked the blue dye." },
            { title: "Identifying an art form",
              problem: "A picture shows a huge wave and a small mountain far away. It was printed from carved blocks of wood and exists in many copies. What art form is it?",
              steps: [
                "Carved wooden blocks and many copies point to printmaking.",
                "Japanese woodblock prints are called ukiyo-e.",
                "The wave and mountain match Hokusai's well-known print."
              ],
              answer: "It is an ukiyo-e woodblock print, The Great Wave off Kanagawa." }
          ],
          terms: [
            ["batik", "cloth decorated by the wax-resist dyeing method"],
            ["canting", "a small spouted tool for drawing lines of hot wax"],
            ["wayang kulit", "Indonesian shadow puppet theater using flat leather puppets"],
            ["dalang", "the master puppeteer of wayang kulit"],
            ["calligraphy", "the art of beautiful writing"],
            ["ukiyo-e", "Japanese woodblock prints; ‘pictures of the floating world’"]
          ],
          points: [
            "In batik, wax protects parts of the cloth from dye.",
            "Wayang kulit uses leather puppets, a lamp, a screen and a dalang.",
            "Brush, ink, paper and inkstone are the Four Treasures of the Study.",
            "Ukiyo-e are woodblock prints; origami is paper folding."
          ]
        },
        {
          title: "PE: Team Sports and Fitness Planning",
          summary: "Team sports build fitness, skill and cooperation. You will learn the basics of basketball and volleyball and how to write a simple fitness plan.",
          sections: [
            { heading: "Basketball basics",
              body: [
                "Basketball was invented in 1891 by James Naismith in Springfield, Massachusetts, in the United States. Two teams of five players on the court try to shoot the ball through the opponent's hoop.",
                "The basic skills are dribbling (bouncing the ball with one hand while moving), passing (chest, bounce and overhead passes), shooting and rebounding (getting the ball after a missed shot). A free throw is worth 1 point, a field goal inside the three-point line 2 points, and a shot from beyond the line 3 points. Two common violations are traveling (moving with the ball without dribbling) and double dribble (dribbling with two hands at once, or dribbling again after stopping)."
              ] },
            { heading: "Volleyball basics",
              body: [
                "Volleyball was invented in 1895 by William G. Morgan, who first called it mintonette. Two teams of six players are separated by a net. A team may touch the ball at most three times before sending it over, and one player may not hit it twice in a row. The usual pattern is pass, set, attack.",
                "The basic skills are the serve, the forearm pass or dig, the set, the spike or attack, and the block. In rally scoring, a point is scored on every rally. A set is won by the first team to reach 25 points with a lead of at least 2; a deciding fifth set is played to 15. When a team wins back the serve, its players rotate one position clockwise."
              ] },
            { heading: "Planning your fitness",
              body: [
                "A good plan starts with a SMART goal: Specific, Measurable, Attainable, Relevant and Time-bound. ‘Get fit’ is vague. ‘Jog 2 km without stopping by the end of eight weeks’ is SMART.",
                "Apply these training principles in your plan. Consult a health professional first if you have a medical condition."
              ],
              list: [
                "Overload – do a little more than your body is used to",
                "Progression – increase the load gradually, not suddenly",
                "Specificity – train the component you want to improve",
                "Reversibility – fitness is lost when you stop training"
              ] }
          ],
          examples: [
            { title: "Computing a basketball score",
              problem: "A team makes 8 two-point field goals, 3 three-point shots and 5 free throws. What is its total score?",
              steps: [
                "Two-point goals: 8 × 2 = 16.",
                "Three-point shots: 3 × 3 = 9.",
                "Free throws: 5 × 1 = 5.",
                "Add: 16 + 9 + 5 = 30."
              ],
              answer: "The team scored 30 points." },
            { title: "Making a goal SMART",
              problem: "Rica's goal is “I want to be better at volleyball.” Rewrite it as a SMART goal.",
              steps: [
                "Specific: choose one skill, for example the underhand serve.",
                "Measurable: count successful serves out of 10 tries.",
                "Attainable and relevant: she now makes 4 of 10, so 8 of 10 is a realistic target for her sport.",
                "Time-bound: set a deadline of six weeks."
              ],
              answer: "“In six weeks, I will land 8 out of 10 underhand serves inside the court by practicing three times a week.”" }
          ],
          terms: [
            ["dribbling", "bouncing the ball continuously with one hand"],
            ["traveling", "a violation: moving with the ball without dribbling"],
            ["rally scoring", "a system in which a point is scored on every rally"],
            ["rotation", "clockwise change of positions in volleyball when a team wins back the serve"],
            ["SMART goal", "a goal that is Specific, Measurable, Attainable, Relevant and Time-bound"],
            ["overload", "the principle of doing more than the body is used to in order to improve"]
          ],
          points: [
            "Basketball: 5 players per team on court; shots are worth 1, 2 or 3 points.",
            "Volleyball: 6 players per team; at most 3 touches per side; sets go to 25 with a 2-point lead.",
            "James Naismith invented basketball (1891); William G. Morgan invented volleyball (1895).",
            "Use SMART goals and the principles of overload, progression, specificity and reversibility."
          ]
        },
        {
          title: "Health: Family Life, Communicable Diseases, and Tobacco and Alcohol",
          summary: "Healthy families and healthy choices protect you and your community. This lesson covers family life, how infections spread and are prevented, and the dangers of cigarettes and alcohol.",
          sections: [
            { heading: "Family life and relationships",
              body: [
                "The family is the basic unit of society and the first place where we learn love, respect and responsibility. Healthy families communicate openly, share tasks, and support each member.",
                "In the teen years, friendships deepen and attraction to others may begin. Healthy relationships are based on respect, honesty and consent; no one should pressure you to do something you are not ready for. Marriage and parenthood are serious lifelong commitments that need emotional maturity, financial readiness and a clear plan. That is why teenagers are encouraged to finish their studies first. If you feel pressured or unsafe in a relationship, talk to a parent, guidance counselor or another trusted adult."
              ] },
            { heading: "How communicable diseases spread",
              body: [
                "A communicable disease is one that can pass from one person, animal or object to another. It is caused by a pathogen (germ), such as bacteria, viruses, fungi or parasites. Infection follows six links called the chain of infection."
              ],
              list: [
                "Pathogen – the germ, for example the dengue virus",
                "Reservoir – where the germ lives, such as a sick person",
                "Portal of exit – how it leaves, such as through coughing",
                "Mode of transmission – how it travels: air, touch, food, water or insects",
                "Portal of entry – how it gets into a new person, such as the nose or a wound",
                "Susceptible host – a person whose body cannot fight the germ well"
              ] },
            { heading: "Breaking the chain",
              body: [
                "Breaking any link stops the disease. Wash your hands with soap and water for at least 20 seconds. Cover coughs and sneezes. Get the vaccines recommended by health workers. Drink safe water and eat well-cooked food. Dengue is spread by Aedes mosquitoes, so empty and cover containers where water collects. Tuberculosis (TB) is caused by bacteria that spread through the air; it can be cured when the full course of medicine is taken. If you have a fever for several days or a cough for two weeks or more, go to the health center."
              ] },
            { heading: "Tobacco and alcohol",
              body: [
                "Cigarette smoke contains nicotine (the substance that causes addiction), tar (a sticky substance that damages the lungs) and carbon monoxide (a poisonous gas that reduces the oxygen carried by blood). Smoking is linked to lung cancer, heart disease and other illnesses. Secondhand smoke, breathed in by people near a smoker, is harmful too. Republic Act 9211, the Tobacco Regulation Act of 2003, bans selling tobacco to minors and smoking in many public places.",
                "Alcohol is a depressant: it slows down the brain. It weakens judgment and coordination, and heavy drinking over many years damages the liver. Tobacco and alcohol are called gateway drugs because their use may lead to trying more dangerous drugs. The safest choice for teenagers is not to start; practice saying no firmly and walking away."
              ] }
          ],
          examples: [
            { title: "Breaking the chain of infection",
              problem: "Several families in a barangay have dengue. Which links of the chain can the community break, and how?",
              steps: [
                "The pathogen is the dengue virus; it travels through the bite of Aedes mosquitoes (mode of transmission).",
                "Mosquitoes lay eggs in still water, so removing stagnant water in tires, cans and flower vases reduces them.",
                "Long sleeves, repellents and screens block the portal of entry – the skin bitten by mosquitoes.",
                "Anyone with high fever should be brought to the health center early."
              ],
              answer: "Clean up stagnant water to stop transmission, protect skin from bites, and seek early medical care." },
            { title: "Refusing an offer",
              problem: "At a party a classmate offers Dan a cigarette and says, “One stick won't hurt.” What is a healthy response?",
              steps: [
                "Recall the facts: nicotine is addictive, so ‘just one’ can lead to more.",
                "Say no clearly and firmly: “No, thanks. I don't smoke.”",
                "Give a reason or change the topic if he wants to, then move away from the pressure.",
                "If the pressure continues, leave and tell a trusted adult."
              ],
              answer: "Dan should refuse firmly, walk away, and seek support from a trusted adult if needed." }
          ],
          terms: [
            ["communicable disease", "an illness that can spread from one person, animal or object to another"],
            ["pathogen", "a germ that causes disease"],
            ["chain of infection", "the six links needed for an infection to spread"],
            ["nicotine", "the addictive substance in tobacco"],
            ["secondhand smoke", "smoke breathed in by people near a smoker"],
            ["depressant", "a substance that slows down the brain and body"]
          ],
          points: [
            "Healthy relationships are built on respect, honesty and consent.",
            "Breaking any link in the chain of infection stops a disease from spreading.",
            "Handwashing, vaccination and a clean environment are key preventive measures.",
            "Nicotine is addictive, and alcohol is a depressant; the safest choice for teens is not to start."
          ]
        }
      ],
      questions: [
        ["A drum makes sound when its stretched skin vibrates. How is it classified?", "Membranophone", "Idiophone", "Chordophone", "Aerophone", 0, "An instrument whose stretched skin or membrane vibrates is a membranophone."],
        ["The gamelan ensemble comes from which country?", "Indonesia", "Thailand", "Japan", "India", 0, "The gamelan, made mostly of gongs and metallophones, is from Indonesia."],
        ["Which pair of instruments are both chordophones?", "Koto and sitar", "Tabla and taiko", "Shakuhachi and dizi", "Janggu and gong", 0, "The koto and sitar both make sound with vibrating strings."],
        ["In Indian classical music, what is a tala?", "A repeating rhythmic cycle", "A melodic framework for a mood", "A long-necked plucked lute", "A scale made of five notes", 0, "Tala is the rhythmic cycle; the melodic framework is the raga."],
        ["In batik making, what is the purpose of the wax?", "It keeps dye away from parts of the cloth", "It makes the dye color much brighter", "It glues extra threads onto the cloth", "It makes the finished cloth waterproof", 1, "Batik is a wax-resist method: waxed areas resist the dye and keep their earlier color."],
        ["Who is the dalang in wayang kulit?", "The master puppeteer", "The leather carver", "The gamelan drummer", "The main puppet hero", 1, "The dalang moves all the puppets and speaks all the voices."],
        ["Which set lists the Four Treasures of the Study?", "Brush, ink, paper and inkstone", "Wax, dye, cloth and canting", "Wood, knife, ink and paper", "Lamp, screen, rod and leather", 1, "East Asian calligraphy and painting use the brush, ink, paper and inkstone."],
        ["Mika folds one square sheet of paper into a crane without cutting or gluing. Which art form is she practicing?", "Origami", "Ukiyo-e", "Batik", "Calligraphy", 1, "Origami is the Japanese art of paper folding."],
        ["How many players does each team have on the court in basketball and in volleyball?", "5 in basketball and 6 in volleyball", "6 in basketball and 5 in volleyball", "5 in basketball and 5 in volleyball", "6 in basketball and 6 in volleyball", 2, "Basketball has five players per team on court; volleyball has six."],
        ["A basketball team makes 10 two-point field goals, 4 three-point shots and 6 free throws. What is its score?", "38 points", "36 points", "40 points", "34 points", 2, "10 × 2 = 20, 4 × 3 = 12, 6 × 1 = 6; 20 + 12 + 6 = 38."],
        ["What is the greatest number of touches a volleyball team may use before sending the ball over the net?", "Three", "Two", "Four", "Five", 2, "A team may touch the ball at most three times, usually pass, set and attack."],
        ["Leo stopped training for two months and found that he tires more easily than before. Which training principle explains this?", "Reversibility", "Specificity", "Overload", "Progression", 2, "Reversibility means fitness gains are lost when training stops."],
        ["In the chain of infection, coughing by a sick person is an example of which link?", "Portal of exit", "Portal of entry", "Susceptible host", "Reservoir", 3, "Coughing is a way the germ leaves the sick person, so it is a portal of exit."],
        ["Which action best helps prevent the spread of dengue in a barangay?", "Emptying containers of stagnant water", "Covering the mouth when coughing", "Avoiding sharing spoons and forks", "Taking the full course of TB medicine", 3, "Dengue is spread by Aedes mosquitoes that breed in still water, so removing stagnant water breaks the chain."],
        ["Which substance in cigarettes causes addiction?", "Nicotine", "Tar", "Carbon monoxide", "Ash", 3, "Nicotine is the addictive substance; tar damages the lungs and carbon monoxide reduces oxygen in the blood."],
        ["Why is alcohol called a depressant?", "It slows down the brain and body", "It always makes a person feel sad", "It speeds up the heart and lungs", "It lowers the amount of body fat", 3, "A depressant slows the activity of the brain, which weakens judgment and coordination."]
      ]
    },
    9: {
      course: "Western Classical Music and Art, Social and Festival Dances, and Community Health",
      lessons: [
        {
          title: "Music: Western Classical Music from Medieval to Romantic",
          summary: "Western music changed greatly over about a thousand years. Knowing the five main periods, their sound and their composers helps you recognize and enjoy what you hear.",
          sections: [
            { heading: "Medieval and Renaissance periods",
              body: [
                "The Medieval period (roughly 700 to 1400) was centered on the Church. Its best-known music is Gregorian chant, named after Pope Gregory I. Chant is monophonic, meaning it has a single melody line with no harmony. It is sung in Latin without instruments and has a free, flowing rhythm with no regular beat. Outside the church, traveling poet-musicians called troubadours sang secular (non-religious) songs.",
                "In the Renaissance period (about 1400 to 1600), music became polyphonic: several independent melody lines are sung at the same time. Voices often imitate one another. Two important forms were the Mass (sacred) and the madrigal (a secular song for several voices). Giovanni Pierluigi da Palestrina is the best-known composer of Renaissance sacred music."
              ] },
            { heading: "Baroque period (about 1600 to 1750)",
              body: [
                "Baroque music is grand and richly decorated, with many ornaments (extra decorative notes). It has a strong steady beat and a continuous bass line, often played on the harpsichord, a keyboard instrument whose strings are plucked. New forms appeared: the concerto (a soloist with an orchestra), the fugue (one melody imitated by several voices in turn), and the opera and oratorio (large works for voices and orchestra).",
                "Key composers are Johann Sebastian Bach, George Frideric Handel, who wrote the oratorio Messiah, and Antonio Vivaldi, who wrote The Four Seasons."
              ] },
            { heading: "Classical period (about 1750 to 1820)",
              body: [
                "Classical music values balance, clarity and elegance. The texture is mostly homophonic: one clear melody with accompaniment. Phrases are even and easy to follow. The piano replaced the harpsichord, and the symphony (a long work for orchestra, usually in four movements) and sonata became central forms.",
                "Key composers are Franz Joseph Haydn, called the Father of the Symphony, Wolfgang Amadeus Mozart, and Ludwig van Beethoven, whose music bridges the Classical and Romantic periods."
              ] },
            { heading: "Romantic period (about 1820 to 1900)",
              body: [
                "Romantic composers put personal feeling first. The music has wide changes in dynamics and tempo, long expressive melodies and a bigger orchestra. Program music, which tells a story or paints a scene without words, became popular, and many composers used the folk music of their own countries (nationalism).",
                "Key composers include Frédéric Chopin, who wrote almost only for the piano, Franz Schubert, known for his art songs, and Pyotr Ilyich Tchaikovsky, composer of the ballets Swan Lake and The Nutcracker."
              ] }
          ],
          examples: [
            { title: "Naming the period by ear",
              problem: "You hear men singing one melody together in Latin, with no instruments and no clear beat. Which period is it from?",
              steps: [
                "One melody only means the texture is monophonic.",
                "Latin words and no instruments suggest church music.",
                "A free rhythm without a regular beat is a feature of Gregorian chant."
              ],
              answer: "It is Gregorian chant from the Medieval period." },
            { title: "Comparing two periods",
              problem: "Piece A has a harpsichord, constant motion and many ornaments. Piece B has a piano, a clear singable melody and balanced phrases. Assign each to a period.",
              steps: [
                "The harpsichord and heavy ornamentation are marks of the Baroque.",
                "The piano replaced the harpsichord in the Classical period.",
                "Clear melody with accompaniment and balanced phrases describe Classical style."
              ],
              answer: "Piece A is Baroque; Piece B is Classical." }
          ],
          terms: [
            ["monophonic", "having a single melody line with no harmony"],
            ["polyphonic", "having several independent melody lines at the same time"],
            ["homophonic", "having one main melody with accompaniment"],
            ["concerto", "a work for a solo instrument with orchestra"],
            ["symphony", "a long work for orchestra, usually in four movements"],
            ["program music", "instrumental music that tells a story or describes a scene"]
          ],
          points: [
            "Medieval: monophonic Gregorian chant. Renaissance: polyphony, Mass and madrigal, Palestrina.",
            "Baroque: ornate, harpsichord, concerto and fugue; Bach, Handel, Vivaldi.",
            "Classical: balanced and clear, symphony and sonata; Haydn, Mozart, Beethoven.",
            "Romantic: emotional and expressive, program music; Chopin, Schubert, Tchaikovsky."
          ]
        },
        {
          title: "Arts: Western Classical Art Traditions",
          summary: "From Egyptian tombs to Baroque paintings, Western art reflects what each age believed and valued. This lesson gives the features and key artists of each period.",
          sections: [
            { heading: "Egyptian, Greek and Roman art",
              body: [
                "Ancient Egyptian art served religion and the afterlife. Tomb walls were painted for the dead, and writing used picture symbols called hieroglyphics. Figures follow strict rules: the head and legs are shown from the side, but the eye and shoulders from the front. Important people are drawn larger.",
                "The ancient Greeks admired the ideal human body: balanced, athletic and perfect. Their temples, such as the Parthenon in Athens, use columns in three orders: Doric (plain), Ionic (with scrolls) and Corinthian (with carved leaves).",
                "The Romans learned from the Greeks but preferred realism: their portraits show wrinkles and all. They were great builders who used the arch, the dome and concrete, as seen in the Colosseum and the Pantheon in Rome. They also made mosaics, pictures formed from small pieces of colored stone or glass."
              ] },
            { heading: "Medieval art",
              body: ["Medieval art in Europe was mostly made for the Church and taught religious stories to people who could not read. Three styles are important."],
              list: [
                "Byzantine – glittering mosaics with gold backgrounds and flat, solemn figures",
                "Romanesque – churches with thick walls, rounded arches and small windows",
                "Gothic – tall churches with pointed arches, flying buttresses (outside supports) and large stained-glass windows, such as Notre-Dame in Paris"
              ] },
            { heading: "Renaissance art",
              body: [
                "Renaissance means ‘rebirth’ – a renewed interest in Greek and Roman learning, beginning in Italy. Artists studied anatomy and nature to make figures lifelike. They used linear perspective, a system that makes a flat picture look deep by having parallel lines meet at a vanishing point. Humanism, the belief in the worth and ability of the human person, guided their subjects."
              ],
              list: [
                "Leonardo da Vinci – Mona Lisa, The Last Supper",
                "Michelangelo – the statue David, the ceiling of the Sistine Chapel",
                "Raphael – The School of Athens"
              ] },
            { heading: "Baroque art",
              body: [
                "Baroque art, which followed the Renaissance, is dramatic and full of movement and emotion. Painters used chiaroscuro, a strong contrast between light and dark, to make scenes look like a spotlighted stage. Key artists are the painter Caravaggio, the sculptor Bernini, and the Dutch painter Rembrandt, who painted The Night Watch."
              ] }
          ],
          examples: [
            { title: "Identifying a building style",
              problem: "A church is very tall, with pointed arches and huge windows of colored glass. Is it Romanesque or Gothic?",
              steps: [
                "Romanesque churches have thick walls, rounded arches and small windows.",
                "Gothic churches have pointed arches and large stained-glass windows.",
                "The description matches the Gothic list."
              ],
              answer: "It is a Gothic church." },
            { title: "Dating a painting by style",
              problem: "A painting shows a dark room where a beam of light falls sharply on the faces of surprised people. Which period does it most likely belong to?",
              steps: [
                "The strong light-dark contrast is chiaroscuro.",
                "The scene is dramatic and emotional, like a stage.",
                "These are marks of the Baroque rather than the calm balance of the Renaissance."
              ],
              answer: "It is most likely a Baroque painting, in the manner of Caravaggio." }
          ],
          terms: [
            ["hieroglyphics", "the picture-symbol writing of ancient Egypt"],
            ["mosaic", "a picture made of small pieces of colored stone or glass"],
            ["Gothic", "medieval style with pointed arches and stained glass"],
            ["perspective", "a system for showing depth on a flat surface"],
            ["humanism", "belief in the worth and abilities of the human person"],
            ["chiaroscuro", "strong contrast of light and dark in a picture"]
          ],
          points: [
            "Egyptian art served the afterlife; Greek art sought the ideal; Roman art was realistic and practical.",
            "Romanesque means rounded arches and thick walls; Gothic means pointed arches and stained glass.",
            "Renaissance artists used perspective and anatomy: Leonardo, Michelangelo, Raphael.",
            "Baroque art is dramatic, with strong light and dark: Caravaggio, Bernini, Rembrandt."
          ]
        },
        {
          title: "PE: Social Dances, Festival Dances and Weight Management",
          summary: "Dancing is exercise, culture and friendship in one. You will learn the families of social dance, famous Philippine festival dances, and how active living helps manage weight.",
          sections: [
            { heading: "Social dances and dance mixers",
              body: [
                "Social dances are dances done for recreation and to meet people, usually with a partner. In ballroom dancing they form two groups."
              ],
              list: [
                "Latin American dances: cha-cha-cha, rumba, samba, paso doble and jive – lively, with strong hip action",
                "Modern Standard dances: waltz, tango, foxtrot, quickstep and Viennese waltz – smooth, with partners in a closed hold moving around the floor"
              ] },
            { heading: "Rhythm, etiquette and mixers",
              body: [
                "The cha-cha-cha comes from Cuba and is danced in 4/4 time; a common count is ‘two, three, cha-cha-cha’. The waltz is in 3/4 time, counted ‘one, two, three’ with the accent on one.",
                "A dance mixer is a social dance in which partners change during the dance, so that everyone gets to meet. Good dance etiquette (polite behavior) matters: ask politely, accept or decline kindly, keep a respectful hold, say thank you, and stay clean and neatly dressed."
              ] },
            { heading: "Festival dances of the Philippines",
              body: [
                "Festival dances are performed by a community, usually in the streets, to celebrate. Some honor a patron saint or religious tradition; others celebrate a harvest, a product or local history."
              ],
              list: [
                "Sinulog – Cebu City, in honor of the Santo Niño",
                "Ati-Atihan – Kalibo, Aklan",
                "Dinagyang – Iloilo City",
                "Panagbenga – Baguio City, a flower festival",
                "MassKara – Bacolod City, known for smiling masks",
                "Kadayawan – Davao City, a thanksgiving for harvest"
              ] },
            { heading: "Lifestyle and weight management",
              body: [
                "Weight management means keeping a healthy body weight through balanced eating and regular activity – not through crash diets or skipping meals. Dancing is a good moderate-to-vigorous activity: it raises the heart rate and uses large muscles.",
                "A sedentary lifestyle – long hours of sitting with little movement – raises the risk of obesity, heart disease and diabetes. Young people are advised to be active for an average of at least 60 minutes a day. If you are worried about your weight, ask a doctor, nurse or nutritionist rather than following fad diets online."
              ] }
          ],
          examples: [
            { title: "Classifying ballroom dances",
              problem: "Group these dances: tango, samba, waltz, jive.",
              steps: [
                "Recall the Latin American list: cha-cha-cha, rumba, samba, paso doble, jive.",
                "Recall the Modern Standard list: waltz, tango, foxtrot, quickstep, Viennese waltz.",
                "Samba and jive are in the first list; tango and waltz are in the second."
              ],
              answer: "Latin American: samba and jive. Modern Standard: tango and waltz." },
            { title: "Adding up activity minutes",
              problem: "On Saturday, Joy rehearses a festival dance for 35 minutes and walks to the palengke and back for 15 minutes. Does she reach 60 minutes? If not, how many more minutes does she need?",
              steps: [
                "Add the minutes: 35 + 15 = 50.",
                "Compare with the target: 50 is less than 60.",
                "Subtract: 60 − 50 = 10."
              ],
              answer: "No. She needs 10 more minutes of activity, such as a short bike ride." }
          ],
          terms: [
            ["social dance", "a dance done for recreation and meeting people, usually with a partner"],
            ["dance mixer", "a social dance in which dancers change partners"],
            ["etiquette", "polite and respectful behavior expected in a social setting"],
            ["festival dance", "a community dance performed to celebrate an event or tradition"],
            ["sedentary lifestyle", "a way of living with much sitting and little physical activity"]
          ],
          points: [
            "Ballroom dances are grouped into Latin American and Modern Standard.",
            "Cha-cha-cha is in 4/4 time; the waltz is in 3/4 time.",
            "Sinulog is from Cebu, Ati-Atihan from Kalibo, Panagbenga from Baguio, MassKara from Bacolod.",
            "Healthy weight comes from balanced eating and at least 60 minutes of daily activity, not crash diets."
          ]
        },
        {
          title: "Health: Community Health, Drug-Abuse Prevention and First Aid",
          summary: "Your health depends on your surroundings and your choices. This lesson covers environmental health, why to stay away from dangerous drugs, and first aid for common injuries.",
          sections: [
            { heading: "Community and environmental health",
              body: [
                "Community health is the health of all the people living in one area. It depends on clean air, safe water, proper waste disposal and health services such as the barangay health center.",
                "Garbage that is dumped or burned pollutes air and water, clogs canals and attracts pests. Republic Act 9003, the Ecological Solid Waste Management Act of 2000, requires households to segregate (separate) waste at the source: biodegradable waste that rots, such as food scraps; recyclable waste such as bottles and paper; residual waste that cannot be reused; and special waste such as batteries. Practice the 3Rs: reduce, reuse, recycle."
              ] },
            { heading: "Prevention of drug abuse",
              body: [
                "Drug abuse is the use of a drug for a purpose other than medical treatment, or in a way that harms the user. Dangerous drugs change how the brain works and can cause dependence – a state in which the person cannot stop without help. Republic Act 9165, the Comprehensive Dangerous Drugs Act of 2002, penalizes the sale, possession and use of dangerous drugs."
              ],
              list: [
                "Stimulants speed up the nervous system (for example, methamphetamine or shabu)",
                "Depressants slow down the nervous system",
                "Narcotics relieve pain and cause sleepiness; they are highly addictive",
                "Hallucinogens distort what a person sees, hears and feels",
                "Inhalants are fumes sniffed from products such as solvents and glue"
              ] },
            { heading: "Protective factors",
              body: [
                "Protective factors lower the chance of drug use: a close family, good friends, involvement in sports or the arts, and skill in saying no. If someone offers you drugs, refuse and leave. If you or a friend already has a problem, seek help from parents, the guidance counselor or a health professional – asking for help is a sign of strength."
              ] },
            { heading: "First aid and injury prevention",
              body: [
                "First aid is the immediate care given to an injured or suddenly ill person before medical help arrives. First check that the scene is safe, then call for help; the national emergency number is 911. Unintentional injuries are accidents, such as falls and burns; many are prevented by simple habits like keeping floors dry and wearing a helmet."
              ],
              list: [
                "Bleeding wound – press firmly on it with a clean cloth and keep pressing",
                "Minor burn – cool under clean running water for at least 10 minutes; do not apply toothpaste or ice",
                "Sprain – RICE: Rest, Ice (wrapped in cloth), Compression with a bandage, Elevation of the injured part",
                "Nosebleed – sit up, lean slightly forward and pinch the soft part of the nose for about 10 minutes"
              ] }
          ],
          examples: [
            { title: "Sorting household waste",
              problem: "Sort these into the correct bins: banana peel, glass bottle, used battery, candy wrapper.",
              steps: [
                "A banana peel rots, so it is biodegradable.",
                "A glass bottle can be processed and used again, so it is recyclable.",
                "A used battery contains harmful chemicals, so it is special waste.",
                "A candy wrapper usually cannot be reused or recycled, so it is residual."
              ],
              answer: "Banana peel – biodegradable; bottle – recyclable; battery – special; wrapper – residual." },
            { title: "First aid for a sprain",
              problem: "During a basketball game Marco twists his ankle. It is swollen and painful. What should his teammates do?",
              steps: [
                "Rest: stop him from playing and keep weight off the ankle.",
                "Ice: put ice wrapped in a towel on the ankle for about 15 to 20 minutes.",
                "Compression: wrap it with an elastic bandage, snug but not tight.",
                "Elevation: raise the foot on a bag or chair.",
                "Tell the coach or teacher; if he cannot stand on it or it looks deformed, bring him to a clinic."
              ],
              answer: "Apply RICE and inform an adult; get medical care if the pain is severe or he cannot bear weight." }
          ],
          terms: [
            ["community health", "the health of all people living in one area"],
            ["segregation", "separating waste into kinds at the place where it is produced"],
            ["drug abuse", "using a drug in a non-medical or harmful way"],
            ["dependence", "a state in which a person cannot stop using a drug without help"],
            ["first aid", "immediate care given before medical help arrives"],
            ["RICE", "Rest, Ice, Compression, Elevation – first aid for sprains"]
          ],
          points: [
            "RA 9003 requires segregation of waste at the source; practice the 3Rs.",
            "RA 9165 is the Comprehensive Dangerous Drugs Act of 2002.",
            "Check the scene, call for help (911), then give care.",
            "Cool a burn with running water, press on a bleeding wound, and use RICE for a sprain."
          ]
        }
      ],
      questions: [
        ["Which describes Gregorian chant?", "A single melody sung in Latin without instruments", "Several melodies sung with a harpsichord", "One melody played by a large orchestra", "A solo piano piece with wide dynamics", 0, "Gregorian chant is monophonic, unaccompanied and sung in Latin with a free rhythm."],
        ["Who composed The Four Seasons?", "Antonio Vivaldi", "Franz Joseph Haydn", "Frédéric Chopin", "Giovanni Palestrina", 0, "The Four Seasons is by the Baroque composer Antonio Vivaldi."],
        ["Which composer is called the Father of the Symphony?", "Franz Joseph Haydn", "Johann Sebastian Bach", "Pyotr Ilyich Tchaikovsky", "George Frideric Handel", 0, "Haydn, a Classical-period composer, is known as the Father of the Symphony."],
        ["An orchestral piece with no words describes a storm at sea, with huge changes from very soft to very loud. Which period and idea does it best fit?", "Romantic period, program music", "Medieval period, Gregorian chant", "Renaissance period, madrigal", "Baroque period, fugue", 0, "Program music that paints a scene with wide dynamic changes is typical of the Romantic period."],
        ["Which features belong to Gothic churches?", "Pointed arches and large stained-glass windows", "Thick walls and small rounded windows", "Plain Doric columns and marble statues", "Concrete domes and realistic portraits", 1, "Gothic architecture has pointed arches, flying buttresses and large stained-glass windows."],
        ["Who painted the Mona Lisa and The Last Supper?", "Leonardo da Vinci", "Michelangelo", "Raphael", "Rembrandt", 1, "Both works are by Leonardo da Vinci, a Renaissance artist."],
        ["What does chiaroscuro mean?", "Strong contrast of light and dark", "Parallel lines meeting at one point", "Pictures made of small colored stones", "Writing made of picture symbols", 1, "Chiaroscuro is the strong contrast of light and dark used especially by Baroque painters."],
        ["A marble portrait shows an old senator with wrinkles and a bald head, exactly as he looked. Which culture most likely made it?", "Roman", "Egyptian", "Greek", "Byzantine", 1, "Roman portraits were realistic, while Greek art idealized the body and Egyptian art followed strict rules."],
        ["Which dance belongs to the Modern Standard group?", "Foxtrot", "Rumba", "Samba", "Jive", 2, "The foxtrot is a Modern Standard dance; rumba, samba and jive are Latin American dances."],
        ["What makes a dance a dance mixer?", "Dancers change partners during the dance", "Dancers wear masks during the dance", "Dancers perform it along the streets", "Dancers count it in three-four time", 2, "A dance mixer lets dancers change partners so that everyone gets to meet."],
        ["Which festival is correctly matched with its place?", "Panagbenga – Baguio City", "Sinulog – Davao City", "MassKara – Iloilo City", "Kadayawan – Cebu City", 2, "Panagbenga is Baguio's flower festival; Sinulog is in Cebu, MassKara in Bacolod and Kadayawan in Davao."],
        ["Rey danced for 25 minutes and biked for 20 minutes today. How many more minutes does he need to reach 60 minutes of activity?", "15 minutes", "5 minutes", "25 minutes", "45 minutes", 2, "25 + 20 = 45 minutes, and 60 − 45 = 15 minutes."],
        ["Under waste segregation, where does a used battery belong?", "Special waste", "Biodegradable waste", "Recyclable waste", "Residual waste", 3, "Batteries contain harmful chemicals and are classed as special waste."],
        ["Which law is the Comprehensive Dangerous Drugs Act of 2002?", "Republic Act 9165", "Republic Act 9003", "Republic Act 9211", "Republic Act 7394", 3, "RA 9165 is the Comprehensive Dangerous Drugs Act; RA 9003 is about solid waste."],
        ["What is the correct first aid for a minor burn?", "Cool it under clean running water", "Cover it with toothpaste", "Rub ice directly on the skin", "Wrap it tightly with a bandage", 3, "A minor burn should be cooled under clean running water for at least 10 minutes; toothpaste and ice are not recommended."],
        ["Shabu (methamphetamine) speeds up the nervous system. To which drug group does it belong?", "Stimulants", "Depressants", "Inhalants", "Narcotics", 3, "Drugs that speed up the nervous system are stimulants."]
      ]
    },
    10: {
      course: "20th-Century and Contemporary Music and Art, Active Recreation, and Consumer Health",
      lessons: [
        {
          title: "Music: 20th-Century, Afro-Latin, Popular and Philippine Contemporary Music",
          summary: "In the 1900s composers broke old rules, and music from Africa and Latin America spread around the world. This lesson explains the new styles and how Filipino musicians answered them.",
          sections: [
            { heading: "Impressionism and Expressionism",
              body: [
                "Impressionism in music creates mood and atmosphere instead of telling a clear story. The sound is soft-edged and dreamy, and it often uses the whole-tone scale, a scale in which every step is the same size. Claude Debussy, composer of Clair de Lune, is the leading figure; Maurice Ravel, composer of Boléro, is often grouped with him.",
                "Expressionism goes the other way: it expresses strong inner feelings such as fear and anxiety. The music is often atonal, meaning it has no key or ‘home’ note, and it sounds harsh and tense. Arnold Schoenberg developed the twelve-tone system, in which all twelve notes of the octave are treated as equal. Igor Stravinsky shocked audiences with the pounding rhythms of The Rite of Spring."
              ] },
            { heading: "Electronic and chance music",
              body: [
                "Electronic music is made or changed using electronic devices such as tape recorders, synthesizers and computers. Musique concrète uses recorded everyday sounds – traffic, water, voices – that are cut, mixed and rearranged.",
                "Chance music, also called aleatory music, leaves some parts to chance or to the performer's choice, so no two performances are the same. The best-known example is 4′33″ by John Cage, in which the performers play nothing and the ‘music’ is whatever sounds are heard in the room."
              ] },
            { heading: "Afro-Latin American and popular music",
              body: [
                "Traditional African music is known for call and response (a leader sings and a group answers) and polyrhythm (two or more different rhythms played at once). When African, European and native traditions mixed in the Americas, new styles were born."
              ],
              list: [
                "Samba and bossa nova – Brazil",
                "Tango – Argentina",
                "Cha-cha and rumba – Cuba",
                "Reggae – Jamaica",
                "Blues and jazz – African-American communities in the United States; jazz is known for improvisation"
              ] },
            { heading: "Philippine contemporary music and OPM",
              body: [
                "Filipino composers of the 20th century combined Western training with local sounds. Nicanor Abelardo raised the kundiman to the level of an art song. Lucio San Pedro composed the lullaby Sa Ugoy ng Duyan, with words by Levi Celerio. Jose Maceda studied the music of Philippine and Asian ethnic groups and wrote experimental works for large groups of performers using native instruments.",
                "OPM stands for Original Pilipino Music. Today the term covers popular songs by Filipino artists in many styles – ballads, rock, rap, folk and more."
              ] }
          ],
          examples: [
            { title: "Impressionism or Expressionism?",
              problem: "Piece A is gentle and hazy, like moonlight on water. Piece B is tense and harsh, with no clear key. Name the style of each.",
              steps: [
                "Mood and atmosphere with soft edges describe Impressionism.",
                "Strong, uneasy feeling and atonality describe Expressionism.",
                "Match the descriptions."
              ],
              answer: "Piece A is Impressionist; Piece B is Expressionist." },
            { title: "Recognizing call and response",
              problem: "In a classroom chant, the leader sings “Kumusta kayo?” and the class sings back “Mabuti po!” each time. Which African musical feature does this show?",
              steps: [
                "There are two parts: a leader and a group.",
                "The group answers every time the leader sings.",
                "A leader's phrase answered by a group is call and response."
              ],
              answer: "It shows call and response." }
          ],
          terms: [
            ["whole-tone scale", "a scale in which every step is a whole tone"],
            ["atonal", "having no key or home note"],
            ["musique concrète", "music made from recorded everyday sounds that are edited and rearranged"],
            ["chance music", "music in which some elements are left to chance or the performer's choice"],
            ["polyrhythm", "two or more different rhythms sounding together"],
            ["OPM", "Original Pilipino Music"]
          ],
          points: [
            "Impressionism (Debussy) paints moods; Expressionism (Schoenberg) expresses intense feelings, often atonally.",
            "John Cage's 4′33″ is the classic example of chance music.",
            "Samba is from Brazil, tango from Argentina, reggae from Jamaica.",
            "Abelardo, San Pedro and Maceda shaped Philippine music; OPM means Original Pilipino Music."
          ]
        },
        {
          title: "Arts: Modern Art Movements and Media-Based Arts",
          summary: "Modern artists stopped copying what the eye sees and began to show light, feeling, ideas and dreams. You will learn the major movements and how cameras and computers became art tools.",
          sections: [
            { heading: "Impressionism and Expressionism",
              body: [
                "Impressionist painters wanted to catch a passing moment and the changing effects of light. They often painted outdoors, using short visible brushstrokes and bright colors. The movement takes its name from Claude Monet's painting Impression, Sunrise. Later, Vincent van Gogh, a Post-Impressionist, used thick swirling strokes, as in The Starry Night.",
                "Expressionism shows inner feelings instead of outer reality. Artists distort shapes and use strong, unnatural colors to express emotion. A famous example is The Scream by Edvard Munch."
              ] },
            { heading: "Cubism, Surrealism and Abstract art",
              body: [
                "Cubism, started by Pablo Picasso and Georges Braque, breaks objects into geometric shapes and shows them from several viewpoints at once. Picasso's large painting Guernica uses this broken-up style to show the suffering of war.",
                "Surrealism pictures the world of dreams and the unconscious mind. Objects are painted realistically but placed in strange, impossible combinations. Salvador Dalí's The Persistence of Memory, with its melting clocks, is the best-known example.",
                "Abstract art does not try to show recognizable objects at all; it uses line, shape and color for their own sake. Jackson Pollock dripped and poured paint onto canvases laid on the floor, a method called action painting. Piet Mondrian used only straight black lines and blocks of primary colors."
              ] },
            { heading: "Pop art and Op art",
              body: [
                "Pop art takes its images from popular culture: advertisements, comics, product labels and celebrities. Andy Warhol made prints of soup cans and movie stars; Roy Lichtenstein enlarged comic-strip panels.",
                "Op art, short for optical art, uses precise lines and patterns to create optical illusions – the picture seems to move, vibrate or bulge. Victor Vasarely and Bridget Riley are its leading artists."
              ] },
            { heading: "Media-based and digital arts",
              body: [
                "Technology gave artists new media. Photography is the art of making pictures with a camera; film adds movement and sound. Digital art is created or edited with computers, tablets or phones – for example digital painting, photo editing, animation and video games.",
                "A useful tool for photos is the rule of thirds: imagine two horizontal and two vertical lines dividing the frame into nine equal parts, then place the main subject on a line or where lines cross, not dead center."
              ] }
          ],
          examples: [
            { title: "Naming the movement",
              problem: "A painting shows a guitar broken into triangles and rectangles, seen from the front and the side at the same time. Which movement is it?",
              steps: [
                "The object is broken into geometric shapes.",
                "Several viewpoints appear at once.",
                "These two features define Cubism."
              ],
              answer: "It is a Cubist painting." },
            { title: "Applying the rule of thirds",
              problem: "You are taking a phone photo of a fisherman's boat on Manila Bay at sunset. Where should you place the boat and the horizon?",
              steps: [
                "Turn on the camera grid, which shows the nine equal parts.",
                "Put the horizon along the upper or lower horizontal line, not through the middle.",
                "Place the boat where two grid lines cross, at the left or right third."
              ],
              answer: "Put the horizon on one horizontal third line and the boat on an intersection of the grid." }
          ],
          terms: [
            ["Impressionism", "a movement that captures passing moments and effects of light"],
            ["Cubism", "a movement that breaks objects into geometric shapes seen from many viewpoints"],
            ["Surrealism", "a movement that pictures dreams and the unconscious mind"],
            ["abstract art", "art that does not show recognizable objects"],
            ["Op art", "art that creates optical illusions with lines and patterns"],
            ["rule of thirds", "a guide that places the subject on lines dividing the frame into thirds"]
          ],
          points: [
            "Impressionism: light and moment (Monet). Expressionism: feeling and distortion (Munch).",
            "Cubism: geometric shapes and many viewpoints (Picasso, Braque). Surrealism: dreams (Dalí).",
            "Pop art uses popular culture (Warhol); Op art uses optical illusion (Vasarely, Riley).",
            "Photography, film and digital art are media-based arts; the rule of thirds improves composition."
          ]
        },
        {
          title: "PE: Active Recreation, Energy Balance and Cheerdance",
          summary: "Being active in your free time keeps you healthy for life. You will learn how energy balance controls body weight and the basics of cheerdance and street dance.",
          sections: [
            { heading: "Active recreation and a healthy lifestyle",
              body: [
                "Recreation is any activity you freely choose to do in your leisure (free) time for enjoyment. Active recreation involves physical movement, such as biking, swimming, hiking, dancing and playing sports. Passive recreation, such as watching videos, involves little movement.",
                "Lifestyle means the way a person usually lives. A healthy lifestyle includes regular physical activity, balanced meals, enough sleep, and avoiding tobacco and alcohol. Lifestyle diseases such as heart disease and type 2 diabetes are linked to unhealthy habits over many years. Young people aged 5 to 17 are advised to do an average of at least 60 minutes of moderate-to-vigorous activity a day."
              ] },
            { heading: "Energy balance and weight management",
              body: [
                "Food energy is measured in kilocalories (kcal), often just called calories. Energy intake is the energy you take in from food and drink. Energy expenditure is the energy you use for basic body functions and for movement."
              ],
              list: [
                "Intake equal to expenditure – weight stays about the same",
                "Intake greater than expenditure – the extra is stored, and weight goes up over time",
                "Intake less than expenditure – stored energy is used, and weight goes down over time"
              ] },
            { heading: "Managing weight safely",
              body: [
                "Healthy weight management changes both sides of the balance a little: eat sensible portions, choose water over sugary drinks, and move more. Avoid starving yourself, diet pills and fad diets; a growing teenager needs nutrients. If you want to lose or gain weight, ask a doctor or a registered nutritionist-dietitian for a safe plan."
              ] },
            { heading: "Cheerdance and street dance",
              body: [
                "Cheerdance combines cheering and dance with gymnastics skills. Its elements include cheers or yells, dance routines, jumps, tumbling, and stunts such as lifts, pyramids and tosses. Safety comes first: stunts need trained spotters (people who stand ready to catch), mats and a coach; never try lifts or tosses without supervision.",
                "Street dance grew out of hip-hop culture, which began in New York City in the 1970s. Styles include breaking or b-boying (floor moves and freezes), popping (quickly tensing and relaxing muscles), locking (freezing in a position, then continuing) and krumping (energetic, expressive movements)."
              ] }
          ],
          examples: [
            { title: "Computing energy balance",
              problem: "In one day Kim takes in 2,300 kcal and uses 2,000 kcal. What is her energy balance, and what happens if this continues for months?",
              steps: [
                "Subtract expenditure from intake: 2,300 − 2,000 = 300 kcal.",
                "The result is positive, so intake is greater than expenditure.",
                "A surplus is stored by the body."
              ],
              answer: "She has a surplus of 300 kcal a day; if it continues, her weight will gradually increase." },
            { title: "Restoring the balance",
              problem: "Kim wants to remove the 300 kcal surplus in a healthy way. Suggest a plan that uses both sides of the balance.",
              steps: [
                "Intake side: replace one sweetened drink of about 150 kcal with water. New intake: 2,300 − 150 = 2,150 kcal.",
                "Expenditure side: add brisk walking or dancing that uses about 150 kcal. New expenditure: 2,000 + 150 = 2,150 kcal.",
                "Compare: 2,150 − 2,150 = 0."
              ],
              answer: "Cutting about 150 kcal of sugary drinks and adding about 150 kcal of activity balances intake and expenditure." }
          ],
          terms: [
            ["active recreation", "leisure activity that involves physical movement"],
            ["energy intake", "energy taken in from food and drink"],
            ["energy expenditure", "energy used by the body for its functions and for movement"],
            ["kilocalorie", "the unit used to measure food energy"],
            ["spotter", "a person who stands ready to catch or support someone doing a stunt"],
            ["b-boying", "a street dance style with floor moves and freezes; also called breaking"]
          ],
          points: [
            "Active recreation is physical activity chosen for enjoyment in free time.",
            "Weight is stable when energy intake equals energy expenditure.",
            "Manage weight with sensible eating and more activity, not fad diets.",
            "Cheerdance stunts need spotters, mats and a coach; street dance styles include breaking, popping, locking and krumping."
          ]
        },
        {
          title: "Health: Consumer Health, Health Laws and Health Careers",
          summary: "Every day you choose health products, services and information. This lesson helps you choose wisely, know the laws that protect you, and explore careers in health.",
          sections: [
            { heading: "Being a wise health consumer",
              body: [
                "A consumer is anyone who buys or uses goods and services. Consumer health is about making wise decisions on three things: health information (what you read or hear about health), health products (such as medicines, vitamins and soap) and health services (such as check-ups and dental care).",
                "Check where information comes from. Reliable sources include licensed health professionals, the Department of Health and established medical organizations. Be careful with quackery – the selling of unproven or fake cures. Warning signs are promises of a quick or ‘miracle’ cure, a claim to cure many unrelated diseases, and proof that consists only of testimonials. In the Philippines, the Food and Drug Administration (FDA) registers medicines, food supplements and cosmetics; check that a product is registered, and read the label and expiry date."
              ] },
            { heading: "Consumer rights",
              body: [
                "Republic Act 7394, the Consumer Act of the Philippines, protects buyers against unsafe products and dishonest sales practices. Consumers have eight basic rights."
              ],
              list: [
                "The right to basic needs",
                "The right to safety",
                "The right to information",
                "The right to choose",
                "The right to representation",
                "The right to redress – to be compensated for defective goods or poor service",
                "The right to consumer education",
                "The right to a healthy environment"
              ] },
            { heading: "Philippine health laws",
              body: ["Laws turn health goals into rules for everyone. These are some you should know."],
              list: [
                "RA 9211 – Tobacco Regulation Act of 2003: regulates the sale, advertising and use of tobacco",
                "RA 9165 – Comprehensive Dangerous Drugs Act of 2002",
                "RA 8423 – Traditional and Alternative Medicine Act of 1997: promotes safe, proven traditional and alternative health care",
                "RA 11036 – Mental Health Act: protects the rights of people who need mental health care and promotes mental health services",
                "RA 11223 – Universal Health Care Act: aims to give all Filipinos access to health care"
              ] },
            { heading: "Planning a health career",
              body: [
                "A health career is work that promotes health or cares for the sick: doctor, nurse, midwife, dentist, pharmacist, medical technologist, physical therapist, nutritionist-dietitian, and many more. To plan: first, know yourself – your interests, skills and values. Second, explore – read about careers and interview health workers. Third, decide and set goals, including the senior high school track and college course you need. Fourth, act and review your plan as you learn more."
              ] }
          ],
          examples: [
            { title: "Spotting quackery",
              problem: "An online ad says: “Herbal capsule cures diabetes, cancer and asthma in 7 days! No need for doctors! Thousands of happy users!” Should you trust it?",
              steps: [
                "It promises a quick cure in 7 days.",
                "It claims to cure several unrelated diseases.",
                "Its only proof is testimonials, and it tells people to avoid doctors.",
                "All of these are warning signs of quackery."
              ],
              answer: "No. It shows the signs of quackery; check FDA registration and ask a doctor before using any such product." },
            { title: "Using a consumer right",
              problem: "Liza buys a digital thermometer from a drugstore. At home she finds it does not work. Which consumer right applies and what should she do?",
              steps: [
                "The product is defective, so she is entitled to a remedy.",
                "The right to be compensated for defective goods is the right to redress.",
                "She should return to the store with the item and the receipt and ask for a replacement or refund."
              ],
              answer: "The right to redress applies; she should bring the receipt and request a replacement or refund." }
          ],
          terms: [
            ["consumer health", "making wise decisions about health information, products and services"],
            ["quackery", "the promotion of unproven or fake health cures"],
            ["redress", "a remedy or compensation for defective goods or poor service"],
            ["FDA", "Food and Drug Administration, the agency that regulates medicines, food and cosmetics"],
            ["health career", "an occupation that promotes health or cares for the sick"]
          ],
          points: [
            "Consumer health covers health information, products and services.",
            "Miracle cures, cure-all claims and testimonial-only proof are signs of quackery.",
            "RA 7394 is the Consumer Act; consumers have eight basic rights.",
            "Plan a health career by knowing yourself, exploring, setting goals and acting."
          ]
        }
      ],
      questions: [
        ["Which composer is the leading figure of musical Impressionism?", "Claude Debussy", "Arnold Schoenberg", "John Cage", "Igor Stravinsky", 0, "Debussy, composer of Clair de Lune, is the leading Impressionist composer."],
        ["Music with no key or home note is described as what?", "Atonal", "Pentatonic", "Monophonic", "Aleatory", 0, "Atonal music has no tonal center; it is a mark of Expressionism."],
        ["A composer records jeepney horns, rain and market noise, then cuts and rearranges the recordings into a piece. What is this called?", "Musique concrète", "Bossa nova", "Twelve-tone music", "Call and response", 0, "Musique concrète is music built from recorded everyday sounds that are edited and rearranged."],
        ["Who composed the lullaby Sa Ugoy ng Duyan?", "Lucio San Pedro", "Nicanor Abelardo", "Jose Maceda", "Maurice Ravel", 0, "Lucio San Pedro composed Sa Ugoy ng Duyan, with words by Levi Celerio."],
        ["Which painting gave Impressionism its name?", "Impression, Sunrise by Claude Monet", "The Starry Night by Vincent van Gogh", "The Scream by Edvard Munch", "Guernica by Pablo Picasso", 1, "The movement takes its name from Monet's Impression, Sunrise."],
        ["A painting shows realistic clocks melting over a tree branch in an empty landscape. Which movement does it belong to?", "Surrealism", "Cubism", "Pop art", "Op art", 1, "Realistic objects in dreamlike, impossible combinations define Surrealism, as in Dalí's The Persistence of Memory."],
        ["Which artist is known for Pop art prints of soup cans and movie stars?", "Andy Warhol", "Jackson Pollock", "Piet Mondrian", "Bridget Riley", 1, "Andy Warhol used images from popular culture such as product labels and celebrities."],
        ["According to the rule of thirds, where is the best place for the main subject of a photo?", "Where two grid lines cross", "Exactly in the center of the frame", "At the very edge of the frame", "In the top corner of the frame", 1, "The rule of thirds places the subject on a third line or at an intersection of the grid."],
        ["Which is an example of active recreation?", "Biking around the barangay", "Watching videos on a phone", "Listening to music in bed", "Reading comics on the sofa", 2, "Active recreation involves physical movement; the other choices are passive."],
        ["Tom takes in 2,100 kcal and uses 2,500 kcal in a day. What is his energy balance?", "A deficit of 400 kcal", "A surplus of 400 kcal", "A deficit of 600 kcal", "A surplus of 600 kcal", 2, "2,100 − 2,500 = −400, so intake is 400 kcal less than expenditure."],
        ["What happens to body weight over time when energy intake equals energy expenditure?", "It stays about the same", "It goes up steadily", "It goes down steadily", "It changes very quickly", 2, "When intake and expenditure are equal, energy is in balance and weight is stable."],
        ["Which street dance style is known for floor moves and freezes?", "Breaking or b-boying", "Popping", "Locking", "Krumping", 2, "Breaking, also called b-boying, features floor moves and freezes."],
        ["Which is a warning sign of quackery?", "A promise of a quick miracle cure", "A registration with the FDA", "A prescription from a licensed doctor", "A label with a clear expiry date", 3, "Promises of quick or miracle cures are a classic sign of quackery."],
        ["Which law is known as the Consumer Act of the Philippines?", "Republic Act 7394", "Republic Act 9211", "Republic Act 8423", "Republic Act 11036", 3, "RA 7394 is the Consumer Act of the Philippines."],
        ["A store sells Mara spoiled milk and refuses to replace it. Which consumer right is being denied?", "The right to redress", "The right to representation", "The right to consumer education", "The right to a healthy environment", 3, "Redress is the right to be compensated for defective goods or poor service."],
        ["What is the first step in planning a health career?", "Knowing your interests, skills and values", "Enrolling in the nearest college course", "Choosing the career with the highest pay", "Copying the career choice of a friend", 3, "Career planning begins with self-knowledge, followed by exploring, deciding and acting."]
      ]
    },
    11: {
      course: "Music and Art Fundamentals; Physical Education and Health 1–2",
      lessons: [
        {
          title: "Music: Reading Basic Music Notation",
          summary: "Notation is the written language of music. Once you can read notes, rests, time signatures, tempo and dynamics, you can learn any song from a printed page.",
          sections: [
            { heading: "The staff and pitch",
              body: [
                "Music is written on a staff: five horizontal lines with four spaces between them. Notes placed higher on the staff sound higher in pitch. A clef at the start tells which pitches the lines and spaces stand for.",
                "With the treble clef (G clef), the lines from bottom to top are E, G, B, D, F, and the spaces from bottom to top are F, A, C, E. The musical alphabet uses only seven letters, A to G, and then repeats."
              ] },
            { heading: "Notes and rests",
              body: [
                "The shape of a note shows how long it lasts. Each note has a matching rest, a sign for silence of the same length. The values below are for music in which the quarter note gets one beat."
              ],
              list: [
                "Whole note – 4 beats",
                "Half note – 2 beats",
                "Quarter note – 1 beat",
                "Eighth note – ½ beat",
                "Sixteenth note – ¼ beat",
                "A dot after a note adds half of its value: a dotted half note = 2 + 1 = 3 beats"
              ] },
            { heading: "Time signatures",
              body: [
                "Music is divided by bar lines into measures (bars). The time signature at the beginning looks like a fraction. The top number tells how many beats are in each measure. The bottom number tells which note gets one beat: 4 means a quarter note and 8 means an eighth note.",
                "So 2/4 has two quarter-note beats per measure (like a march), 3/4 has three (like a waltz), 4/4 has four, and 6/8 has six eighth-note beats."
              ] },
            { heading: "Tempo and dynamics",
              body: ["Italian words tell the performer how fast and how loud to play."],
              list: [
                "Tempo, from slow to fast: largo (very slow), adagio (slow), andante (walking pace), moderato (moderate), allegro (fast), presto (very fast)",
                "Dynamics, from soft to loud: pp pianissimo (very soft), p piano (soft), mp mezzo piano (moderately soft), mf mezzo forte (moderately loud), f forte (loud), ff fortissimo (very loud)",
                "Crescendo means gradually louder; decrescendo or diminuendo means gradually softer"
              ] }
          ],
          examples: [
            { title: "Checking a measure",
              problem: "In 4/4 time, a measure contains a half note, a quarter note and two eighth notes. Is the measure complete?",
              steps: [
                "In 4/4 each measure needs 4 quarter-note beats.",
                "Half note = 2 beats; quarter note = 1 beat.",
                "Two eighth notes = ½ + ½ = 1 beat.",
                "Total: 2 + 1 + 1 = 4 beats."
              ],
              answer: "Yes, the measure has exactly 4 beats." },
            { title: "Completing a measure",
              problem: "In 3/4 time, a measure has one quarter note followed by one quarter rest. What single note completes it?",
              steps: [
                "3/4 needs 3 beats per measure.",
                "Quarter note = 1 beat; quarter rest = 1 beat of silence. Total so far: 2 beats.",
                "Beats still needed: 3 − 2 = 1.",
                "The note worth 1 beat is the quarter note."
              ],
              answer: "One more quarter note completes the measure." }
          ],
          terms: [
            ["staff", "the five lines and four spaces on which music is written"],
            ["rest", "a symbol for silence of a certain length"],
            ["measure", "a group of beats between two bar lines"],
            ["time signature", "two numbers showing the beats per measure and the note that gets one beat"],
            ["tempo", "the speed of the music"],
            ["dynamics", "the loudness or softness of the music"]
          ],
          points: [
            "Treble clef lines are E G B D F; spaces are F A C E.",
            "Whole = 4, half = 2, quarter = 1, eighth = ½ beat; a dot adds half the value.",
            "Top number of a time signature = beats per measure; bottom number = note that gets one beat.",
            "Allegro is fast and adagio is slow; forte is loud and piano is soft."
          ]
        },
        {
          title: "Arts: Color Theory and Composition",
          summary: "Good artworks, posters and photos are planned. This lesson shows how to choose colors that work together and how to arrange the parts of a picture.",
          sections: [
            { heading: "The color wheel",
              body: [
                "The color wheel arranges colors in a circle to show how they relate. In the traditional painter's wheel, the primary colors are red, yellow and blue; they cannot be made by mixing other colors. Mixing two primaries gives a secondary color: red + yellow = orange, yellow + blue = green, blue + red = violet. Mixing a primary with a neighboring secondary gives a tertiary color such as yellow-green or red-orange."
              ] },
            { heading: "Properties of color",
              body: [
                "Every color has three properties. Hue is the name of the color, such as red or blue. Value is how light or dark it is: adding white makes a tint (pink is a tint of red), and adding black makes a shade (maroon is a shade of red). Intensity, or saturation, is how bright or dull the color is.",
                "Colors also have temperature. Reds, oranges and yellows are warm colors; they feel energetic and seem to come forward. Blues, greens and violets are cool colors; they feel calm and seem to move back."
              ] },
            { heading: "Color schemes",
              body: ["A color scheme is a planned combination of colors."],
              list: [
                "Monochromatic – one hue with its tints and shades; calm and unified",
                "Analogous – colors next to each other on the wheel, such as yellow, yellow-green and green; harmonious",
                "Complementary – colors opposite each other: red and green, blue and orange, yellow and violet; strong contrast",
                "Triadic – three colors evenly spaced on the wheel, such as red, yellow and blue; lively and balanced"
              ] },
            { heading: "Composition",
              body: [
                "Composition is the arrangement of the parts of an artwork. A good composition leads the viewer's eye to the focal point, the most important part.",
                "Balance can be symmetrical (both halves match, giving a formal feeling), asymmetrical (the halves differ but feel equal in visual weight, giving a lively feeling) or radial (parts spread out from a center, like a flower). Other tools are the rule of thirds, leading lines (roads, rivers or fences that guide the eye) and negative space (the empty area around the subject, which lets it breathe)."
              ] }
          ],
          examples: [
            { title: "Choosing a scheme for a poster",
              problem: "You are designing a poster for a barangay clean-up drive and want the title to stand out strongly against a blue background. What color should the title be?",
              steps: [
                "Strong contrast comes from complementary colors.",
                "Find the color opposite blue on the wheel: orange.",
                "Orange is warm and comes forward, while blue is cool and stays back."
              ],
              answer: "Use orange for the title – it is the complement of blue." },
            { title: "Identifying tint and shade",
              problem: "Starting from pure blue paint, how do you make sky blue and navy blue, and what are they called?",
              steps: [
                "Sky blue is lighter than pure blue, so add white. A hue plus white is a tint.",
                "Navy blue is darker than pure blue, so add a little black. A hue plus black is a shade.",
                "The hue stays blue in both; only the value changes."
              ],
              answer: "Blue + white = sky blue, a tint; blue + black = navy blue, a shade." }
          ],
          terms: [
            ["hue", "the name of a color"],
            ["tint", "a hue mixed with white"],
            ["shade", "a hue mixed with black"],
            ["complementary colors", "colors opposite each other on the color wheel"],
            ["composition", "the arrangement of the parts of an artwork"],
            ["focal point", "the part of an artwork that attracts attention first"]
          ],
          points: [
            "Primary colors are red, yellow and blue; secondary colors are orange, green and violet.",
            "Tint = hue + white; shade = hue + black.",
            "Complementary colors give contrast; analogous colors give harmony.",
            "Balance may be symmetrical, asymmetrical or radial."
          ]
        },
        {
          title: "PE: Energy Systems, Types of Exercise and Heart-Rate Zones",
          summary: "Your body has three ways of making energy for movement. Knowing them, and knowing how to measure intensity with your heart rate, lets you train smarter and safer.",
          sections: [
            { heading: "The three energy systems",
              body: [
                "Muscles run on a molecule called ATP (adenosine triphosphate). Only a tiny amount is stored, so the body must keep rebuilding it. Three systems do this, and all three work together; the intensity and length of the activity decide which one leads."
              ],
              list: [
                "ATP-PC (phosphagen) system – uses stored ATP and phosphocreatine; needs no oxygen; gives very powerful effort for up to about 10 seconds, as in a 100 m sprint or a spike",
                "Glycolytic (lactic) system – breaks down glucose without oxygen; leads in hard efforts from about 10 seconds up to about 2 minutes, as in a 400 m run; produces lactate, and the muscles ‘burn’",
                "Oxidative (aerobic) system – uses oxygen to burn carbohydrates and fats; leads in activity longer than about 2 minutes, as in distance running; slower but can go on for a long time"
              ] },
            { heading: "Three kinds of exercise",
              body: ["A complete program includes three kinds of activity."],
              list: [
                "Aerobic activities – rhythmic use of large muscles for a sustained time, such as brisk walking, biking and swimming; they train the heart and lungs",
                "Muscle-strengthening activities – muscles work against resistance, such as push-ups, squats and lifting weights",
                "Bone-strengthening activities – impact with the ground puts force on bones, such as jumping rope, running and basketball"
              ] },
            { heading: "Heart-rate training zones",
              body: [
                "Heart rate, in beats per minute (bpm), shows how hard you are working. To take your pulse, place two fingers on your wrist or neck, count the beats for 15 seconds, and multiply by 4.",
                "A simple estimate of maximum heart rate (MHR) is 220 − age. Intensity is expressed as a percentage of MHR. Moderate intensity is about 50% to 70% of MHR; vigorous intensity is about 70% to 85%. To find a target heart rate, multiply MHR by the percentage written as a decimal.",
                "This formula is only an estimate. Begin at the lower end if you are new to exercise, and see a doctor first if you have a heart or lung condition or feel unwell when exercising."
              ] }
          ],
          examples: [
            { title: "Computing a target zone",
              problem: "Find the moderate-intensity zone (50% to 70% of MHR) for a 16-year-old.",
              steps: [
                "MHR = 220 − 16 = 204 bpm.",
                "Lower limit: 204 × 0.50 = 102 bpm.",
                "Upper limit: 204 × 0.70 = 142.8, about 143 bpm."
              ],
              answer: "The moderate zone is about 102 to 143 beats per minute." },
            { title: "Checking intensity from a pulse count",
              problem: "After jogging, 20-year-old Paula counts 35 beats in 15 seconds. What is her heart rate, and what percent of her MHR is it?",
              steps: [
                "Heart rate: 35 × 4 = 140 bpm.",
                "MHR = 220 − 20 = 200 bpm.",
                "Percent of MHR: 140 ÷ 200 = 0.70 = 70%."
              ],
              answer: "Her heart rate is 140 bpm, which is 70% of her MHR – the top of moderate and start of vigorous intensity." }
          ],
          terms: [
            ["ATP", "adenosine triphosphate, the molecule that directly powers muscle work"],
            ["anaerobic", "not using oxygen"],
            ["aerobic", "using oxygen"],
            ["lactate", "a product of breaking down glucose without oxygen"],
            ["maximum heart rate", "the estimated fastest rate the heart can beat, about 220 − age"],
            ["target heart rate", "the heart rate you aim for during exercise at a chosen intensity"]
          ],
          points: [
            "ATP-PC: up to about 10 seconds. Glycolytic: about 10 seconds to 2 minutes. Oxidative: longer than about 2 minutes.",
            "Include aerobic, muscle-strengthening and bone-strengthening activities.",
            "MHR ≈ 220 − age; target heart rate = MHR × intensity.",
            "Pulse for 15 seconds × 4 = beats per minute."
          ]
        },
        {
          title: "Health: Stress, Sleep, Eating Habits and Exercise Safety",
          summary: "Fitness is more than workouts. Managing stress, sleeping enough, eating sensibly and knowing the dangers of dehydration and extreme temperatures keep you well and safe.",
          sections: [
            { heading: "Stress and how to manage it",
              body: [
                "Stress is the body's response to any demand or challenge. The cause is called a stressor – an exam, a quarrel, heavy traffic. Eustress is positive stress that motivates you, like excitement before a game. Distress is negative stress that feels too heavy and can harm health if it lasts long.",
                "Healthy ways of coping include physical activity, deep breathing, enough rest, managing time, hobbies, prayer or reflection, and talking to someone you trust. Unhealthy ways include overeating, smoking, drinking and keeping everything inside. If sadness or worry lasts for weeks or stops you from doing daily tasks, talk to a parent, guidance counselor or mental health professional."
              ] },
            { heading: "Sleep and eating habits",
              body: [
                "During sleep the body repairs muscles, the brain stores what you learned, and growth hormone is released. Teenagers need about 8 to 10 hours of sleep each night. Keep a regular bedtime, avoid caffeine late in the day, and put gadgets away before sleeping.",
                "Why we eat matters as much as what we eat. Fueling for performance means eating to give the body what it needs for activity. Emotional eating is eating in response to feelings such as boredom or sadness, not hunger. Social eating is eating because others are eating. Distracted eating is eating while watching a screen, which makes it easy to eat too much. Aim for regular meals, do not skip breakfast, and drink plenty of water."
              ] },
            { heading: "Personal safety in exercise",
              body: ["Know these four conditions and what to do."],
              list: [
                "Dehydration – too much body water is lost. Signs: thirst, dry mouth, dark yellow urine, headache, dizziness. Drink water before, during and after exercise.",
                "Overexertion – pushing the body beyond its limits. Signs: unusual tiredness, pain, shortness of breath, dizziness. Stop, rest, and build up gradually next time.",
                "Hyperthermia – body temperature rises too high. Heat exhaustion brings heavy sweating, weakness and nausea: move to shade, cool the body and sip water. Heat stroke – very high temperature, confusion or fainting – is an emergency: call for medical help and cool the person at once.",
                "Hypothermia – body temperature falls too low, below 35°C, as can happen when wet and cold for a long time. Signs: shivering, slurred speech, drowsiness. Move the person to a warm, dry place, replace wet clothes, wrap in blankets and get medical help."
              ] }
          ],
          examples: [
            { title: "Responding to heat illness",
              problem: "During a noon fun run, a classmate is sweating heavily, looks pale, and says she feels weak and wants to vomit. What is happening and what should you do?",
              steps: [
                "Heavy sweating, weakness and nausea in hot weather are signs of heat exhaustion.",
                "Stop her from running and bring her to a shaded, cool place.",
                "Loosen clothing, cool her skin with wet towels and fanning, and let her sip water.",
                "Tell the teacher or first-aider. If she becomes confused, faints or does not improve, treat it as an emergency and call for medical help."
              ],
              answer: "It is likely heat exhaustion: rest in shade, cool her, give sips of water, inform an adult, and call for help if she gets worse." },
            { title: "Planning sleep",
              problem: "Miguel must wake up at 5:00 a.m. for school and wants 8 hours of sleep. What is the latest time he should be asleep?",
              steps: [
                "Count back 8 hours from 5:00 a.m.",
                "5 hours back from 5:00 a.m. is midnight.",
                "3 more hours back from midnight is 9:00 p.m."
              ],
              answer: "He should be asleep by 9:00 p.m., so gadgets should be put away earlier than that." }
          ],
          terms: [
            ["stressor", "anything that causes stress"],
            ["eustress", "positive stress that motivates"],
            ["distress", "negative stress that can harm health"],
            ["dehydration", "a condition in which the body has lost too much water"],
            ["hyperthermia", "a dangerously high body temperature"],
            ["hypothermia", "a dangerously low body temperature, below 35°C"]
          ],
          points: [
            "Eustress helps; long-lasting distress harms. Use healthy coping and ask for help when needed.",
            "Teenagers need about 8 to 10 hours of sleep a night.",
            "Eat to fuel the body, not to answer emotions or distractions.",
            "Drink water, build up gradually, and treat heat stroke as an emergency."
          ]
        }
      ],
      questions: [
        ["In 4/4 time, how many beats does a dotted half note receive?", "3 beats", "2 beats", "4 beats", "1½ beats", 0, "A half note is 2 beats and the dot adds half of that, 1 beat, for a total of 3."],
        ["What does the top number of a time signature tell you?", "The number of beats in each measure", "The kind of note that gets one beat", "The speed at which the music is played", "The loudness at which the music is played", 0, "The top number gives the beats per measure; the bottom number tells which note gets one beat."],
        ["Which tempo marking means the music should be played fast?", "Allegro", "Adagio", "Largo", "Andante", 0, "Allegro means fast; adagio and largo are slow and andante is a walking pace."],
        ["In 3/4 time, a measure already has a half note. Which single note completes the measure?", "A quarter note", "A half note", "A whole note", "An eighth note", 0, "3/4 needs 3 beats; the half note gives 2, so 1 more beat – a quarter note – is needed."],
        ["Which pair of colors is complementary?", "Blue and orange", "Blue and green", "Red and orange", "Yellow and green", 1, "Blue and orange are opposite each other on the color wheel."],
        ["Pink is made by adding white to red. What is pink called in relation to red?", "A tint", "A shade", "A hue", "A complement", 1, "A hue mixed with white is a tint; a hue mixed with black is a shade."],
        ["A design uses only yellow, yellow-green and green. Which color scheme is this?", "Analogous", "Triadic", "Complementary", "Monochromatic", 1, "Colors that sit next to each other on the wheel form an analogous scheme."],
        ["A photo of a sunflower shows petals spreading evenly outward from the center. Which kind of balance is this?", "Radial balance", "Symmetrical balance", "Asymmetrical balance", "Formal balance", 1, "When parts spread out from a central point, the balance is radial."],
        ["Which energy system leads during a 100 m sprint that lasts about 10 seconds or less?", "ATP-PC system", "Glycolytic system", "Oxidative system", "Aerobic system", 2, "The ATP-PC system powers very intense effort for up to about 10 seconds."],
        ["Using the 220 − age estimate, what is the maximum heart rate of a 15-year-old?", "205 bpm", "195 bpm", "215 bpm", "235 bpm", 2, "220 − 15 = 205 beats per minute."],
        ["A 20-year-old wants to exercise at 60% of maximum heart rate. What is the target heart rate?", "120 bpm", "132 bpm", "140 bpm", "110 bpm", 2, "MHR = 220 − 20 = 200, and 200 × 0.60 = 120 bpm."],
        ["Which activity is mainly bone-strengthening because of its impact with the ground?", "Jumping rope", "Swimming laps", "Stationary cycling", "Gentle stretching", 2, "Jumping rope puts impact force on the bones; swimming and cycling have little impact."],
        ["Feeling excited and motivated before a championship game is an example of what?", "Eustress", "Distress", "Overexertion", "Emotional eating", 3, "Eustress is positive stress that motivates a person to do well."],
        ["About how many hours of sleep do teenagers need each night?", "8 to 10 hours", "4 to 5 hours", "5 to 6 hours", "12 to 14 hours", 3, "Teenagers need about 8 to 10 hours of sleep for growth, repair and learning."],
        ["After a long practice in the sun, Dino is very thirsty, has a headache and passes dark yellow urine. What is the most likely condition?", "Dehydration", "Hypothermia", "Eustress", "Overnutrition", 3, "Thirst, headache and dark yellow urine are signs that the body has lost too much water."],
        ["A runner on a hot day becomes confused and collapses. What should be done?", "Call for medical help and cool the person at once", "Let the person sleep it off under a thick blanket", "Have the person finish the run at a slower pace", "Wait an hour to see if the person gets better", 3, "Confusion or fainting in the heat suggests heat stroke, an emergency that needs immediate cooling and medical help."]
      ]
    },
    12: {
      course: "Contemporary Philippine Arts from the Regions; Physical Education and Health 3–4",
      lessons: [
        {
          title: "Music: Contemporary Philippine Music and National Artists for Music",
          summary: "Philippine music today grows from old roots and new ideas. You will learn how composers blend traditions and meet some National Artists for Music.",
          sections: [
            { heading: "What makes music contemporary?",
              body: [
                "Contemporary music is the music of our own time. In the Philippines it covers a wide range: art music written for concert halls, music for film and theater, choral music, and the popular songs known as OPM (Original Pilipino Music).",
                "A key feature is fusion, the blending of different traditions. A composer may write for a Western orchestra but add a kulintang, bamboo instruments or a chant style from an indigenous community. A band may use electric guitars but sing in Cebuano, Ilocano or another regional language. In this way contemporary music keeps regional identity alive while speaking to today's listeners."
              ] },
            { heading: "The Order of National Artists",
              body: [
                "The Order of National Artists (Orden ng mga Pambansang Alagad ng Sining) is the highest national recognition given to Filipinos who have made outstanding contributions to the arts. It was established in 1972. It is conferred by the President of the Philippines on the recommendation of the National Commission for Culture and the Arts (NCCA) and the Cultural Center of the Philippines (CCP). Music is one of its categories, along with fields such as visual arts, literature, dance, theater, film and architecture."
              ] },
            { heading: "Some National Artists for Music",
              body: ["Each of these artists shaped Philippine music in a different way."],
              list: [
                "Antonio Molina – composer, conductor and cellist; the first National Artist for Music (1973)",
                "Lucio San Pedro – composer and teacher; wrote the lullaby Sa Ugoy ng Duyan",
                "Levi Celerio – prolific lyricist who wrote the words of many well-loved Filipino songs; National Artist for Music and Literature",
                "Lucrecia Kasilag – composer and educator who combined indigenous Filipino instruments with Western orchestral instruments",
                "Jose Maceda – composer and ethnomusicologist (a scholar who studies the music of cultures) who researched the music of Philippine and Southeast Asian peoples",
                "Andrea Veneracion – choirmaster who founded the Philippine Madrigal Singers",
                "Ryan Cayabyab – composer, arranger and conductor whose works range from popular songs to musicals and choral pieces"
              ] },
            { heading: "Listening with understanding",
              body: [
                "When you study a contemporary Filipino piece, ask: What traditions does it draw on? What instruments and language are used? What is the context – who made it, where and for what occasion? What does it say about Filipino life? Your answers form an informed opinion, which is more useful than simply saying you like or dislike the piece."
              ] }
          ],
          examples: [
            { title: "Identifying fusion",
              problem: "A new piece is played by a string orchestra together with a kulintang and bamboo buzzers, and a choir sings in a regional language. Why is it called fusion?",
              steps: [
                "List the sources: the string orchestra comes from the Western tradition.",
                "The kulintang and bamboo instruments come from Philippine indigenous traditions.",
                "The regional language ties the piece to a local community.",
                "Blending different traditions in one work is fusion."
              ],
              answer: "It is fusion because it blends Western orchestral and Philippine indigenous traditions in one work." },
            { title: "Matching artist and contribution",
              problem: "Your group must feature a National Artist known for founding a famous choir. Whom do you choose, and whom would you choose for research on indigenous music?",
              steps: [
                "Scan the list for a choirmaster: Andrea Veneracion founded the Philippine Madrigal Singers.",
                "Scan the list for a researcher of indigenous music: Jose Maceda was an ethnomusicologist.",
                "Check that each match agrees with the description in the lesson."
              ],
              answer: "Andrea Veneracion for the choir; Jose Maceda for research on indigenous music." }
          ],
          terms: [
            ["contemporary music", "music created in our own time"],
            ["fusion", "the blending of different musical traditions or styles"],
            ["Order of National Artists", "the highest national recognition for Filipino artists"],
            ["ethnomusicologist", "a scholar who studies the music of different cultures"],
            ["context", "the people, place, time and purpose surrounding a work"]
          ],
          points: [
            "Contemporary Philippine music often fuses indigenous, regional and Western elements.",
            "The Order of National Artists was established in 1972 and is conferred by the President on the recommendation of the NCCA and CCP.",
            "Antonio Molina was the first National Artist for Music.",
            "Study a piece by asking about its traditions, instruments, language and context."
          ]
        },
        {
          title: "Arts: Contemporary Philippine Arts, GAMABA and National Artists",
          summary: "Art in the regions includes both living traditions and new experiments. This lesson compares them, introduces honored artists, and explains contemporary materials and techniques.",
          sections: [
            { heading: "Traditional and contemporary art",
              body: [
                "Traditional art is passed down within a community from generation to generation. Its forms, materials and designs follow customs, and the maker often learns from elders. Weaving, mat making, pottery and epic chanting are examples.",
                "Contemporary art is the art of the present. It is often experimental, mixes media, uses new technology, and responds to current issues such as the environment, identity and city life. The two are not enemies: many contemporary artists borrow traditional materials and patterns, and traditional artists also innovate."
              ] },
            { heading: "GAMABA: National Living Treasures",
              body: [
                "The Gawad sa Manlilikha ng Bayan (GAMABA), or National Living Treasures Award, was created by Republic Act 7355 in 1992 and is administered by the NCCA. It honors Filipino traditional artists who have reached a high level of skill and who pass their knowledge on to others in their community."
              ],
              list: [
                "Ginaw Bilog – Hanunuo Mangyan poet of Mindoro who preserved the ambahan",
                "Samaon Sulaiman – Maguindanao master of the kutyapi, a two-stringed lute",
                "Lang Dulay – T'boli weaver of t'nalak from Lake Sebu, South Cotabato",
                "Magdalena Gamayo – Ilocano weaver of inabel from Ilocos Norte",
                "Teofilo Garcia – maker of the tabungaw, a gourd hat, from Abra"
              ] },
            { heading: "National Artists for visual arts and architecture",
              body: ["National Artists are honored for outstanding contributions to Philippine arts as a whole."],
              list: [
                "Fernando Amorsolo – painter of sunlit rural scenes; the first National Artist (1972)",
                "Guillermo Tolentino – sculptor of the Bonifacio Monument in Caloocan and the Oblation of the University of the Philippines",
                "Victorio Edades – called the Father of Modern Philippine Painting",
                "Carlos “Botong” Francisco – painter of large historical murals",
                "Napoleon Abueva – called the Father of Modern Philippine Sculpture",
                "Leandro Locsin – architect of the main building of the Cultural Center of the Philippines"
              ] },
            { heading: "Contemporary materials and techniques",
              body: ["Contemporary artists use any material that serves their idea, including local and recycled ones."],
              list: [
                "Collage – paper, cloth or photos pasted on a flat surface",
                "Assemblage – a three-dimensional work built from found objects (everyday things not originally made as art)",
                "Mixed media – several art materials combined in one work",
                "Installation – an artwork that transforms a whole space, which viewers may walk through",
                "Performance art – the artist's live actions are the artwork"
              ] }
          ],
          examples: [
            { title: "GAMABA or National Artist?",
              problem: "A 70-year-old mat weaver in a remote town makes very fine mats in the old way of her community and teaches the young women there. Which award fits her work?",
              steps: [
                "Her art is traditional and learned within her community.",
                "She has high skill and passes it on to the next generation.",
                "These are the qualities honored by the GAMABA, while the Order of National Artists honors contributions to Philippine arts in fields such as painting, music and film."
              ],
              answer: "The GAMABA (National Living Treasures Award) fits her work." },
            { title: "Naming the technique",
              problem: "An artist fills a room with hundreds of hanging plastic bottles collected from a river; visitors walk among them while recorded water sounds play. What technique is this, and what issue does it raise?",
              steps: [
                "The work occupies a whole space and visitors walk through it, so it is an installation.",
                "The bottles are found objects, reused as an art material.",
                "Bottles taken from a river point to pollution and waste."
              ],
              answer: "It is an installation made of found objects, calling attention to plastic pollution." }
          ],
          terms: [
            ["contemporary art", "art of the present time, often experimental and mixed in media"],
            ["GAMABA", "Gawad sa Manlilikha ng Bayan, the National Living Treasures Award for traditional artists"],
            ["found object", "an everyday thing, not made as art, that an artist uses in an artwork"],
            ["assemblage", "a three-dimensional artwork made by combining found objects"],
            ["installation", "an artwork that transforms a space"],
            ["mixed media", "the use of several art materials in one work"]
          ],
          points: [
            "Traditional art is handed down in a community; contemporary art is of the present and often experimental.",
            "GAMABA (RA 7355) honors traditional artists who share their skills; the NCCA administers it.",
            "Fernando Amorsolo was the first National Artist (1972).",
            "Collage is flat; assemblage is three-dimensional; an installation transforms a space."
          ]
        },
        {
          title: "PE: Recreation, Organizing a Fitness Event and Lifelong Fitness",
          summary: "After senior high school no PE teacher will make you move. This lesson prepares you to enjoy recreation safely, lead a fitness event, and plan fitness for life.",
          sections: [
            { heading: "Recreational activities",
              body: [
                "Recreation refreshes the body and mind. Choose activities you enjoy, because you will keep doing them. Dance may be traditional (folk dance), modern, ballroom, hip-hop or cheerdance. Outdoor recreation includes hiking, camping, biking and orienteering (finding your way across land with a map and compass). Aquatic recreation includes swimming, snorkeling and kayaking."
              ],
              list: [
                "Prepare: check the weather, bring enough water, and tell a responsible adult where you are going",
                "Never swim alone; swim where there is a lifeguard or a capable companion, and wear a life jacket in boats",
                "Follow Leave No Trace: take your trash home, stay on trails, and leave plants and animals alone",
                "Know your limits and turn back when conditions are unsafe"
              ] },
            { heading: "Organizing a fitness event",
              body: [
                "A fitness event, such as a fun run, Zumba session or sports fest, needs careful planning."
              ],
              list: [
                "Plan – set the objective, date, venue, target participants and program; get permits from the school or barangay",
                "Organize – form committees: program, registration, logistics (equipment and venue), finance, safety and first aid, and documentation",
                "Budget – list expected income and expenses and make sure income covers expenses",
                "Implement – brief the volunteers, start on time, and keep water and a first-aid station ready",
                "Evaluate – gather feedback, report the finances, and note lessons for next time"
              ] },
            { heading: "A lifelong fitness plan",
              body: [
                "The World Health Organization recommends that adults do at least 150 to 300 minutes of moderate-intensity aerobic activity each week, or at least 75 to 150 minutes of vigorous activity, plus muscle-strengthening activities on 2 or more days a week. They should also limit the time spent sitting.",
                "To make a personal plan: assess your present fitness, set SMART goals, choose activities you enjoy and can afford, schedule them with FITT, keep a record, and review the plan every few weeks. Change the plan as your life changes – when you start college or work, walk or bike part of the trip, use stairs, and exercise with friends or family. Consult a health professional before a big change in activity if you have a medical condition."
              ] }
          ],
          examples: [
            { title: "Checking an event budget",
              problem: "A class plans a fun run with 80 participants paying ₱50 each. Expenses are ₱1,200 for water, ₱800 for race numbers and ₱1,500 for prizes. Will the income cover the expenses?",
              steps: [
                "Income: 80 × ₱50 = ₱4,000.",
                "Expenses: ₱1,200 + ₱800 + ₱1,500 = ₱3,500.",
                "Difference: ₱4,000 − ₱3,500 = ₱500."
              ],
              answer: "Yes. Income covers the expenses, with ₱500 left over for emergencies." },
            { title: "Meeting the weekly guideline",
              problem: "Ate Joan, 19, walks briskly for 30 minutes on 5 days each week. Does she meet the minimum for moderate aerobic activity? What is still missing?",
              steps: [
                "Weekly minutes: 30 × 5 = 150 minutes.",
                "The minimum for moderate activity is 150 minutes a week, so she meets it.",
                "The guideline also asks for muscle-strengthening activity on 2 or more days, which her plan lacks."
              ],
              answer: "She meets the aerobic minimum of 150 minutes but should add muscle-strengthening on at least 2 days." }
          ],
          terms: [
            ["recreation", "activity done in free time for enjoyment and refreshment"],
            ["orienteering", "finding your way across land using a map and compass"],
            ["logistics", "the arrangement of the equipment, venue and supplies for an event"],
            ["budget", "a plan of expected income and expenses"],
            ["lifelong fitness", "staying physically active through all stages of life"]
          ],
          points: [
            "Pick recreation you enjoy, prepare well, and never swim alone.",
            "An event goes through planning, organizing, budgeting, implementing and evaluating.",
            "Adults need at least 150 minutes of moderate aerobic activity a week plus muscle strengthening on 2 or more days.",
            "A lifelong plan uses SMART goals and FITT and is reviewed regularly."
          ]
        },
        {
          title: "Health: First Aid, Health-Optimizing Habits and Digital Wellness",
          summary: "Knowing what to do in an emergency can save a life, and daily habits – including how you use gadgets – shape your long-term health.",
          sections: [
            { heading: "Emergency action steps",
              body: [
                "In any emergency, follow three steps in order. Check: make sure the scene is safe for you, then check the person – are they responsive and breathing? Call: phone 911 or the local emergency number, or send someone to get help. Care: give first aid within the limits of what you know until trained help arrives.",
                "Protect yourself as well: do not rush into traffic, fire, floodwater or near live wires, and avoid direct contact with blood by using gloves or a clean barrier when possible."
              ] },
            { heading: "First aid for common emergencies",
              body: ["These are basics only. Take a hands-on course from a recognized training provider such as the Philippine Red Cross to learn the skills properly."],
              list: [
                "Unresponsive and not breathing normally – call for help; a trained person starts CPR (cardiopulmonary resuscitation): push hard and fast on the center of the chest, about 100 to 120 times a minute",
                "Severe bleeding – press firmly and continuously on the wound with a clean cloth",
                "Choking – if the person can cough, encourage coughing; if they cannot cough, speak or breathe, call for help at once so a trained person can give back blows and abdominal thrusts",
                "Fainting – lay the person flat, raise the legs slightly, loosen tight clothing and give fresh air",
                "Possible fracture – keep the injured part still, do not try to straighten it, and get medical help",
                "Signs of stroke (FAST: Face drooping, Arm weakness, Speech difficulty, Time to call) – call for emergency help immediately"
              ] },
            { heading: "Health-optimizing habits",
              body: [
                "Small daily habits add up. Be physically active every day. Eat balanced meals with plenty of vegetables and fruits. Drink enough water. Sleep well. Keep your body and surroundings clean. Manage stress. Avoid tobacco, alcohol and dangerous drugs. Have regular medical and dental check-ups and keep your vaccinations up to date."
              ] },
            { heading: "Digital wellness",
              body: [
                "Digital wellness means using technology in a way that supports your health instead of harming it. Too much screen time can cause eye strain, neck and back pain, poor sleep and less physical activity. It can also affect mood when people compare themselves with others online.",
                "Practical habits help. Follow the 20-20-20 rule: every 20 minutes, look at something about 20 feet (6 meters) away for 20 seconds. Sit with good posture and take movement breaks. Set gadget-free times, especially at meals and before bed. Protect your privacy: use strong passwords and think before you post. Cyberbullying is bullying done through digital devices; if it happens, do not answer back – save the evidence, block and report the account, and tell a parent, teacher or counselor."
              ] }
          ],
          examples: [
            { title: "Applying Check, Call, Care",
              problem: "You see a tricycle driver collapse on the sidewalk beside a busy road. What should you do?",
              steps: [
                "Check the scene: make sure you are safe from passing vehicles before you come near.",
                "Check the person: tap his shoulders and shout to see if he responds; look for normal breathing.",
                "Call: dial 911 or ask a specific bystander to call and to look for barangay responders.",
                "Care: if he is not breathing normally, a trained person should begin CPR; if he is breathing, stay with him and keep watching until help comes."
              ],
              answer: "Make sure the scene is safe, check responsiveness and breathing, call 911, and give care within your training until help arrives." },
            { title: "Building a digital wellness plan",
              problem: "Carla uses her phone in bed until 1:00 a.m., wakes up tired with sore eyes, and feels upset by mean comments on her posts. Suggest three changes.",
              steps: [
                "Sleep: set a gadget-free time before bed and charge the phone away from the bed.",
                "Eyes: use the 20-20-20 rule and take regular breaks during the day.",
                "Mean comments: do not reply; save screenshots, block and report the accounts, and tell a trusted adult."
              ],
              answer: "Keep gadgets away at bedtime, rest her eyes with the 20-20-20 rule, and block, report and tell a trusted adult about the cyberbullying." }
          ],
          terms: [
            ["first aid", "immediate care given to an injured or ill person before medical help arrives"],
            ["CPR", "cardiopulmonary resuscitation; chest compressions given when a person is not breathing normally"],
            ["FAST", "Face, Arm, Speech, Time – a way to remember the signs of stroke"],
            ["digital wellness", "using technology in a way that supports health"],
            ["cyberbullying", "bullying done through digital devices and online platforms"],
            ["20-20-20 rule", "every 20 minutes, look about 20 feet away for 20 seconds"]
          ],
          points: [
            "Check, Call, Care – and keep yourself safe first.",
            "Press on a bleeding wound; keep a suspected fracture still; call for help at once for stroke signs.",
            "Get proper hands-on training to learn CPR and other first-aid skills.",
            "Set gadget-free times, rest your eyes, protect your privacy, and report cyberbullying to a trusted adult."
          ]
        }
      ],
      questions: [
        ["Who was the first National Artist for Music?", "Antonio Molina", "Ryan Cayabyab", "Andrea Veneracion", "Jose Maceda", 0, "Antonio Molina was named the first National Artist for Music in 1973."],
        ["A band plays electric guitars together with a kulintang and sings in Hiligaynon. Which term best describes this music?", "Fusion", "Chance music", "Gregorian chant", "Twelve-tone music", 0, "Fusion is the blending of different traditions, here popular band music with an indigenous instrument and a regional language."],
        ["Which National Artist founded the Philippine Madrigal Singers?", "Andrea Veneracion", "Lucrecia Kasilag", "Levi Celerio", "Lucio San Pedro", 0, "Andrea Veneracion was the choirmaster who founded the Philippine Madrigal Singers."],
        ["Who confers the Order of National Artists?", "The President of the Philippines", "The Secretary of Education", "The Mayor of the City of Manila", "The Chief Justice of the Supreme Court", 0, "The President confers the Order on the recommendation of the NCCA and the CCP."],
        ["What does the GAMABA recognize?", "Traditional artists who share their skills with their community", "Popular singers who sell the most recordings in a year", "Painters who win international art competitions", "Students who top national art examinations", 1, "The Gawad sa Manlilikha ng Bayan honors highly skilled traditional artists who pass on their knowledge."],
        ["Lang Dulay was honored as a National Living Treasure for which art?", "T'nalak weaving", "Ambahan poetry", "Kutyapi playing", "Gourd hat making", 1, "Lang Dulay was a T'boli weaver of t'nalak from Lake Sebu."],
        ["Who sculpted the Bonifacio Monument and the Oblation?", "Guillermo Tolentino", "Napoleon Abueva", "Fernando Amorsolo", "Leandro Locsin", 1, "Guillermo Tolentino made both the Bonifacio Monument and the Oblation."],
        ["An artist bolts together old bicycle parts, spoons and wires to form a standing three-dimensional figure. What is this technique?", "Assemblage", "Collage", "Performance art", "Mural painting", 1, "A three-dimensional work built from found objects is an assemblage; a collage is flat."],
        ["Which is an example of aquatic recreation?", "Snorkeling", "Orienteering", "Camping", "Folk dancing", 2, "Snorkeling is done in the water; orienteering and camping are outdoor land activities."],
        ["A Zumba event has 120 participants paying ₱30 each. Expenses total ₱3,100. What is the result?", "A surplus of ₱500", "A surplus of ₱900", "A shortage of ₱500", "A shortage of ₱100", 2, "Income is 120 × ₱30 = ₱3,600, and ₱3,600 − ₱3,100 = ₱500 left over."],
        ["Mark does 40 minutes of moderate aerobic activity on 4 days a week. How does this compare with the 150-minute weekly minimum for adults?", "He exceeds it by 10 minutes", "He falls short by 10 minutes", "He exceeds it by 40 minutes", "He falls short by 30 minutes", 2, "40 × 4 = 160 minutes, which is 10 minutes more than 150."],
        ["Which committee handles the equipment and venue of a fitness event?", "Logistics committee", "Finance committee", "Registration committee", "Documentation committee", 2, "Logistics covers the equipment, venue and supplies."],
        ["What is the correct order of the emergency action steps?", "Check, Call, Care", "Call, Care, Check", "Care, Check, Call", "Care, Call, Check", 3, "First check the scene and the person, then call for help, then give care."],
        ["A classmate has a deep cut that is bleeding heavily. What is the proper first aid?", "Press firmly on the wound with a clean cloth", "Wash the wound for a long time with soap", "Leave the wound open to dry in the air", "Raise the legs and give something to drink", 3, "Firm, continuous direct pressure with a clean cloth helps stop severe bleeding while help is called."],
        ["What does the 20-20-20 rule tell you to do?", "Every 20 minutes, look 20 feet away for 20 seconds", "Every 20 minutes, do 20 push-ups in 20 seconds", "Every 20 hours, rest for 20 minutes 20 times", "Every 20 days, stay offline for 20 hours", 3, "The rule rests the eyes: every 20 minutes, look at something about 20 feet away for 20 seconds."],
        ["Someone keeps posting insulting comments about Nico online. What is the best response?", "Save the evidence, block and report, and tell a trusted adult", "Post equally insulting comments about that person", "Delete all evidence and keep it secret from everyone", "Share the insulting posts with all of his classmates", 3, "Not answering back, keeping evidence, blocking and reporting, and telling a trusted adult is the safe way to deal with cyberbullying."]
      ]
    }
  }
});
