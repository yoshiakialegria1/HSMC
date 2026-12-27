/*
 * More lessons for the technology and livelihood subjects of Senior High:
 * Empowerment Technologies / Entrepreneurship (emptech), Computer Systems Servicing (css),
 * Computer Programming (prog) and Cookery / Bread and Pastry (cookery), Grades 11 and 12.
 * Loaded after the subject files; see core.js for extendSubject and the data shape.
 */

/* ---------- Empowerment Technologies (Grade 11) and Entrepreneurship (Grade 12) ---------- */
extendSubject("emptech", {
  11: {
    lessons: [
      {
        title: "Online Collaboration Tools and Cloud Computing",
        summary: "Group work no longer needs everyone in one room. Learn what the cloud is, which online tools let a team write, store and plan together, and how to share files safely.",
        sections: [
          {
            heading: "What cloud computing is",
            body: [
              "Cloud computing means using programs, storage and computing power that run on servers owned by a provider and reached through the internet, instead of only on your own device. When you save a file to an online drive and open it later on a phone, you are using the cloud.",
              "There are three main service models. Software as a Service (SaaS) gives you a ready-to-use application in the browser, such as online word processors and e-mail. Platform as a Service (PaaS) gives developers a place to build and run their own apps. Infrastructure as a Service (IaaS) rents out raw servers, storage and networks."
            ],
            list: [
              "Advantages: files can be reached from any device, several people can work on one file, and the provider handles updates and much of the backup.",
              "Disadvantages: it needs a steady internet connection, free storage is limited, and your data is stored by another company, so privacy settings matter."
            ]
          },
          {
            heading: "Kinds of online collaboration tools",
            body: ["Collaboration tools let a group communicate and build one piece of work together. Pick the tool that fits the job."],
            list: [
              "Shared documents, spreadsheets and slides: many members type in the same file, and each change is saved automatically.",
              "Cloud storage and file sharing: one shared folder holds the pictures, videos and drafts of the whole group.",
              "Video meetings and group chat: for discussions when members live in different barangays.",
              "Task boards and shared calendars: list the tasks, who is doing each one and the deadline, so nothing is forgotten.",
              "Online forms and surveys: collect answers from many respondents and see them in a table."
            ]
          },
          {
            heading: "Sharing settings, comments and version history",
            body: [
              "Every shared file has permissions. A viewer can only read, a commenter can read and add comments, and an editor can change the content. Give each person the lowest permission that lets them do their part. This is called the principle of least privilege.",
              "A link set to ‘anyone with the link’ can be opened by anyone who gets the link, even strangers it was forwarded to. Use it only for public material. Comments let members suggest changes without deleting someone's work, and version history lets you see who changed what and restore an older version if something is erased by mistake."
            ]
          },
          {
            heading: "Working well as an online team",
            body: ["Online teamwork still needs good habits. The Data Privacy Act of 2012 (Republic Act No. 10173) protects personal information, so never upload classmates' or respondents' private details to a public folder."],
            list: [
              "Assign roles and deadlines at the start, and write them on the task board.",
              "Use clear file names, such as ‘G11-Group3-Report-Draft2’.",
              "Write comments politely and specifically; follow netiquette.",
              "Download a copy of important work now and then as your own backup."
            ]
          }
        ],
        examples: [
          {
            title: "Planning a group research report",
            problem: "Five classmates living in different barangays must write one research report and make one presentation in two weeks. Which tools should they use, and how?",
            steps: [
              "Communication: a group chat for quick messages, plus one video meeting a week to discuss progress.",
              "Writing: one shared online document so all five can type in the same file and see each other's changes.",
              "Files: a shared cloud folder for photos, survey results and references.",
              "Planning: a task board listing each part, the member assigned and the due date.",
              "Safety: survey answers with names are kept in a folder shared only with the group."
            ],
            answer: "Group chat and weekly video calls, a shared document, a shared folder and a task board, with private data kept in a restricted folder."
          },
          {
            title: "Choosing the right permission",
            problem: "The group's report is finished. Who should get which permission: the five members, the teacher who will give feedback, and the public who will read the final copy?",
            steps: [
              "Members must still fix errors, so they need to change the text: editor.",
              "The teacher should suggest changes without rewriting the report: commenter.",
              "The public should only read it: viewer, using a published or view-only link.",
              "Each person gets the lowest permission that lets them do their part."
            ],
            answer: "Members: editor; teacher: commenter; public: viewer."
          }
        ],
        terms: [
          ["cloud computing", "using programs, storage and computing power on a provider's servers through the internet"],
          ["SaaS", "Software as a Service: a ready-to-use application run online, often in a browser"],
          ["collaboration tool", "an online application that lets a group communicate and work on the same task"],
          ["permission", "the level of access a person has to a shared file, such as viewer, commenter or editor"],
          ["version history", "a record of earlier versions of a file that shows who changed what and lets you restore one"],
          ["principle of least privilege", "giving each person only the access they need to do their part"]
        ],
        points: [
          "The cloud lets you reach files from any device and work on one file with others, but it needs internet access and careful privacy settings.",
          "Choose tools by job: shared documents for writing, cloud folders for files, chat and video for talking, task boards for planning.",
          "Give viewers, commenters and editors only the access they need, and avoid ‘anyone with the link’ for private work.",
          "Version history can restore work that was erased by mistake."
        ]
      },
      {
        title: "Advanced Word Processing and Interactive Multimedia: Embedding, Text Wrapping and Hyperlinks",
        summary: "Good digital documents and presentations combine text, pictures, charts, sound and links. Learn to place objects neatly, to embed or link them correctly, and to add hyperlinks that make your work interactive.",
        sections: [
          {
            heading: "Embedding and linking objects",
            body: [
              "An object is anything placed in a document that was made in another program or file, such as a chart, a spreadsheet table, a picture, an audio clip or a video.",
              "An embedded object is copied into the document and stored inside it. It still works if the original file is deleted or the document is sent to someone else, but it makes the file bigger. A linked object stays in its source file; the document only shows it and keeps a path to it. When the source is updated, the linked object can update too, but if the source file is moved or not sent along, the link breaks."
            ]
          },
          {
            heading: "Text wrapping",
            body: ["Text wrapping controls how the text flows around a picture or shape. Choosing the right option keeps the layout neat."],
            list: [
              "In line with text: the picture sits on a line like a large letter and moves with the text.",
              "Square: the text wraps around the picture's rectangular box.",
              "Tight: the text follows the outline of the picture itself.",
              "Top and bottom: the text stays above and below; nothing is beside the picture.",
              "Behind text: the picture is under the words, as in a watermark.",
              "In front of text: the picture covers the words."
            ]
          },
          {
            heading: "Hyperlinks and navigation",
            body: [
              "A hyperlink is clickable text or a clickable picture that takes the reader somewhere else: a web page, another file, an e-mail address, or another place in the same document or slide show. In a word processor, applying heading styles to your titles lets the program build an automatic table of contents whose entries jump to each section.",
              "In a presentation, hyperlinks and action buttons let the viewer choose a path, for example a menu slide with buttons for each topic and a ‘Home’ button on every slide. This turns a slide show into an interactive lesson or quiz."
            ]
          },
          {
            heading: "Interactive multimedia that works for everyone",
            body: ["Multimedia combines text, images, audio, video and animation. It is interactive when the user controls what happens next by clicking, choosing or answering."],
            list: [
              "Keep files small: compress pictures and trim videos so the file opens on ordinary phones.",
              "Respect copyright: use your own media, free-to-use media, or media you have permission for, and cite the source.",
              "Accessibility: add alt text (a short description of a picture for people who use screen readers), captions for videos, and strong color contrast.",
              "Test every link and button before you share the file."
            ]
          }
        ],
        examples: [
          {
            title: "Embed or link?",
            problem: "Ana pastes the class budget chart into a report she will e-mail to her teacher. Bea pastes a sales table into a monthly report that must always show the latest figures from the shop's spreadsheet on the same computer. Should each embed or link?",
            steps: [
              "Ana's teacher will not have the original spreadsheet, so the chart must travel inside the report: embed it.",
              "Bea's report must change whenever the spreadsheet changes, and both files stay together: link it.",
              "Remember the trade-off: embedding makes the file bigger; linking breaks if the source is moved or not sent."
            ],
            answer: "Ana should embed; Bea should link."
          },
          {
            title: "Making an interactive review",
            problem: "Plan a five-slide interactive review on the water cycle.",
            steps: [
              "Slide 1: a menu with three buttons: Evaporation, Condensation, Precipitation.",
              "Slides 2 to 4: one topic each, a labeled picture with alt text, and a ‘Home’ button linking back to the menu.",
              "Slide 5: a quiz question whose answer choices link to a ‘Correct!’ or ‘Try again’ slide.",
              "Compress the pictures, then click every button in slide show mode to test it."
            ],
            answer: "A menu slide, topic slides with Home buttons, and a linked quiz, all tested before sharing."
          }
        ],
        terms: [
          ["embedded object", "an object copied into a document and stored inside it"],
          ["linked object", "an object that stays in its source file and is only shown in the document"],
          ["text wrapping", "the way text flows around a picture or shape"],
          ["hyperlink", "clickable text or image that opens a web page, file, e-mail address or another place in the document"],
          ["interactive multimedia", "content mixing text, images, sound or video in which the user controls what happens next"],
          ["alt text", "a short written description of an image, read aloud by screen readers"]
        ],
        points: [
          "Embed when the file must travel alone; link when the document must follow changes in a source file kept with it.",
          "Square and tight wrapping put text beside a picture; top and bottom keeps text off its sides.",
          "Heading styles make an automatic table of contents; hyperlinks and action buttons make slides interactive.",
          "Compress media, respect copyright, add alt text and captions, and test every link."
        ]
      }
    ],
    questions: [
      ["A student saves a file to an online drive at school and opens it on her phone at home. What is she using?", "Cloud computing", "A local area network only", "An embedded object", "A flash drive backup", 0, "The file is stored on a provider's servers and reached through the internet, which is cloud computing."],
      ["The teacher should suggest changes to a group's shared report but not rewrite it. Which permission fits best?", "Commenter", "Editor", "Owner", "Anyone with the link", 0, "A commenter can read and add comments without changing the content, which matches the teacher's role."],
      ["A member accidentally deletes two pages of a shared online document. What feature can bring them back?", "Version history", "Text wrapping", "Mail merge", "Alt text", 0, "Version history keeps earlier versions of the file and lets the group restore one."],
      ["Why is ‘anyone with the link’ a poor setting for a file containing survey respondents' names and addresses?", "Anyone who receives the forwarded link can open the private data", "It makes the file too large to upload to the cloud", "It stops group members from editing the file", "It deletes the file after one day", 0, "A link that anyone can open may be forwarded to strangers, exposing personal information protected by the Data Privacy Act."],
      ["Which kind of object is stored inside the document and still works even if the original file is deleted?", "Embedded object", "Linked object", "Hyperlink", "Shortcut", 1, "An embedded object is copied into the document, so it does not depend on the source file."],
      ["A report must always show the latest numbers from a spreadsheet kept on the same computer. What should be used?", "A linked object", "An embedded object", "A picture of the table", "A text box typed by hand", 1, "A linked object stays connected to its source file and can update when the source changes."],
      ["Which text wrapping option keeps text above and below a picture but not beside it?", "Top and bottom", "Square", "Tight", "In front of text", 1, "Top and bottom wrapping leaves the sides of the picture empty, with text only above and below."],
      ["What is the purpose of alt text on a picture?", "To describe the picture for people who use screen readers", "To make the picture move like an animation", "To link the picture to a web page", "To reduce the file size of the picture", 1, "Alt text is a short description that screen readers read aloud, making content accessible."]
    ],
    spot: [
      ["Shared documents, cloud storage, viewer/commenter/editor, ‘anyone with the link’ or version history", 0, "This is online collaboration and the cloud (new lesson). It is about working together and sharing settings, not about designing images or web pages (Imaging and Design lesson)."],
      ["SaaS, PaaS or IaaS, or a question on the pros and cons of saving files online", 0, "This is cloud computing (new lesson). SaaS = ready app, PaaS = platform for building apps, IaaS = rented servers and storage."],
      ["Embed or link, text wrapping (square, tight, behind text), hyperlinks, action buttons or alt text", 1, "This is advanced word processing and interactive multimedia (new lesson). Mail merge and spreadsheet formulas belong to the Productivity Tools lesson instead."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Forecasting Revenues, Costs and Profit",
        summary: "Before opening a business, an entrepreneur estimates how much money will come in and go out. Learn to forecast sales, revenue and costs month by month and to build a simple projected income table.",
        sections: [
          {
            heading: "Why entrepreneurs forecast",
            body: [
              "A forecast is an estimate of future results based on facts you have now, such as survey results, the prices of competitors and your own capacity to produce. A forecast is not a guess: every number should have a reason.",
              "Forecasting shows whether the business can earn a profit, how much capital is needed before sales come in, and what sales target to aim for. Lenders and investors usually ask for projected figures before they give money."
            ]
          },
          {
            heading: "Forecasting sales and revenue",
            body: [
              "Start with the number of units you expect to sell. Base it on your market research: how many customers pass by, what share of them may buy, and how many units you can actually produce. Then compute revenue, the money from sales."
            ],
            list: [
              "Revenue = units sold × selling price.",
              "Monthly units = units per day × selling days in the month.",
              "If sales are expected to grow, multiply by (1 + growth rate) each month. A 10% growth means multiplying by 1.10.",
              "Selling price = unit cost + markup, where markup = unit cost × markup rate."
            ]
          },
          {
            heading: "Forecasting costs",
            body: [
              "Costs are split into two kinds. Variable costs change with the number of units produced, such as ingredients, cups and packaging. Fixed costs stay the same whatever the sales, such as rent, salaries of regular staff, internet and permits.",
              "Total cost = total variable cost + total fixed cost, where total variable cost = variable cost per unit × units. Be careful: some costs, such as electricity, have a fixed part and a part that rises with production; estimate them on the high side."
            ]
          },
          {
            heading: "The projected income table",
            body: [
              "Put the forecasts in a table with one column per month: units, revenue, variable costs, fixed costs and net income (profit). Net income = revenue − total costs. A negative result is a net loss.",
              "Remember that profit is not the same as cash. A business may show a profit but still run out of cash if it buys a lot of stock ahead or sells on credit. Keep a cash cushion for the first months."
            ]
          }
        ],
        examples: [
          {
            title: "One month of a milk tea stall",
            problem: "A milk tea stall near a school expects to sell 60 cups a day for 26 selling days. Each cup sells for ₱50 and has a variable cost of ₱22. Fixed costs are rent ₱5,000, a helper's pay ₱9,000 and electricity and water ₱2,500. Forecast the month's net income.",
            steps: [
              "Units: 60 × 26 = 1,560 cups.",
              "Revenue: 1,560 × ₱50 = ₱78,000.",
              "Variable costs: 1,560 × ₱22 = ₱34,320.",
              "Fixed costs: ₱5,000 + ₱9,000 + ₱2,500 = ₱16,500.",
              "Total costs: ₱34,320 + ₱16,500 = ₱50,820.",
              "Net income: ₱78,000 − ₱50,820 = ₱27,180."
            ],
            answer: "The forecast net income is ₱27,180 for the month."
          },
          {
            title: "Forecasting growth over three months",
            problem: "A seller of banana chips expects to sell 1,000 packs in Month 1, with sales growing 10% each month. Each pack sells for ₱30. Forecast the revenue for Months 1 to 3 and the total.",
            steps: [
              "Month 1: 1,000 packs × ₱30 = ₱30,000.",
              "Month 2: 1,000 × 1.10 = 1,100 packs; 1,100 × ₱30 = ₱33,000.",
              "Month 3: 1,100 × 1.10 = 1,210 packs; 1,210 × ₱30 = ₱36,300.",
              "Total: ₱30,000 + ₱33,000 + ₱36,300 = ₱99,300."
            ],
            answer: "Revenue of ₱30,000, ₱33,000 and ₱36,300, a total of ₱99,300 for the quarter."
          }
        ],
        terms: [
          ["forecast", "an estimate of future sales, costs or profit based on present facts"],
          ["revenue", "money earned from sales: units sold × selling price"],
          ["variable cost", "a cost that rises and falls with the number of units produced"],
          ["fixed cost", "a cost that stays the same whatever the level of sales, such as rent"],
          ["net income", "revenue minus total costs; a negative result is a net loss"],
          ["growth rate", "the percentage by which sales are expected to increase each period"]
        ],
        points: [
          "Every forecast number needs a reason from market research or production capacity.",
          "Revenue = units × price; total cost = variable cost per unit × units + fixed costs.",
          "Net income = revenue − total costs, computed month by month in a projected income table.",
          "Profit is not cash: keep a cash cushion for the first months."
        ]
      },
      {
        title: "Branding, Packaging and Promoting a Small Business",
        summary: "Customers buy from businesses they remember and trust. Learn how to build a brand, design packaging and labels that sell and inform, and choose promotions that fit a small budget.",
        sections: [
          {
            heading: "What a brand is",
            body: [
              "A brand is the name, symbol, design and feeling that make customers recognize a product and tell it apart from others. It includes the brand name, the logo, a tagline (a short memorable phrase), the colors and fonts used every time, and the brand promise, which is what the customer can always expect, such as ‘always fresh’ or ‘sulit for students’.",
              "Consistency builds a brand: the same logo, colors and quality on the stall, the packs, the page and the receipts."
            ]
          },
          {
            heading: "Choosing a brand name",
            list: [
              "Short and easy to say, spell and remember.",
              "Linked to the product or the benefit, or to the place it comes from.",
              "Positive in the languages of your customers.",
              "Not already used: a sole proprietor registers a business name with the Department of Trade and Industry (DTI), and a brand name or logo can be protected as a trademark with the Intellectual Property Office of the Philippines (IPOPHL)."
            ]
          },
          {
            heading: "Packaging and labeling",
            body: ["Packaging has three jobs: to protect the product from damage, moisture and dirt; to inform the buyer; and to attract attention on the shelf. The label is the part that informs."],
            list: [
              "Common label contents for food: product and brand name, net weight or volume, ingredients, name and address of the maker, and the expiry or best-before date.",
              "Choose materials that keep the product safe and are not wasteful; reusable or recyclable packs appeal to many buyers.",
              "Make the brand name and logo easy to see from a distance."
            ]
          },
          {
            heading: "Promotion on a small budget",
            body: ["Promotion is how the business communicates with buyers. Many marketers use the AIDA steps: get Attention, build Interest, create Desire and lead to Action (buying)."],
            list: [
              "Advertising: paid messages such as posters, tarpaulins and paid social media posts.",
              "Sales promotion: short-term deals such as free taste, bundles, ‘buy 5, get 1 free’ or loyalty cards.",
              "Personal selling: talking directly with buyers, for example at a school fair or bazaar.",
              "Publicity and word of mouth: reviews, shares and recommendations from satisfied customers.",
              "Digital marketing: a business page with clear photos, prices, a way to order, and quick, polite replies."
            ]
          }
        ],
        examples: [
          {
            title: "Building a brand for kakanin",
            problem: "Two cousins in Batangas sell kakanin such as suman and kutsinta to office workers. Suggest a brand name, tagline, brand promise and package.",
            steps: [
              "Name: short and linked to the product and place, such as ‘Lutong Batangas Kakanin’.",
              "Tagline: ‘Sariwa tuwing umaga’ (fresh every morning).",
              "Brand promise: made fresh each day, never sold the next day.",
              "Package: a clear, clean food-grade box that shows the product, with a label giving the name, logo, contents, net weight, maker's address and best-before date.",
              "Check the name with DTI before registering it."
            ],
            answer: "A short place-linked name, a freshness tagline, a fresh-daily promise and a clear, fully labeled box."
          },
          {
            title: "Is the promo worth it?",
            problem: "Polvoron sells for ₱20 a piece and costs ₱12 to make. A promo offers ‘buy 5, get 1 free’. Compare the gross profit on one promo sale with the profit on selling 5 pieces without the promo.",
            steps: [
              "Without promo: the buyer pays 5 × ₱20 = ₱100; cost 5 × ₱12 = ₱60; profit ₱40.",
              "With promo: the buyer still pays ₱100 but takes 6 pieces; cost 6 × ₱12 = ₱72; profit ₱28.",
              "The promo gives up ₱12 of profit per sale, so it pays only if it brings many extra buyers or bigger orders."
            ],
            answer: "Profit falls from ₱40 to ₱28 per sale, so the promo must attract more sales to be worthwhile."
          }
        ],
        terms: [
          ["brand", "the name, symbol, design and feeling that let customers recognize a product"],
          ["tagline", "a short, memorable phrase used with the brand name"],
          ["brand promise", "what customers can always expect from the brand"],
          ["label", "the part of the package that gives information about the product"],
          ["sales promotion", "a short-term offer, such as a bundle or freebie, that encourages buying now"],
          ["trademark", "a registered name, logo or symbol that legally identifies a brand"]
        ],
        points: [
          "A brand is built by using the same name, logo, colors and quality every time.",
          "Check and register the business name with DTI; protect a brand name or logo as a trademark with IPOPHL.",
          "Packaging protects, informs and attracts; a food label shows name, net content, ingredients, maker and date.",
          "Compute the cost of a promo before using it; AIDA guides how a message leads to a sale."
        ]
      }
    ],
    questions: [
      ["A stall sells 40 sandwiches a day for 25 days at ₱35 each. What is the forecast monthly revenue?", "₱35,000", "₱14,000", "₱1,400", "₱3,500", 0, "Units = 40 × 25 = 1,000; revenue = 1,000 × ₱35 = ₱35,000."],
      ["Which of these is a variable cost for a bakery?", "Flour used in the bread", "Monthly rent of the store", "Business permit fee", "Salary of the regular manager", 0, "Flour use rises and falls with the number of loaves baked, so it is a variable cost."],
      ["Sales of 2,000 units in Month 1 are expected to grow by 5% each month. What is the forecast for Month 2?", "2,100 units", "2,005 units", "2,500 units", "1,900 units", 0, "2,000 × 1.05 = 2,100 units."],
      ["Revenue is ₱60,000, variable costs are ₱25,000 and fixed costs are ₱20,000. What is the forecast net income?", "₱15,000", "₱35,000", "₱40,000", "₱105,000", 0, "Net income = ₱60,000 − (₱25,000 + ₱20,000) = ₱15,000."],
      ["What does a brand promise tell customers?", "What they can always expect from the brand", "The legal owner listed in the trademark", "The total cost of making the product", "The number of stores the business has", 1, "A brand promise is the dependable benefit customers expect every time, such as freshness."],
      ["Which agency registers the business name of a sole proprietorship in the Philippines?", "Department of Trade and Industry", "Intellectual Property Office of the Philippines", "Bureau of Fisheries and Aquatic Resources", "Department of Information and Communications Technology", 1, "Sole proprietors register their business names with DTI; IPOPHL handles trademarks."],
      ["Which of the following is an example of sales promotion?", "A ‘buy 5, get 1 free’ offer for one week", "A tarpaulin with the logo hung for a year", "A customer recommending the store to a friend", "Talking with buyers at the shop's counter", 1, "Sales promotion is a short-term deal that encourages buying now, such as a bundle."],
      ["A cookie costs ₱8 to make and sells for ₱15. With a ‘buy 3, get 1 free’ promo, what is the gross profit on one promo sale?", "₱13", "₱21", "₱45", "₱7", 1, "The buyer pays 3 × ₱15 = ₱45 for 4 cookies costing 4 × ₱8 = ₱32, so the profit is ₱45 − ₱32 = ₱13."]
    ],
    spot: [
      ["Projected sales for coming months, a growth rate, or a table of projected revenue, costs and net income", 0, "This is forecasting (new lesson). It looks ahead month by month; break-even and the past income statement belong to the Bookkeeping, Costing, Pricing and Profit lesson."],
      ["Units per day × selling days × price", 0, "This is a revenue forecast (new lesson). Find monthly units first, multiply by price, then subtract variable and fixed costs."],
      ["Brand name, logo, tagline, label, packaging, AIDA, bundles or social media page", 1, "This is branding and promotion (new lesson). It is about how customers recognize and are drawn to the product, not about the value proposition written in the business plan."]
    ]
  }
});

