/* More3 Mathematics lessons: new lessons for math (7–10), genmath, statprob, precalc and bizmath. */
extendSubject("math", {
  7: {
    lessons: [
      {
        title: "Measurement and Conversion of Units",
        summary: "Measuring tells us how long, how heavy, how much or how hot something is. Learn the metric and English systems of measurement and how to change a measurement from one unit to another, a skill you use when cooking, building, shopping and traveling.",
        sections: [
          {
            heading: "What is measurement?",
            body: [
              "To measure is to compare something with a standard amount called a unit. When you say a table is 2 meters long, the unit is the meter and the table is as long as 2 meters placed end to end. Every measurement has two parts: a number and a unit. “5” alone means nothing; “5 kilograms” tells you exactly how heavy a sack of rice is.",
              "We measure length (how long), mass (how heavy), capacity or volume (how much a container holds), time and temperature. The Philippines officially uses the metric system, but you will still see English units such as inches, feet and pounds in hardware stores, at the tailor and on some food labels."
            ]
          },
          {
            heading: "The metric system",
            body: [
              "The metric system is built on powers of 10, so changing units only means multiplying or dividing by 10, 100 or 1,000. The basic units are the meter (m) for length, the gram (g) for mass and the liter (L) for capacity. Prefixes tell you how big the unit is:"
            ],
            list: [
              "kilo- (k) means 1,000: 1 km = 1,000 m; 1 kg = 1,000 g.",
              "centi- (c) means one hundredth: 1 m = 100 cm.",
              "milli- (m) means one thousandth: 1 m = 1,000 mm; 1 L = 1,000 mL; 1 g = 1,000 mg.",
              "Going from a bigger unit to a smaller unit, multiply. Going from a smaller unit to a bigger unit, divide."
            ]
          },
          {
            heading: "English units and converting between systems",
            body: [
              "Common English units of length are the inch (in), the foot (ft) and the yard (yd): 1 ft = 12 in and 1 yd = 3 ft. The exact link to the metric system is 1 inch = 2.54 cm, so 1 foot = 12 × 2.54 = 30.48 cm. For mass, 1 kilogram is about 2.2 pounds (lb).",
              "To convert, multiply by a conversion factor: a fraction equal to 1 whose top and bottom are the same amount in different units, such as (2.54 cm ÷ 1 in). Write the unit you want to cancel at the bottom of the fraction, so the old unit cancels and the new one remains."
            ]
          },
          {
            heading: "Temperature",
            body: [
              "Temperature is measured in degrees Celsius (°C) in the Philippines. Water freezes at 0 °C and boils at 100 °C at sea level. Some thermometers and weather apps use degrees Fahrenheit (°F), where water freezes at 32 °F and boils at 212 °F.",
              "Formulas: °F = (9/5 × °C) + 32 and °C = 5/9 × (°F − 32)."
            ]
          }
        ],
        examples: [
          {
            title: "Height in centimeters",
            problem: "Ana is 5 feet 6 inches tall. What is her height in centimeters?",
            steps: [
              "First change everything to inches: 5 ft = 5 × 12 = 60 in, so 5 ft 6 in = 60 + 6 = 66 in.",
              "Use 1 in = 2.54 cm: 66 in × (2.54 cm ÷ 1 in) = 167.64 cm. The inches cancel.",
              "Check: 1 ft is about 30 cm, so 5½ ft is about 165 cm. The answer is close. Correct."
            ],
            answer: "Ana is 167.64 cm tall."
          },
          {
            title: "Glasses from a pitcher, and a fever",
            problem: "(a) How many 250-mL glasses can be filled from a 1.5-L pitcher of calamansi juice? (b) A thermometer reads 37 °C. What is this in °F?",
            steps: [
              "(a) Change liters to milliliters: 1.5 L × 1,000 = 1,500 mL.",
              "Divide by the size of one glass: 1,500 mL ÷ 250 mL = 6.",
              "(b) °F = (9/5 × 37) + 32 = 66.6 + 32 = 98.6."
            ],
            answer: "(a) 6 glasses. (b) 37 °C = 98.6 °F."
          }
        ],
        terms: [
          ["unit", "A standard amount used for measuring, such as the meter or the gram."],
          ["metric system", "A system of measurement based on powers of 10, using the meter, gram and liter."],
          ["prefix", "A word part such as kilo-, centi- or milli- that tells the size of a metric unit."],
          ["conversion factor", "A fraction equal to 1, like 2.54 cm ÷ 1 in, used to change units."],
          ["capacity", "The amount a container can hold, often measured in liters or milliliters."]
        ],
        points: [
          "Every measurement needs a number and a unit.",
          "Bigger unit to smaller unit: multiply. Smaller unit to bigger unit: divide.",
          "kilo- = 1,000, centi- = 1/100, milli- = 1/1,000.",
          "1 in = 2.54 cm exactly, 1 ft = 12 in, and 1 kg ≈ 2.2 lb.",
          "°F = (9/5 × °C) + 32."
        ]
      }
    ],
    questions: [
      ["How many centimeters are in 3.2 meters?", "320 cm", "32 cm", "3,200 cm", "0.032 cm", 0, "1 m = 100 cm, and meters are bigger than centimeters, so multiply: 3.2 × 100 = 320 cm."],
      ["How long is 1 foot in centimeters?", "30.48 cm", "25.4 cm", "12 cm", "33.33 cm", 0, "1 ft = 12 in and 1 in = 2.54 cm, so 1 ft = 12 × 2.54 = 30.48 cm."],
      ["What is 30 °C in degrees Fahrenheit?", "86 °F", "54 °F", "62 °F", "98 °F", 0, "°F = (9/5 × 30) + 32 = 54 + 32 = 86 °F."],
      ["A sack holds 4 kg of rice. How many grams is that?", "4,000 g", "400 g", "40 g", "40,000 g", 0, "1 kg = 1,000 g, so 4 kg = 4 × 1,000 = 4,000 g."]
    ],
    spot: [
      ["Changing km to m, ft to cm, L to mL, or °C to °F", 0, "This is unit conversion. Write the conversion factor so the old unit cancels. If the question compares two quantities as a fraction (a ratio) instead, use the Ratio, Proportion and Percent lesson."],
      ["The words kilo-, centi-, milli-, inch, foot or pound", 0, "These are units of measure. Bigger to smaller unit: multiply; smaller to bigger unit: divide."]
    ]
  },
  8: {
    lessons: [
      {
        title: "Relations and Functions: Domain, Range and Function Notation",
        summary: "A relation pairs inputs with outputs; a function is a special relation in which every input has exactly one output. Learn how to recognize functions in tables, mappings and graphs, find their domain and range, and evaluate them using f(x) notation.",
        sections: [
          {
            heading: "Relations",
            body: [
              "A relation is any set of ordered pairs (x, y). For example, {(1, 3), (2, 5), (3, 7)} is a relation. The set of all first coordinates is the domain; the set of all second coordinates is the range. Here the domain is {1, 2, 3} and the range is {3, 5, 7}.",
              "A relation can be shown as a list of ordered pairs, a table of values, a mapping diagram (arrows from inputs to outputs), a graph, or an equation such as y = 2x + 1."
            ]
          },
          {
            heading: "What makes a relation a function?",
            body: [
              "A function is a relation in which each input (x-value) is paired with exactly one output (y-value). Think of a vending machine: pressing one button must always give one particular snack. Two different inputs may give the same output, but one input may never give two different outputs.",
              "All functions are relations, but not all relations are functions."
            ],
            list: [
              "Ordered pairs or table: look for a repeated x-value with different y-values. If you find one, it is not a function.",
              "Mapping diagram: if one input has two arrows going out, it is not a function.",
              "Graph: use the vertical line test. If some vertical line crosses the graph more than once, it is not a function. A circle fails the test; a non-vertical straight line passes."
            ]
          },
          {
            heading: "Function notation",
            body: [
              "We often name a function with a letter such as f and write f(x), read “f of x”, for the output when the input is x. If f(x) = 3x − 5, then f(4) means “replace x by 4”: f(4) = 3(4) − 5 = 7. The point (4, 7) is on the graph of f.",
              "A linear function has the form f(x) = mx + b. Its graph is a straight line with slope m and y-intercept b. Its domain is all real numbers."
            ]
          },
          {
            heading: "Finding the domain from an equation",
            body: [
              "When a function is given by an equation, the domain is all real numbers that give a real output. Two values to watch out for in Grade 8: a value that makes a denominator zero (division by zero is undefined), and a value that makes the number under a square root negative.",
              "For y = 1 ÷ (x − 3), x cannot be 3, so the domain is all real numbers except 3. In real situations the domain may be smaller still: the number of tickets sold cannot be negative or a fraction."
            ]
          }
        ],
        examples: [
          {
            title: "Function or not?",
            problem: "Is the relation {(1, 2), (2, 4), (3, 6), (1, 5)} a function? Give its domain and range.",
            steps: [
              "List the x-values: 1, 2, 3, 1. The input 1 appears twice.",
              "The input 1 is paired with 2 and also with 5, two different outputs.",
              "Domain = {1, 2, 3}. Range = {2, 4, 5, 6}."
            ],
            answer: "It is not a function, because the input 1 has two outputs. Domain {1, 2, 3}; range {2, 4, 5, 6}."
          },
          {
            title: "Tricycle fare as a function",
            problem: "Suppose a tricycle charges ₱15 plus ₱5 per kilometer. Write the fare as a function of the distance d, then find the fare for 6 km.",
            steps: [
              "The fixed part is ₱15 and the part that grows is ₱5 for every kilometer, so f(d) = 15 + 5d.",
              "Substitute d = 6: f(6) = 15 + 5(6) = 15 + 30 = 45.",
              "Each distance gives exactly one fare, so this is a function. Its domain in this situation is d ≥ 0."
            ],
            answer: "f(d) = 15 + 5d, and f(6) = ₱45."
          }
        ],
        terms: [
          ["relation", "Any set of ordered pairs."],
          ["function", "A relation in which every input has exactly one output."],
          ["domain", "The set of all inputs (first coordinates) of a relation or function."],
          ["range", "The set of all outputs (second coordinates) of a relation or function."],
          ["vertical line test", "A graph is a function if no vertical line crosses it more than once."],
          ["function notation", "Writing f(x) for the output of function f when the input is x."]
        ],
        points: [
          "Domain = inputs (x-values); range = outputs (y-values).",
          "A function never pairs one input with two different outputs.",
          "Use the vertical line test on graphs.",
          "f(a) means substitute a for x in the rule of f.",
          "Exclude values that make a denominator zero when finding the domain."
        ]
      }
    ],
    questions: [
      ["Which relation is NOT a function?", "{(2, 1), (3, 4), (2, 6)}", "{(1, 5), (2, 5), (3, 5)}", "{(0, 1), (1, 2), (2, 3)}", "{(4, 2), (5, 3), (6, 1)}", 0, "In {(2, 1), (3, 4), (2, 6)} the input 2 has two different outputs, 1 and 6, so it is not a function."],
      ["If f(x) = 3x − 5, what is f(−2)?", "−11", "−1", "1", "11", 0, "f(−2) = 3(−2) − 5 = −6 − 5 = −11."],
      ["What is the domain of y = 1 ÷ (x − 3)?", "All real numbers except 3", "All real numbers except −3", "All real numbers greater than 3", "All real numbers", 0, "x = 3 makes the denominator zero, which is undefined, so only 3 is excluded."],
      ["A graph fails the vertical line test. What does this tell you?", "It is a relation but not a function", "It is a linear function", "Its domain is empty", "Its range has one value only", 0, "If a vertical line crosses the graph twice, one x-value has two y-values, so the graph is not a function."]
    ],
    spot: [
      ["Ordered pairs, mapping diagrams, “domain and range”, or f(x) notation", 0, "This is relations and functions. Check whether any input has two outputs. If the question asks for the slope or the equation of a line, use the Linear Equations in Two Variables lesson instead."],
      ["“Is the graph a function?”", 0, "Use the vertical line test: more than one crossing means not a function."]
    ]
  },
  9: {
    lessons: [
      {
        title: "Oblique Triangles: The Law of Sines and the Law of Cosines",
        summary: "An oblique triangle has no right angle, so SOH-CAH-TOA alone cannot solve it. Learn the Law of Sines and the Law of Cosines, when to use each, and how they help find distances that cannot be measured directly.",
        sections: [
          {
            heading: "Oblique triangles and labels",
            body: [
              "An oblique triangle is a triangle with no right angle: either all three angles are acute, or one angle is obtuse. The trigonometric ratios sine, cosine and tangent you learned for right triangles need a 90° angle, so we need new tools.",
              "We label the angles with capital letters A, B and C, and the side opposite each angle with the matching small letter: side a is opposite angle A, side b opposite B, side c opposite C. Remember also that A + B + C = 180°."
            ]
          },
          {
            heading: "The Law of Sines",
            body: [
              "In any triangle, each side divided by the sine of its opposite angle gives the same value: a ÷ sin A = b ÷ sin B = c ÷ sin C.",
              "Use it when you know a side and its opposite angle, plus one more part. This happens in two cases:"
            ],
            list: [
              "ASA or AAS: two angles and one side are given. Find the third angle first using 180°.",
              "SSA: two sides and an angle opposite one of them are given. Be careful: this case can have one triangle, two triangles or none (the “ambiguous case”)."
            ]
          },
          {
            heading: "The Law of Cosines",
            body: [
              "The Law of Cosines connects all three sides with one angle: a² = b² + c² − 2bc cos A. In the same way, b² = a² + c² − 2ac cos B and c² = a² + b² − 2ab cos C.",
              "If the angle is 90°, cos 90° = 0 and the law becomes the Pythagorean theorem, so it is really a Pythagorean theorem for every triangle."
            ],
            list: [
              "SAS: two sides and the included angle (the angle between them) are given. Use the law to find the third side.",
              "SSS: all three sides are given. Rearrange to find an angle: cos C = (a² + b² − c²) ÷ (2ab). Find the largest angle first; it is opposite the longest side."
            ]
          },
          {
            heading: "Choosing the right law",
            body: [
              "Ask: do I know a side and the angle opposite it? If yes, use the Law of Sines. If no (SAS or SSS), use the Law of Cosines first, then you may switch to the Law of Sines. Round only at the final step, and check that the largest side is opposite the largest angle."
            ]
          }
        ],
        examples: [
          {
            title: "Law of Sines (AAS)",
            problem: "In triangle ABC, A = 40°, B = 60° and a = 10 m. Find C, b and c to two decimal places.",
            steps: [
              "C = 180° − 40° − 60° = 80°.",
              "b ÷ sin 60° = 10 ÷ sin 40°, so b = 10 × sin 60° ÷ sin 40° = 10 × 0.8660 ÷ 0.6428 ≈ 13.47 m.",
              "c = 10 × sin 80° ÷ sin 40° = 10 × 0.9848 ÷ 0.6428 ≈ 15.32 m.",
              "Check: the largest angle (80°) is opposite the longest side (15.32 m). Correct."
            ],
            answer: "C = 80°, b ≈ 13.47 m, c ≈ 15.32 m."
          },
          {
            title: "Law of Cosines (SAS)",
            problem: "Two roads leave a barangay hall at an angle of 60°. A store is 8 km along one road and a school is 5 km along the other. How far apart are the store and the school?",
            steps: [
              "Let the hall be A, with b = 8, c = 5 and A = 60°. We want a.",
              "a² = 8² + 5² − 2(8)(5) cos 60° = 64 + 25 − 80(0.5) = 89 − 40 = 49.",
              "a = √49 = 7."
            ],
            answer: "The store and the school are 7 km apart."
          }
        ],
        terms: [
          ["oblique triangle", "A triangle that has no right angle."],
          ["Law of Sines", "a ÷ sin A = b ÷ sin B = c ÷ sin C for any triangle."],
          ["Law of Cosines", "a² = b² + c² − 2bc cos A, and the same pattern for the other sides."],
          ["included angle", "The angle formed between two given sides."],
          ["ambiguous case", "The SSA case, which may give one, two or no triangles."]
        ],
        points: [
          "Side a is always opposite angle A.",
          "Know a side and its opposite angle: use the Law of Sines (AAS, ASA, SSA).",
          "SAS and SSS: use the Law of Cosines.",
          "The angles of a triangle add up to 180°.",
          "The longest side is opposite the largest angle."
        ]
      }
    ],
    questions: [
      ["A triangle has sides 3, 5 and 7. What is its largest angle?", "120°", "90°", "60°", "150°", 0, "cos C = (3² + 5² − 7²) ÷ (2 × 3 × 5) = (9 + 25 − 49) ÷ 30 = −0.5, so C = 120°."],
      ["Two sides and their included angle are given. Which law should you use first?", "Law of Cosines", "Law of Sines", "Pythagorean theorem only", "Angle sum only", 0, "SAS has no side paired with its opposite angle, so the Law of Cosines finds the third side first."],
      ["In triangle ABC, A = 30°, B = 45° and a = 12. What is b, to two decimal places?", "16.97", "8.49", "24.00", "14.70", 0, "b = 12 × sin 45° ÷ sin 30° = 12 × 0.7071 ÷ 0.5 ≈ 16.97."],
      ["Which case of the Law of Sines may give two different triangles?", "SSA", "AAS", "ASA", "SSS", 0, "When two sides and an angle opposite one of them are given (SSA), there may be one, two or no triangles: the ambiguous case."]
    ],
    spot: [
      ["A triangle with no right angle and angles like 40°, 60°, 80°", 0, "Use the Law of Sines or Cosines. If the triangle has a 90° angle, the SOH-CAH-TOA ratios from the Similarity and Right-Triangle Trigonometry lesson are enough."],
      ["Two sides and the angle between them, or three sides", 0, "This is SAS or SSS: start with the Law of Cosines."]
    ]
  },
  10: {
    lessons: [
      {
        title: "Polynomial Functions and Their Graphs",
        summary: "A polynomial function such as f(x) = x³ − 4x has a smooth, unbroken graph. Learn how the degree and leading coefficient tell you how the graph starts and ends, how zeros and their multiplicity tell you where it crosses or touches the x-axis, and how to sketch the graph.",
        sections: [
          {
            heading: "What is a polynomial function?",
            body: [
              "A polynomial function has the form f(x) = aₙxⁿ + … + a₁x + a₀, where n is a whole number (0, 1, 2, …) and the coefficients are real numbers. The highest exponent n is the degree, and its coefficient aₙ is the leading coefficient. The constant a₀ is the y-intercept, because f(0) = a₀.",
              "f(x) = 2x⁴ − x + 7 is a polynomial function of degree 4 with leading coefficient 2. But f(x) = √x and f(x) = 1/x are not polynomials, because their exponents are not whole numbers.",
              "Graphs of polynomial functions are continuous and smooth: no breaks, holes, sharp corners or cusps."
            ]
          },
          {
            heading: "End behavior: the Leading Coefficient Test",
            body: [
              "End behavior describes what the graph does at the far left and far right. Only the leading term matters there."
            ],
            list: [
              "Odd degree, positive leading coefficient: falls to the left, rises to the right.",
              "Odd degree, negative leading coefficient: rises to the left, falls to the right.",
              "Even degree, positive leading coefficient: rises on both ends.",
              "Even degree, negative leading coefficient: falls on both ends."
            ]
          },
          {
            heading: "Zeros and multiplicity",
            body: [
              "The zeros (x-intercepts) are the values where f(x) = 0. Write the polynomial in factored form, then set each factor equal to zero. If a factor (x − r) appears k times, r is a zero of multiplicity k.",
              "If the multiplicity is odd, the graph crosses the x-axis at that zero. If it is even, the graph only touches the x-axis and turns back. A polynomial of degree n has at most n real zeros and at most n − 1 turning points."
            ]
          },
          {
            heading: "Steps in sketching the graph",
            list: [
              "Factor the polynomial and find the zeros and their multiplicities.",
              "Find the y-intercept by computing f(0).",
              "Decide the end behavior with the Leading Coefficient Test.",
              "Test a point in each interval between zeros to see if the graph is above or below the x-axis.",
              "Connect everything with a smooth curve."
            ]
          }
        ],
        examples: [
          {
            title: "Sketching f(x) = x³ − 4x",
            problem: "Find the zeros, y-intercept and end behavior of f(x) = x³ − 4x.",
            steps: [
              "Factor: x³ − 4x = x(x² − 4) = x(x − 2)(x + 2).",
              "Zeros: x = 0, x = 2, x = −2, each of multiplicity 1, so the graph crosses at each.",
              "y-intercept: f(0) = 0.",
              "Degree 3 (odd) and leading coefficient 1 (positive): falls to the left, rises to the right.",
              "Test points: f(−1) = −1 + 4 = 3 (above the axis); f(1) = 1 − 4 = −3 (below the axis)."
            ],
            answer: "Zeros −2, 0 and 2; y-intercept 0; the graph falls on the left, rises above the axis between −2 and 0, dips below between 0 and 2, and rises on the right."
          },
          {
            title: "A zero that only touches",
            problem: "Describe the graph of f(x) = −(x − 1)²(x + 3).",
            steps: [
              "Degree = 2 + 1 = 3 (odd); the leading coefficient is −1 (negative), so the graph rises to the left and falls to the right.",
              "Zero x = 1 has multiplicity 2 (even): the graph touches the x-axis at 1 and turns back.",
              "Zero x = −3 has multiplicity 1 (odd): the graph crosses at −3.",
              "y-intercept: f(0) = −(0 − 1)²(0 + 3) = −(1)(3) = −3."
            ],
            answer: "Rises on the left, crosses at x = −3, passes through (0, −3), touches the axis at x = 1, and falls on the right."
          }
        ],
        terms: [
          ["polynomial function", "A function whose terms have whole-number exponents, such as f(x) = x³ − 4x."],
          ["degree", "The highest exponent of the variable in a polynomial."],
          ["leading coefficient", "The coefficient of the term with the highest exponent."],
          ["end behavior", "What the graph does as x goes far to the left and far to the right."],
          ["multiplicity", "The number of times a factor (x − r) appears; it tells whether the graph crosses or touches at r."],
          ["turning point", "A point where the graph changes from rising to falling or from falling to rising."]
        ],
        points: [
          "Only the leading term decides the end behavior.",
          "Odd degree: the ends go opposite ways. Even degree: the ends go the same way.",
          "Odd multiplicity crosses; even multiplicity touches.",
          "Degree n: at most n real zeros and at most n − 1 turning points.",
          "The constant term is the y-intercept."
        ]
      }
    ],
    questions: [
      ["What is the end behavior of f(x) = −2x⁴ + 3x − 1?", "Falls on both ends", "Rises on both ends", "Falls left, rises right", "Rises left, falls right", 0, "The degree 4 is even and the leading coefficient −2 is negative, so both ends fall."],
      ["In f(x) = (x − 4)²(x + 1), what happens at x = 4?", "The graph touches the x-axis and turns back", "The graph crosses the x-axis", "The graph has a hole", "The graph has a sharp corner", 0, "The factor (x − 4) appears twice, an even multiplicity, so the graph touches the axis at 4."],
      ["What is the y-intercept of f(x) = x³ − 5x² + 2x − 8?", "−8", "8", "2", "−5", 0, "f(0) is the constant term, −8."],
      ["Which of these is NOT a polynomial function?", "f(x) = 3√x + 1", "f(x) = 5x³ − x", "f(x) = 7", "f(x) = x² + 2x + 1", 0, "√x means x to the power ½, which is not a whole-number exponent."]
    ],
    spot: [
      ["“End behavior”, “multiplicity”, “turning points” or sketching the graph of a polynomial", 0, "This is polynomial functions. Look at the degree and the leading coefficient first. If the task is to divide polynomials or find a remainder, use the Remainder and Factor Theorem lesson."],
      ["Does the graph cross or touch at a zero?", 0, "Count how many times the factor appears: odd crosses, even touches."]
    ]
  }
});