/* ---------- Computer Systems Servicing (Grades 11 and 12) ---------- */
extendSubject("css", {
  11: {
    lessons: [
      {
        title: "Electrical Safety, the Power Supply and Using a Digital Multimeter",
        summary: "Computers run on electricity, and a technician must handle it safely. Learn voltage, current and resistance, the outputs of a computer power supply, and how to take safe readings with a digital multimeter.",
        sections: [
          {
            heading: "Voltage, current and resistance",
            body: [
              "Voltage (V, measured in volts) is the electrical ‘push’. Current (I, measured in amperes or amps) is the flow of electric charge. Resistance (R, measured in ohms, Ω) is how much a material opposes the flow. They are related by Ohm's law: V = I × R. Power (P, in watts) is P = V × I.",
              "Wall outlets supply alternating current (AC), which keeps changing direction; in the Philippines it is about 220–230 volts at 60 hertz. Computer parts need low-voltage direct current (DC), which flows one way. The power supply unit (PSU) converts the outlet's AC into the DC the parts use."
            ]
          },
          {
            heading: "Electrical safety rules",
            body: ["The 220-volt outlet voltage can kill. Follow these rules every time."],
            list: [
              "Switch off and unplug the computer before opening the case or touching any part.",
              "Never open a power supply or an old CRT monitor. Their capacitors can hold a dangerous charge even after unplugging; send them to a qualified repairer.",
              "Work with dry hands on a dry floor, preferably on a rubber mat; remove rings, watches and bracelets.",
              "Do not overload extension cords or outlets, and replace cords with cracked insulation. Use an AVR or UPS to protect equipment.",
              "If someone is being shocked, do not touch them. Switch off the power at the breaker or unplug the device, or push the source away with a dry, non-conducting object such as a wooden broom handle. Then call for help (911) and give first aid if trained.",
              "Use an anti-static wrist strap for parts; it protects components from electrostatic discharge (ESD), not you from the outlet."
            ]
          },
          {
            heading: "Power supply outputs",
            body: ["An ATX power supply sends several DC voltages to the motherboard through its 24-pin connector. The wires are color-coded. A healthy rail should be within about ±5% of its rated voltage."],
            list: [
              "Yellow: +12 V (processor, graphics card, drive motors and fans)",
              "Red: +5 V",
              "Orange: +3.3 V",
              "Black: ground (0 V), the reference for every reading",
              "Green: PS_ON, which switches the supply on; purple: +5 V standby; gray: power good signal"
            ]
          },
          {
            heading: "Using a digital multimeter",
            body: [
              "A digital multimeter (DMM) measures voltage, current and resistance. Plug the black probe into the COM jack and the red probe into the jack marked V and Ω. For DC voltage, turn the dial to DC volts (V with a straight line), on a range higher than the expected voltage, such as 20 V for a 12 V rail. Touch the black probe to a ground (black wire) and the red probe to the wire being tested, then read the display.",
              "Resistance (Ω) and continuity (the beep setting) are tested only on parts with the power off; continuity checks whether a cable or fuse has an unbroken path. Beginners should practice only on the low-voltage DC outputs of a computer, or use a PSU tester, never on wall outlets."
            ]
          }
        ],
        examples: [
          {
            title: "Using Ohm's law",
            problem: "A 12 V rail powers a fan with a resistance of 24 Ω. Find the current and the power used.",
            steps: [
              "I = V ÷ R = 12 V ÷ 24 Ω = 0.5 A.",
              "P = V × I = 12 V × 0.5 A = 6 W."
            ],
            answer: "The fan draws 0.5 A and uses 6 W."
          },
          {
            title: "Is the power supply healthy?",
            problem: "A technician measures the red wire at 4.92 V and the yellow wire at 11.2 V. Using the ±5% tolerance, which rail is out of range?",
            steps: [
              "5% of 5 V = 0.25 V, so the +5 V rail must be from 4.75 V to 5.25 V. 4.92 V is within range.",
              "5% of 12 V = 0.6 V, so the +12 V rail must be from 11.4 V to 12.6 V. 11.2 V is below 11.4 V.",
              "A weak +12 V rail can cause random shutdowns, especially under heavy load. The PSU should be replaced, not opened."
            ],
            answer: "The +12 V rail (11.2 V) is out of range; replace the power supply."
          }
        ],
        terms: [
          ["voltage", "the electrical push that moves charge, measured in volts (V)"],
          ["current", "the flow of electric charge, measured in amperes (A)"],
          ["resistance", "opposition to the flow of current, measured in ohms (Ω)"],
          ["Ohm's law", "the rule V = I × R relating voltage, current and resistance"],
          ["power supply unit", "the part that changes outlet AC into the low-voltage DC used by computer parts"],
          ["digital multimeter", "a meter that measures voltage, current and resistance and shows the value on a display"]
        ],
        points: [
          "V = I × R and P = V × I.",
          "Unplug before opening a computer; never open a power supply or CRT monitor, even when unplugged.",
          "Yellow is +12 V, red is +5 V, orange is +3.3 V and black is ground; a healthy rail is within about ±5%.",
          "Black probe in COM, red in V/Ω, dial on a DC range above the expected voltage; test resistance and continuity only with power off."
        ]
      },
      {
        title: "Configuring Windows: User Accounts, Disk Management and System Tools",
        summary: "After installation, a computer must be set up for its users. Learn to create the right kinds of accounts, prepare a new drive with Disk Management, and use the built-in tools a technician relies on.",
        sections: [
          {
            heading: "User accounts",
            body: [
              "Each person who uses a computer should have their own account. An administrator account can install programs, change system settings and manage other accounts. A standard account can use programs and change its own settings, but needs an administrator's password to make system-wide changes.",
              "Following the principle of least privilege, everyday users, such as students in a computer laboratory, get standard accounts. Malware that runs under a standard account can do less harm. Every account should have a strong password: long, with a mix of letters, numbers and symbols, and not a birthday or name."
            ]
          },
          {
            heading: "Disk Management",
            body: [
              "Disk Management is the Windows tool for preparing and changing drives. Open it by right-clicking Start and choosing Disk Management, or by typing diskmgmt.msc in the Run box (Windows key + R). A brand-new drive does not appear in File Explorer until it is prepared."
            ],
            list: [
              "Initialize the disk, choosing GPT (used with UEFI and drives larger than 2 TB) or MBR (older systems).",
              "Create a new simple volume (a partition) on the unallocated space.",
              "Format it with a file system, normally NTFS for Windows drives.",
              "Assign a drive letter, such as D:.",
              "Shrink or extend a volume to change its size. Formatting or deleting a volume erases its data, so back up first."
            ]
          },
          {
            heading: "System tools every technician uses",
            list: [
              "Device Manager (devmgmt.msc): lists every hardware device; a yellow warning sign means a driver problem.",
              "Task Manager (Ctrl + Shift + Esc): shows running programs and CPU, memory and disk use; ends programs that are not responding.",
              "System Information (msinfo32): shows the processor, RAM, BIOS version and Windows edition.",
              "Settings and Control Panel: change display, network, accounts and installed apps.",
              "System Restore: returns system files and settings to an earlier restore point without deleting personal files."
            ]
          },
          {
            heading: "Updates and finishing the setup",
            body: [
              "Run Windows Update until no updates remain, because updates close security holes and fix bugs. Make sure antivirus protection is on. Create a restore point after the computer is fully set up, so that it can be returned to this good state if a later change causes trouble. Finally, record the computer name, accounts created and software installed in a setup log."
            ]
          }
        ],
        examples: [
          {
            title: "Setting up a laboratory computer",
            problem: "A school laboratory computer will be used by many students and maintained by one teacher. What accounts should be created?",
            steps: [
              "The teacher needs to install software and change settings: one administrator account with a strong password known only to the teacher.",
              "Students only need to use programs: a standard account for students.",
              "Standard accounts cannot install unknown programs or change system settings, which protects the computer.",
              "Write the account setup in the laboratory's setup log."
            ],
            answer: "One password-protected administrator account for the teacher and standard accounts for the students."
          },
          {
            title: "A new drive that does not show up",
            problem: "A technician installs a new 1 TB hard drive in a working UEFI computer, but it does not appear in File Explorer. What should be done?",
            steps: [
              "Open Disk Management with diskmgmt.msc.",
              "The new disk appears as ‘Not Initialized’; initialize it as GPT, which suits a UEFI computer.",
              "Right-click the unallocated space and choose New Simple Volume.",
              "Format it as NTFS and assign the letter D:.",
              "Check File Explorer: the D: drive is now ready."
            ],
            answer: "Initialize the disk (GPT), create a simple volume, format it NTFS and assign a drive letter."
          }
        ],
        terms: [
          ["administrator account", "an account that can install software, change system settings and manage other accounts"],
          ["standard account", "an account for everyday use that cannot make system-wide changes without an administrator's password"],
          ["Disk Management", "the Windows tool for initializing, partitioning, formatting and resizing drives"],
          ["volume", "a formatted section of a drive with its own drive letter"],
          ["Device Manager", "the Windows tool that lists hardware and shows driver problems"],
          ["restore point", "a saved state of system files and settings that System Restore can return to"]
        ],
        points: [
          "Give everyday users standard accounts and keep administrator accounts for those who maintain the computer.",
          "A new drive must be initialized, partitioned, formatted and given a letter before it can be used.",
          "Device Manager finds driver problems; Task Manager ends frozen programs; System Restore undoes bad system changes.",
          "Finish every setup with Windows Update, antivirus, a restore point and a setup log."
        ]
      }
    ],
    questions: [
      ["A device has 6 V across it and a resistance of 3 Ω. What current flows through it?", "2 A", "18 A", "0.5 A", "9 A", 0, "By Ohm's law, I = V ÷ R = 6 ÷ 3 = 2 A."],
      ["Why should a technician never open a power supply unit, even after unplugging it?", "Its capacitors can still hold a dangerous charge", "Its fan will spin and cut the technician's fingers", "Opening it erases the computer's BIOS settings", "Its wires will lose their color codes", 0, "Capacitors inside a PSU can stay charged after unplugging and can give a dangerous shock."],
      ["On an ATX power supply, which wire color carries +12 V?", "Yellow", "Red", "Orange", "Black", 0, "Yellow is +12 V, red is +5 V, orange is +3.3 V and black is ground."],
      ["A classmate is being shocked by a faulty extension cord. What should you do first?", "Switch off the power or unplug it without touching the person", "Pull the person away with your bare hands", "Pour water on the cord to cool it down", "Wrap the cord in a wet towel", 0, "Touching the person would pass the current to you; cut the power first, or push the source away with a dry non-conducting object."],
      ["Which account should students in a school laboratory normally use?", "Standard account", "Administrator account", "The teacher's account", "An account with no password that can install software", 1, "Standard accounts follow the principle of least privilege and cannot make system-wide changes."],
      ["A newly installed hard drive does not appear in File Explorer. What tool should the technician open?", "Disk Management", "Task Manager", "Windows Update", "Paint", 1, "Disk Management is used to initialize, partition, format and assign a letter to a new drive."],
      ["In Device Manager, a device shows a yellow warning sign. What does this usually mean?", "There is a problem with its driver", "The device is the fastest in the system", "The device has been backed up", "The device has been formatted with NTFS", 1, "A yellow warning sign in Device Manager points to a missing or faulty driver."],
      ["After a new program is installed, Windows starts crashing. Which tool can return system settings to an earlier good state without deleting personal files?", "System Restore", "Disk formatting", "Disk Management", "Ctrl + Shift + Esc", 1, "System Restore returns system files and settings to a restore point and keeps personal files."]
    ],
    spot: [
      ["Volts, amperes, ohms, V = I × R, wire colors of a power supply, or a multimeter reading", 0, "This is electrical safety and the multimeter (new lesson). ESD and the wrist strap protect parts; this lesson is about the electricity itself and safe measuring."],
      ["Someone is shocked, an extension cord is damaged, or a power supply is to be opened", 0, "This is electrical safety (new lesson). Cut the power first, never touch the person, and never open a PSU."],
      ["Administrator or standard account, Disk Management, diskmgmt.msc, Device Manager, restore point", 1, "This is configuring Windows (new lesson). Installing the operating system itself is in the Installing an Operating System lesson; this lesson is about what you set up afterward."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Testing a Network with Command-Line Tools",
        summary: "When a computer cannot reach the network or the internet, a few typed commands can show exactly where the problem is. Learn ipconfig, ping, tracert and nslookup, and the order in which to use them.",
        sections: [
          {
            heading: "ipconfig: what are my settings?",
            body: [
              "Open the Command Prompt (type cmd in the Start menu). The command ipconfig shows each network adapter's IPv4 address, subnet mask and default gateway (usually the router). ipconfig /all adds more, including the physical (MAC) address, whether DHCP is on, and the DNS servers."
            ],
            list: [
              "ipconfig /release then ipconfig /renew: give back the address and ask the DHCP server for a new one.",
              "ipconfig /flushdns: clears the saved list of website names and addresses, which helps when a site's address has changed.",
              "An address that starts with 169.254 is an APIPA address: the computer could not reach a DHCP server, so it gave itself an address that cannot reach the internet."
            ]
          },
          {
            heading: "ping: can I reach it?",
            body: [
              "ping sends small test messages, called echo requests, to another device and waits for replies. On Windows it sends four by default and shows the time each reply took in milliseconds (ms). ‘Reply from …’ means the device answered. ‘Request timed out’ means no reply came back in time. ‘Destination host unreachable’ means no route to that address was found.",
              "ping 127.0.0.1 tests the computer's own network software; 127.0.0.1 is the loopback address, which always means ‘this computer’. Note that some devices are set to ignore pings, so a failed ping is a clue, not always proof."
            ]
          },
          {
            heading: "tracert and nslookup",
            list: [
              "tracert (trace route) lists each router, or hop, that data passes through on the way to a destination, with the time to each. It shows where along the path the data stops.",
              "nslookup asks a DNS server for the IP address of a name. DNS (Domain Name System) works like a phone book that turns names such as www.deped.gov.ph into IP addresses.",
              "If pinging an IP address works but opening a website by name fails, the problem is usually DNS."
            ]
          },
          {
            heading: "An orderly testing sequence",
            body: ["Test from the inside out. Stop at the first step that fails: the problem lies there."],
            list: [
              "1. ipconfig: does the computer have a valid address (not 169.254.x.x)?",
              "2. ping 127.0.0.1: is the computer's own network software working?",
              "3. ping the default gateway: can it reach the router? If not, check the cable, Wi-Fi connection and switch.",
              "4. ping an outside IP address, such as the public DNS server 8.8.8.8: is the internet connection up?",
              "5. ping or nslookup a name, such as google.com: is DNS working?"
            ]
          }
        ],
        examples: [
          {
            title: "No internet in one office computer",
            problem: "A computer in a barangay office cannot open any website. ipconfig shows the address 169.254.37.12. What does this mean and what should the technician check?",
            steps: [
              "A 169.254 address is APIPA: the computer could not get an address from the DHCP server.",
              "Check the physical connection first: is the cable plugged in, are the link lights on, or is Wi-Fi connected to the right network?",
              "Check that the router (which usually acts as the DHCP server) is on.",
              "Run ipconfig /release and ipconfig /renew, then ipconfig again to confirm a proper address, such as 192.168.1.x."
            ],
            answer: "The computer did not receive an address from DHCP; check the connection and router, then renew the address."
          },
          {
            title: "Websites by name will not load",
            problem: "A user can ping the router 192.168.1.1 and the address 8.8.8.8 successfully, but ping google.com gives an error that the host could not be found. Where is the problem?",
            steps: [
              "Pinging the router works, so the local network is fine.",
              "Pinging 8.8.8.8 works, so the internet connection is up.",
              "Only the name fails, so the computer cannot turn names into addresses.",
              "Check the DNS server settings with ipconfig /all, try ipconfig /flushdns, and test with nslookup google.com."
            ],
            answer: "The problem is DNS (name resolution), not the cable or the internet connection."
          }
        ],
        terms: [
          ["ipconfig", "a command that shows a computer's IP address, subnet mask, default gateway and other network settings"],
          ["ping", "a command that sends echo requests to check whether a device can be reached"],
          ["loopback address", "127.0.0.1, an address that always means the computer itself"],
          ["tracert", "a command that lists the routers (hops) on the path to a destination"],
          ["DNS", "Domain Name System, which turns names like google.com into IP addresses"],
          ["APIPA", "an automatic 169.254.x.x address a computer gives itself when no DHCP server answers"]
        ],
        points: [
          "ipconfig shows the settings; a 169.254.x.x address means DHCP failed.",
          "ping checks if a device answers; 127.0.0.1 tests the computer itself.",
          "Test in order: own settings, loopback, gateway, outside IP, then a name.",
          "If IP addresses work but names fail, the problem is DNS."
        ]
      },
      {
        title: "Setting Up a Server: Server Roles, DHCP, DNS and Shared Folders",
        summary: "A server provides services to the other computers on a network. Learn the common server roles, how to plan a DHCP scope, and how to share folders with the right permissions, then test and document the setup.",
        sections: [
          {
            heading: "Servers and network operating systems",
            body: [
              "A server is a computer, or a program on it, that provides a service to other computers, called clients. Servers run a network operating system (NOS), such as Windows Server or a server edition of Linux like Ubuntu Server, that is built to manage many users and services at once.",
              "A server should have a static IP address, typed in by hand, so that clients can always find it at the same address. It usually stays on all the time, so it is placed in a cool, secure spot with a UPS."
            ]
          },
          {
            heading: "Common server roles",
            list: [
              "DHCP server: automatically gives clients an IP address, subnet mask, default gateway and DNS server.",
              "DNS server: turns names into IP addresses.",
              "File server: stores shared folders that users open over the network.",
              "Print server: manages one or more shared printers and their print queues.",
              "Web server: delivers web pages to browsers.",
              "Domain controller (Active Directory Domain Services on Windows Server): keeps the list of domain user accounts and passwords, so a user can sign in on any computer in the domain."
            ]
          },
          {
            heading: "Planning a DHCP scope",
            body: [
              "A scope is the range of addresses a DHCP server may give out. Devices that need fixed addresses, such as the router, the server and network printers, are kept outside the scope or listed as exclusions so that no two devices get the same address. Each address is given out as a lease that lasts a set time, after which the client renews it. The scope options tell clients the default gateway and DNS server to use."
            ]
          },
          {
            heading: "Shared folders and permissions",
            body: [
              "A shared folder on a Windows server has two layers of permissions. Share permissions (Read, Change, Full Control) apply when the folder is opened over the network. NTFS permissions (such as Read, Write, Modify and Full Control) apply on the drive itself, whether the user is local or on the network. When a user connects over the network, both apply, and the more restrictive one wins.",
              "Give permissions to groups, such as ‘Teachers’ or ‘Students’, rather than one person at a time, and give only what each group needs. Before the server is put into use, test each service from a client computer, back up the configuration, and document the IP addresses, accounts, shares and permissions."
            ]
          }
        ],
        examples: [
          {
            title: "Planning the DHCP scope for a school office",
            problem: "A school office network uses 192.168.1.0 with mask 255.255.255.0. The router is 192.168.1.1 and the server is 192.168.1.2. The scope will be 192.168.1.100 to 192.168.1.200. How many addresses can be given out, and what options should be set?",
            steps: [
              "Count the addresses in the range: 200 − 100 + 1 = 101.",
              "The router and server use .1 and .2, which are outside the scope, so they will never be given to a client.",
              "Scope options: default gateway 192.168.1.1 (the router) and DNS server 192.168.1.2 if the server also runs DNS.",
              "Set a lease time, for example 8 hours for an office."
            ],
            answer: "The scope can give out 101 addresses, with gateway 192.168.1.1 and the server as DNS."
          },
          {
            title: "Which permission wins?",
            problem: "The ‘Students’ group has the share permission Read and the NTFS permission Modify on the folder ‘Modules’. A student opens it over the network and tries to save a change. What happens?",
            steps: [
              "Over the network, both share and NTFS permissions apply.",
              "Share permission: Read. NTFS permission: Modify.",
              "The more restrictive of the two wins: Read.",
              "The student can open the files but cannot save changes."
            ],
            answer: "The effective permission is Read, so the change cannot be saved."
          }
        ],
        terms: [
          ["server", "a computer or program that provides services to client computers on a network"],
          ["network operating system", "an operating system built to manage network users and services, such as Windows Server"],
          ["DHCP scope", "the range of IP addresses a DHCP server may give to clients"],
          ["lease", "the period for which a client may use an address from the DHCP server"],
          ["domain controller", "a server that stores domain user accounts and checks sign-ins"],
          ["share permission", "a permission that applies when a shared folder is opened over the network"]
        ],
        points: [
          "Servers need static IP addresses; clients usually get theirs from DHCP.",
          "Keep the router, server and printers outside the DHCP scope or listed as exclusions.",
          "Over the network, share and NTFS permissions both apply and the more restrictive wins.",
          "Assign permissions to groups, test from a client, back up and document before deployment."
        ]
      }
    ],
    questions: [
      ["ipconfig shows that a computer's address is 169.254.10.5. What does this most likely mean?", "The computer could not get an address from a DHCP server", "The computer has a static address set by the technician", "The computer is connected directly to the internet", "The computer's DNS server is working properly", 0, "A 169.254.x.x address is APIPA, which a computer assigns itself when no DHCP server answers."],
      ["Which address does a technician ping to test the computer's own network software?", "127.0.0.1", "192.168.1.1", "8.8.8.8", "255.255.255.0", 0, "127.0.0.1 is the loopback address, which always means the computer itself."],
      ["A user can ping 8.8.8.8 but cannot open websites by name. What is the most likely problem?", "DNS name resolution", "A broken network cable", "A failed network adapter", "The router is switched off", 0, "Reaching an outside IP address shows the connection works; failing only on names points to DNS."],
      ["Which command lists the routers that data passes through on the way to a website?", "tracert", "ipconfig", "nslookup", "diskmgmt.msc", 0, "tracert (trace route) shows each hop on the path to the destination."],
      ["Why should a server be given a static IP address?", "So clients can always find it at the same address", "So it can use APIPA when DHCP fails", "So it will not need a subnet mask", "So it can receive a new address every day", 1, "Clients reach services by address, so the server's address must not change."],
      ["A DHCP scope runs from 10.0.0.50 to 10.0.0.149. How many addresses can it give out?", "100", "99", "149", "50", 1, "149 − 50 + 1 = 100 addresses."],
      ["Which server role turns names such as www.deped.gov.ph into IP addresses?", "DNS server", "DHCP server", "Print server", "File server", 1, "DNS (Domain Name System) resolves names into IP addresses."],
      ["A group has share permission Full Control and NTFS permission Read on a folder. What can its members do over the network?", "Only read the files", "Read, change and delete the files", "Change permissions for others", "Nothing at all", 1, "Over the network both permissions apply and the more restrictive one, Read, wins."]
    ],
    spot: [
      ["ipconfig, ping, tracert, nslookup, 127.0.0.1, ‘Request timed out’ or a 169.254 address", 0, "This is network testing with commands (new lesson). Setting addresses by hand is the IP Addressing lesson; this lesson diagnoses an existing connection step by step."],
      ["The internet works by IP address but not by name", 0, "This is the testing sequence (new lesson). Working IPs with failing names means a DNS problem."],
      ["Server roles, DHCP scope, lease, exclusions, domain controller, share or NTFS permissions", 1, "This is setting up a server (new lesson). Peer-to-peer versus client-server is introduced in the IP Addressing lesson; this one configures the server's services."]
    ]
  }
});