extendSubject("genmath", {
  11: {
    lessons: [
      {
        title: "Simple and General Annuities",
        summary: "An annuity is a series of equal payments made at equal intervals, such as monthly savings, insurance premiums or loan installments. Learn to tell simple from general annuities and to compute their future value and present value.",
        sections: [
          {
            heading: "What is an annuity?",
            body: [
              "An annuity is a sequence of equal payments made at equal intervals of time. Examples are depositing ₱2,000 every month in a savings account, paying a monthly motorcycle installment, or receiving a pension. The amount of each payment is called the periodic payment R. The time between payments is the payment interval, and the time from the start of the first interval to the end of the last is the term.",
              "In an ordinary annuity, payments are made at the end of each interval; in an annuity due, at the beginning. This lesson uses ordinary annuities. A deferred annuity is one whose first payment is delayed for several periods."
            ]
          },
          {
            heading: "Simple versus general annuities",
            body: [
              "In a simple annuity, the payment interval is the same as the interest (compounding) period, for example monthly payments with interest compounded monthly. In a general annuity, they are different, for example monthly payments with interest compounded quarterly.",
              "For both, let j = interest rate per period (the annual rate divided by the number of compounding periods per year) and n = total number of payments."
            ]
          },
          {
            heading: "Future value and present value of a simple annuity",
            body: [
              "The future value F is the total amount at the end of the term: all payments plus all the interest they earned. The present value P is the single amount today that is equivalent to all the payments; it is what a loan of equal installments is worth now, or the cash price of an item bought on installment."
            ],
            list: [
              "Future value: F = R × [(1 + j)ⁿ − 1] ÷ j",
              "Present value: P = R × [1 − (1 + j)⁻ⁿ] ÷ j",
              "Use these only when the payment and compounding periods match."
            ]
          },
          {
            heading: "Handling a general annuity",
            body: [
              "For a general annuity, first find the equivalent interest rate per payment period, then use the same formulas. If i is the rate per compounding period and there are m compounding periods for every k payments, the rate per payment period is (1 + i)^(m/k) − 1.",
              "Example: 12% compounded quarterly with monthly payments. The quarterly rate is 0.03, and one quarter has 3 months, so the monthly rate is (1.03)^(1/3) − 1 ≈ 0.0099016, a bit less than 1%."
            ]
          }
        ],
        examples: [
          {
            title: "Future value of monthly savings",
            problem: "Lito deposits ₱2,000 at the end of every month for 3 years in an account paying 6% compounded monthly. How much is in the account at the end of 3 years?",
            steps: [
              "Payments and compounding are both monthly, so this is a simple annuity.",
              "j = 0.06 ÷ 12 = 0.005 and n = 3 × 12 = 36.",
              "F = 2,000 × [(1.005)³⁶ − 1] ÷ 0.005.",
              "(1.005)³⁶ ≈ 1.196681, so F ≈ 2,000 × 0.196681 ÷ 0.005 ≈ 2,000 × 39.336105 ≈ 78,672.21.",
              "He deposited only 36 × ₱2,000 = ₱72,000; the rest, about ₱6,672.21, is interest."
            ],
            answer: "About ₱78,672.21."
          },
          {
            title: "Cash value of quarterly installments",
            problem: "A sari-sari store owner buys a freezer by paying ₱5,000 at the end of every quarter for 5 years. Money is worth 8% compounded quarterly. What is the cash value (present value) of the freezer?",
            steps: [
              "Quarterly payments and quarterly compounding: a simple annuity.",
              "j = 0.08 ÷ 4 = 0.02 and n = 5 × 4 = 20.",
              "P = 5,000 × [1 − (1.02)⁻²⁰] ÷ 0.02.",
              "(1.02)⁻²⁰ ≈ 0.672971, so P ≈ 5,000 × 0.327029 ÷ 0.02 ≈ 5,000 × 16.351433 ≈ 81,757.17."
            ],
            answer: "The cash value is about ₱81,757.17, even though the total of the payments is ₱100,000."
          }
        ],
        terms: [
          ["annuity", "A sequence of equal payments made at equal intervals of time."],
          ["periodic payment", "The amount R of each payment in an annuity."],
          ["simple annuity", "An annuity whose payment interval equals the compounding period."],
          ["general annuity", "An annuity whose payment interval differs from the compounding period."],
          ["ordinary annuity", "An annuity whose payments are made at the end of each interval."],
          ["deferred annuity", "An annuity whose first payment is delayed for some periods."]
        ],
        points: [
          "j = annual rate ÷ compounding periods per year; n = total number of payments.",
          "F = R[(1 + j)ⁿ − 1] ÷ j and P = R[1 − (1 + j)⁻ⁿ] ÷ j.",
          "Check first whether the annuity is simple or general.",
          "For a general annuity, convert to an equivalent rate per payment period.",
          "Present value is less than the total of the payments; future value is more."
        ]
      },
      {
        title: "Stocks, Bonds and Market Indices",
        summary: "Companies and governments raise money by selling stocks and bonds. Learn the difference between the two, the basic computations of dividends, stock yield and bond interest, and what market indices such as the PSEi tell investors.",
        sections: [
          {
            heading: "Stocks",
            body: [
              "A stock is a share in the ownership of a corporation. A person who buys stock becomes a stockholder (shareholder) and owns a small part of the company. If the company earns a profit, the board of directors may share part of it as a dividend. Stockholders may also gain if they sell their shares at a higher price than they paid.",
              "Stocks are bought and sold in the stock market. In the Philippines, this is the Philippine Stock Exchange (PSE). The market price is the price at which a share is currently traded; it changes with supply and demand."
            ],
            list: [
              "Dividend per share = total dividend declared ÷ number of shares.",
              "Stock yield ratio = annual dividend per share ÷ market price per share.",
              "Price-earnings (P/E) ratio = market price per share ÷ earnings per share."
            ]
          },
          {
            heading: "Bonds",
            body: [
              "A bond is a loan from the investor to a company or government. The bondholder does not own the issuer; instead, the issuer promises to pay interest regularly and to return the face value (par value) on the maturity date. The Philippine government, through the Bureau of the Treasury, sells bonds such as Retail Treasury Bonds to ordinary citizens.",
              "The interest paid on a bond is called the coupon. Coupon per period = face value × annual coupon rate ÷ number of payments per year. A bond sold for more than its face value is sold at a premium; for less, at a discount."
            ]
          },
          {
            heading: "Stocks versus bonds",
            list: [
              "Stock: ownership; returns (dividends) are not guaranteed; higher risk and possibly higher return.",
              "Bond: a loan; fixed interest is promised; usually lower risk and lower return.",
              "If a company closes, bondholders are paid before stockholders."
            ]
          },
          {
            heading: "Market indices",
            body: [
              "A market index is a single number that tracks the prices of a selected group of stocks, so it shows how the market as a whole is moving. The PSE Composite Index (PSEi) follows 30 large, actively traded companies listed on the PSE. If the PSEi goes up, most of those stocks gained value that day.",
              "Stock market reports show figures such as the high and low prices of the day, the closing price and the net change. The theory of efficient markets says that prices already reflect the information available, so it is very hard to beat the market consistently."
            ]
          }
        ],
        examples: [
          {
            title: "Dividend and stock yield",
            problem: "A company declares a total dividend of ₱5,000,000 on its 1,000,000 shares. Its stock sells for ₱100 per share. Find the dividend per share and the stock yield ratio. How much would an investor who owns 300 shares receive?",
            steps: [
              "Dividend per share = ₱5,000,000 ÷ 1,000,000 = ₱5.",
              "Stock yield ratio = ₱5 ÷ ₱100 = 0.05 = 5%.",
              "Dividend for 300 shares = 300 × ₱5 = ₱1,500."
            ],
            answer: "₱5 per share; stock yield 5%; the investor receives ₱1,500."
          },
          {
            title: "Bond coupons",
            problem: "Maria buys a 5-year government bond with face value ₱100,000 and a coupon rate of 6% paid semi-annually. How much is each coupon, and how much interest does she receive in all?",
            steps: [
              "Annual interest = ₱100,000 × 0.06 = ₱6,000.",
              "Semi-annual means 2 payments a year: each coupon = ₱6,000 ÷ 2 = ₱3,000.",
              "Number of coupons = 5 × 2 = 10, so total interest = 10 × ₱3,000 = ₱30,000.",
              "At maturity she also gets back the face value of ₱100,000."
            ],
            answer: "Each coupon is ₱3,000; total interest is ₱30,000."
          }
        ],
        terms: [
          ["stock", "A share of ownership in a corporation."],
          ["dividend", "The part of a company's profit paid to its stockholders."],
          ["bond", "A loan to a company or government that pays interest and returns the face value at maturity."],
          ["face value", "The amount a bond promises to repay at maturity; also called par value."],
          ["coupon", "The periodic interest payment on a bond."],
          ["market index", "A number that measures the overall price movement of a group of stocks, such as the PSEi."]
        ],
        points: [
          "Stockholders are owners; bondholders are lenders.",
          "Stock yield ratio = dividend per share ÷ market price.",
          "Coupon = face value × coupon rate ÷ payments per year.",
          "Bonds are usually safer but earn less than stocks.",
          "The PSEi tracks 30 companies on the Philippine Stock Exchange."
        ]
      }
    ],
    questions: [
      ["Payments are made monthly but interest is compounded quarterly. What kind of annuity is this?", "General annuity", "Simple annuity", "Annuity due", "Perpetuity", 0, "In a general annuity the payment interval (monthly) differs from the compounding period (quarterly)."],
      ["For ₱1,000 deposited at the end of each quarter for 4 years at 8% compounded quarterly, what are j and n?", "j = 0.02, n = 16", "j = 0.08, n = 4", "j = 0.02, n = 4", "j = 0.08, n = 16", 0, "j = 0.08 ÷ 4 = 0.02, and there are 4 × 4 = 16 quarterly payments."],
      ["Which formula gives the present value of a simple ordinary annuity?", "P = R[1 − (1 + j)⁻ⁿ] ÷ j", "P = R[(1 + j)ⁿ − 1] ÷ j", "P = R(1 + j)ⁿ", "P = Rnj", 0, "The present value formula uses 1 − (1 + j)⁻ⁿ; the formula with (1 + j)ⁿ − 1 is for future value."],
      ["Why is the cash value of an installment plan less than the total of all the installments?", "Later payments are worth less today because money earns interest", "The seller gives a free gift", "Installments include no interest", "The last payment is skipped", 0, "Each future payment is discounted back to today, so the present value is smaller than the simple total."],
      ["A company pays ₱3 dividend per share and its stock sells for ₱60. What is the stock yield ratio?", "5%", "3%", "20%", "18%", 1, "Stock yield ratio = ₱3 ÷ ₱60 = 0.05 = 5%."],
      ["A ₱50,000 bond has a 4% coupon rate paid semi-annually. How much is each coupon?", "₱1,000", "₱2,000", "₱500", "₱4,000", 1, "Annual interest is ₱50,000 × 0.04 = ₱2,000; paid twice a year, each coupon is ₱1,000."],
      ["Which statement about stocks and bonds is correct?", "A bondholder is a lender, while a stockholder is a part-owner", "A bondholder is a part-owner, while a stockholder is a lender", "Both always earn a fixed, guaranteed return", "Stockholders are paid before bondholders if a company closes", 1, "Bonds are loans to the issuer; stocks are shares of ownership. Bondholders are paid first if a company closes."],
      ["What does the PSEi measure?", "The overall price movement of 30 selected stocks on the Philippine Stock Exchange", "The interest rate of government bonds", "The dividend of one company", "The exchange rate of the peso", 1, "The PSE Composite Index is a market index based on 30 large, actively traded listed companies."]
    ],
    spot: [
      ["Equal payments every month or quarter, “future value” or “present value” of installments", 0, "This is annuities. A single deposit left to grow belongs to the Simple and Compound Interest lesson; a series of equal payments is an annuity."],
      ["“Payments monthly, interest compounded quarterly”", 0, "Different periods: a general annuity. Find the equivalent rate per payment period first."],
      ["Dividends, shares, coupon rate, face value or the PSEi", 1, "This is stocks and bonds. Ask: is the investor an owner (stock) or a lender (bond)?"]
    ]
  }
});