/* ---------- Computer Programming (Grade 11: Java; Grade 12: Web) ---------- */
extendSubject("prog", {
  11: {
    lessons: [
      {
        title: "Working with Strings in Java",
        summary: "Names, messages and passwords are all text. Learn how Java stores text in String objects, how to join strings, and how to use the most common String methods correctly, including the right way to compare two strings.",
        sections: [
          {
            heading: "What a String is",
            body: [
              "A String is a sequence of characters, such as letters, digits, spaces and symbols, written between double quotes: \"Mabuhay\". A single character uses the char type and single quotes: 'M'. Unlike int or double, String is a class, so a String variable refers to an object that has its own methods.",
              "Each character has an index, its position number, starting at 0, just like an array. In \"Kape\", 'K' is at index 0 and 'e' is at index 3. Strings in Java are immutable: a method like toUpperCase() does not change the original string; it returns a new one."
            ]
          },
          {
            heading: "Joining strings (concatenation)",
            body: [
              "The + operator joins strings. When one side of + is a String, the other side is turned into text. Java works from left to right, so the order matters."
            ],
            list: [
              "\"Total: \" + 2 + 3 gives \"Total: 23\" (the text comes first, so 2 and 3 are joined as text).",
              "2 + 3 + \" pesos\" gives \"5 pesos\" (2 + 3 is added first, giving 5).",
              "\"Total: \" + (2 + 3) gives \"Total: 5\" (the parentheses are worked out first)."
            ]
          },
          {
            heading: "Common String methods",
            list: [
              "length(): the number of characters. \"Kape\".length() is 4.",
              "charAt(i): the character at index i. \"Kape\".charAt(0) is 'K'.",
              "substring(start, end): the part from index start up to, but not including, index end. \"Barangay\".substring(0, 4) is \"Bara\". substring(start) goes to the end.",
              "indexOf(text): the index where text first appears, or −1 if it is not found.",
              "toUpperCase() and toLowerCase(): a new string with all letters changed.",
              "trim(): a new string with spaces removed from both ends."
            ]
          },
          {
            heading: "Comparing strings correctly",
            body: [
              "Use equals() to check whether two strings contain the same characters: answer.equals(\"yes\"). Use equalsIgnoreCase() if capital and small letters should be treated as the same. Do not use == to compare strings: == checks whether two variables refer to the very same object, so two strings with the same text can still give false. This is a common cause of logic errors in login and quiz programs."
            ]
          }
        ],
        examples: [
          {
            title: "Taking a name apart",
            problem: "Given String name = \"Juan Dela Cruz\"; give the value of name.length(), name.charAt(0), name.indexOf(\" \"), name.substring(0, 4), name.substring(5) and name.toUpperCase().",
            steps: [
              "Count the characters: Juan (4) + space (1) + Dela (4) + space (1) + Cruz (4) = 14, so length() is 14.",
              "charAt(0) is the first character: 'J'.",
              "The first space comes after J(0) u(1) a(2) n(3), so indexOf(\" \") is 4.",
              "substring(0, 4) takes indexes 0 to 3: \"Juan\".",
              "substring(5) starts after the space at index 4 and runs to the end: \"Dela Cruz\".",
              "toUpperCase() returns \"JUAN DELA CRUZ\"; name itself is unchanged."
            ],
            answer: "14, 'J', 4, \"Juan\", \"Dela Cruz\" and \"JUAN DELA CRUZ\"."
          },
          {
            title: "Counting vowels with a loop",
            problem: "Trace this code and give the output.",
            steps: [
              "String word = \"Mabuhay\";",
              "int count = 0;",
              "for (int i = 0; i < word.length(); i++) {",
              "    char c = Character.toLowerCase(word.charAt(i));",
              "    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {",
              "        count++;",
              "    }",
              "}",
              "System.out.println(\"Vowels: \" + count);",
              "word.length() is 7, so i runs from 0 to 6: m, a, b, u, h, a, y.",
              "The vowels are a (index 1), u (index 3) and a (index 5), so count becomes 3.",
              "Characters (char) may be compared with ==; only Strings need equals()."
            ],
            answer: "The program prints: Vowels: 3"
          }
        ],
        terms: [
          ["String", "a class in Java that holds a sequence of characters written in double quotes"],
          ["char", "a data type that holds one character written in single quotes"],
          ["concatenation", "joining strings together with the + operator"],
          ["substring", "a part of a string, taken with substring(start, end) where end is not included"],
          ["immutable", "cannot be changed after it is made; String methods return new strings instead"],
          ["equals()", "the method that checks whether two strings have the same characters"]
        ],
        points: [
          "String indexes start at 0; the last index is length() − 1.",
          "substring(start, end) includes start but not end.",
          "+ works left to right: \"A\" + 1 + 2 gives \"A12\", but 1 + 2 + \"A\" gives \"3A\".",
          "Compare strings with equals() or equalsIgnoreCase(), never with ==."
        ]
      },
      {
        title: "The switch Statement, do-while Loops and Nested Loops",
        summary: "Some decisions have many fixed choices, some loops must run at least once, and some tasks need a loop inside a loop. Learn switch, do-while, nested loops, break and continue, and the mistakes to avoid with each.",
        sections: [
          {
            heading: "The switch statement",
            body: [
              "A switch chooses one of many paths by comparing one value with several case labels. It is neater than a long chain of else if when you test one variable against fixed values. Java can switch on int, char and String values, among others. The default part runs when no case matches.",
              "Each case usually ends with break. Without break, the program falls through: it keeps running the statements of the next cases until it meets a break or the end of the switch. Forgetting break is a common logic error."
            ],
            list: [
              "switch (choice) {",
              "    case 1: System.out.println(\"Adobo\"); break;",
              "    case 2: System.out.println(\"Sinigang\"); break;",
              "    default: System.out.println(\"Invalid choice\");",
              "}"
            ]
          },
          {
            heading: "The do-while loop",
            body: [
              "A while loop checks its condition before each repetition, so it may run zero times. A do-while loop checks the condition after each repetition, so its body always runs at least once. This suits menus and input checks, where you must ask the user at least once. Note the semicolon after the condition."
            ],
            list: [
              "int n = 10;",
              "do {",
              "    System.out.println(n);",
              "    n++;",
              "} while (n < 5);",
              "This prints 10 once: the body runs, then 11 < 5 is false, so the loop stops. The same code as a while loop would print nothing."
            ]
          },
          {
            heading: "Nested loops",
            body: [
              "A nested loop is a loop inside another loop. For every single repetition of the outer loop, the inner loop runs completely. If the outer loop runs 3 times and the inner loop runs 4 times each time, the inner body runs 3 × 4 = 12 times. Nested loops are used for tables, grids and patterns, often with rows as the outer loop and columns as the inner loop."
            ]
          },
          {
            heading: "break and continue",
            list: [
              "break: leaves the loop (or the switch) at once; the program continues after it.",
              "continue: skips the rest of the current repetition and goes on to the next one.",
              "In a nested loop, break and continue affect only the innermost loop they are in."
            ]
          }
        ],
        examples: [
          {
            title: "Fall-through in a switch",
            problem: "Trace this code and give the output.",
            steps: [
              "int x = 2;",
              "switch (x) {",
              "    case 1: System.out.print(\"A\");",
              "    case 2: System.out.print(\"B\");",
              "    case 3: System.out.print(\"C\"); break;",
              "    default: System.out.print(\"D\");",
              "}",
              "x is 2, so the program jumps to case 2 and prints B.",
              "There is no break after case 2, so it falls through into case 3 and prints C.",
              "The break after case 3 ends the switch, so D is not printed."
            ],
            answer: "The program prints: BC"
          },
          {
            title: "A triangle of stars",
            problem: "Trace this code and give the output.",
            steps: [
              "for (int row = 1; row <= 3; row++) {",
              "    for (int col = 1; col <= row; col++) {",
              "        System.out.print(\"*\");",
              "    }",
              "    System.out.println();",
              "}",
              "row = 1: the inner loop runs once and prints *, then println moves to a new line.",
              "row = 2: the inner loop runs twice and prints **.",
              "row = 3: the inner loop runs three times and prints ***.",
              "row = 4: 4 <= 3 is false, so the outer loop ends."
            ],
            answer: "The program prints three lines: *, then **, then ***."
          }
        ],
        terms: [
          ["switch", "a statement that chooses one of several paths by matching a value with case labels"],
          ["case label", "a value in a switch that is compared with the switch value"],
          ["fall-through", "running into the next case because a break was left out"],
          ["do-while loop", "a loop that runs its body first and checks the condition afterward, so it runs at least once"],
          ["nested loop", "a loop placed inside another loop"],
          ["continue", "a statement that skips the rest of the current repetition of a loop"]
        ],
        points: [
          "End each case with break unless you really want fall-through; default handles unmatched values.",
          "A do-while loop always runs at least once; a while loop may run zero times.",
          "In nested loops, the inner loop runs fully for each repetition of the outer loop: total = outer × inner.",
          "break leaves the loop; continue jumps to its next repetition."
        ]
      }
    ],
    questions: [
      ["What is the value of \"Barangay\".length()?", "8", "7", "9", "6", 0, "B-a-r-a-n-g-a-y has 8 characters."],
      ["What does \"Pilipinas\".substring(0, 4) return?", "\"Pili\"", "\"Pilip\"", "\"ilip\"", "\"Pil\"", 0, "substring(0, 4) takes indexes 0, 1, 2 and 3, and does not include index 4."],
      ["What is printed by System.out.println(\"Sum: \" + 4 + 5);?", "Sum: 45", "Sum: 9", "Sum: 4 5", "An error message", 0, "Java works left to right; once a String is on the left, 4 and 5 are joined as text."],
      ["A login program checks the typed password. Which condition is correct in Java?", "typed.equals(saved)", "typed == saved", "typed = saved", "typed.length() == saved", 0, "equals() compares the characters of two strings; == only checks whether they are the same object."],
      ["In a switch statement, what happens if a case has no break?", "The program falls through into the next case", "The program skips to the default case only", "The program stops with an error", "The program repeats that case forever", 1, "Without break, execution continues into the statements of the following cases."],
      ["How many times does the body of a do-while loop run if its condition is false from the start?", "Once", "Zero times", "Twice", "Forever", 1, "A do-while loop runs its body before checking the condition, so it always runs at least once."],
      ["An outer loop runs 5 times and its inner loop runs 3 times each time. How many times does the inner body run in all?", "15", "8", "5", "3", 1, "The inner loop runs completely for each outer repetition: 5 × 3 = 15."],
      ["Which statement skips the rest of the current repetition and moves on to the next one?", "continue", "break", "default", "return 0", 1, "continue jumps to the next repetition, while break leaves the loop entirely."]
    ],
    spot: [
      ["Text in double quotes, length(), charAt, substring, indexOf, equals or concatenation with +", 0, "This is Strings (new lesson). Arrays also use indexes from 0, but a String question uses String methods; and strings are compared with equals(), not ==."],
      ["switch, case, break, default, do-while, a loop inside a loop, or continue", 1, "This is switch and more loops (new lesson). Simple if/else is in the Conditionals lesson and basic for/while loops are in the Loops lesson; check for missing breaks and count outer × inner."]
    ]
  },
  12: {
    lessons: [
      {
        title: "HTML Tables and Forms",
        summary: "Tables show data in rows and columns, and forms collect information from visitors. Learn the tags for building both, how to merge table cells, and how form inputs, labels and the submit button work together.",
        sections: [
          {
            heading: "Building a table",
            body: [
              "A table is made with the <table> tag. Each row is a <tr> (table row). Inside a row, each header cell is a <th> (table header, shown bold and centered by default) and each ordinary cell is a <td> (table data). A <caption> right after <table> gives the table a title. Rows can be grouped into <thead> for the header rows and <tbody> for the data.",
              "Use tables only for data that really has rows and columns, such as schedules and price lists, not to arrange the layout of a whole page; CSS is used for layout."
            ],
            list: [
              "<table>",
              "  <caption>Sample price list</caption>",
              "  <tr><th>Item</th><th>Price</th></tr>",
              "  <tr><td>Pandesal</td><td>₱5</td></tr>",
              "</table>"
            ]
          },
          {
            heading: "Merging cells",
            body: [
              "The colspan attribute makes one cell stretch across several columns, and rowspan makes it stretch down several rows. For example, <th colspan=\"2\">Monday</th> is one cell as wide as two columns. When you merge cells, that row needs fewer cells, so count carefully: every row must still add up to the same number of columns."
            ]
          },
          {
            heading: "Forms and inputs",
            body: [
              "A <form> holds the input controls. Its action attribute names the page or program that will receive the data, and its method is usually get or post. Each control needs a name attribute, which labels its value when the form is sent."
            ],
            list: [
              "<input type=\"text\">: one line of text; type=\"email\" and type=\"number\" check the kind of value.",
              "<input type=\"password\">: hides the characters as they are typed.",
              "<input type=\"radio\">: choose exactly one; radio buttons in a group share the same name.",
              "<input type=\"checkbox\">: choose any number of options.",
              "<select> with <option> tags: a drop-down list.",
              "<textarea>: several lines of text, such as comments.",
              "<button type=\"submit\"> or <input type=\"submit\">: sends the form."
            ]
          },
          {
            heading: "Labels, required fields, GET and POST",
            body: [
              "A <label> tells the user what to type. Link it to its input by matching the label's for attribute with the input's id: <label for=\"email\">Email</label> <input type=\"email\" id=\"email\" name=\"email\">. Clicking the label then puts the cursor in the box, and screen readers read the label aloud. The required attribute stops the form from being sent while that field is empty.",
              "With method=\"get\", the form data is added to the end of the web address, where anyone can see it; it suits searches. With method=\"post\", the data is sent inside the request instead of the address; use it for passwords and personal data, together with a secure HTTPS connection."
            ]
          }
        ],
        examples: [
          {
            title: "A class schedule with a merged cell",
            problem: "Make a table with the header row Time, Monday and Tuesday. In the 7:30 row, Monday and Tuesday both have Flag Ceremony in one merged cell. In the 8:00 row, Monday has Math and Tuesday has English.",
            steps: [
              "<table>",
              "  <tr><th>Time</th><th>Monday</th><th>Tuesday</th></tr>",
              "  <tr><td>7:30</td><td colspan=\"2\">Flag Ceremony</td></tr>",
              "  <tr><td>8:00</td><td>Math</td><td>English</td></tr>",
              "</table>",
              "Check the count: the header row has 3 cells; the 7:30 row has 1 + 2 (colspan) = 3; the 8:00 row has 3."
            ],
            answer: "Every row adds up to 3 columns, with the merged cell using colspan=\"2\"."
          },
          {
            title: "A simple registration form",
            problem: "Write a form that asks for a full name (required), a grade level chosen from 11 or 12 with radio buttons, and sends the data with POST to register.php.",
            steps: [
              "<form action=\"register.php\" method=\"post\">",
              "  <label for=\"fullname\">Full name</label>",
              "  <input type=\"text\" id=\"fullname\" name=\"fullname\" required>",
              "  <input type=\"radio\" id=\"g11\" name=\"grade\" value=\"11\">",
              "  <label for=\"g11\">Grade 11</label>",
              "  <input type=\"radio\" id=\"g12\" name=\"grade\" value=\"12\">",
              "  <label for=\"g12\">Grade 12</label>",
              "  <button type=\"submit\">Register</button>",
              "</form>",
              "Both radio buttons share name=\"grade\", so only one can be chosen; the value tells which one was picked."
            ],
            answer: "A POST form with a required text input, two radio buttons sharing one name, labels linked by id, and a submit button."
          }
        ],
        terms: [
          ["<tr>", "a table row"],
          ["<td>", "a table data cell; <th> is a header cell"],
          ["colspan", "an attribute that makes a cell stretch across several columns"],
          ["form", "a part of a page that collects user input and sends it to a page or program"],
          ["name attribute", "the label attached to an input's value when the form is sent"],
          ["POST", "a form method that sends the data inside the request instead of in the web address"]
        ],
        points: [
          "table → tr → th or td; every row must add up to the same number of columns, counting colspan.",
          "Radio buttons in one group share a name; checkboxes allow many choices.",
          "Link a label to its input with for and id; required blocks empty submissions.",
          "GET shows data in the address; use POST, with HTTPS, for passwords and personal data."
        ]
      },
      {
        title: "Responsive Web Design: Viewport, Flexbox and Media Queries",
        summary: "Many Filipinos browse the web mainly on their phones, so a web page must look good on every screen size. Learn the viewport tag, flexible units, Flexbox layout and media queries that change the design for small screens.",
        sections: [
          {
            heading: "What responsive design means",
            body: [
              "A responsive web page adjusts its layout to the width of the screen: three columns on a laptop may become one column on a phone. It starts with the viewport tag inside <head>, which tells mobile browsers to use the real width of the device instead of pretending to be a wide desktop screen:",
              "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
            ]
          },
          {
            heading: "Flexible units and images",
            list: [
              "% : a percentage of the parent element's size, such as width: 50%.",
              "rem : a multiple of the root (html) font size. If it is 16px, then 1.5rem = 24px.",
              "em : a multiple of the element's own font size.",
              "vw and vh : 1% of the width or height of the browser window.",
              "img { max-width: 100%; height: auto; } keeps pictures from spilling out of narrow screens while keeping their shape."
            ]
          },
          {
            heading: "Flexbox",
            body: [
              "Flexbox lays out items in a row or a column. Put display: flex on the container (the parent); its children become flex items. The main axis runs in the flex-direction (row, the default, runs left to right; column runs top to bottom), and the cross axis runs across it."
            ],
            list: [
              "justify-content: places items along the main axis: flex-start, center, flex-end, space-between, space-around.",
              "align-items: places items along the cross axis, such as center.",
              "flex-wrap: wrap; lets items move to a new line when there is no room.",
              "gap: 20px; puts space between items.",
              "flex: 1; on each item makes the items share the free space equally."
            ]
          },
          {
            heading: "Media queries",
            body: [
              "A media query applies CSS rules only when a condition about the screen is true. @media (max-width: 600px) { … } applies its rules on screens 600 pixels wide or less. In a mobile-first design, you write the phone layout as the normal CSS, then add @media (min-width: …) rules for wider screens. The width where the layout changes is called a breakpoint."
            ],
            list: [
              ".cards { display: flex; gap: 20px; }",
              "@media (max-width: 600px) {",
              "  .cards { flex-direction: column; }",
              "}"
            ]
          }
        ],
        examples: [
          {
            title: "Equal cards in a row",
            problem: "A container 900px wide has display: flex and gap: 30px. It holds three cards, each with flex: 1 and no padding, border or margin. How wide is each card?",
            steps: [
              "Three cards have two gaps between them: 2 × 30px = 60px.",
              "Space left for the cards: 900px − 60px = 840px.",
              "flex: 1 shares the space equally: 840px ÷ 3 = 280px."
            ],
            answer: "Each card is 280px wide."
          },
          {
            title: "A navigation bar that stacks on phones",
            problem: "Write CSS so that the links in <nav class=\"menu\"> sit in a row with space between them on wide screens, and stack in a column on screens 600px wide or less.",
            steps: [
              ".menu { display: flex; justify-content: space-between; align-items: center; }",
              "@media (max-width: 600px) {",
              "  .menu { flex-direction: column; }",
              "}",
              "On a laptop, the condition is false, so the links stay in a row spread across the bar.",
              "On a phone 400px wide, 400 ≤ 600, so the rule inside the media query switches the main axis to a column."
            ],
            answer: "Use a flex row with space-between, and a media query with max-width: 600px that changes flex-direction to column."
          }
        ],
        terms: [
          ["responsive design", "web design that adjusts the layout to the size of the screen"],
          ["viewport", "the visible area of the page in the browser; set with the viewport meta tag"],
          ["Flexbox", "a CSS layout method that arranges items in a row or column inside a flex container"],
          ["main axis", "the direction flex items are laid out in, set by flex-direction"],
          ["media query", "a CSS rule block that applies only when a condition about the screen is true"],
          ["breakpoint", "the screen width at which a responsive layout changes"]
        ],
        points: [
          "Always add the viewport meta tag; without it, phones show a tiny desktop page.",
          "Use %, rem and max-width: 100% so text and images fit any screen.",
          "display: flex goes on the parent; justify-content works on the main axis and align-items on the cross axis.",
          "@media (max-width: 600px) applies rules on small screens; mobile-first uses min-width for larger ones."
        ]
      }
    ],
    questions: [
      ["Which tag makes a header cell in an HTML table?", "<th>", "<td>", "<tr>", "<thead>", 0, "<th> is a table header cell; <td> is an ordinary data cell and <tr> is a row."],
      ["A table has 4 columns. One row contains a cell with colspan=\"3\". How many more cells does that row need?", "1", "3", "4", "0", 0, "The merged cell covers 3 columns, so 1 more cell makes 4."],
      ["A form asks the user to choose exactly one payment method: cash, GCash or card. Which input type fits best?", "radio buttons sharing the same name", "checkboxes with different names", "a password input", "a textarea", 0, "Radio buttons in one group (same name) allow only one choice."],
      ["Why should a login form use method=\"post\" instead of method=\"get\"?", "GET places the data in the web address where it can be seen", "POST makes the page load faster on phones", "GET cannot send text, only numbers", "POST removes the need for a name attribute", 0, "GET adds the form data to the URL; POST sends it inside the request, which suits passwords (with HTTPS)."],
      ["What does the viewport meta tag with width=device-width do?", "It makes the page use the real width of the device's screen", "It sets every image to 100 pixels wide", "It hides the page on screens wider than 600px", "It changes the font to the device's default", 1, "It tells mobile browsers to lay out the page at the device's actual width instead of a wide desktop width."],
      ["The root font size is 16px. How many pixels is 2.5rem?", "40px", "32px", "18.5px", "25px", 1, "1rem equals the root font size, so 2.5 × 16px = 40px."],
      ["Where do you write display: flex to arrange three cards in a row?", "On the container that holds the cards", "On each image inside the cards", "On the <head> of the page", "On the viewport meta tag", 1, "display: flex goes on the parent; its children become flex items."],
      ["Which CSS applies its rules only on screens 768 pixels wide or less?", "@media (max-width: 768px) { … }", "@media (min-width: 768px) { … }", ".page { width: 768px; }", "display: flex 768px;", 1, "max-width: 768px is true when the screen is 768px or narrower."]
    ],
    spot: [
      ["<table>, <tr>, <td>, <th>, colspan, rowspan, <form>, <input>, <label>, GET or POST", 0, "This is HTML tables and forms (new lesson). Headings, paragraphs and links belong to the HTML Structure lesson; count columns with colspan and match radio buttons by name."],
      ["viewport, rem, display: flex, justify-content, @media, max-width or a layout for phones", 1, "This is responsive design (new lesson). The box model and selectors are in the HTML and CSS lesson; this one changes layout with Flexbox and media queries."]
    ]
  }
});