extendSubject("statprob", {
  11: {
    lessons: [
      {
        title: "Estimating a Population Proportion",
        summary: "Many questions ask for a percent, not an average: what fraction of voters, students or customers have some trait? Learn to compute the sample proportion, build a confidence interval for the population proportion, and find the sample size needed.",
        sections: [
          {
            heading: "Population proportion and sample proportion",
            body: [
              "A population proportion p is the fraction of a whole population that has a certain characteristic, for example the proportion of all Grade 11 learners in a division who own a smartphone. We usually cannot ask everyone, so we take a random sample of size n and count the number x who have the trait.",
              "The sample proportion p̂ (read “p-hat”) = x ÷ n is the point estimate of p. Its complement is q̂ = 1 − p̂."
            ]
          },
          {
            heading: "Confidence interval for p",
            body: [
              "A single number will almost never be exactly right, so we give an interval. When the sample is large enough, the sampling distribution of p̂ is approximately normal with standard error √(p̂q̂ ÷ n). The confidence interval is p̂ − E < p < p̂ + E, where the margin of error is E = z × √(p̂q̂ ÷ n)."
            ],
            list: [
              "90% confidence: z = 1.645.",
              "95% confidence: z = 1.96.",
              "99% confidence: z = 2.576.",
              "Condition: np̂ ≥ 5 and nq̂ ≥ 5, so that the normal approximation can be used."
            ]
          },
          {
            heading: "Interpreting the interval",
            body: [
              "A 95% confidence interval means that if we took many samples and built an interval from each one, about 95% of those intervals would contain the true proportion p. It does not mean that p moves around; p is fixed, and our interval either contains it or not.",
              "A higher confidence level gives a wider interval. A larger sample gives a narrower interval."
            ]
          },
          {
            heading: "How large a sample do we need?",
            body: [
              "To estimate p within a margin of error E, use n = z² × p̂q̂ ÷ E². If no earlier estimate of p̂ is known, use p̂ = 0.5, which gives the largest (safest) sample size. Always round n up to the next whole number."
            ]
          }
        ],
        examples: [
          {
            title: "A 95% confidence interval",
            problem: "In a random sample of 400 barangay residents, 260 said they prefer cashless payment. Construct a 95% confidence interval for the proportion of all residents who prefer cashless payment.",
            steps: [
              "p̂ = 260 ÷ 400 = 0.65 and q̂ = 0.35. Check: np̂ = 260 ≥ 5 and nq̂ = 140 ≥ 5.",
              "Standard error = √(0.65 × 0.35 ÷ 400) = √0.00056875 ≈ 0.02385.",
              "E = 1.96 × 0.02385 ≈ 0.0467.",
              "Interval: 0.65 − 0.0467 = 0.6033 to 0.65 + 0.0467 = 0.6967."
            ],
            answer: "We are 95% confident that between about 60.3% and 69.7% of all residents prefer cashless payment."
          },
          {
            title: "Sample size for a survey",
            problem: "A school wants to estimate the proportion of learners who walk to school, within 5 percentage points with 95% confidence. No earlier estimate is available. How many learners should be surveyed?",
            steps: [
              "Use p̂ = 0.5, q̂ = 0.5, z = 1.96 and E = 0.05.",
              "n = 1.96² × 0.5 × 0.5 ÷ 0.05² = 3.8416 × 0.25 ÷ 0.0025 = 384.16.",
              "Always round up: n = 385."
            ],
            answer: "Survey at least 385 learners."
          }
        ],
        terms: [
          ["population proportion", "The fraction p of the whole population that has a certain trait."],
          ["sample proportion", "p̂ = x ÷ n, the fraction of the sample that has the trait; the point estimate of p."],
          ["margin of error", "E = z√(p̂q̂ ÷ n), the amount added to and subtracted from p̂."],
          ["confidence level", "How sure we are that the method captures the true parameter, such as 95%."],
          ["confidence interval", "A range of values likely to contain the population parameter."]
        ],
        points: [
          "p̂ = x ÷ n and q̂ = 1 − p̂.",
          "Interval: p̂ ± z√(p̂q̂ ÷ n).",
          "z = 1.645 (90%), 1.96 (95%), 2.576 (99%).",
          "Check np̂ ≥ 5 and nq̂ ≥ 5.",
          "Sample size n = z²p̂q̂ ÷ E²; use p̂ = 0.5 if unknown and round up."
        ]
      },
      {
        title: "Correlation and Simple Linear Regression",
        summary: "Do learners who study longer get higher scores? Correlation measures how strongly two variables move together, and regression gives the line that best predicts one from the other. Learn to read scatter plots, compute Pearson's r and find the regression line.",
        sections: [
          {
            heading: "Bivariate data and scatter plots",
            body: [
              "Bivariate data are pairs of values (x, y) measured on the same individual, such as hours of study (x) and quiz score (y). The independent variable x is the one used to predict; the dependent variable y is the one being predicted.",
              "A scatter plot shows each pair as a point. Look at the trend: if y tends to rise as x rises, the correlation is positive; if y tends to fall, it is negative; if there is no pattern, there is no correlation. Look also at the shape (is it close to a straight line?) and the variation (how tightly the points cluster)."
            ]
          },
          {
            heading: "Pearson's correlation coefficient r",
            body: [
              "Pearson's r measures the strength and direction of a linear relationship. It is always between −1 and 1. r = 1 is a perfect positive line, r = −1 a perfect negative line, and r near 0 means little or no linear relationship.",
              "r = [nΣxy − (Σx)(Σy)] ÷ √{[nΣx² − (Σx)²][nΣy² − (Σy)²]}"
            ],
            list: [
              "A common guide for |r|: 0.80 to 1.00 very strong; 0.60 to 0.79 strong; 0.40 to 0.59 moderate; 0.20 to 0.39 weak; below 0.20 very weak or none. Books differ slightly on these cut-offs.",
              "Correlation does not prove causation: two variables may move together because of a third factor."
            ]
          },
          {
            heading: "The regression line",
            body: [
              "If the correlation is strong enough, we fit a line ŷ = a + bx, called the least-squares regression line, to predict y from x.",
              "Slope b = [nΣxy − (Σx)(Σy)] ÷ [nΣx² − (Σx)²]. y-intercept a = ȳ − b x̄, where x̄ and ȳ are the means.",
              "The slope tells how much ŷ changes for each one-unit increase in x. Predict only within or near the range of the data; predicting far outside it is risky."
            ]
          }
        ],
        examples: [
          {
            title: "Computing r",
            problem: "Five learners reported hours of study x and quiz score y: (1, 3), (2, 5), (3, 4), (4, 7), (5, 8). Compute Pearson's r.",
            steps: [
              "n = 5, Σx = 15, Σy = 27, Σxy = 3 + 10 + 12 + 28 + 40 = 93, Σx² = 55, Σy² = 9 + 25 + 16 + 49 + 64 = 163.",
              "Numerator: 5(93) − 15(27) = 465 − 405 = 60.",
              "nΣx² − (Σx)² = 275 − 225 = 50; nΣy² − (Σy)² = 815 − 729 = 86.",
              "r = 60 ÷ √(50 × 86) = 60 ÷ √4,300 ≈ 60 ÷ 65.574 ≈ 0.915."
            ],
            answer: "r ≈ 0.915: a very strong positive linear correlation."
          },
          {
            title: "Regression line and prediction",
            problem: "Using the same data, find the regression line and predict the score of a learner who studies 6 hours.",
            steps: [
              "b = 60 ÷ 50 = 1.2.",
              "x̄ = 15 ÷ 5 = 3 and ȳ = 27 ÷ 5 = 5.4, so a = 5.4 − 1.2(3) = 1.8.",
              "ŷ = 1.8 + 1.2x. For x = 6: ŷ = 1.8 + 7.2 = 9.0."
            ],
            answer: "ŷ = 1.8 + 1.2x; the predicted score is 9. Each extra hour of study adds about 1.2 points."
          }
        ],
        terms: [
          ["bivariate data", "Data made of pairs of values measured on the same individual."],
          ["scatter plot", "A graph of paired data shown as points."],
          ["correlation", "A relationship in which two variables tend to change together."],
          ["Pearson's r", "A number from −1 to 1 measuring the strength and direction of a linear relationship."],
          ["regression line", "The line ŷ = a + bx that best fits the data and is used for prediction."]
        ],
        points: [
          "Positive r: both rise together; negative r: one rises as the other falls.",
          "r is always between −1 and 1; the closer |r| is to 1, the stronger.",
          "Correlation is not causation.",
          "b = [nΣxy − ΣxΣy] ÷ [nΣx² − (Σx)²] and a = ȳ − b x̄.",
          "Use the regression line to predict only near the range of the data."
        ]
      }
    ],
    questions: [
      ["In a sample of 500 learners, 150 own a bicycle. What is the sample proportion?", "0.30", "0.15", "0.50", "0.70", 0, "p̂ = x ÷ n = 150 ÷ 500 = 0.30."],
      ["Which z-value is used for a 95% confidence interval?", "1.96", "1.645", "2.576", "1.00", 0, "The middle 95% of the standard normal curve lies between z = −1.96 and z = 1.96."],
      ["With no earlier estimate, how large a sample is needed to estimate p within 0.05 at 95% confidence?", "385", "384", "196", "100", 0, "n = 1.96² × 0.25 ÷ 0.0025 = 384.16, and sample sizes are always rounded up to 385."],
      ["What happens to a confidence interval when the sample size is increased (other things equal)?", "It becomes narrower", "It becomes wider", "It stays exactly the same", "It no longer contains p̂", 0, "The margin of error has √n in the denominator, so a larger n gives a smaller margin of error."],
      ["Which value of r shows the strongest linear relationship?", "−0.92", "0.75", "0.10", "−0.40", 1, "Strength depends on how close |r| is to 1; |−0.92| = 0.92 is the largest."],
      ["The regression line is ŷ = 1.8 + 1.2x. What is the predicted y when x = 4?", "6.6", "5.4", "7.2", "3.0", 1, "ŷ = 1.8 + 1.2(4) = 1.8 + 4.8 = 6.6."],
      ["Ice cream sales and drowning cases both rise in summer. What is the best conclusion?", "They are correlated, but this does not prove one causes the other", "Ice cream causes drowning", "Drowning causes ice cream sales", "There is no correlation", 1, "Both are linked to a third factor, hot weather. Correlation does not prove causation."],
      ["On a scatter plot, y tends to decrease as x increases. What kind of correlation is this?", "Negative correlation", "Positive correlation", "No correlation", "Perfect positive correlation", 1, "When one variable rises as the other falls, the correlation is negative."]
    ],
    spot: [
      ["“What percent / proportion of …”, x out of n, p̂", 0, "This is estimating a proportion: use p̂ ± z√(p̂q̂ ÷ n). If the data are measurements with a mean and standard deviation, use the lesson on estimating the mean instead."],
      ["“How many should be surveyed?” for a proportion", 0, "Use n = z²p̂q̂ ÷ E² with p̂ = 0.5 if unknown, then round up."],
      ["Paired data (x, y), a scatter plot, r, or “predict y”", 1, "This is correlation and regression. Compute Σx, Σy, Σxy, Σx² and Σy² first."]
    ]
  }
});