/* ---------- Cookery (Grade 11) and Bread and Pastry Production (Grade 12) ---------- */
extendSubject("cookery", {
  11: {
    lessons: [
      {
        title: "Appetizers, Salads and Dressings",
        summary: "Appetizers and salads are often the first food a guest tastes, so they must look fresh, taste good and be perfectly safe. Learn the kinds of appetizers, the parts and kinds of salads, and how to make stable dressings.",
        sections: [
          {
            heading: "Appetizers",
            body: [
              "An appetizer is a small, flavorful dish served before the main course to stimulate the appetite, not to fill the guest up. It should be bite-sized or light, attractive, and well seasoned. Many are cold, but some, such as lumpiang shanghai, are served hot."
            ],
            list: [
              "Canapé: a small base (toast, cracker or pastry) with a spread, a topping and a garnish, eaten in one or two bites.",
              "Cocktail: chilled seafood or fruit served with a tangy sauce, such as shrimp cocktail.",
              "Hors d'oeuvres: small finger foods served at receptions, such as skewers and stuffed eggs.",
              "Dips: a thick sauce served with chips, crackers or raw vegetable sticks (crudités).",
              "Local favorites: lumpiang shanghai, ukoy, and kinilaw (raw fish soured in vinegar or calamansi)."
            ]
          },
          {
            heading: "Parts and kinds of salads",
            body: ["A salad has up to four parts: the base (usually lettuce leaves that line the plate), the body (the main ingredients), the dressing (which adds flavor and moisture) and the garnish (which adds color and appeal)."],
            list: [
              "Green salad: mainly leafy greens such as lettuce.",
              "Vegetable salad: cooked or raw vegetables other than leaves, such as ensaladang talong.",
              "Bound salad: ingredients held together by a thick dressing such as mayonnaise, like potato, macaroni or chicken salad.",
              "Fruit salad: fresh or canned fruits, often served as dessert.",
              "Combination salad: a mix of several kinds, sometimes served as a main dish."
            ]
          },
          {
            heading: "Dressings and emulsions",
            body: [
              "Oil and vinegar do not mix on their own. An emulsion is a mixture of two liquids that normally separate, with tiny drops of one spread through the other. A basic vinaigrette is a temporary emulsion: about 3 parts oil to 1 part vinegar, plus salt and pepper. It separates on standing, so shake or whisk it just before serving.",
              "Mayonnaise is a permanent emulsion: oil is whisked very slowly into egg yolk, and the lecithin in the yolk is the emulsifier that keeps the oil and liquid from separating. Other dressings are dairy-based (with yogurt or cream) or cooked dressings thickened with starch."
            ]
          },
          {
            heading: "Keeping cold dishes safe",
            body: ["Cold appetizers and salads are not cooked after they are assembled, so any germs on them reach the guest."],
            list: [
              "Wash greens in clean, cold water, then dry them well so dressing clings and the leaves stay crisp.",
              "Keep salads and cold appetizers, especially those with mayonnaise, meat, eggs or seafood, at 5°C or below until serving.",
              "Do not leave them at room temperature for more than 2 hours.",
              "Raw eggs can carry Salmonella: for homemade mayonnaise use pasteurized eggs, or use commercial mayonnaise.",
              "The acid in kinilaw changes the fish's texture but does not reliably kill all harmful germs. Use only very fresh fish from a trusted seller, keep it cold and serve at once.",
              "Use a separate, clean board and knife for ready-to-eat food."
            ]
          }
        ],
        examples: [
          {
            title: "Making a vinaigrette",
            problem: "Make 1 cup of basic vinaigrette using the ratio 3 parts oil to 1 part vinegar. How much of each is needed?",
            steps: [
              "Total parts: 3 + 1 = 4 parts.",
              "One part: 1 cup ÷ 4 = ¼ cup.",
              "Oil: 3 × ¼ cup = ¾ cup. Vinegar: 1 × ¼ cup = ¼ cup.",
              "Whisk the vinegar with salt and pepper, then whisk in the oil. Whisk again just before serving, because a vinaigrette is a temporary emulsion."
            ],
            answer: "¾ cup oil and ¼ cup vinegar."
          },
          {
            title: "Planning a safe chicken macaroni salad for a fiesta",
            problem: "A cook will serve chicken macaroni salad at a barangay fiesta at noon. How should it be prepared and held safely?",
            steps: [
              "Identify the kind: macaroni and chicken held together by mayonnaise make a bound salad.",
              "Cook the chicken to at least 74°C, then cool it quickly in the refrigerator before mixing.",
              "Mix the salad with chilled ingredients using clean utensils, and keep it at 5°C or below.",
              "Serve it from a bowl set over ice, and discard any salad left out for more than 2 hours."
            ],
            answer: "Cook and chill the chicken, mix cold, hold at 5°C or below over ice, and discard after 2 hours at room temperature."
          }
        ],
        terms: [
          ["appetizer", "a small, flavorful dish served before the main course to stimulate the appetite"],
          ["canapé", "a bite-sized base with a spread, topping and garnish"],
          ["bound salad", "a salad whose ingredients are held together by a thick dressing such as mayonnaise"],
          ["emulsion", "a mixture of two liquids that normally separate, such as oil and vinegar"],
          ["emulsifier", "an ingredient, such as egg yolk, that keeps an emulsion from separating"],
          ["vinaigrette", "a temporary emulsion of about 3 parts oil to 1 part vinegar with seasonings"]
        ],
        points: [
          "Appetizers are small and flavorful; they open the appetite rather than fill the guest.",
          "A salad has a base, body, dressing and garnish.",
          "Vinaigrette is a temporary emulsion (3 oil : 1 vinegar); mayonnaise is a permanent emulsion held by egg yolk.",
          "Keep cold dishes at 5°C or below and not more than 2 hours at room temperature; use pasteurized eggs for homemade mayonnaise."
        ]
      },
      {
        title: "Meat, Poultry and Seafood Dishes",
        summary: "Meat, poultry and seafood are the most costly and most perishable ingredients in the kitchen. Learn to match each cut to the right cooking method, judge freshness, thaw safely and cook to safe internal temperatures.",
        sections: [
          {
            heading: "Tender and tough cuts of meat",
            body: [
              "Meat is muscle. Muscles that the animal used a lot, such as the legs and shoulders, have more connective tissue and are tough. Muscles used little, such as the tenderloin and loin along the back, are tender.",
              "Collagen, one kind of connective tissue, turns into gelatin when cooked slowly in moist heat, which makes tough cuts soft. That is why tough cuts such as beef shank and brisket and pork pata are boiled, simmered or braised, as in bulalo, nilaga and kare-kare. Tender cuts such as tenderloin and sirloin are best cooked quickly with dry heat, such as grilling, broiling or pan-frying."
            ]
          },
          {
            heading: "Poultry and seafood",
            body: [
              "Poultry includes chicken, duck and turkey. Raw poultry often carries Salmonella and other harmful bacteria, so never wash raw chicken in the sink; the splashing spreads germs. Seafood is grouped into fish (fin fish such as bangus, tilapia and galunggong) and shellfish. Shellfish are crustaceans, with jointed shells (shrimp, crab, lobster), and mollusks, with soft bodies and often hard shells (clams, mussels, oysters, squid). Fish and shellfish cook quickly; overcooking makes them dry and rubbery."
            ],
            list: [
              "Fresh fish: clear, bulging eyes; bright red gills; firm flesh that springs back when pressed; shiny skin with scales that hold tight; a mild sea smell, not a strong fishy or ammonia smell.",
              "Live clams and mussels: shells closed, or they close when tapped; throw away any that stay open before cooking.",
              "During a red tide warning from the Bureau of Fisheries and Aquatic Resources (BFAR), do not eat shellfish from the affected areas. Cooking does not destroy the toxin."
            ]
          },
          {
            heading: "Safe thawing and cooking temperatures",
            body: [
              "Never thaw meat, poultry or seafood on the counter, where the outside stays in the danger zone (about 5°C to 60°C) for hours. Thaw it in the refrigerator, under cold water in a sealed bag (changing the water every 30 minutes), or in a microwave just before cooking.",
              "Color is not a reliable sign of doneness. Use a food thermometer in the thickest part, away from bone and fat."
            ],
            list: [
              "Poultry (whole, parts or ground): 74°C (165°F)",
              "Ground meat such as longganisa and burger patties: 71°C (160°F)",
              "Whole cuts of pork and beef (steaks, chops, roasts): 63°C (145°F), then rest at least 3 minutes",
              "Fish: 63°C (145°F), or until the flesh is opaque and flakes easily"
            ]
          },
          {
            heading: "Knife and handling safety",
            list: [
              "Use a sharp knife: a dull knife slips more easily. Curl the fingers of the guiding hand into a ‘claw’.",
              "Put a damp cloth under the chopping board so it does not slide.",
              "Use separate boards for raw meat, poultry and seafood and for cooked or ready-to-eat food (many kitchens use color-coded boards).",
              "Never try to catch a falling knife; step back and let it fall.",
              "Wash hands with soap after handling raw meat, poultry or seafood."
            ]
          }
        ],
        examples: [
          {
            title: "Matching the cut to the method",
            problem: "A cook has beef shank and beef tenderloin. Which method suits each, and why?",
            steps: [
              "Beef shank comes from the leg, a hard-working muscle with much connective tissue, so it is tough.",
              "Long, slow moist cooking turns its collagen into gelatin: simmer it for bulalo.",
              "Tenderloin is a little-used back muscle with little connective tissue, so it is tender.",
              "Quick dry heat keeps it juicy: grill or pan-fry it; long boiling would only dry it out."
            ],
            answer: "Simmer the shank (bulalo); grill or pan-fry the tenderloin."
          },
          {
            title: "Thawing and cooking frozen chicken",
            problem: "A canteen must serve fried chicken at lunch, but the chicken is still frozen in the morning. How should it be handled?",
            steps: [
              "Do not leave it on the counter to thaw, because the outside would sit in the danger zone.",
              "Seal it in a leak-proof bag and put it under cold water, changing the water every 30 minutes; cook it as soon as it has thawed.",
              "Use a separate board and knife for the raw chicken, and wash hands afterward.",
              "Fry until a thermometer in the thickest part, away from the bone, reads at least 74°C."
            ],
            answer: "Thaw in cold water (or the refrigerator), keep raw chicken separate, and cook to at least 74°C."
          }
        ],
        terms: [
          ["connective tissue", "the tough fibers that hold muscle together; there is more in hard-working muscles"],
          ["collagen", "connective tissue that softens into gelatin with slow, moist cooking"],
          ["crustacean", "shellfish with a jointed outer shell, such as shrimp and crab"],
          ["mollusk", "shellfish with a soft body, often inside a hard shell, such as clams, mussels and squid"],
          ["internal temperature", "the temperature at the center of a food, measured with a food thermometer"],
          ["red tide", "a bloom of tiny organisms that makes shellfish poisonous; cooking does not remove the toxin"]
        ],
        points: [
          "Tough cuts → slow moist heat (nilaga, bulalo, kare-kare); tender cuts → quick dry heat.",
          "Fresh fish has clear eyes, red gills, firm flesh and a mild smell; avoid shellfish under a BFAR red tide warning.",
          "Thaw in the refrigerator, in cold water or in the microwave, never on the counter.",
          "Cook poultry to 74°C, ground meat to 71°C, and whole cuts and fish to 63°C, checked with a thermometer."
        ]
      }
    ],
    questions: [
      ["Which is the main purpose of an appetizer?", "To stimulate the appetite before the main course", "To serve as the most filling part of the meal", "To clean the palate after dessert", "To replace the main course at parties", 0, "Appetizers are small, flavorful dishes that open the appetite rather than fill the guest."],
      ["A potato salad is held together with mayonnaise. What kind of salad is it?", "Bound salad", "Green salad", "Fruit salad", "Vegetable salad with vinaigrette", 0, "A bound salad's ingredients are held together by a thick dressing such as mayonnaise."],
      ["What keeps the oil and liquid of mayonnaise from separating?", "The lecithin in egg yolk acting as an emulsifier", "The salt dissolving the oil", "The vinegar boiling the oil", "Stirring it once and leaving it to rest", 0, "Egg yolk contains lecithin, an emulsifier that makes mayonnaise a permanent emulsion."],
      ["A cook needs 2 cups of vinaigrette at 3 parts oil to 1 part vinegar. How much oil is used?", "1½ cups", "½ cup", "1 cup", "1¼ cups", 0, "4 parts = 2 cups, so 1 part = ½ cup; oil = 3 × ½ = 1½ cups."],
      ["Which cooking method best suits a tough cut such as beef shank?", "Slow simmering in liquid", "Quick grilling over high heat", "Brief pan-frying", "Broiling for a few minutes", 1, "Long, moist cooking turns collagen into gelatin, making tough cuts tender."],
      ["Which is a sign of fresh fish?", "Bright red gills and firm flesh that springs back", "Cloudy, sunken eyes and soft flesh", "A strong ammonia smell", "Scales that fall off easily and dull skin", 1, "Fresh fish has clear eyes, bright red gills, firm flesh and a mild sea smell."],
      ["What is the safe minimum internal temperature for chicken?", "74°C (165°F)", "63°C (145°F)", "60°C (140°F)", "50°C (122°F)", 1, "Poultry must reach at least 74°C (165°F) in the thickest part."],
      ["BFAR has issued a red tide warning for a bay. Is it safe to eat mussels from there if they are boiled well?", "No, because cooking does not destroy the red tide toxin", "Yes, because boiling kills all the toxin", "Yes, if vinegar is added while boiling", "No, but only because boiled mussels lose flavor", 1, "The toxin in shellfish during red tide is not destroyed by cooking, so the shellfish must not be eaten."]
    ],
    spot: [
      ["Canapés, cocktails, dips, kinilaw, salad base and body, vinaigrette, mayonnaise or emulsion", 0, "This is appetizers, salads and dressings (new lesson). Hot sauces such as béchamel are in the Stocks, Sauces and Soups lesson; cold dressings and emulsions are here."],
      ["Keeping a mayonnaise salad or cold platter safe at a party", 0, "This is cold-dish safety (new lesson). Hold at 5°C or below, no more than 2 hours out, and use pasteurized eggs for homemade mayonnaise."],
      ["Tender or tough cuts, fish freshness, shellfish, red tide, thawing, or a safe internal temperature such as 74°C or 63°C", 1, "This is meat, poultry and seafood (new lesson). The general list of cooking methods is in the Cooking Methods lesson; here you match a cut or seafood to a method and a safe temperature."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Cookies and Petits Fours",
        summary: "Cookies and petits fours are small baked goods that must be even in size, shape and color. Learn the ways cookies are made up, what controls their texture and spread, and the four kinds of petits fours.",
        sections: [
          {
            heading: "Kinds of cookies by make-up",
            body: ["Cookies are often grouped by how the dough is shaped before baking, called make-up."],
            list: [
              "Drop cookies: soft dough dropped from a spoon or scoop, such as chocolate chip cookies.",
              "Rolled (cut-out) cookies: stiff dough rolled flat and cut with cutters.",
              "Molded (hand-formed) cookies: dough shaped by hand into balls or crescents.",
              "Icebox (refrigerator) cookies: dough formed into a log, chilled until firm, then sliced.",
              "Bar cookies: batter spread in a pan, baked, then cut into bars, such as brownies and food for the gods.",
              "Bagged (piped) cookies: soft dough pressed through a pastry bag, such as lengua de gato and butter cookies."
            ]
          },
          {
            heading: "Texture and spread",
            body: [
              "Spread is how much a cookie flattens in the oven. More sugar, more fat (especially butter), baking soda and a cool oven increase spread; chilling the dough, using more flour and a hotter oven decrease it. Cookies are crisp when they are thin and low in moisture, soft when they have more liquid and are slightly underbaked, and chewy when they have more eggs and brown sugar, which holds moisture.",
              "Make every cookie on a tray the same size and thickness so they bake evenly, leave space between them for spreading, and cool them on a rack."
            ]
          },
          {
            heading: "Petits fours",
            body: ["Petit four is French for ‘small oven’. Petits fours are fancy bite-sized cakes, pastries and sweets, usually served at the end of a meal or at receptions. They are commonly grouped into four kinds."],
            list: [
              "Iced petits fours: small cubes or shapes of sponge or butter cake, often layered with jam, and covered in a smooth glaze such as fondant.",
              "Fresh petits fours (petits fours frais): small fresh items such as mini tarts, mini éclairs, macarons and cream-filled pastries.",
              "Marzipan petits fours: marzipan, a sweet paste of ground almonds and sugar, shaped into small fruits or figures.",
              "Caramelized petits fours: small fruits or nuts dipped in or coated with cooked sugar."
            ]
          },
          {
            heading: "Display, storage and safety",
            list: [
              "Display petits fours in neat rows of the same size, with clean paper cases and a balance of colors and shapes.",
              "Store dry cookies in airtight containers; keep cream- or custard-filled petits fours at 5°C or below and serve them within a day.",
              "Cooked sugar for caramel gets much hotter than boiling water and sticks to skin. Use a heavy pot, keep children away, and never touch or taste hot caramel.",
              "Use dry oven mitts: wet cloth carries heat quickly and can cause a steam burn.",
              "For a minor burn, cool it under cool running water for at least 10 minutes; do not put ice, butter or toothpaste on it. Get medical help for large or deep burns."
            ]
          }
        ],
        examples: [
          {
            title: "Scaling a cookie recipe",
            problem: "A recipe makes 24 cookies using 250 g flour, 120 g butter and 100 g sugar. An order needs 60 cookies. How much of each ingredient is needed?",
            steps: [
              "Conversion factor = new yield ÷ old yield = 60 ÷ 24 = 2.5.",
              "Flour: 250 g × 2.5 = 625 g.",
              "Butter: 120 g × 2.5 = 300 g.",
              "Sugar: 100 g × 2.5 = 250 g."
            ],
            answer: "625 g flour, 300 g butter and 250 g sugar."
          },
          {
            title: "Fixing cookies that spread too much",
            problem: "A batch of drop cookies spread into thin, greasy disks that ran together on the tray. Name likely causes and fixes.",
            steps: [
              "Too much sugar or fat, or butter that was too soft, increases spread: measure exactly and use butter that is soft but still cool.",
              "A cool oven lets the dough melt before it sets: check the oven temperature and preheat fully.",
              "Warm dough or a hot tray from the last batch spreads faster: chill the dough and use a cool tray.",
              "Cookies placed too close run together: leave space between them."
            ],
            answer: "Check the measurements and butter, preheat the oven, chill the dough, use cool trays and space the cookies."
          }
        ],
        terms: [
          ["make-up", "the way a dough is shaped before baking, such as dropped, rolled or piped"],
          ["spread", "how much a cookie flattens and widens during baking"],
          ["icebox cookie", "a cookie made by chilling dough in a log and slicing it before baking"],
          ["petits fours", "fancy bite-sized cakes, pastries and sweets; French for ‘small oven’"],
          ["marzipan", "a sweet paste of ground almonds and sugar that can be shaped"],
          ["conversion factor", "new yield ÷ old yield, used to scale a recipe up or down"]
        ],
        points: [
          "Cookies are made up by dropping, rolling and cutting, molding, slicing (icebox), spreading in pans (bar) or piping.",
          "Sugar, fat, baking soda and a cool oven increase spread; chilling dough and a hot oven reduce it.",
          "The four kinds of petits fours are iced, fresh, marzipan and caramelized.",
          "Scale with new yield ÷ old yield; keep cream-filled items cold; treat hot sugar with great care."
        ]
      },
      {
        title: "Gateaux, Tortes and Plated Desserts",
        summary: "Celebration cakes and plated desserts are where baking skill meets presentation. Learn what gateaux and tortes are, the steps in assembling a layered cake, and the principles of plating a dessert.",
        sections: [
          {
            heading: "Gateaux and tortes",
            body: [
              "Gâteau (plural gâteaux) is the French word for cake. In bakeshops it usually means a cake of several layers that is filled, coated and decorated, such as Black Forest gateau: chocolate sponge layers with cherries and whipped cream, decorated with chocolate shavings.",
              "A torte is a rich cake, often made with ground nuts, breadcrumbs or very little flour. Two famous ones are the Sacher torte from Austria (chocolate cake with apricot jam and a chocolate glaze) and the Dobos torte from Hungary (thin sponge layers with chocolate buttercream and a hard caramel top). Locally, the sansrival is a layered dessert of cashew meringue and buttercream."
            ]
          },
          {
            heading: "Assembling a layered cake",
            list: [
              "1. Cool the cake completely; warm cake melts fillings and crumbles.",
              "2. Level the top and split the cake into even layers with a long serrated knife.",
              "3. Brush each layer with a simple syrup to add moisture and flavor.",
              "4. Spread the filling evenly, then stack the layers straight.",
              "5. Apply a thin crumb coat of icing to trap loose crumbs, and chill until firm.",
              "6. Apply the final coat, smooth it, and decorate. Keep the design simple and neat."
            ]
          },
          {
            heading: "Kinds of desserts and plating",
            body: [
              "Desserts may be hot (bread pudding, baked fruit), cold (leche flan, buko pandan, panna cotta, mousse) or frozen (ice cream, sorbet). A plated dessert is one portion arranged on a plate by the kitchen. Good plating follows a few principles."
            ],
            list: [
              "A clear focal point: the main item placed where the eye goes first.",
              "Contrast: of color, texture (soft and crunchy) and temperature (warm cake with cold ice cream).",
              "Balance and proportion: the right portion size for the plate, often with odd numbers of small items.",
              "A sauce, such as a fruit coulis or crème anglaise, used neatly in dots, a pool or a line.",
              "A clean rim: wipe away drips before serving. Every item on the plate must be edible."
            ]
          },
          {
            heading: "Safety and storage",
            list: [
              "Keep cakes and desserts with whipped cream, custard, cream cheese or mousse at 5°C or below, and do not leave them out for more than 2 hours.",
              "When splitting a cake, keep the flat hand on top of the cake and the knife level, cutting away from your body with a gentle sawing motion.",
              "Cut cakes with a long knife dipped in hot water and wiped dry between cuts for clean slices.",
              "Label each cake with the date made, and follow FIFO (first in, first out)."
            ]
          }
        ],
        examples: [
          {
            title: "Pricing a gateau by the slice",
            problem: "A round chocolate gateau costs ₱600 to make and is cut into 12 equal slices. The bakeshop adds a 40% markup on cost. What is the cost and selling price per slice?",
            steps: [
              "Cost per slice: ₱600 ÷ 12 = ₱50.",
              "Markup: ₱50 × 0.40 = ₱20.",
              "Selling price: ₱50 + ₱20 = ₱70 per slice."
            ],
            answer: "Each slice costs ₱50 and sells for ₱70."
          },
          {
            title: "Plating a leche flan dessert",
            problem: "Plan a plated leche flan for a restaurant, and compute how much sauce is needed for 25 plates at 30 mL each.",
            steps: [
              "Focal point: one neat slice of leche flan placed slightly off-center on a white plate.",
              "Contrast: add something crunchy, such as a small crisp wafer, and something fresh, such as three slices of ripe mango.",
              "Sauce: a small line of caramel sauce from the flan, added neatly; wipe the rim.",
              "Safety: keep the flan at 5°C or below until plating.",
              "Sauce needed: 25 × 30 mL = 750 mL."
            ],
            answer: "Off-center flan with crisp wafer, mango and a line of caramel; 750 mL of sauce for 25 plates."
          }
        ],
        terms: [
          ["gâteau", "French for cake; a layered cake that is filled, coated and decorated"],
          ["torte", "a rich cake often made with ground nuts or breadcrumbs and little flour"],
          ["crumb coat", "a thin first layer of icing that traps loose crumbs before the final coat"],
          ["simple syrup", "a syrup of sugar dissolved in water, brushed on cake layers for moisture"],
          ["plated dessert", "a single portion of dessert arranged on a plate for serving"],
          ["coulis", "a smooth sauce made of puréed and strained fruit"]
        ],
        points: [
          "A gateau is a filled, coated, decorated layered cake; a torte is rich, often made with ground nuts and little flour.",
          "Assemble on a cool cake: level, split, syrup, fill, crumb coat, chill, final coat, decorate.",
          "Plate with a focal point, contrast, balance, a neat sauce and a clean rim, using only edible items.",
          "Keep cream and custard desserts at 5°C or below; price per slice = cost per slice + markup."
        ]
      }
    ],
    questions: [
      ["Cookie dough is shaped into a log, chilled, then sliced before baking. What kind of cookie is this?", "Icebox cookie", "Drop cookie", "Bar cookie", "Bagged cookie", 0, "Icebox (refrigerator) cookies are formed into a log, chilled and sliced."],
      ["Which change would make cookies spread less in the oven?", "Chilling the dough before baking", "Adding more sugar to the dough", "Using very soft, warm butter", "Baking at a lower oven temperature", 0, "Cold dough holds its shape longer; more sugar, warm fat and a cool oven increase spread."],
      ["Small fruit shapes made of a paste of ground almonds and sugar belong to which kind of petits fours?", "Marzipan petits fours", "Iced petits fours", "Fresh petits fours", "Caramelized petits fours", 0, "Marzipan is a paste of ground almonds and sugar that can be molded into shapes."],
      ["A recipe yields 30 cookies with 300 g flour. How much flour is needed for 45 cookies?", "450 g", "350 g", "200 g", "600 g", 0, "Conversion factor = 45 ÷ 30 = 1.5, and 300 g × 1.5 = 450 g."],
      ["What is the purpose of a crumb coat?", "To trap loose crumbs before the final coat of icing", "To add moisture to the cake layers", "To make the cake rise higher in the oven", "To replace the filling between layers", 1, "A thin crumb coat holds loose crumbs so the final coat stays clean and smooth."],
      ["Which dessert is a torte?", "Sacher torte, a chocolate cake with apricot jam and chocolate glaze", "Leche flan, a steamed custard with caramel", "Halo-halo, shaved ice with sweet beans and fruit", "Sorbet, a frozen fruit dessert", 1, "The Sacher torte from Austria is a classic torte."],
      ["Serving a warm brownie with cold ice cream is an example of which plating principle?", "Contrast of temperature", "A clean rim", "Using only odd numbers", "Proportion of plate size", 1, "Pairing warm and cold items gives contrast in temperature."],
      ["A cake costing ₱480 is cut into 8 slices and sold at a 50% markup on cost. What is the selling price per slice?", "₱90", "₱60", "₱30", "₱120", 1, "Cost per slice = ₱480 ÷ 8 = ₱60; markup = ₱30; price = ₱90."]
    ],
    spot: [
      ["Drop, rolled, icebox, bar or piped cookies, cookie spread, or iced, fresh, marzipan or caramelized petits fours", 0, "This is cookies and petits fours (new lesson). Puff, short and choux pastry are in the Pastry, Cakes lesson; small bite-sized sweets and cookie make-up are here."],
      ["Scaling a recipe from one yield to another", 0, "Use the conversion factor from the new lesson: new yield ÷ old yield, then multiply every ingredient."],
      ["Gateau, torte, crumb coat, splitting layers, focal point, coulis or plating a dessert", 1, "This is gateaux, tortes and plated desserts (new lesson). Butter and foam cakes and basic icings are in the Pastry, Cakes lesson; here you assemble layered cakes and plate single portions."]
    ]
  }
});