extendSubject("precalc", {
  11: {
    lessons: [
      {
        title: "Graphs of Circular Functions: Amplitude, Period and Phase Shift",
        summary: "The sine and cosine functions repeat forever, like the tides, a Ferris wheel or alternating current. Learn the shapes of their graphs and how the numbers in y = a sin b(x − c) + d stretch, squeeze and slide the graph.",
        sections: [
          {
            heading: "The basic sine and cosine graphs",
            body: [
              "On the unit circle, sin x is the y-coordinate and cos x is the x-coordinate of the point at angle x (in radians). As x increases, these values repeat every 2π, so the graphs are waves. A function that repeats is called periodic, and the length of one full cycle is its period.",
              "y = sin x starts at (0, 0), rises to 1 at π/2, returns to 0 at π, falls to −1 at 3π/2 and returns to 0 at 2π. y = cos x starts at its maximum (0, 1), is 0 at π/2, −1 at π, 0 at 3π/2 and 1 at 2π. For both, the domain is all real numbers and the range is −1 ≤ y ≤ 1."
            ]
          },
          {
            heading: "The four numbers a, b, c and d",
            body: [
              "The general forms are y = a sin b(x − c) + d and y = a cos b(x − c) + d, with b > 0."
            ],
            list: [
              "Amplitude = |a|: half the distance from the lowest to the highest point. If a is negative, the graph is also reflected (turned upside down).",
              "Period = 2π ÷ b: a bigger b squeezes the wave, so it repeats sooner.",
              "Phase shift = c: the graph slides c units to the right if c is positive, or to the left if c is negative. Note that y = sin(x + π/3) means c = −π/3, a shift to the left.",
              "Vertical shift = d: the midline moves to y = d. The maximum is d + |a| and the minimum is d − |a|."
            ]
          },
          {
            heading: "Graphing one cycle",
            body: [
              "Divide one period into four equal parts. This gives five key points: for sine they are midline, maximum, midline, minimum, midline; for cosine they are maximum, midline, minimum, midline, maximum. Start the cycle at x = c, plot the five points, and connect them with a smooth wave. Repeat to the left and right.",
              "The tangent function y = tan x is also periodic, but its period is π, it has no amplitude, and it has vertical asymptotes at x = π/2 + kπ, where cos x = 0."
            ]
          }
        ],
        examples: [
          {
            title: "A squeezed and stretched sine wave",
            problem: "Give the amplitude and period of y = 3 sin 2x, and list the five key points of one cycle.",
            steps: [
              "a = 3, so the amplitude is 3. b = 2, so the period is 2π ÷ 2 = π.",
              "Divide the period into fourths: π ÷ 4 = π/4. The x-values are 0, π/4, π/2, 3π/4 and π.",
              "Sine pattern (midline, max, midline, min, midline): y = 0, 3, 0, −3, 0."
            ],
            answer: "Amplitude 3, period π; key points (0, 0), (π/4, 3), (π/2, 0), (3π/4, −3), (π, 0)."
          },
          {
            title: "All four changes at once",
            problem: "Describe the graph of y = −2 cos(x − π/4) + 1.",
            steps: [
              "Amplitude |−2| = 2; a is negative, so the cosine wave is reflected and starts at a minimum.",
              "b = 1, so the period is 2π.",
              "Phase shift c = π/4 to the right; vertical shift d = 1, so the midline is y = 1.",
              "Maximum = 1 + 2 = 3; minimum = 1 − 2 = −1. At x = π/4: y = −2 cos 0 + 1 = −1, the minimum."
            ],
            answer: "A wave with amplitude 2, period 2π, midline y = 1 and range −1 ≤ y ≤ 3, starting a cycle at its minimum at x = π/4."
          }
        ],
        terms: [
          ["periodic function", "A function whose values repeat at regular intervals."],
          ["period", "The horizontal length of one full cycle; 2π ÷ b for sine and cosine."],
          ["amplitude", "Half the distance between the maximum and minimum values; equals |a|."],
          ["phase shift", "The horizontal slide c of the graph of y = a sin b(x − c) + d."],
          ["midline", "The horizontal line y = d halfway between the maximum and the minimum."]
        ],
        points: [
          "Amplitude = |a|, period = 2π ÷ b, phase shift = c, midline y = d.",
          "Maximum = d + |a| and minimum = d − |a|.",
          "Sine starts on the midline; cosine starts at a maximum.",
          "A negative a reflects the graph.",
          "The period of tan x is π, and it has vertical asymptotes."
        ]
      },
      {
        title: "Inverse Circular Functions and Trigonometric Equations",
        summary: "If you know the sine of an angle, how do you find the angle? Inverse circular functions answer this question. Learn their restricted domains and ranges, how to evaluate them, and how to solve trigonometric equations.",
        sections: [
          {
            heading: "Why restrict the domain?",
            body: [
              "A function has an inverse only if it is one-to-one. Sine is not one-to-one, because many angles have the same sine (sin π/6 = sin 5π/6 = ½). So we keep only one piece of the graph where every output happens once, and invert that piece."
            ],
            list: [
              "y = sin⁻¹ x (also written arcsin x): domain −1 ≤ x ≤ 1, range −π/2 ≤ y ≤ π/2.",
              "y = cos⁻¹ x (arccos x): domain −1 ≤ x ≤ 1, range 0 ≤ y ≤ π.",
              "y = tan⁻¹ x (arctan x): domain all real numbers, range −π/2 < y < π/2.",
              "sin⁻¹ x does not mean 1 ÷ sin x. It means “the angle whose sine is x”."
            ]
          },
          {
            heading: "Evaluating inverse circular functions",
            body: [
              "To find sin⁻¹ x, ask: which angle in [−π/2, π/2] has sine x? For example, sin⁻¹(½) = π/6 and sin⁻¹(−1) = −π/2. For cos⁻¹ the answer must lie in [0, π], so cos⁻¹(−½) = 2π/3, not −π/3 or 4π/3. For tan⁻¹ the answer is in (−π/2, π/2), so tan⁻¹(−1) = −π/4.",
              "The value sin⁻¹ 2 does not exist, because no sine is greater than 1."
            ]
          },
          {
            heading: "Solving trigonometric equations",
            body: [
              "A trigonometric equation is true only for some angles, unlike an identity. To solve one on the interval 0 ≤ x < 2π:"
            ],
            list: [
              "Isolate the trigonometric function, using algebra, factoring or an identity if needed.",
              "Find the reference angle from the special values (π/6, π/4, π/3).",
              "Use the signs in each quadrant (sine is positive in Quadrants I and II, cosine in I and IV, tangent in I and III) to find every solution in [0, 2π).",
              "For all solutions, add multiples of the period: + 2kπ for sine and cosine, + kπ for tangent."
            ]
          }
        ],
        examples: [
          {
            title: "A linear trigonometric equation",
            problem: "Solve 2 sin x − 1 = 0 for 0 ≤ x < 2π.",
            steps: [
              "Isolate: 2 sin x = 1, so sin x = ½.",
              "The reference angle is π/6.",
              "Sine is positive in Quadrants I and II: x = π/6 and x = π − π/6 = 5π/6."
            ],
            answer: "x = π/6 or x = 5π/6."
          },
          {
            title: "A quadratic trigonometric equation",
            problem: "Solve 2cos² x − cos x − 1 = 0 for 0 ≤ x < 2π.",
            steps: [
              "Treat cos x like a variable u: 2u² − u − 1 = (2u + 1)(u − 1) = 0.",
              "So cos x = −½ or cos x = 1.",
              "cos x = −½: reference angle π/3; cosine is negative in Quadrants II and III, so x = 2π/3 and x = 4π/3.",
              "cos x = 1: x = 0.",
              "Check x = 2π/3: 2(¼) − (−½) − 1 = ½ + ½ − 1 = 0. Correct."
            ],
            answer: "x = 0, 2π/3 or 4π/3."
          }
        ],
        terms: [
          ["inverse circular function", "A function such as sin⁻¹ x that gives the angle (or real number) with a given sine, cosine or tangent."],
          ["principal value", "The single value of an inverse circular function that lies in its restricted range."],
          ["one-to-one function", "A function in which no two inputs have the same output."],
          ["trigonometric equation", "An equation with trigonometric functions that is true only for certain values of the variable."],
          ["reference angle", "The acute angle between the terminal side of an angle and the x-axis."]
        ],
        points: [
          "Range of sin⁻¹: [−π/2, π/2]; of cos⁻¹: [0, π]; of tan⁻¹: (−π/2, π/2).",
          "sin⁻¹ x and cos⁻¹ x exist only for −1 ≤ x ≤ 1.",
          "sin⁻¹ x is an angle, not 1 ÷ sin x.",
          "Isolate, find the reference angle, then use quadrant signs.",
          "Check your solutions by substituting them back."
        ]
      }
    ],
    questions: [
      ["What is the period of y = sin 4x?", "π/2", "4π", "π/4", "2π", 0, "Period = 2π ÷ b = 2π ÷ 4 = π/2."],
      ["What is the amplitude of y = −5 cos x?", "5", "−5", "10", "2π", 0, "Amplitude is |a| = |−5| = 5. The negative sign only reflects the graph."],
      ["How is the graph of y = sin(x + π/3) related to y = sin x?", "Shifted π/3 units to the left", "Shifted π/3 units to the right", "Shifted π/3 units up", "Stretched by a factor of π/3", 0, "x + π/3 = x − (−π/3), so c = −π/3, a shift to the left."],
      ["What is the range of y = 2 sin x + 3?", "1 ≤ y ≤ 5", "−2 ≤ y ≤ 2", "3 ≤ y ≤ 5", "−1 ≤ y ≤ 5", 0, "Midline y = 3 and amplitude 2: minimum 3 − 2 = 1 and maximum 3 + 2 = 5."],
      ["What is sin⁻¹(√3/2)?", "π/3", "π/6", "2π/3", "π/4", 1, "In [−π/2, π/2], the angle whose sine is √3/2 is π/3."],
      ["What is cos⁻¹(−½)?", "2π/3", "−π/3", "4π/3", "π/3", 1, "The range of cos⁻¹ is [0, π]; the angle there with cosine −½ is 2π/3."],
      ["Solve 2cos x − √3 = 0 for 0 ≤ x < 2π.", "x = π/6 or 11π/6", "x = π/6 or 5π/6", "x = π/3 or 5π/3", "x = 5π/6 or 7π/6", 1, "cos x = √3/2 has reference angle π/6; cosine is positive in Quadrants I and IV, giving π/6 and 2π − π/6 = 11π/6."],
      ["Why does sin⁻¹ 2 have no value?", "No angle has a sine greater than 1", "Its range is all real numbers", "Sine is one-to-one", "2 is not in radians", 1, "The domain of sin⁻¹ is −1 ≤ x ≤ 1, because sine values are never outside that interval."]
    ],
    spot: [
      ["Amplitude, period, phase shift, or y = a sin b(x − c) + d", 0, "This is graphs of circular functions. Read a, b, c and d from the equation. If the question asks for sin or cos of one special angle, use the Radian Measure and Unit Circle lesson."],
      ["sin⁻¹, cos⁻¹, tan⁻¹, arcsin or arccos", 1, "This is inverse circular functions. Give the one angle in the restricted range."],
      ["“Solve … for 0 ≤ x < 2π”", 1, "This is a trigonometric equation, not an identity: isolate the function and use quadrant signs to find all solutions."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Limits and the Limit Laws",
        summary: "A limit describes the value a function approaches as x gets closer and closer to a number. Learn what limits mean, how one-sided limits work, the limit laws, and how to evaluate limits by substitution, factoring and rationalizing.",
        sections: [
          {
            heading: "The idea of a limit",
            body: [
              "We write lim (x→c) f(x) = L and say “the limit of f(x) as x approaches c is L” if f(x) gets as close as we like to L when x is close enough to c (but not equal to c). The limit is about what happens near c; the value f(c) itself does not matter, and may not even exist.",
              "Example: f(x) = (x² − 9) ÷ (x − 3) is undefined at x = 3, but a table shows f(2.9) = 5.9, f(2.99) = 5.99, f(3.01) = 6.01 and f(3.1) = 6.1. The values approach 6, so the limit is 6."
            ]
          },
          {
            heading: "One-sided limits",
            body: [
              "lim (x→c⁻) f(x) is the left-hand limit (x approaches c from values less than c), and lim (x→c⁺) f(x) is the right-hand limit. The two-sided limit exists and equals L only if both one-sided limits exist and both equal L. If they are different, the limit does not exist (DNE). One-sided limits are especially useful for piecewise functions."
            ]
          },
          {
            heading: "The limit laws",
            body: [
              "If lim f(x) = A and lim g(x) = B as x → c, then:"
            ],
            list: [
              "Constant: lim k = k; and lim x = c.",
              "Sum and difference: lim [f(x) ± g(x)] = A ± B.",
              "Constant multiple: lim k·f(x) = kA.",
              "Product: lim f(x)g(x) = AB. Quotient: lim f(x) ÷ g(x) = A ÷ B, provided B ≠ 0.",
              "Power and root: lim [f(x)]ⁿ = Aⁿ, and lim ⁿ√f(x) = ⁿ√A (with A > 0 when n is even).",
              "Result: for a polynomial p, lim (x→c) p(x) = p(c). The same works for a rational function when the denominator is not zero at c."
            ]
          },
          {
            heading: "When substitution gives 0/0",
            body: [
              "If direct substitution gives 0/0, called an indeterminate form, the limit may still exist. Simplify first: factor and cancel the common factor, or multiply by the conjugate to rationalize a radical. Then substitute again."
            ]
          }
        ],
        examples: [
          {
            title: "Substitution and factoring",
            problem: "Evaluate (a) lim (x→2) (3x² − x + 4) and (b) lim (x→3) (x² − 9) ÷ (x − 3).",
            steps: [
              "(a) A polynomial: substitute. 3(2)² − 2 + 4 = 12 − 2 + 4 = 14.",
              "(b) Substitution gives (9 − 9) ÷ (3 − 3) = 0/0, an indeterminate form.",
              "Factor: (x² − 9) ÷ (x − 3) = (x − 3)(x + 3) ÷ (x − 3) = x + 3, for x ≠ 3.",
              "lim (x→3) (x + 3) = 6."
            ],
            answer: "(a) 14 (b) 6"
          },
          {
            title: "Rationalizing a radical",
            problem: "Evaluate lim (x→0) [√(x + 4) − 2] ÷ x.",
            steps: [
              "Substitution gives (2 − 2) ÷ 0 = 0/0.",
              "Multiply top and bottom by the conjugate √(x + 4) + 2.",
              "The numerator becomes (x + 4) − 4 = x, so the expression is x ÷ [x(√(x + 4) + 2)] = 1 ÷ (√(x + 4) + 2).",
              "Substitute x = 0: 1 ÷ (2 + 2) = 1/4."
            ],
            answer: "1/4"
          }
        ],
        terms: [
          ["limit", "The value a function approaches as x gets closer and closer to a number."],
          ["left-hand limit", "The limit as x approaches c from values less than c, written x → c⁻."],
          ["right-hand limit", "The limit as x approaches c from values greater than c, written x → c⁺."],
          ["indeterminate form", "A result like 0/0 that does not tell the value of the limit by itself."],
          ["conjugate", "The expression with the middle sign changed, such as √(x + 4) + 2 for √(x + 4) − 2."]
        ],
        points: [
          "The limit at c depends on values near c, not on f(c).",
          "A two-sided limit exists only if the left- and right-hand limits are equal.",
          "For polynomials, substitute directly.",
          "0/0 means simplify first: factor, cancel or rationalize.",
          "The quotient law needs a nonzero limit in the denominator."
        ]
      },
      {
        title: "The Derivative and the Basic Differentiation Rules",
        summary: "The derivative measures how fast a function changes at a point, which is the slope of the tangent line there. Learn the limit definition of the derivative and the rules that make differentiation quick: constant, power, sum, product and quotient rules, plus the derivatives of sine, cosine and eˣ.",
        sections: [
          {
            heading: "Slope of a tangent line and the definition",
            body: [
              "The slope of a secant line through (x, f(x)) and (x + h, f(x + h)) is [f(x + h) − f(x)] ÷ h, the average rate of change. As h approaches 0, the second point slides toward the first and the secant becomes the tangent line. Its slope is the derivative:",
              "f′(x) = lim (h→0) [f(x + h) − f(x)] ÷ h.",
              "The derivative is also the instantaneous rate of change: if s(t) is position, s′(t) is velocity. Other notations are dy/dx and d/dx f(x)."
            ]
          },
          {
            heading: "The basic rules",
            body: [
              "Using the definition each time is slow, so we use rules proved from it:"
            ],
            list: [
              "Constant rule: d/dx (k) = 0.",
              "Power rule: d/dx (xⁿ) = nxⁿ⁻¹, for any real n.",
              "Constant multiple rule: d/dx [k·f(x)] = k·f′(x).",
              "Sum and difference rule: differentiate term by term.",
              "Product rule: (fg)′ = f′g + fg′.",
              "Quotient rule: (f ÷ g)′ = (f′g − fg′) ÷ g², where g ≠ 0.",
              "Special functions: d/dx (sin x) = cos x; d/dx (cos x) = −sin x; d/dx (eˣ) = eˣ."
            ]
          },
          {
            heading: "The equation of a tangent line",
            body: [
              "To find the tangent line to y = f(x) at x = a: compute the point (a, f(a)), compute the slope m = f′(a), then use the point-slope form y − f(a) = m(x − a).",
              "Common mistakes: the derivative of a product is not the product of the derivatives, and in the quotient rule the order on top matters (“low d-high minus high d-low, over low squared”)."
            ]
          }
        ],
        examples: [
          {
            title: "Using the definition",
            problem: "Use the limit definition to find the derivative of f(x) = x².",
            steps: [
              "f(x + h) = (x + h)² = x² + 2xh + h².",
              "[f(x + h) − f(x)] ÷ h = (2xh + h²) ÷ h = 2x + h, for h ≠ 0.",
              "f′(x) = lim (h→0) (2x + h) = 2x. This matches the power rule: 2x²⁻¹ = 2x."
            ],
            answer: "f′(x) = 2x"
          },
          {
            title: "Quotient rule and a tangent line",
            problem: "(a) Differentiate y = (2x + 1) ÷ (x − 3). (b) Find the tangent line to f(x) = x³ − 2x at x = 2.",
            steps: [
              "(a) f = 2x + 1, f′ = 2; g = x − 3, g′ = 1.",
              "y′ = [2(x − 3) − (2x + 1)(1)] ÷ (x − 3)² = (2x − 6 − 2x − 1) ÷ (x − 3)² = −7 ÷ (x − 3)².",
              "(b) Point: f(2) = 8 − 4 = 4, so (2, 4).",
              "Slope: f′(x) = 3x² − 2, so f′(2) = 12 − 2 = 10.",
              "Tangent: y − 4 = 10(x − 2), so y = 10x − 16."
            ],
            answer: "(a) y′ = −7 ÷ (x − 3)² (b) y = 10x − 16"
          }
        ],
        terms: [
          ["derivative", "f′(x) = lim (h→0) [f(x + h) − f(x)] ÷ h; the instantaneous rate of change of f."],
          ["tangent line", "The line that touches a curve at a point and has the curve's slope there."],
          ["secant line", "A line through two points of a curve."],
          ["power rule", "d/dx (xⁿ) = nxⁿ⁻¹."],
          ["quotient rule", "(f ÷ g)′ = (f′g − fg′) ÷ g²."],
          ["differentiable", "Having a derivative at a point."]
        ],
        points: [
          "The derivative is the slope of the tangent line and the instantaneous rate of change.",
          "Power rule: bring the exponent down and subtract 1.",
          "The derivative of a constant is 0.",
          "Use the product and quotient rules; do not just multiply or divide derivatives.",
          "Tangent line: y − f(a) = f′(a)(x − a)."
        ]
      }
    ],
    questions: [
      ["Evaluate lim (x→1) (x² + 3x − 2).", "2", "0", "4", "−2", 0, "Substitute: 1 + 3 − 2 = 2."],
      ["Evaluate lim (x→4) (x² − 16) ÷ (x − 4).", "8", "0", "4", "Does not exist", 0, "Factor: (x − 4)(x + 4) ÷ (x − 4) = x + 4, which approaches 8."],
      ["The left-hand limit of f at 2 is 3 and the right-hand limit is 5. What is lim (x→2) f(x)?", "It does not exist", "4", "3", "5", 0, "A two-sided limit exists only when both one-sided limits are equal; 3 ≠ 5."],
      ["Substituting gives 0/0. What should you do?", "Simplify first by factoring or rationalizing, then substitute again", "Conclude the limit is 0", "Conclude the limit does not exist", "Conclude the limit is 1", 0, "0/0 is an indeterminate form; the limit may exist after simplifying."],
      ["What is the derivative of y = 4x³ − 2x + 7?", "12x² − 2", "12x² − 2x", "4x² − 2", "12x³ − 2 + 7", 1, "Power rule term by term: 4·3x² = 12x², the derivative of −2x is −2, and of 7 is 0."],
      ["What is the slope of the tangent line to y = x² at x = 3?", "6", "9", "3", "2", 1, "y′ = 2x, so the slope at x = 3 is 2(3) = 6."],
      ["What is the derivative of y = x ÷ (x + 1)?", "1 ÷ (x + 1)²", "−1 ÷ (x + 1)²", "1", "x ÷ (x + 1)²", 1, "Quotient rule: [1(x + 1) − x(1)] ÷ (x + 1)² = 1 ÷ (x + 1)²."],
      ["What is the derivative of y = x² sin x?", "2x sin x + x² cos x", "2x cos x", "2x sin x − x² cos x", "x² cos x", 1, "Product rule: (x²)′ sin x + x²(sin x)′ = 2x sin x + x² cos x."]
    ],
    spot: [
      ["lim (x→c) with polynomials, 0/0, or left- and right-hand limits", 0, "This is limits and the limit laws. Try substitution first. If the question asks whether f is continuous, or involves sin x ÷ x, use the Continuity and Limits of Transcendental Functions lesson."],
      ["“Find f′(x)” for a power, product or quotient, or the tangent line at a point", 1, "This is the basic differentiation rules. If there is a function inside another, like (3x + 1)⁵, use the chain rule lesson instead."],
      ["lim (h→0) [f(x + h) − f(x)] ÷ h", 1, "This is the definition of the derivative: expand f(x + h), cancel, then let h → 0."]
    ]
  }
});

extendSubject("bizmath", {
  11: {
    lessons: [
      {
        title: "Overtime, Holiday Pay, Night Differential and Employee Benefits",
        summary: "A worker's pay is more than the basic daily rate. Learn how overtime, holiday pay and night shift differential are computed under Philippine labor rules, and how the 13th month pay and other benefits are figured.",
        sections: [
          {
            heading: "From daily rate to hourly rate",
            body: [
              "Most premium pay is computed from the hourly rate. Normal working hours are 8 hours a day, so hourly rate = daily rate ÷ 8. For a worker earning ₱650 a day, the hourly rate is ₱650 ÷ 8 = ₱81.25.",
              "The rates below are the minimum premiums set by the Labor Code of the Philippines and the rules of the Department of Labor and Employment (DOLE) for covered employees. Managerial employees and some other groups are not covered, and a company may give more than the minimum. For actual payroll, always check DOLE's current handbook on statutory benefits."
            ]
          },
          {
            heading: "Overtime and premium pay",
            list: [
              "Overtime on an ordinary working day: hourly rate × 125% for each hour beyond 8 hours.",
              "Work on a rest day or a special non-working day (first 8 hours): daily rate × 130%.",
              "Regular holiday, not worked: the worker still receives 100% of the daily rate (subject to the usual conditions).",
              "Regular holiday, worked (first 8 hours): daily rate × 200%.",
              "Night shift differential: at least 10% of the hourly rate for each hour worked between 10:00 p.m. and 6:00 a.m."
            ]
          },
          {
            heading: "The 13th month pay and other benefits",
            body: [
              "Under Presidential Decree No. 851, rank-and-file employees who worked at least one month in the year receive a 13th month pay, to be paid not later than December 24. It equals the total basic salary earned during the year divided by 12. Overtime, holiday premiums and allowances are not part of the basic salary, so they are not included.",
              "Other benefits include paid leaves, rice or meal allowances, transportation allowances, health insurance and bonuses. Some are taxable and some are not. Under the TRAIN Law, the 13th month pay and other bonuses are tax-exempt up to a combined ₱90,000 a year.",
              "Gross earnings = basic pay + overtime and premiums + taxable allowances. Net earnings = gross earnings − deductions (such as SSS, PhilHealth and Pag-IBIG contributions and withholding tax)."
            ]
          }
        ],
        examples: [
          {
            title: "Overtime, holiday and night work",
            problem: "Jun earns ₱650 a day. Compute (a) his pay for 3 hours of overtime on an ordinary day, (b) his pay for working 8 hours on a regular holiday, (c) his pay for working 8 hours on a special non-working day, and (d) his night differential for 4 hours worked between 10 p.m. and 2 a.m.",
            steps: [
              "Hourly rate = ₱650 ÷ 8 = ₱81.25.",
              "(a) ₱81.25 × 1.25 = ₱101.5625 per overtime hour; × 3 hours = ₱304.6875 ≈ ₱304.69.",
              "(b) ₱650 × 2.00 = ₱1,300.",
              "(c) ₱650 × 1.30 = ₱845.",
              "(d) 10% of ₱81.25 = ₱8.125 per hour; × 4 hours = ₱32.50."
            ],
            answer: "(a) ₱304.69 (b) ₱1,300 (c) ₱845 (d) ₱32.50"
          },
          {
            title: "13th month pay",
            problem: "Liza's basic salary is ₱18,000 a month. (a) What is her 13th month pay if she worked the whole year? (b) What if she started in June and worked 7 months?",
            steps: [
              "(a) Total basic salary = 12 × ₱18,000 = ₱216,000. 13th month pay = ₱216,000 ÷ 12 = ₱18,000.",
              "(b) Total basic salary = 7 × ₱18,000 = ₱126,000. 13th month pay = ₱126,000 ÷ 12 = ₱10,500."
            ],
            answer: "(a) ₱18,000 (b) ₱10,500"
          }
        ],
        terms: [
          ["hourly rate", "The pay for one hour of work; daily rate ÷ 8."],
          ["overtime pay", "Extra pay for work beyond 8 hours a day; at least 125% of the hourly rate on an ordinary day."],
          ["regular holiday", "A national holiday on which a worker who works earns at least 200% of the daily rate."],
          ["night shift differential", "An extra of at least 10% of the hourly rate for each hour worked from 10 p.m. to 6 a.m."],
          ["13th month pay", "One-twelfth of the total basic salary earned in a year, paid by December 24."],
          ["gross earnings", "Total pay before deductions."]
        ],
        points: [
          "Hourly rate = daily rate ÷ 8.",
          "Ordinary-day overtime: × 1.25 per hour.",
          "Special non-working day or rest day worked: × 1.30; regular holiday worked: × 2.00.",
          "Night differential: + 10% of the hourly rate per hour from 10 p.m. to 6 a.m.",
          "13th month pay = total basic salary for the year ÷ 12."
        ]
      },
      {
        title: "Analyzing Business Data: Percent Change, Shares and Averages",
        summary: "Numbers in a sales report only help if you can read what they say. Learn to compute percent change, the share of each item in a total, simple and weighted averages, and to choose the measure that describes business data honestly.",
        sections: [
          {
            heading: "Percent change: growth and decline",
            body: [
              "Business owners compare a figure with an earlier one to see growth. Percent change = (new value − old value) ÷ old value × 100%. A positive result is an increase; a negative result is a decrease. Always divide by the old (earlier) value.",
              "Careful: a 20% decrease followed by a 20% increase does not bring you back to the start. ₱100 down 20% is ₱80, and ₱80 up 20% is only ₱96."
            ]
          },
          {
            heading: "Component percent: the share of a total",
            body: [
              "To see which product or branch matters most, compute each part's share: component percent = part ÷ total × 100%. The shares of all parts add up to 100%. These shares are what a pie chart shows. If a sari-sari store's ₱150,000 monthly sales include ₱45,000 from rice, rice is 30% of sales."
            ]
          },
          {
            heading: "Averages for business data",
            list: [
              "Mean (simple average) = sum ÷ number of values. Average daily sales = total sales ÷ number of days.",
              "Weighted mean = Σ(value × weight) ÷ Σ(weights). Use it when items come in different quantities, for example the average cost per kilo of rice bought at different prices.",
              "Median = the middle value when the data are in order. It is better than the mean when there are a few extreme values (outliers), such as one unusually big sale.",
              "Mode = the most frequent value, useful for the best-selling size or the most common price."
            ]
          },
          {
            heading: "Reading the story in the numbers",
            body: [
              "After computing, explain the result in words: what rose, what fell, by how much, and a possible reason (a fiesta, the rainy season, a new competitor). Compare like with like, such as this December with last December, to avoid being fooled by seasonal patterns. Spreadsheet programs can do these computations quickly once you know the formulas."
            ]
          }
        ],
        examples: [
          {
            title: "Month-to-month change",
            problem: "A carinderia's sales were ₱48,000 in January, ₱54,000 in February and ₱45,900 in March. Find the percent change from January to February and from February to March.",
            steps: [
              "January to February: (54,000 − 48,000) ÷ 48,000 = 6,000 ÷ 48,000 = 0.125 = +12.5%.",
              "February to March: (45,900 − 54,000) ÷ 54,000 = −8,100 ÷ 54,000 = −0.15 = −15%.",
              "Interpretation: sales grew in February, then dropped below January's level in March."
            ],
            answer: "+12.5% from January to February; −15% from February to March."
          },
          {
            title: "Weighted mean and the median",
            problem: "(a) A store buys 30 kg of rice at ₱50 per kg and 20 kg at ₱60 per kg. What is the average cost per kg? (b) Daily sales for five days were ₱1,200, ₱1,300, ₱1,250, ₱1,400 and ₱6,000 (a fiesta day). Find the mean and the median. Which describes a typical day better?",
            steps: [
              "(a) Total cost = 30 × 50 + 20 × 60 = 1,500 + 1,200 = ₱2,700. Total weight = 50 kg. Weighted mean = 2,700 ÷ 50 = ₱54 per kg.",
              "(The simple average of ₱50 and ₱60, which is ₱55, would be wrong because the quantities differ.)",
              "(b) Mean = (1,200 + 1,300 + 1,250 + 1,400 + 6,000) ÷ 5 = 11,150 ÷ 5 = ₱2,230.",
              "In order: 1,200, 1,250, 1,300, 1,400, 6,000. The median is ₱1,300."
            ],
            answer: "(a) ₱54 per kg. (b) Mean ₱2,230, median ₱1,300; the median describes a typical day better because the fiesta sale is an outlier."
          }
        ],
        terms: [
          ["percent change", "(new − old) ÷ old × 100%; shows growth or decline."],
          ["component percent", "A part divided by the total, times 100%; the share of each part."],
          ["weighted mean", "An average in which each value is multiplied by its weight, such as quantity."],
          ["median", "The middle value of ordered data; not affected much by outliers."],
          ["outlier", "A value far from the rest of the data."]
        ],
        points: [
          "Percent change always divides by the old value.",
          "Component percents of all parts add up to 100%.",
          "Use the weighted mean when quantities differ.",
          "Use the median when there are outliers.",
          "Always explain what the numbers mean for the business."
        ]
      }
    ],
    questions: [
      ["A worker earns ₱600 a day. What is the pay for one overtime hour on an ordinary working day?", "₱93.75", "₱75.00", "₱150.00", "₱97.50", 0, "Hourly rate = ₱600 ÷ 8 = ₱75; overtime = ₱75 × 1.25 = ₱93.75."],
      ["A worker with a daily rate of ₱700 works 8 hours on a regular holiday. What is the pay for that day?", "₱1,400", "₱910", "₱700", "₱875", 0, "Work on a regular holiday is paid at 200% of the daily rate: ₱700 × 2 = ₱1,400."],
      ["An employee's basic salary is ₱15,000 a month and she worked 8 months this year. What is her 13th month pay?", "₱10,000", "₱15,000", "₱8,000", "₱12,500", 0, "Total basic salary = 8 × ₱15,000 = ₱120,000; ₱120,000 ÷ 12 = ₱10,000."],
      ["A worker's hourly rate is ₱80. What night shift differential does he earn for 2 hours worked between 10 p.m. and midnight?", "₱16", "₱8", "₱20", "₱160", 0, "10% of ₱80 = ₱8 per hour; 2 hours × ₱8 = ₱16."],
      ["Sales rose from ₱80,000 to ₱92,000. What is the percent change?", "+15%", "+12%", "+13%", "+18%", 1, "(92,000 − 80,000) ÷ 80,000 = 12,000 ÷ 80,000 = 0.15 = 15% increase."],
      ["Rice sales are ₱45,000 out of total sales of ₱150,000. What is the component percent of rice?", "30%", "45%", "33%", "15%", 1, "₱45,000 ÷ ₱150,000 = 0.30 = 30%."],
      ["A store bought 10 items at ₱20 and 30 items at ₱24. What is the average cost per item?", "₱23", "₱22", "₱24", "₱21", 1, "Weighted mean = (10 × 20 + 30 × 24) ÷ 40 = (200 + 720) ÷ 40 = ₱23."],
      ["Daily sales include one very large sale far above the rest. Which measure best shows a typical day?", "Median", "Mean", "Range", "Total", 1, "The median is not pulled up by an outlier, while the mean is."]
    ],
    spot: [
      ["Overtime hours, regular holiday, special non-working day, night shift or 13th month pay", 0, "This is premium pay and benefits. Get the hourly rate (daily ÷ 8) first. For straight salary, commissions or basic deductions, use the Salaries, Wages and Commissions lesson."],
      ["“Percent change”, “share of total sales”, average cost of items bought at different prices", 1, "This is analyzing business data: compute the figures and explain them. If the task is to draw a table or graph, use the lesson on presenting business data."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Financial Statement Analysis: Horizontal, Vertical and Ratio Analysis",
        summary: "Financial statements show a business's sales, costs, assets and debts, but you need analysis to judge whether it is healthy. Learn horizontal analysis, vertical analysis and the key financial ratios for liquidity, solvency and profitability.",
        sections: [
          {
            heading: "The statements we analyze",
            body: [
              "The statement of financial position (balance sheet) lists assets, liabilities and owner's equity at one date: Assets = Liabilities + Equity. The statement of comprehensive income (income statement) shows sales, expenses and net income for a period. Analysis turns these numbers into percents and ratios that can be compared across years and with other firms."
            ]
          },
          {
            heading: "Horizontal and vertical analysis",
            list: [
              "Horizontal analysis compares the same item across periods: percent change = (current year − base year) ÷ base year × 100%. It shows trends, such as sales growing 15% while expenses grow 25%.",
              "Vertical analysis expresses every item as a percent of a base in the same year: on the income statement the base is net sales; on the balance sheet it is total assets. The result is a common-size statement, which makes firms of different sizes comparable."
            ]
          },
          {
            heading: "Ratio analysis",
            body: [
              "A ratio compares one item with another, sometimes from two different statements."
            ],
            list: [
              "Liquidity (can it pay short-term debts?): current ratio = current assets ÷ current liabilities; quick (acid-test) ratio = (current assets − inventory) ÷ current liabilities.",
              "Solvency (how much is financed by debt?): debt ratio = total liabilities ÷ total assets; debt-to-equity ratio = total liabilities ÷ total equity.",
              "Profitability: gross profit margin = gross profit ÷ net sales; net profit margin = net income ÷ net sales; return on assets (ROA) = net income ÷ total assets; return on equity (ROE) = net income ÷ total equity."
            ]
          },
          {
            heading: "Interpreting the results",
            body: [
              "A ratio means little alone. Compare it with the firm's past years, with similar businesses, or with a target. A current ratio of 2 means ₱2 of current assets for every ₱1 of current liabilities. A ratio that is too low signals risk, but one that is very high may mean cash or inventory is sitting idle. Higher profit margins, ROA and ROE are generally better; a higher debt ratio means more risk for lenders."
            ]
          }
        ],
        examples: [
          {
            title: "Horizontal and vertical analysis",
            problem: "A trading company's net sales were ₱800,000 in 2024 and ₱920,000 in 2025. In 2025, cost of goods sold was ₱552,000 and net income was ₱92,000. Find the growth in sales, and the 2025 cost of goods sold, gross profit and net income as percents of sales.",
            steps: [
              "Horizontal: (920,000 − 800,000) ÷ 800,000 = 120,000 ÷ 800,000 = 0.15 = 15% growth.",
              "Vertical: cost of goods sold = 552,000 ÷ 920,000 = 60% of sales.",
              "Gross profit = 920,000 − 552,000 = ₱368,000, which is 368,000 ÷ 920,000 = 40% (the gross profit margin).",
              "Net income = 92,000 ÷ 920,000 = 10% (the net profit margin)."
            ],
            answer: "Sales grew 15%. Cost of goods sold is 60%, gross profit 40% and net income 10% of sales."
          },
          {
            title: "Key ratios",
            problem: "The same company has current assets of ₱240,000 (including ₱90,000 inventory), current liabilities of ₱120,000, total assets of ₱600,000 and total liabilities of ₱240,000. Using net income of ₱92,000, compute the current ratio, quick ratio, debt ratio, ROA and ROE.",
            steps: [
              "Current ratio = 240,000 ÷ 120,000 = 2.0.",
              "Quick ratio = (240,000 − 90,000) ÷ 120,000 = 150,000 ÷ 120,000 = 1.25.",
              "Debt ratio = 240,000 ÷ 600,000 = 0.40 = 40%.",
              "Equity = 600,000 − 240,000 = ₱360,000.",
              "ROA = 92,000 ÷ 600,000 ≈ 15.33%; ROE = 92,000 ÷ 360,000 ≈ 25.56%."
            ],
            answer: "Current 2.0, quick 1.25, debt ratio 40%, ROA ≈ 15.33%, ROE ≈ 25.56%."
          }
        ],
        terms: [
          ["horizontal analysis", "Comparing the same item across years using percent change."],
          ["vertical analysis", "Showing each item as a percent of net sales or total assets in the same year."],
          ["common-size statement", "A financial statement in which every item is a percent of one base amount."],
          ["current ratio", "Current assets ÷ current liabilities; a measure of liquidity."],
          ["debt ratio", "Total liabilities ÷ total assets; a measure of solvency."],
          ["return on equity", "Net income ÷ total equity; how much profit the owners' money earned."]
        ],
        points: [
          "Horizontal analysis looks across years; vertical analysis looks within one year.",
          "Liquidity ratios: current and quick ratios.",
          "Solvency ratios: debt and debt-to-equity ratios.",
          "Profitability ratios: margins, ROA and ROE.",
          "Always compare a ratio with past years or similar firms."
        ]
      },
      {
        title: "Capital Budgeting: Payback Period and Net Present Value",
        summary: "Should a business buy a new machine, open a branch or buy a delivery van? Capital budgeting is the process of deciding on long-term investments. Learn the payback period, net present value and profitability index, and how to decide with them.",
        sections: [
          {
            heading: "What capital budgeting is",
            body: [
              "A capital investment costs a large amount now and brings cash inflows over several years, for example a bakery buying a ₱300,000 oven. Because the money is tied up for a long time, the firm must estimate the cash the project will bring in each year and judge whether it is worth the cost.",
              "This lesson uses the time value of money: a peso received in the future is worth less than a peso today. The required rate of return (also called the discount rate or cost of capital) is the minimum return the business wants."
            ]
          },
          {
            heading: "Payback period",
            body: [
              "The payback period is the time needed for the cash inflows to recover the initial cost. With equal yearly inflows, payback = initial investment ÷ annual cash inflow. With unequal inflows, add the inflows year by year (cumulative) until the cost is recovered, then compute the fraction of the last year needed.",
              "A shorter payback is less risky. But payback ignores the time value of money and ignores all cash received after the payback date."
            ]
          },
          {
            heading: "Net present value and the profitability index",
            body: [
              "Net present value (NPV) = present value of all future cash inflows − initial investment. Each inflow is discounted using PV = CF ÷ (1 + r)ᵗ, where r is the required rate and t is the year. For equal yearly inflows, PV = CF × [1 − (1 + r)⁻ⁿ] ÷ r."
            ],
            list: [
              "NPV > 0: the project earns more than the required rate. Accept.",
              "NPV = 0: it earns exactly the required rate.",
              "NPV < 0: it earns less than the required rate. Reject.",
              "Profitability index (PI) = PV of inflows ÷ initial investment. PI > 1 means the same thing as NPV > 0; PI helps rank projects when money is limited."
            ]
          }
        ],
        examples: [
          {
            title: "Equal cash inflows",
            problem: "A printing shop can buy a machine for ₱300,000. It will bring in ₱90,000 a year for 5 years. The required rate of return is 10%. Find the payback period, the NPV and the PI. Should the shop buy it?",
            steps: [
              "Payback = 300,000 ÷ 90,000 ≈ 3.33 years (about 3 years and 4 months).",
              "PV of inflows = 90,000 × [1 − (1.10)⁻⁵] ÷ 0.10 = 90,000 × 3.790787 ≈ ₱341,170.81.",
              "NPV = 341,170.81 − 300,000 = ₱41,170.81.",
              "PI = 341,170.81 ÷ 300,000 ≈ 1.14."
            ],
            answer: "Payback ≈ 3.33 years, NPV ≈ ₱41,170.81 and PI ≈ 1.14. The NPV is positive, so the machine is a good investment."
          },
          {
            title: "Unequal cash inflows",
            problem: "A delivery van costs ₱200,000 and is expected to bring in ₱50,000, ₱70,000, ₱100,000 and ₱60,000 in Years 1 to 4. What is its payback period?",
            steps: [
              "Cumulative inflows: Year 1 = ₱50,000; Year 2 = ₱120,000; Year 3 = ₱220,000.",
              "The cost is recovered during Year 3. After Year 2, ₱200,000 − ₱120,000 = ₱80,000 is still needed.",
              "Fraction of Year 3 = 80,000 ÷ 100,000 = 0.8.",
              "Payback = 2 + 0.8 = 2.8 years."
            ],
            answer: "The payback period is 2.8 years."
          }
        ],
        terms: [
          ["capital budgeting", "The process of evaluating and choosing long-term investments."],
          ["payback period", "The time needed for cash inflows to recover the initial investment."],
          ["net present value", "The present value of future cash inflows minus the initial investment."],
          ["required rate of return", "The minimum return a business expects from an investment; used to discount cash flows."],
          ["profitability index", "PV of inflows ÷ initial investment; above 1 means accept."]
        ],
        points: [
          "Equal inflows: payback = cost ÷ annual inflow.",
          "Payback ignores the time value of money and later cash flows.",
          "NPV = PV of inflows − cost; accept if NPV > 0.",
          "PI > 1 is the same signal as NPV > 0.",
          "Estimates of future cash flows carry risk, so check them carefully."
        ]
      }
    ],
    questions: [
      ["A firm has current assets of ₱150,000 and current liabilities of ₱100,000. What is its current ratio?", "1.5", "0.67", "2.5", "50", 0, "Current ratio = ₱150,000 ÷ ₱100,000 = 1.5."],
      ["Net income is ₱50,000 and net sales are ₱400,000. What is the net profit margin?", "12.5%", "8%", "25%", "80%", 0, "₱50,000 ÷ ₱400,000 = 0.125 = 12.5%."],
      ["Utilities expense rose from ₱60,000 in 2024 to ₱75,000 in 2025. What does horizontal analysis show?", "A 25% increase", "A 20% increase", "A 15% increase", "A 125% increase", 0, "(75,000 − 60,000) ÷ 60,000 = 15,000 ÷ 60,000 = 0.25 = 25%."],
      ["In vertical analysis of an income statement, what is each item divided by?", "Net sales", "Total assets", "Last year's figure", "Net income", 0, "On the income statement the base of a common-size statement is net sales; on the balance sheet it is total assets."],
      ["A ₱120,000 project brings in ₱40,000 a year. What is its payback period?", "3 years", "4 years", "2 years", "0.33 years", 1, "Payback = ₱120,000 ÷ ₱40,000 = 3 years."],
      ["A project costs ₱100,000 and returns ₱121,000 at the end of Year 2. At a 10% required rate, what is its NPV?", "₱0", "₱21,000", "₱10,000", "₱11,000", 1, "PV = 121,000 ÷ (1.10)² = 121,000 ÷ 1.21 = ₱100,000, so NPV = 100,000 − 100,000 = ₱0."],
      ["A project has a negative NPV. What should the business do?", "Reject it, because it earns less than the required rate", "Accept it, because it has a payback period", "Accept it if the PI is below 1", "Ignore NPV and use only payback", 1, "Negative NPV means the project's return is below the required rate, so it should be rejected."],
      ["What is a main weakness of the payback period method?", "It ignores the time value of money and cash after payback", "It is hard to compute", "It always gives a negative answer", "It uses the profitability index", 1, "Payback only counts how fast the cost is recovered, without discounting and without later cash flows."]
    ],
    spot: [
      ["Current ratio, debt ratio, ROA, ROE, or “percent of sales”", 0, "This is financial statement analysis: divide the right items. For budgeting or working capital decisions, use the Financial Management lesson."],
      ["Comparing the same item in 2024 and 2025", 0, "This is horizontal analysis: (current − base) ÷ base."],
      ["Payback, NPV, or “should the business buy the machine?”", 1, "This is capital budgeting: discount the future inflows. If the question only asks for the PV of one amount or an annuity, the Time Value of Money lesson is enough."]
    ]
  }
});
