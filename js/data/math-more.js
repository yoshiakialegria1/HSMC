/* More Mathematics lessons: two extra lessons per grade, added to the "math" subject. */
extendSubject("math", {
  7: {
    lessons: [
      {
        title: "Angles and Polygons",
        summary: "Learn the kinds of angles, the special pairs they form, and how to find the angle measures of any polygon. These ideas are the starting point of all geometry, from floor tiles to roof trusses.",
        sections: [
          {
            heading: "Kinds of angles",
            body: [
              "An angle is formed by two rays that share a common endpoint called the vertex. We measure an angle in degrees (°) using a protractor. A full turn is 360°.",
              "Angles are named according to their size:"
            ],
            list: [
              "Acute angle: more than 0° but less than 90° (the tip of a slice of pizza).",
              "Right angle: exactly 90° (the corner of a notebook).",
              "Obtuse angle: more than 90° but less than 180° (an open folding fan).",
              "Straight angle: exactly 180° (a straight line)."
            ]
          },
          {
            heading: "Special pairs of angles",
            body: [
              "Some pairs of angles have a fixed relationship. If you know one angle, you can find the other without measuring."
            ],
            list: [
              "Complementary angles: two angles whose measures add up to 90°. Example: 30° and 60°.",
              "Supplementary angles: two angles whose measures add up to 180°. Example: 110° and 70°.",
              "Adjacent angles: two angles that share a vertex and one side, and do not overlap.",
              "Linear pair: two adjacent angles that form a straight line, so they are supplementary.",
              "Vertical angles: the opposite angles formed when two lines cross. Vertical angles are always equal."
            ]
          },
          {
            heading: "Polygons",
            body: [
              "A polygon is a closed flat figure made of straight sides. It is named by its number of sides: triangle (3), quadrilateral (4), pentagon (5), hexagon (6), heptagon (7), octagon (8), nonagon (9) and decagon (10).",
              "A regular polygon has all sides equal and all angles equal. A square is a regular quadrilateral; a stop sign is a regular octagon."
            ]
          },
          {
            heading: "Angle sums of a polygon",
            body: [
              "The angles of a triangle add up to 180°. Any polygon with n sides can be cut into n − 2 triangles by drawing diagonals from one vertex, which gives the formulas below.",
              "An exterior angle is formed when one side of the polygon is extended. An interior angle and its exterior angle form a linear pair, so they add up to 180°."
            ],
            list: [
              "Sum of the interior angles = (n − 2) × 180°.",
              "Each interior angle of a regular polygon = (n − 2) × 180° ÷ n.",
              "Sum of the exterior angles (one at each vertex) = 360°, for any convex polygon.",
              "Each exterior angle of a regular polygon = 360° ÷ n."
            ]
          }
        ],
        examples: [
          {
            title: "Finding supplementary angles",
            problem: "Two angles are supplementary. The larger angle is 30° more than twice the smaller angle. Find both angles.",
            steps: [
              "Let x be the smaller angle. Then the larger angle is 2x + 30.",
              "Supplementary angles add up to 180°, so x + (2x + 30) = 180.",
              "Combine like terms: 3x + 30 = 180.",
              "Subtract 30 from both sides: 3x = 150. Divide by 3: x = 50.",
              "The larger angle is 2(50) + 30 = 130.",
              "Check: 50° + 130° = 180°. Correct."
            ],
            answer: "The angles measure 50° and 130°."
          },
          {
            title: "Angles of a regular octagon",
            problem: "Find the sum of the interior angles of a regular octagon, the measure of each interior angle, and the measure of each exterior angle.",
            steps: [
              "An octagon has n = 8 sides.",
              "Sum of interior angles = (n − 2) × 180° = (8 − 2) × 180° = 6 × 180° = 1,080°.",
              "The octagon is regular, so all 8 angles are equal: 1,080° ÷ 8 = 135°.",
              "Each exterior angle = 360° ÷ 8 = 45°.",
              "Check: an interior angle and its exterior angle should add up to 180°. 135° + 45° = 180°. Correct."
            ],
            answer: "Sum of interior angles = 1,080°; each interior angle = 135°; each exterior angle = 45°."
          }
        ],
        terms: [
          ["vertex", "The common endpoint where the two sides of an angle meet; also a corner of a polygon."],
          ["complementary angles", "Two angles whose measures add up to 90°."],
          ["supplementary angles", "Two angles whose measures add up to 180°."],
          ["vertical angles", "The opposite angles formed by two crossing lines; they are equal in measure."],
          ["polygon", "A closed flat figure with straight sides."],
          ["regular polygon", "A polygon whose sides are all equal and whose angles are all equal."]
        ],
        points: [
          "Complementary angles total 90°; supplementary angles total 180°.",
          "Vertical angles are always equal.",
          "The interior angles of a polygon with n sides add up to (n − 2) × 180°.",
          "The exterior angles of any convex polygon add up to 360°.",
          "In a regular polygon, divide the sum by n to get each angle."
        ]
      },
      {
        title: "Mean, Median, Mode and Range",
        summary: "Learn how to describe a whole set of data using a few numbers: the mean, the median, the mode and the range. These measures help you understand scores, prices, allowances and other everyday data.",
        sections: [
          {
            heading: "Data and why we summarize it",
            body: [
              "Data are facts or numbers collected about something, such as the quiz scores of a class or the daily sales of a sari-sari store. A long list of numbers is hard to understand, so we look for one number that describes the center of the data. These numbers are called measures of central tendency: the mean, the median and the mode.",
              "We also want to know how spread out the data are. The simplest measure of spread is the range."
            ]
          },
          {
            heading: "The mean",
            body: [
              "The mean is what most people call the average. Add all the values, then divide the sum by the number of values.",
              "Mean = sum of all values ÷ number of values.",
              "Turning the formula around is also useful: sum of all values = mean × number of values. For example, if 4 quizzes have a mean of 20, the total of the 4 scores must be 20 × 4 = 80."
            ]
          },
          {
            heading: "The median, the mode and the range",
            body: [
              "The median is the middle value when the data are arranged from lowest to highest. The mode is the value that appears most often. The range tells how far apart the lowest and highest values are."
            ],
            list: [
              "Median, odd number of values: it is the single middle value.",
              "Median, even number of values: it is the mean of the two middle values.",
              "Mode: a set of data can have one mode, more than one mode, or no mode at all (when no value repeats).",
              "Range = highest value − lowest value."
            ]
          },
          {
            heading: "Which measure should you use?",
            body: [
              "An outlier is a value that is much larger or much smaller than the rest. One outlier can pull the mean far away from most of the data, but it hardly changes the median. When data have an outlier, the median usually describes a typical value better than the mean.",
              "The mode is useful for data that are not numbers, such as the most popular merienda or the most common shoe size sold in a store."
            ]
          }
        ],
        examples: [
          {
            title: "Daily baon of seven students",
            problem: "Seven students bring these amounts of baon (in pesos): 50, 40, 60, 50, 80, 50, 90. Find the mean, median, mode and range.",
            steps: [
              "Mean: add the values. 50 + 40 + 60 + 50 + 80 + 50 + 90 = 420.",
              "Divide by the number of values: 420 ÷ 7 = 60. The mean is ₱60.",
              "Median: arrange from lowest to highest: 40, 50, 50, 50, 60, 80, 90.",
              "There are 7 values, so the middle one is the 4th value, which is 50. The median is ₱50.",
              "Mode: 50 appears three times, more than any other value. The mode is ₱50.",
              "Range: highest − lowest = 90 − 40 = 50."
            ],
            answer: "Mean = ₱60, median = ₱50, mode = ₱50, range = ₱50."
          },
          {
            title: "Data with an outlier",
            problem: "A sari-sari store counted its customers for 8 days: 12, 15, 10, 14, 18, 11, 15, 49. (The 49 was on the day of the barangay fiesta.) Find the mean and the median. Which one describes a typical day better?",
            steps: [
              "Mean: 12 + 15 + 10 + 14 + 18 + 11 + 15 + 49 = 144. Then 144 ÷ 8 = 18.",
              "Median: arrange in order: 10, 11, 12, 14, 15, 15, 18, 49.",
              "There are 8 values (an even number), so take the two middle values, the 4th and 5th: 14 and 15.",
              "Median = (14 + 15) ÷ 2 = 14.5.",
              "Compare: the mean, 18, is as large as or larger than seven of the eight values because the outlier 49 pulled it up. The median, 14.5, sits in the middle of the ordinary days."
            ],
            answer: "Mean = 18 customers; median = 14.5 customers. The median describes a typical day better because of the outlier 49."
          }
        ],
        terms: [
          ["data", "Facts or numbers collected about something."],
          ["mean", "The sum of all the values divided by the number of values; the average."],
          ["median", "The middle value when the data are arranged in order."],
          ["mode", "The value that appears most often in the data."],
          ["range", "The highest value minus the lowest value."],
          ["outlier", "A value that is much larger or much smaller than the rest of the data."]
        ],
        points: [
          "Mean = sum of the values ÷ number of values.",
          "Always arrange the data in order before finding the median.",
          "With an even number of values, the median is the mean of the two middle values.",
          "A set of data may have one mode, several modes or no mode.",
          "An outlier affects the mean much more than the median."
        ]
      }
    ],
    questions: [
      ["What is the complement of an angle that measures 37°?", "53°", "143°", "63°", "43°", 0, "Complementary angles add up to 90°, so the complement is 90° − 37° = 53°."],
      ["What is the sum of the interior angles of a hexagon?", "720°", "540°", "900°", "1,080°", 0, "A hexagon has 6 sides, so the sum is (6 − 2) × 180° = 4 × 180° = 720°."],
      ["Each exterior angle of a regular polygon measures 40°. How many sides does the polygon have?", "9", "8", "10", "12", 0, "Each exterior angle of a regular polygon is 360° ÷ n, so n = 360° ÷ 40° = 9."],
      ["Two vertical angles measure (3x + 10)° and 70°. What is the value of x?", "20", "24", "30", "60", 0, "Vertical angles are equal, so 3x + 10 = 70, which gives 3x = 60 and x = 20."],
      ["What is the mean of 8, 10, 12, 14 and 16?", "12", "10", "14", "60", 1, "The sum is 60 and there are 5 values, so the mean is 60 ÷ 5 = 12."],
      ["What is the median of 3, 9, 4, 7, 10 and 5?", "6", "5", "7", "6.5", 1, "In order the data are 3, 4, 5, 7, 9, 10. The two middle values are 5 and 7, and their mean is 6."],
      ["What is the mode of 4, 6, 6, 7, 9, 9, 9 and 10?", "9", "6", "8", "7.5", 1, "The mode is the value that appears most often. The value 9 appears three times, more than any other value."],
      ["Four quizzes have a mean score of 20. Three of the scores are 18, 22 and 25. What is the fourth score?", "15", "20", "17", "21", 1, "The total must be 20 × 4 = 80. The three known scores add up to 65, so the fourth score is 80 − 65 = 15."]
    ]
  },

  8: {
    lessons: [
      {
        title: "Rational Algebraic Expressions",
        summary: "A rational algebraic expression is a fraction whose numerator and denominator are polynomials. Learn how to find the values that are not allowed, and how to simplify, multiply, divide, add and subtract these expressions.",
        sections: [
          {
            heading: "What is a rational algebraic expression?",
            body: [
              "A rational number is a fraction of two integers, like 3/4. In the same way, a rational algebraic expression is a fraction of two polynomials, like (x + 4)/(x − 7) or 5/(2x). The polynomial on top is the numerator; the one below is the denominator.",
              "Division by zero is not defined. So any value of the variable that makes the denominator equal to zero is not allowed. It is called an excluded value. To find it, set the denominator equal to zero and solve. For (x + 4)/(x − 7), solving x − 7 = 0 gives x = 7, so x cannot be 7."
            ]
          },
          {
            heading: "Simplifying",
            body: [
              "A rational expression is in simplest form when the numerator and the denominator have no common factor other than 1. It works just like reducing 6/8 to 3/4.",
              "Important: you may cancel only common FACTORS (things being multiplied), never common TERMS (things being added or subtracted). In (x + 3)/(x + 5), you cannot cancel the x, because x is a term, not a factor."
            ],
            list: [
              "Step 1: Factor the numerator and the denominator completely.",
              "Step 2: Cancel the factors that appear in both.",
              "Step 3: Write what is left."
            ]
          },
          {
            heading: "Multiplying and dividing",
            body: [
              "To multiply, multiply the numerators together and the denominators together, then simplify. Example: (2x/5) × (15/(4x²)) = 30x/(20x²) = 3/(2x).",
              "To divide, multiply by the reciprocal of the divisor (flip the second fraction). Example: (x/3) ÷ (x²/6) = (x/3) × (6/x²) = 6x/(3x²) = 2/x."
            ]
          },
          {
            heading: "Adding and subtracting",
            body: [
              "If the denominators are the same, add or subtract the numerators and keep the denominator: 2/x + 5/x = 7/x.",
              "If the denominators are different, first find the least common denominator (LCD), the simplest expression that every denominator divides into. Rewrite each fraction with the LCD, then combine the numerators. Example: 1/x + 2/(3x). The LCD is 3x, so 1/x becomes 3/(3x), and 3/(3x) + 2/(3x) = 5/(3x)."
            ]
          }
        ],
        examples: [
          {
            title: "Simplifying by factoring",
            problem: "Simplify (x² − 9)/(x² + 5x + 6) and state the excluded values.",
            steps: [
              "Factor the numerator. It is a difference of two squares: x² − 9 = (x − 3)(x + 3).",
              "Factor the denominator. Find two numbers with product 6 and sum 5: these are 2 and 3. So x² + 5x + 6 = (x + 2)(x + 3).",
              "Excluded values come from the original denominator: (x + 2)(x + 3) = 0 gives x = −2 or x = −3.",
              "Write the fraction in factored form: (x − 3)(x + 3) / [(x + 2)(x + 3)].",
              "Cancel the common factor (x + 3).",
              "Check with x = 1: the original gives (1 − 9)/(1 + 5 + 6) = −8/12 = −2/3; the answer gives (1 − 3)/(1 + 2) = −2/3. They match."
            ],
            answer: "(x − 3)/(x + 2), where x ≠ −2 and x ≠ −3."
          },
          {
            title: "Adding with different denominators",
            problem: "Add: 3/x + 2/(x + 1).",
            steps: [
              "The denominators x and x + 1 have no common factor, so the LCD is their product: x(x + 1).",
              "Rewrite the first fraction: multiply its top and bottom by (x + 1). 3/x = 3(x + 1)/[x(x + 1)].",
              "Rewrite the second fraction: multiply its top and bottom by x. 2/(x + 1) = 2x/[x(x + 1)].",
              "Add the numerators: 3(x + 1) + 2x = 3x + 3 + 2x = 5x + 3.",
              "Keep the LCD as the denominator. The numerator 5x + 3 cannot be factored, so nothing cancels.",
              "Check with x = 1: 3/1 + 2/2 = 4, and (5 + 3)/(1 × 2) = 8/2 = 4. They match."
            ],
            answer: "(5x + 3)/[x(x + 1)], where x ≠ 0 and x ≠ −1."
          }
        ],
        terms: [
          ["rational algebraic expression", "A fraction whose numerator and denominator are polynomials, with a denominator that is not zero."],
          ["excluded value", "A value of the variable that makes the denominator zero, so it is not allowed."],
          ["simplest form", "The form in which the numerator and denominator have no common factor other than 1."],
          ["reciprocal", "The fraction turned upside down; the reciprocal of a/b is b/a."],
          ["least common denominator (LCD)", "The simplest expression that all the denominators divide into exactly."]
        ],
        points: [
          "The denominator of a rational expression can never be zero.",
          "Factor first, then cancel common factors, never common terms.",
          "To divide, multiply by the reciprocal of the second fraction.",
          "To add or subtract, rewrite the fractions with the LCD, then combine the numerators.",
          "Check your answer by substituting an allowed number into both the original and the result."
        ]
      },
      {
        title: "Linear Inequalities in Two Variables",
        summary: "An inequality compares two quantities that may not be equal. Learn how to test solutions of a linear inequality in two variables, how to graph it, and how to use it for budget problems.",
        sections: [
          {
            heading: "Inequality symbols and a quick review",
            body: [
              "An equation says two things are equal. An inequality says one is larger or smaller than the other. The four symbols are: < (less than), > (greater than), ≤ (less than or equal to, also read as ‘at most’) and ≥ (greater than or equal to, also read as ‘at least’).",
              "A linear inequality in one variable, such as 2x + 1 < 9, is solved like an equation: 2x < 8, so x < 4. There is one special rule: when you multiply or divide both sides by a NEGATIVE number, you must reverse the inequality symbol. Example: −3x > 12. Dividing both sides by −3 gives x < −4."
            ]
          },
          {
            heading: "Inequalities in two variables",
            body: [
              "A linear inequality in two variables looks like a linear equation with the equals sign replaced by an inequality symbol, for example 2x + y > 6 or y ≤ 3x − 2.",
              "A solution is an ordered pair (x, y) that makes the inequality true. To test an ordered pair, substitute its x and y values and see whether the statement is true. A linear inequality in two variables has infinitely many solutions, so we show them all with a graph."
            ]
          },
          {
            heading: "Graphing a linear inequality",
            body: [
              "The graph of a linear inequality is a half-plane: all the points on one side of a line."
            ],
            list: [
              "Step 1: Replace the inequality symbol with = and graph that line. It is called the boundary line.",
              "Step 2: Draw the boundary as a solid line for ≤ or ≥ (points on the line are solutions). Draw it as a broken (dashed) line for < or > (points on the line are not solutions).",
              "Step 3: Choose a test point that is not on the line. The origin (0, 0) is the easiest when the line does not pass through it.",
              "Step 4: If the test point makes the inequality true, shade the side that contains it. If it makes the inequality false, shade the other side."
            ]
          },
          {
            heading: "Writing inequalities from real situations",
            body: [
              "Look for key phrases. ‘At most’, ‘not more than’ and ‘a budget of’ mean ≤. ‘At least’ and ‘not less than’ mean ≥. ‘More than’ means > and ‘less than’ means <.",
              "For example, if notebooks cost ₱25 each and pens cost ₱10 each, and you can spend at most ₱200, then 25x + 10y ≤ 200, where x is the number of notebooks and y is the number of pens."
            ]
          }
        ],
        examples: [
          {
            title: "Testing ordered pairs",
            problem: "Which of the ordered pairs (2, 3) and (1, 4) are solutions of 2x + y > 6?",
            steps: [
              "Test (2, 3): substitute x = 2 and y = 3. 2(2) + 3 = 4 + 3 = 7.",
              "Is 7 > 6? Yes. So (2, 3) is a solution.",
              "Test (1, 4): substitute x = 1 and y = 4. 2(1) + 4 = 2 + 4 = 6.",
              "Is 6 > 6? No, 6 is equal to 6, not greater than 6. So (1, 4) is not a solution.",
              "Notice that (1, 4) lies exactly on the boundary line 2x + y = 6. Because the symbol is >, the boundary is drawn as a broken line and its points are not included."
            ],
            answer: "(2, 3) is a solution; (1, 4) is not."
          },
          {
            title: "A merienda budget",
            problem: "Ana has ₱100 for merienda. Pandesal costs ₱5 each and a bottle of juice costs ₱20. Write an inequality for what she can buy, describe its graph, and decide whether she can buy (a) 8 pandesal and 3 juices, (b) 10 pandesal and 3 juices.",
            steps: [
              "Let x = number of pandesal and y = number of bottles of juice. The cost is 5x + 20y, and it must not be more than 100: 5x + 20y ≤ 100.",
              "Boundary line: 5x + 20y = 100. If y = 0, then x = 20, giving the point (20, 0). If x = 0, then y = 5, giving the point (0, 5). Draw a solid line through these points because the symbol is ≤.",
              "Test point (0, 0): 5(0) + 20(0) = 0, and 0 ≤ 100 is true. Shade the side of the line that contains the origin.",
              "(a) Test (8, 3): 5(8) + 20(3) = 40 + 60 = 100. Since 100 ≤ 100 is true, she can buy these. She spends exactly ₱100.",
              "(b) Test (10, 3): 5(10) + 20(3) = 50 + 60 = 110. Since 110 ≤ 100 is false, she cannot buy these."
            ],
            answer: "5x + 20y ≤ 100. She can buy 8 pandesal and 3 juices, but not 10 pandesal and 3 juices."
          }
        ],
        terms: [
          ["inequality", "A mathematical statement that compares two quantities using <, >, ≤ or ≥."],
          ["solution of an inequality", "A value or ordered pair that makes the inequality true."],
          ["boundary line", "The line you get when the inequality symbol is replaced by an equals sign."],
          ["half-plane", "The region on one side of a line; the graph of a linear inequality in two variables."],
          ["test point", "A point not on the boundary line that is used to decide which side to shade."]
        ],
        points: [
          "Reverse the inequality symbol when you multiply or divide both sides by a negative number.",
          "An ordered pair is a solution if it makes the inequality true.",
          "Use a solid boundary line for ≤ and ≥, and a broken line for < and >.",
          "Shade the side where the test point makes the inequality true.",
          "‘At most’ means ≤ and ‘at least’ means ≥."
        ]
      }
    ],
    questions: [
      ["Which value of x makes the expression (x + 4)/(x − 7) undefined?", "7", "−4", "−7", "4", 0, "An expression is undefined when its denominator is zero. Solving x − 7 = 0 gives x = 7."],
      ["What is the simplest form of (x² − 16)/(x − 4), where x ≠ 4?", "x + 4", "x − 4", "x² − 4", "x + 16", 0, "Factor the numerator: x² − 16 = (x − 4)(x + 4). Cancelling the common factor (x − 4) leaves x + 4."],
      ["What is the simplest form of 6x²/(9x), where x ≠ 0?", "2x/3", "3x/2", "2/(3x)", "2x²/3", 0, "Both parts have the common factor 3x. Dividing 6x² by 3x gives 2x, and dividing 9x by 3x gives 3, so the result is 2x/3."],
      ["What is the sum of 1/x and 2/(3x)?", "5/(3x)", "3/(4x)", "2/(3x²)", "5/(4x)", 0, "The LCD is 3x. Rewrite 1/x as 3/(3x), then add: 3/(3x) + 2/(3x) = 5/(3x)."],
      ["Which ordered pair is a solution of x + 2y < 8?", "(2, 2)", "(4, 2)", "(0, 5)", "(6, 1)", 1, "For (2, 2): 2 + 2(2) = 6, and 6 < 8 is true. The other pairs give 8, 10 and 8, which are not less than 8."],
      ["How should the boundary line of y ≥ 2x − 1 be drawn?", "As a solid line, because points on the line are solutions", "As a broken line, because points on the line are solutions", "As a solid line, because points on the line are not solutions", "As a broken line, because points on the line are not solutions", 1, "The symbol ≥ includes ‘equal to’, so points on the boundary make the inequality true. Included boundaries are drawn solid."],
      ["What is the solution of −3x > 12?", "x < −4", "x > −4", "x < 4", "x > 4", 1, "Divide both sides by −3 and reverse the symbol because you divided by a negative number: x < −4."],
      ["Notebooks cost ₱25 each and pens cost ₱10 each. Carlo can spend at most ₱200. If x is the number of notebooks and y is the number of pens, which inequality fits?", "25x + 10y ≤ 200", "25x + 10y ≥ 200", "25x + 10y < 200", "10x + 25y ≤ 200", 1, "The total cost is 25x + 10y. ‘At most ₱200’ means the cost can be less than or equal to 200, so the symbol is ≤."]
    ]
  },

  9: {
    lessons: [
      {
        title: "Zero, Negative and Rational Exponents",
        summary: "Exponents do not have to be positive whole numbers. Learn what a zero exponent, a negative exponent and a fraction exponent mean, and how the laws of exponents explain all of them.",
        sections: [
          {
            heading: "Review: the laws of exponents",
            body: [
              "In the power aⁿ, a is the base and n is the exponent. When n is a positive whole number, aⁿ means a multiplied by itself n times: 2³ = 2 × 2 × 2 = 8.",
              "These laws work for any exponents with the same base:"
            ],
            list: [
              "Product law: aᵐ × aⁿ = a^(m + n). Add the exponents. Example: x² × x³ = x⁵.",
              "Quotient law: aᵐ ÷ aⁿ = a^(m − n), where a ≠ 0. Subtract the exponents. Example: x⁷ ÷ x⁴ = x³.",
              "Power law: (aᵐ)ⁿ = a^(m × n). Multiply the exponents. Example: (x²)³ = x⁶."
            ]
          },
          {
            heading: "Zero and negative exponents",
            body: [
              "What is 5³ ÷ 5³? Any non-zero number divided by itself is 1. But the quotient law says 5³ ÷ 5³ = 5^(3 − 3) = 5⁰. So 5⁰ must be 1. In general, a⁰ = 1 for any base a that is not zero.",
              "What is 2² ÷ 2⁵? Writing it out: 4/32 = 1/8 = 1/2³. The quotient law says 2² ÷ 2⁵ = 2^(2 − 5) = 2⁻³. So 2⁻³ = 1/2³. In general, a⁻ⁿ = 1/aⁿ. A negative exponent means ‘take the reciprocal’; it does NOT make the answer negative."
            ],
            list: [
              "a⁰ = 1 (a ≠ 0). Examples: 9⁰ = 1, (−7)⁰ = 1.",
              "a⁻ⁿ = 1/aⁿ. Example: 4⁻² = 1/4² = 1/16.",
              "(a/b)⁻ⁿ = (b/a)ⁿ. Flip the fraction, then use the positive exponent. Example: (1/3)⁻² = 3² = 9."
            ]
          },
          {
            heading: "Rational (fraction) exponents",
            body: [
              "What does 9^(1/2) mean? By the power law, (9^(1/2))² = 9^(1/2 × 2) = 9¹ = 9. So 9^(1/2) is the number whose square is 9. That is the square root: 9^(1/2) = √9 = 3.",
              "In the same way, a^(1/n) is the nth root of a. For a fraction exponent m/n, the denominator n tells the root and the numerator m tells the power: a^(m/n) = (ⁿ√a)ᵐ. It is usually easier to take the root first and then raise to the power, because the numbers stay small."
            ],
            list: [
              "a^(1/2) = √a and a^(1/3) = ∛a.",
              "a^(m/n) = (nth root of a) raised to the power m.",
              "A negative fraction exponent combines both ideas: a^(−m/n) = 1/a^(m/n)."
            ]
          }
        ],
        examples: [
          {
            title: "Zero and negative exponents together",
            problem: "Evaluate 5⁰ + 2⁻³ + (1/3)⁻².",
            steps: [
              "First term: any non-zero number raised to 0 is 1, so 5⁰ = 1.",
              "Second term: a negative exponent means reciprocal. 2⁻³ = 1/2³ = 1/8.",
              "Third term: flip the fraction and make the exponent positive. (1/3)⁻² = 3² = 9.",
              "Add: 1 + 1/8 + 9 = 10 + 1/8.",
              "As an improper fraction: 10 = 80/8, so 80/8 + 1/8 = 81/8."
            ],
            answer: "10⅛, or 81/8 (which is 10.125)."
          },
          {
            title: "Evaluating fraction exponents",
            problem: "Evaluate (a) 27^(2/3) and (b) 16^(−3/4).",
            steps: [
              "(a) The denominator 3 means cube root; the numerator 2 means square.",
              "Take the root first: ∛27 = 3, because 3 × 3 × 3 = 27.",
              "Then the power: 3² = 9. So 27^(2/3) = 9.",
              "(b) The negative sign means reciprocal: 16^(−3/4) = 1/16^(3/4).",
              "The denominator 4 means fourth root: the fourth root of 16 is 2, because 2 × 2 × 2 × 2 = 16.",
              "The numerator 3 means cube: 2³ = 8. So 16^(3/4) = 8, and 16^(−3/4) = 1/8."
            ],
            answer: "(a) 27^(2/3) = 9; (b) 16^(−3/4) = 1/8."
          }
        ],
        terms: [
          ["base", "The number or variable that is raised to a power; in aⁿ the base is a."],
          ["exponent", "The small raised number that tells the power; in aⁿ the exponent is n."],
          ["zero exponent", "An exponent of 0; any non-zero base raised to 0 equals 1."],
          ["negative exponent", "An exponent less than zero; it means the reciprocal of the base raised to the positive exponent."],
          ["rational exponent", "An exponent written as a fraction m/n; the denominator gives the root and the numerator gives the power."],
          ["reciprocal", "One divided by the number; the reciprocal of 8 is 1/8."]
        ],
        points: [
          "a⁰ = 1 for every base a except 0.",
          "a⁻ⁿ = 1/aⁿ: a negative exponent gives a reciprocal, not a negative number.",
          "a^(1/n) is the nth root of a.",
          "For a^(m/n), take the nth root first, then raise the result to the power m.",
          "The product, quotient and power laws work for all these exponents."
        ]
      },
      {
        title: "Parallelograms and Other Quadrilaterals",
        summary: "A quadrilateral is a polygon with four sides. Learn the properties of parallelograms, of the special parallelograms (rectangle, rhombus and square), and of trapezoids and kites, and use them to find missing sides and angles.",
        sections: [
          {
            heading: "Quadrilaterals and parallelograms",
            body: [
              "A quadrilateral is a closed figure with four sides and four angles. Its four angles always add up to 360°. A diagonal is a segment that joins two opposite corners.",
              "A parallelogram is a quadrilateral with two pairs of parallel sides. The opposite sides never meet, like the rails on both sides of a ladder."
            ]
          },
          {
            heading: "Properties of every parallelogram",
            body: [
              "Consecutive angles are angles that are next to each other (they share a side). In parallelogram ABCD, ∠A and ∠B are consecutive, while ∠A and ∠C are opposite."
            ],
            list: [
              "Opposite sides are parallel and congruent (equal in length).",
              "Opposite angles are congruent.",
              "Consecutive angles are supplementary (they add up to 180°).",
              "The diagonals bisect each other: each diagonal cuts the other into two equal parts.",
              "Each diagonal divides the parallelogram into two congruent triangles."
            ]
          },
          {
            heading: "Special parallelograms",
            body: [
              "Rectangles, rhombuses and squares are all parallelograms, so they have all the properties above, plus some of their own."
            ],
            list: [
              "Rectangle: a parallelogram with four right angles. Its diagonals are congruent.",
              "Rhombus: a parallelogram with four congruent sides. Its diagonals are perpendicular (they meet at 90°), and each diagonal bisects a pair of opposite angles.",
              "Square: a parallelogram with four right angles AND four congruent sides. It is both a rectangle and a rhombus, so its diagonals are congruent and perpendicular."
            ]
          },
          {
            heading: "Trapezoids and kites",
            body: [
              "A trapezoid is a quadrilateral with exactly one pair of parallel sides. The parallel sides are called bases and the other two sides are called legs. The midsegment (also called the median) joins the midpoints of the legs. It is parallel to the bases, and its length is half the sum of the bases: midsegment = (base 1 + base 2) ÷ 2.",
              "An isosceles trapezoid has congruent legs. Its base angles are congruent and its diagonals are congruent.",
              "A kite has two pairs of congruent sides that are next to each other, like the saranggola you fly. Its diagonals are perpendicular."
            ]
          }
        ],
        examples: [
          {
            title: "Angles of a parallelogram",
            problem: "In parallelogram ABCD, ∠A = (3x + 10)° and ∠B = (2x + 20)°. Find the measures of all four angles.",
            steps: [
              "∠A and ∠B are consecutive angles, so they are supplementary: (3x + 10) + (2x + 20) = 180.",
              "Combine like terms: 5x + 30 = 180.",
              "Subtract 30: 5x = 150. Divide by 5: x = 30.",
              "∠A = 3(30) + 10 = 100°. ∠B = 2(30) + 20 = 80°.",
              "Opposite angles are congruent: ∠C = ∠A = 100° and ∠D = ∠B = 80°.",
              "Check: 100° + 80° + 100° + 80° = 360°. Correct."
            ],
            answer: "∠A = 100°, ∠B = 80°, ∠C = 100°, ∠D = 80°."
          },
          {
            title: "Side of a rhombus from its diagonals",
            problem: "The diagonals of a rhombus measure 16 cm and 12 cm. Find the length of one side and the perimeter.",
            steps: [
              "A rhombus is a parallelogram, so its diagonals bisect each other. The half-diagonals are 16 ÷ 2 = 8 cm and 12 ÷ 2 = 6 cm.",
              "The diagonals of a rhombus are perpendicular, so they form four right triangles. Each right triangle has legs 8 cm and 6 cm, and its hypotenuse is a side of the rhombus.",
              "Use the Pythagorean theorem: side² = 8² + 6² = 64 + 36 = 100.",
              "Side = √100 = 10 cm.",
              "All four sides of a rhombus are congruent, so the perimeter is 4 × 10 = 40 cm."
            ],
            answer: "Each side is 10 cm; the perimeter is 40 cm."
          }
        ],
        terms: [
          ["quadrilateral", "A polygon with four sides."],
          ["parallelogram", "A quadrilateral with two pairs of parallel sides."],
          ["diagonal", "A segment joining two opposite vertices of a polygon."],
          ["bisect", "To divide into two equal parts."],
          ["rhombus", "A parallelogram with four congruent sides."],
          ["trapezoid", "A quadrilateral with exactly one pair of parallel sides."]
        ],
        points: [
          "In a parallelogram, opposite sides and opposite angles are congruent, and consecutive angles add up to 180°.",
          "The diagonals of a parallelogram bisect each other.",
          "Rectangle: congruent diagonals. Rhombus: perpendicular diagonals. Square: both.",
          "The midsegment of a trapezoid is half the sum of its bases.",
          "Perpendicular diagonals let you use the Pythagorean theorem."
        ]
      }
    ],
    questions: [
      ["What is the value of (−7)⁰?", "1", "0", "−7", "−1", 0, "Any non-zero base raised to the exponent 0 equals 1, even when the base is negative."],
      ["What is the value of 4⁻²?", "1/16", "−16", "−8", "1/8", 0, "A negative exponent means reciprocal: 4⁻² = 1/4² = 1/16. It does not make the answer negative."],
      ["What is the value of 8^(2/3)?", "4", "2", "6", "16", 0, "The denominator 3 means cube root and the numerator 2 means square: ∛8 = 2, and 2² = 4."],
      ["What is the simplest form of x⁻³ × x⁷?", "x⁴", "x⁻²¹", "x¹⁰", "x⁻⁴", 0, "By the product law, add the exponents: −3 + 7 = 4, so the result is x⁴."],
      ["One angle of a parallelogram measures 65°. What is the measure of an angle consecutive to it?", "115°", "65°", "25°", "295°", 1, "Consecutive angles of a parallelogram are supplementary, so the angle is 180° − 65° = 115°."],
      ["The diagonals of parallelogram PQRS meet at point T. If PT = 9 cm, how long is diagonal PR?", "18 cm", "9 cm", "4.5 cm", "27 cm", 1, "The diagonals of a parallelogram bisect each other, so T is the midpoint of PR and PR = 2 × 9 = 18 cm."],
      ["Which quadrilateral always has diagonals that are both congruent and perpendicular?", "Square", "Rectangle", "Rhombus", "Trapezoid", 1, "A square is both a rectangle (congruent diagonals) and a rhombus (perpendicular diagonals), so its diagonals have both properties."],
      ["The bases of a trapezoid measure 10 cm and 16 cm. How long is its midsegment?", "13 cm", "26 cm", "6 cm", "8 cm", 1, "The midsegment is half the sum of the bases: (10 + 16) ÷ 2 = 13 cm."]
    ]
  },

  10: {
    lessons: [
      {
        title: "Polynomial Division, the Remainder Theorem and the Factor Theorem",
        summary: "Learn a quick way to divide polynomials called synthetic division, and two theorems that let you find remainders and factors without long division. These tools help you solve polynomial equations of degree 3 and higher.",
        sections: [
          {
            heading: "Dividing polynomials",
            body: [
              "When you divide 17 by 5, the quotient is 3 and the remainder is 2, because 17 = 5 × 3 + 2. Polynomials work the same way. When a polynomial P(x) is divided by a divisor D(x), you get a quotient Q(x) and a remainder R, where P(x) = D(x) × Q(x) + R.",
              "Synthetic division is a shortcut for dividing by a divisor of the form x − c. You work only with the coefficients."
            ],
            list: [
              "Step 1: Write c at the left. (For x − 2, write 2. For x + 3, write −3, because x + 3 = x − (−3).)",
              "Step 2: Write the coefficients of P(x) in order from the highest power down. Write 0 for any missing power.",
              "Step 3: Bring down the first coefficient.",
              "Step 4: Multiply it by c, write the product under the next coefficient, and add. Repeat until the end.",
              "Step 5: The last number is the remainder. The other numbers are the coefficients of the quotient, whose degree is one less than the degree of P(x)."
            ]
          },
          {
            heading: "The Remainder Theorem",
            body: [
              "The Remainder Theorem says: when a polynomial P(x) is divided by x − c, the remainder is P(c).",
              "So to find the remainder, you do not need to divide. Just substitute c into the polynomial. Remember to change the sign: for the divisor x + 2, substitute −2."
            ]
          },
          {
            heading: "The Factor Theorem",
            body: [
              "A factor divides exactly, which means the remainder is 0. Combining this with the Remainder Theorem gives the Factor Theorem: x − c is a factor of P(x) if and only if P(c) = 0.",
              "A number c that makes P(c) = 0 is called a zero of the polynomial, or a root of the equation P(x) = 0. So every root c gives a factor x − c, and every factor x − c gives a root c."
            ]
          },
          {
            heading: "Solving polynomial equations",
            body: [
              "To solve an equation such as x³ − 6x² + 11x − 6 = 0, first find one root by trying simple numbers. When the leading coefficient is 1, the possible whole-number roots are the factors of the constant term (here ±1, ±2, ±3, ±6).",
              "Once you find a root c, divide by x − c using synthetic division. The quotient has a lower degree, and you can often solve it by factoring. A polynomial equation of degree n has at most n real roots."
            ]
          }
        ],
        examples: [
          {
            title: "Finding a remainder in two ways",
            problem: "Find the remainder when P(x) = 2x³ − 3x² + 4x − 5 is divided by x − 2.",
            steps: [
              "Method 1, Remainder Theorem: the divisor is x − 2, so c = 2. Compute P(2).",
              "P(2) = 2(2)³ − 3(2)² + 4(2) − 5 = 2(8) − 3(4) + 8 − 5 = 16 − 12 + 8 − 5 = 7.",
              "Method 2, synthetic division: write 2 at the left and the coefficients 2, −3, 4, −5.",
              "Bring down 2. Multiply 2 × 2 = 4; add to −3 to get 1.",
              "Multiply 1 × 2 = 2; add to 4 to get 6.",
              "Multiply 6 × 2 = 12; add to −5 to get 7.",
              "The bottom row is 2, 1, 6 and 7. The quotient is 2x² + x + 6 and the remainder is 7. Both methods agree."
            ],
            answer: "The remainder is 7. (The quotient is 2x² + x + 6.)"
          },
          {
            title: "Using a factor to solve a cubic equation",
            problem: "Show that x − 1 is a factor of P(x) = x³ − 6x² + 11x − 6, then solve x³ − 6x² + 11x − 6 = 0.",
            steps: [
              "By the Factor Theorem, check P(1): 1 − 6 + 11 − 6 = 0. Since P(1) = 0, x − 1 is a factor.",
              "Divide by x − 1 using synthetic division: write 1 at the left and the coefficients 1, −6, 11, −6.",
              "Bring down 1. Multiply 1 × 1 = 1; add to −6 to get −5.",
              "Multiply −5 × 1 = −5; add to 11 to get 6.",
              "Multiply 6 × 1 = 6; add to −6 to get 0. The remainder is 0, as expected.",
              "The quotient is x² − 5x + 6, which factors as (x − 2)(x − 3).",
              "So P(x) = (x − 1)(x − 2)(x − 3). Set each factor equal to zero: x = 1, x = 2, x = 3."
            ],
            answer: "x − 1 is a factor because P(1) = 0. The roots of the equation are 1, 2 and 3."
          }
        ],
        terms: [
          ["quotient", "The result of a division, not counting the remainder."],
          ["remainder", "What is left over after a division."],
          ["synthetic division", "A shortcut for dividing a polynomial by x − c using only the coefficients."],
          ["Remainder Theorem", "When P(x) is divided by x − c, the remainder is P(c)."],
          ["Factor Theorem", "x − c is a factor of P(x) exactly when P(c) = 0."],
          ["zero of a polynomial", "A value of x that makes the polynomial equal to 0; also called a root of the equation P(x) = 0."]
        ],
        points: [
          "P(x) = divisor × quotient + remainder.",
          "The remainder when P(x) is divided by x − c is P(c).",
          "For the divisor x + c, substitute −c.",
          "If P(c) = 0, then x − c is a factor and c is a root.",
          "In synthetic division, write 0 for any missing term."
        ]
      },
      {
        title: "Measures of Position: Quartiles, Deciles and Percentiles",
        summary: "Measures of position tell where a value stands compared with the rest of the data. Learn how to find quartiles, deciles and percentiles of ungrouped data and how to interpret them.",
        sections: [
          {
            heading: "What are measures of position?",
            body: [
              "The median cuts an ordered set of data into two equal parts. Measures of position, also called quantiles, cut the data into more parts. They answer questions like ‘Is my score in the top 25% of the class?’",
              "The data must always be arranged from lowest to highest first."
            ],
            list: [
              "Quartiles divide the data into 4 equal parts. There are three: Q₁, Q₂ and Q₃.",
              "Deciles divide the data into 10 equal parts. There are nine: D₁ to D₉.",
              "Percentiles divide the data into 100 equal parts. There are ninety-nine: P₁ to P₉₉."
            ]
          },
          {
            heading: "Finding the position",
            body: [
              "For ungrouped data with n values arranged in order, a common way to locate a measure of position is to compute its position (its place in the ordered list):"
            ],
            list: [
              "Position of Qₖ = k(n + 1) ÷ 4.",
              "Position of Dₖ = k(n + 1) ÷ 10.",
              "Position of Pₖ = k(n + 1) ÷ 100.",
              "If the position is a whole number, the answer is the value in that place.",
              "If the position is not a whole number, interpolate: go that fraction of the way from the lower value to the next one. For example, position 2.75 with a 2nd value of 14 and a 3rd value of 18 gives 14 + 0.75 × (18 − 14) = 14 + 3 = 17."
            ]
          },
          {
            heading: "How they are related, and what they mean",
            body: [
              "Some measures of position are the same number under different names. The median is the middle, so median = Q₂ = D₅ = P₅₀. Also Q₁ = P₂₅, Q₃ = P₇₅, and D₃ = P₃₀.",
              "To interpret: if a value is the kth percentile, about k percent of the data are at or below it. Q₁ has about 25% of the data at or below it, and Q₃ has about 75%. A percentile is a position, not a score: being at the 90th percentile does not mean getting 90% of the items correct.",
              "The interquartile range, IQR = Q₃ − Q₁, is the spread of the middle half of the data.",
              "Note: textbooks and calculators use slightly different rules for quartiles, so answers can differ a little. Use the method your teacher or module gives."
            ]
          }
        ],
        examples: [
          {
            title: "Quartiles of 11 scores",
            problem: "The scores of 11 students in a 40-item quiz are: 22, 15, 30, 12, 27, 18, 34, 20, 28, 17, 25. Find Q₁, Q₂, Q₃ and the interquartile range.",
            steps: [
              "Arrange in order: 12, 15, 17, 18, 20, 22, 25, 27, 28, 30, 34. Here n = 11, so n + 1 = 12.",
              "Position of Q₁ = 1(12) ÷ 4 = 3. The 3rd value is 17, so Q₁ = 17.",
              "Position of Q₂ = 2(12) ÷ 4 = 6. The 6th value is 22, so Q₂ = 22. (This is the median.)",
              "Position of Q₃ = 3(12) ÷ 4 = 9. The 9th value is 28, so Q₃ = 28.",
              "IQR = Q₃ − Q₁ = 28 − 17 = 11."
            ],
            answer: "Q₁ = 17, Q₂ = 22, Q₃ = 28, and IQR = 11. About one-fourth of the students scored 17 or lower."
          },
          {
            title: "A decile and a percentile of 19 scores",
            problem: "The ordered test scores of 19 students are: 21, 23, 24, 26, 27, 29, 30, 31, 33, 34, 36, 37, 38, 40, 41, 43, 44, 46, 48. Find D₃ and P₇₅, and interpret P₇₅.",
            steps: [
              "The data are already in order. n = 19, so n + 1 = 20.",
              "Position of D₃ = 3(20) ÷ 10 = 60 ÷ 10 = 6. The 6th value is 29, so D₃ = 29.",
              "Position of P₇₅ = 75(20) ÷ 100 = 1,500 ÷ 100 = 15. The 15th value is 41, so P₇₅ = 41.",
              "Check with quartiles: P₇₅ is the same as Q₃, and the position of Q₃ = 3(20) ÷ 4 = 15. Same place.",
              "Interpret: about 75% of the students scored 41 or lower, and about 25% scored higher."
            ],
            answer: "D₃ = 29 and P₇₅ = 41. A student who scored 41 did as well as or better than about 75% of the class."
          }
        ],
        terms: [
          ["measure of position", "A number that tells where a value stands compared with the other values in the data."],
          ["quartiles", "The three values (Q₁, Q₂, Q₃) that divide ordered data into four equal parts."],
          ["deciles", "The nine values (D₁ to D₉) that divide ordered data into ten equal parts."],
          ["percentiles", "The ninety-nine values (P₁ to P₉₉) that divide ordered data into one hundred equal parts."],
          ["interquartile range (IQR)", "The difference Q₃ − Q₁; the spread of the middle half of the data."],
          ["interpolation", "Estimating a value that lies between two known values."]
        ],
        points: [
          "Arrange the data from lowest to highest before finding any measure of position.",
          "Positions: Qₖ = k(n + 1)/4, Dₖ = k(n + 1)/10, Pₖ = k(n + 1)/100.",
          "Median = Q₂ = D₅ = P₅₀.",
          "About k% of the data are at or below the kth percentile.",
          "A percentile rank is not the same as a percent score."
        ]
      }
    ],
    questions: [
      ["What is the remainder when x³ + 2x² − 5 is divided by x − 1?", "−2", "2", "−5", "8", 0, "By the Remainder Theorem, the remainder is P(1) = 1 + 2 − 5 = −2."],
      ["What is the remainder when P(x) = x² + 3x + 4 is divided by x + 2?", "2", "14", "0", "−2", 0, "The divisor x + 2 means c = −2. P(−2) = 4 − 6 + 4 = 2."],
      ["Which of these is a factor of P(x) = x³ − 4x² + x + 6?", "x − 2", "x − 1", "x + 2", "x + 3", 0, "P(2) = 8 − 16 + 2 + 6 = 0, so x − 2 is a factor by the Factor Theorem. P(1) = 4, P(−2) = −20 and P(−3) = −60 are not zero."],
      ["For what value of k is x − 3 a factor of x² + kx − 12?", "1", "−1", "4", "7", 0, "By the Factor Theorem, P(3) must be 0: 9 + 3k − 12 = 0, so 3k = 3 and k = 1."],
      ["Which measure of position is always equal to the median?", "P₅₀", "P₂₅", "D₂", "Q₃", 1, "The median divides the data in half, so it equals the 50th percentile, which is also Q₂ and D₅."],
      ["For the ordered data 3, 5, 6, 8, 9, 11, 14, what is Q₃?", "11", "9", "14", "8", 1, "There are n = 7 values, so the position of Q₃ is 3(7 + 1) ÷ 4 = 6. The 6th value is 11."],
      ["In an ordered set of 29 values, in what position is D₇?", "21st", "20th", "7th", "22nd", 1, "Position of D₇ = 7(29 + 1) ÷ 10 = 210 ÷ 10 = 21, so it is the 21st value."],
      ["Mara's score in an entrance test is at the 90th percentile. What does this mean?", "About 90% of the examinees scored at or below her score", "She answered 90% of the test items correctly", "About 90% of the examinees scored higher than she did", "She ranked 90th among all the examinees", 1, "A percentile tells position: about 90% of the scores are at or below the 90th percentile. It is not the percent of items answered correctly."]
    ]
  },

  11: {
    lessons: [
      {
        title: "Rational Functions and Inverse Functions",
        summary: "Two important topics in General Mathematics: rational functions, whose graphs have asymptotes, and inverse functions, which undo what a function does. Learn how to find domains, asymptotes, intercepts and inverses.",
        sections: [
          {
            heading: "Rational functions and their domain",
            body: [
              "A rational function is a function of the form f(x) = p(x)/q(x), where p(x) and q(x) are polynomials and q(x) is not the zero polynomial. Examples: f(x) = 1/x and f(x) = (2x + 4)/(x − 3).",
              "The domain of a function is the set of all x-values that can be used. Since division by zero is undefined, the domain of a rational function is all real numbers EXCEPT those that make the denominator zero."
            ]
          },
          {
            heading: "Asymptotes and intercepts",
            body: [
              "An asymptote is a line that the graph gets closer and closer to. Asymptotes guide you in sketching the graph of a rational function. First reduce the function to simplest form."
            ],
            list: [
              "Vertical asymptote: the line x = a, where a makes the denominator zero (but not the numerator). The graph never touches a vertical asymptote.",
              "Horizontal asymptote, degree of numerator less than degree of denominator: y = 0.",
              "Horizontal asymptote, degrees equal: y = (leading coefficient of numerator) ÷ (leading coefficient of denominator).",
              "Horizontal asymptote, degree of numerator greater: none.",
              "x-intercept: set the numerator equal to zero and solve. y-intercept: compute f(0), if 0 is in the domain."
            ]
          },
          {
            heading: "One-to-one functions and inverses",
            body: [
              "A function is one-to-one if different inputs always give different outputs; no y-value is used twice. Only a one-to-one function has an inverse that is also a function. On a graph, a one-to-one function passes the horizontal line test: no horizontal line crosses the graph more than once.",
              "The inverse function, written f⁻¹, undoes f. If f sends 2 to 7, then f⁻¹ sends 7 back to 2: if f(a) = b, then f⁻¹(b) = a. Here the ⁻¹ is not an exponent; f⁻¹(x) does not mean 1/f(x).",
              "Because inputs and outputs trade places, the domain of f⁻¹ is the range of f, and the graph of f⁻¹ is the mirror image of the graph of f across the line y = x."
            ],
            list: [
              "Step 1: Write y in place of f(x).",
              "Step 2: Interchange x and y.",
              "Step 3: Solve the new equation for y.",
              "Step 4: Write f⁻¹(x) in place of y. Check with a number."
            ]
          }
        ],
        examples: [
          {
            title: "Analyzing a rational function",
            problem: "For f(x) = (2x + 4)/(x − 3), find the domain, the asymptotes and the intercepts.",
            steps: [
              "Domain: set the denominator equal to zero. x − 3 = 0 gives x = 3. The domain is all real numbers except 3.",
              "Vertical asymptote: at x = 3 the denominator is zero but the numerator is 2(3) + 4 = 10, not zero. So the vertical asymptote is x = 3.",
              "Horizontal asymptote: the numerator and denominator both have degree 1. Divide the leading coefficients: 2 ÷ 1 = 2. The horizontal asymptote is y = 2.",
              "x-intercept: set the numerator equal to zero. 2x + 4 = 0 gives x = −2. The x-intercept is (−2, 0).",
              "y-intercept: f(0) = (0 + 4)/(0 − 3) = −4/3. The y-intercept is (0, −4/3)."
            ],
            answer: "Domain: all real numbers except 3. Vertical asymptote x = 3; horizontal asymptote y = 2; x-intercept (−2, 0); y-intercept (0, −4/3)."
          },
          {
            title: "Finding an inverse function",
            problem: "Find the inverse of f(x) = (3x − 5)/2 and check your answer.",
            steps: [
              "Write y for f(x): y = (3x − 5)/2.",
              "Interchange x and y: x = (3y − 5)/2.",
              "Solve for y. Multiply both sides by 2: 2x = 3y − 5.",
              "Add 5 to both sides: 2x + 5 = 3y. Divide by 3: y = (2x + 5)/3.",
              "So f⁻¹(x) = (2x + 5)/3.",
              "Check: f(3) = (9 − 5)/2 = 2. Then f⁻¹(2) = (4 + 5)/3 = 3. The inverse brought 2 back to 3, so it is correct."
            ],
            answer: "f⁻¹(x) = (2x + 5)/3."
          }
        ],
        terms: [
          ["rational function", "A function written as a polynomial divided by a non-zero polynomial."],
          ["domain", "The set of all input values (x-values) that a function can use."],
          ["asymptote", "A line that a graph approaches more and more closely."],
          ["one-to-one function", "A function in which different inputs always give different outputs."],
          ["inverse function", "The function f⁻¹ that reverses f: if f(a) = b, then f⁻¹(b) = a."],
          ["intercept", "A point where a graph crosses the x-axis or the y-axis."]
        ],
        points: [
          "The domain of a rational function leaves out the values that make the denominator zero.",
          "Vertical asymptotes come from zeros of the denominator of the simplified function.",
          "Compare degrees to find the horizontal asymptote; when the degrees are equal, divide the leading coefficients.",
          "Only one-to-one functions have inverse functions.",
          "To find an inverse: interchange x and y, then solve for y."
        ]
      },
      {
        title: "Random Variables and Probability Distributions",
        summary: "A random variable gives a number to each outcome of a chance experiment. Learn to tell discrete from continuous random variables, to build a probability distribution, and to compute its mean (expected value) and variance.",
        sections: [
          {
            heading: "What is a random variable?",
            body: [
              "In a chance experiment, such as tossing two coins, we often care about a number connected with the result, such as how many heads appear. A random variable is a rule that assigns a number to every outcome of the experiment. We usually name it with a capital letter such as X.",
              "There are two kinds of random variables:"
            ],
            list: [
              "Discrete random variable: its values can be counted (0, 1, 2, 3, …). Examples: the number of heads in two tosses, the number of absent students, the number of text messages sent in a day.",
              "Continuous random variable: its values are measured and can be any number in an interval. Examples: height, weight, time, temperature."
            ]
          },
          {
            heading: "Probability distribution of a discrete random variable",
            body: [
              "A probability distribution lists every possible value of X together with its probability, P(X). It is usually written as a table. It must satisfy two properties:"
            ],
            list: [
              "Each probability is between 0 and 1, inclusive: 0 ≤ P(X) ≤ 1.",
              "The sum of all the probabilities is exactly 1: ΣP(X) = 1."
            ]
          },
          {
            heading: "Mean, variance and standard deviation",
            body: [
              "The mean of a random variable, also called the expected value and written μ or E(X), is the long-run average you would get if the experiment were repeated very many times. Multiply each value by its probability, then add: μ = Σ[X · P(X)].",
              "The variance, written σ², measures how spread out the values are around the mean. A convenient formula is σ² = Σ[X² · P(X)] − μ². The standard deviation σ is the square root of the variance.",
              "The expected value does not have to be one of the possible values. An expected value of 0.75 absent students per day simply means that, over many days, the absences average out to 0.75 per day."
            ]
          }
        ],
        examples: [
          {
            title: "Number of heads in two coin tosses",
            problem: "Two fair coins are tossed. Let X be the number of heads. Construct the probability distribution of X and find its mean, variance and standard deviation.",
            steps: [
              "List the equally likely outcomes: HH, HT, TH, TT. There are 4.",
              "Count the heads: TT gives X = 0; HT and TH give X = 1; HH gives X = 2.",
              "Distribution: P(0) = 1/4, P(1) = 2/4 = 1/2, P(2) = 1/4. Check: 1/4 + 1/2 + 1/4 = 1.",
              "Mean: μ = 0(1/4) + 1(1/2) + 2(1/4) = 0 + 1/2 + 1/2 = 1.",
              "For the variance, first find Σ[X² · P(X)] = 0²(1/4) + 1²(1/2) + 2²(1/4) = 0 + 1/2 + 1 = 1.5.",
              "Variance: σ² = 1.5 − μ² = 1.5 − 1² = 0.5.",
              "Standard deviation: σ = √0.5 ≈ 0.71."
            ],
            answer: "P(0) = 1/4, P(1) = 1/2, P(2) = 1/4. Mean = 1 head, variance = 0.5, standard deviation ≈ 0.71."
          },
          {
            title: "A missing probability and an expected value",
            problem: "Let X be the number of absent students in a class on a school day. Records show P(0) = 0.50, P(1) = 0.30, P(2) = 0.15, and the only other possible value is 3. Find P(3) and the expected number of absent students per day.",
            steps: [
              "The probabilities must add up to 1. Add the known ones: 0.50 + 0.30 + 0.15 = 0.95.",
              "P(3) = 1 − 0.95 = 0.05.",
              "Multiply each value by its probability: 0(0.50) = 0; 1(0.30) = 0.30; 2(0.15) = 0.30; 3(0.05) = 0.15.",
              "Add the products: μ = 0 + 0.30 + 0.30 + 0.15 = 0.75.",
              "Interpret: over many school days, the class averages 0.75 absent students per day, or about 3 absences every 4 days."
            ],
            answer: "P(3) = 0.05 and the expected value is 0.75 absent students per day."
          }
        ],
        terms: [
          ["random variable", "A rule that assigns a number to each outcome of a chance experiment."],
          ["discrete random variable", "A random variable whose values can be counted."],
          ["continuous random variable", "A random variable whose values are measured and can be any number in an interval."],
          ["probability distribution", "A table or rule that gives each possible value of a random variable and its probability."],
          ["expected value (mean)", "The long-run average of a random variable; the sum of each value times its probability."],
          ["variance", "A measure of how spread out the values of a random variable are around the mean."]
        ],
        points: [
          "Discrete values are counted; continuous values are measured.",
          "In a probability distribution, every probability is from 0 to 1 and all of them add up to 1.",
          "Mean (expected value): μ = Σ[X · P(X)].",
          "Variance: σ² = Σ[X² · P(X)] − μ²; the standard deviation is its square root.",
          "The expected value is a long-run average and need not be a possible value of X."
        ]
      }
    ],
    questions: [
      ["What is the vertical asymptote of f(x) = (x + 1)/(x − 5)?", "x = 5", "x = −1", "y = 1", "x = −5", 0, "The vertical asymptote is where the denominator is zero: x − 5 = 0 gives x = 5."],
      ["What is the horizontal asymptote of f(x) = (6x − 1)/(2x + 3)?", "y = 3", "y = 0", "y = 6", "y = −3/2", 0, "The numerator and denominator have the same degree, so divide the leading coefficients: 6 ÷ 2 = 3, giving y = 3."],
      ["What is the inverse of f(x) = 4x + 8?", "f⁻¹(x) = (x − 8)/4", "f⁻¹(x) = (x + 8)/4", "f⁻¹(x) = 4x − 8", "f⁻¹(x) = x/4 − 8", 0, "Interchange x and y to get x = 4y + 8, then solve: 4y = x − 8, so y = (x − 8)/4."],
      ["A one-to-one function f has f(2) = 7. What is f⁻¹(7)?", "2", "7", "1/7", "1/2", 0, "The inverse reverses the function: if f(a) = b, then f⁻¹(b) = a. Since f(2) = 7, f⁻¹(7) = 2."],
      ["Which of the following is a discrete random variable?", "The number of text messages a student sends in a day", "The height of a Grade 11 student in centimeters", "The time a runner takes to finish 100 meters", "The weight of a sack of rice in kilograms", 1, "The number of messages is counted (0, 1, 2, …), so it is discrete. Height, time and weight are measured, so they are continuous."],
      ["A random variable X has P(1) = 0.2, P(2) = 0.5 and P(3) = k, with no other possible values. What is k?", "0.3", "0.7", "0.1", "0.03", 1, "The probabilities must add up to 1, so k = 1 − 0.2 − 0.5 = 0.3."],
      ["X takes the values 0, 10 and 20 with probabilities 0.5, 0.3 and 0.2. What is the expected value of X?", "7", "10", "30", "15", 1, "μ = 0(0.5) + 10(0.3) + 20(0.2) = 0 + 3 + 4 = 7."],
      ["Which set of probabilities for X = 1, 2, 3 forms a valid probability distribution?", "0.25, 0.25, 0.50", "0.40, 0.40, 0.40", "0.60, 0.50, −0.10", "0.30, 0.30, 0.30", 1, "Only 0.25, 0.25, 0.50 has every probability between 0 and 1 and a sum of exactly 1. The others add up to 1.2 or 0.9, or contain a negative probability."]
    ]
  },

  12: {
    lessons: [
      {
        title: "Continuity of Functions",
        summary: "A function is continuous if its graph has no breaks, holes or jumps. Learn the three conditions for continuity at a point, the kinds of discontinuity, and how to test a function using limits.",
        sections: [
          {
            heading: "The idea of continuity",
            body: [
              "Informally, a function is continuous if you can draw its graph without lifting your pen from the paper. A break, a hole or a sudden jump in the graph is called a discontinuity.",
              "Limits let us say this exactly. Recall that the limit of f(x) as x approaches c describes the value f(x) gets close to as x gets close to c, whether or not f(c) itself exists."
            ]
          },
          {
            heading: "Three conditions for continuity at x = c",
            body: [
              "A function f is continuous at x = c if ALL three conditions hold. If even one fails, f is discontinuous at c."
            ],
            list: [
              "Condition 1: f(c) is defined (c is in the domain).",
              "Condition 2: the limit of f(x) as x approaches c exists (the left-hand and right-hand limits are equal).",
              "Condition 3: the limit equals the function value: lim f(x) as x → c is equal to f(c)."
            ]
          },
          {
            heading: "Kinds of discontinuity",
            body: [
              "Knowing which condition fails tells you what kind of break the graph has."
            ],
            list: [
              "Removable (hole) discontinuity: the limit exists, but f(c) is undefined or is not equal to the limit. It can be ‘removed’ by defining f(c) to be the limit.",
              "Jump discontinuity: the left-hand and right-hand limits both exist but are different, so the graph jumps. This is common in piecewise functions.",
              "Infinite discontinuity: the function increases or decreases without bound near c, as at a vertical asymptote. Example: f(x) = 1/x at x = 0."
            ]
          },
          {
            heading: "Continuity on an interval and useful facts",
            body: [
              "A function is continuous on an interval if it is continuous at every point of that interval. These facts save time:"
            ],
            list: [
              "Every polynomial function is continuous at every real number.",
              "A rational function is continuous everywhere except where its denominator is zero.",
              "For a piecewise function, check the points where the rule changes.",
              "Intermediate Value Theorem: if f is continuous on the closed interval [a, b], then f takes every value between f(a) and f(b) somewhere in that interval."
            ]
          }
        ],
        examples: [
          {
            title: "A hole in the graph",
            problem: "Is f(x) = (x² − 4)/(x − 2) continuous at x = 2? If not, what kind of discontinuity does it have?",
            steps: [
              "Condition 1: f(2) = (4 − 4)/(2 − 2) = 0/0, which is undefined. Condition 1 fails, so f is discontinuous at x = 2.",
              "To classify the discontinuity, find the limit. Factor: x² − 4 = (x − 2)(x + 2).",
              "For x ≠ 2, f(x) = (x − 2)(x + 2)/(x − 2) = x + 2.",
              "So the limit as x approaches 2 is 2 + 2 = 4. The limit exists.",
              "The limit exists but f(2) is undefined, so this is a removable discontinuity: the graph is the line y = x + 2 with a hole at (2, 4).",
              "If we define f(2) = 4, the hole is filled and the function becomes continuous at 2."
            ],
            answer: "No. f has a removable (hole) discontinuity at x = 2; the limit there is 4."
          },
          {
            title: "Making a piecewise function continuous",
            problem: "Let f(x) = 3x − 1 if x ≤ 2, and f(x) = x² + k if x > 2. Find the value of k that makes f continuous at x = 2.",
            steps: [
              "Condition 1: x = 2 uses the first rule, so f(2) = 3(2) − 1 = 5. It is defined.",
              "Left-hand limit (x approaches 2 from values less than 2, first rule): 3(2) − 1 = 5.",
              "Right-hand limit (x approaches 2 from values greater than 2, second rule): 2² + k = 4 + k.",
              "For the limit to exist, the two one-sided limits must be equal: 4 + k = 5, so k = 1.",
              "Check Condition 3 with k = 1: the limit is 5 and f(2) = 5. They are equal, so f is continuous at 2.",
              "With any other value of k, the graph would have a jump discontinuity at x = 2."
            ],
            answer: "k = 1."
          }
        ],
        terms: [
          ["continuous function", "A function whose graph has no breaks, holes or jumps on the set being considered."],
          ["discontinuity", "A point where a function is not continuous."],
          ["removable discontinuity", "A hole in the graph: the limit exists, but the function value is missing or different."],
          ["jump discontinuity", "A break where the left-hand and right-hand limits exist but are not equal."],
          ["infinite discontinuity", "A break where the function grows without bound, as at a vertical asymptote."],
          ["piecewise function", "A function defined by different rules on different parts of its domain."]
        ],
        points: [
          "f is continuous at c when f(c) is defined, the limit at c exists, and the two are equal.",
          "Polynomials are continuous everywhere.",
          "Rational functions are discontinuous only where the denominator is zero.",
          "For piecewise functions, compare the left-hand limit, the right-hand limit and the function value at each point where the rule changes.",
          "Holes are removable; jumps and vertical asymptotes are not."
        ]
      },
      {
        title: "The Chain Rule and Optimization",
        summary: "The Chain Rule lets you differentiate a function inside another function. Optimization uses derivatives to find the largest or smallest value of a quantity, such as the biggest area or the highest profit.",
        sections: [
          {
            heading: "Composite functions",
            body: [
              "A composite function is a function inside another function. In y = (3x² + 1)⁴, the inside (inner) function is u = 3x² + 1 and the outside (outer) function is y = u⁴.",
              "The basic rules, such as the power rule d/dx(xⁿ) = n·xⁿ⁻¹, are not enough for composite functions. You could expand (3x² + 1)⁴, but that is long and easy to get wrong. The Chain Rule is much faster."
            ]
          },
          {
            heading: "The Chain Rule",
            body: [
              "If y = f(u) and u = g(x), then dy/dx = (dy/du) × (du/dx). In words: take the derivative of the outside function, keeping the inside unchanged, then multiply by the derivative of the inside function.",
              "The most common case is a power of a function, called the General Power Rule: d/dx[uⁿ] = n·uⁿ⁻¹ × du/dx.",
              "Quick example: for y = (2x − 5)³, the inside is u = 2x − 5 and du/dx = 2. So dy/dx = 3(2x − 5)² × 2 = 6(2x − 5)². The most common mistake is forgetting to multiply by the derivative of the inside."
            ]
          },
          {
            heading: "Finding maximum and minimum values",
            body: [
              "The derivative f′(x) is the slope of the graph. At the top of a hill or the bottom of a valley on a smooth graph, the slope is zero. A number c where f′(c) = 0 (or where f′ does not exist) is called a critical number.",
              "To decide whether a critical number gives a maximum or a minimum, use the Second Derivative Test:"
            ],
            list: [
              "If f′(c) = 0 and f″(c) < 0, the graph is concave down there, so f has a relative maximum at c.",
              "If f′(c) = 0 and f″(c) > 0, the graph is concave up there, so f has a relative minimum at c.",
              "If f″(c) = 0, the test gives no conclusion; check the sign of f′ on both sides of c instead."
            ]
          },
          {
            heading: "Steps for optimization word problems",
            body: [
              "Optimization means finding the best value: the largest area, the lowest cost, the highest profit."
            ],
            list: [
              "Step 1: Draw a figure if possible and name the variables.",
              "Step 2: Write a formula for the quantity to be maximized or minimized.",
              "Step 3: Use the given condition to write that quantity as a function of ONE variable.",
              "Step 4: Differentiate, set the derivative equal to zero, and solve.",
              "Step 5: Confirm with the second derivative, then answer the question with units."
            ]
          }
        ],
        examples: [
          {
            title: "Using the Chain Rule",
            problem: "Find dy/dx if y = (3x² + 1)⁴.",
            steps: [
              "Identify the parts. Inside: u = 3x² + 1. Outside: y = u⁴.",
              "Derivative of the outside: dy/du = 4u³ = 4(3x² + 1)³. The inside stays unchanged.",
              "Derivative of the inside: du/dx = 6x.",
              "Multiply: dy/dx = 4(3x² + 1)³ × 6x.",
              "Simplify the coefficients: 4 × 6x = 24x."
            ],
            answer: "dy/dx = 24x(3x² + 1)³."
          },
          {
            title: "The largest garden",
            problem: "A farmer has 40 meters of fencing to enclose a rectangular vegetable garden. What dimensions give the largest area, and what is that area?",
            steps: [
              "Let x be the length and w the width, in meters. The quantity to maximize is the area A = x·w.",
              "The fencing is the perimeter: 2x + 2w = 40, so x + w = 20 and w = 20 − x.",
              "Write the area in one variable: A(x) = x(20 − x) = 20x − x².",
              "Differentiate: A′(x) = 20 − 2x. Set it equal to zero: 20 − 2x = 0, so x = 10.",
              "Second Derivative Test: A″(x) = −2, which is negative, so x = 10 gives a maximum.",
              "Width: w = 20 − 10 = 10 m. Area: A = 10 × 10 = 100 m².",
              "Compare with another choice to be sure: 12 m by 8 m also uses 40 m of fencing but gives only 96 m²."
            ],
            answer: "A square garden 10 m by 10 m gives the largest area, 100 m²."
          }
        ],
        terms: [
          ["composite function", "A function formed by putting one function inside another."],
          ["Chain Rule", "The rule for differentiating a composite function: derivative of the outside times derivative of the inside."],
          ["critical number", "A number c in the domain of f where f′(c) = 0 or f′(c) does not exist."],
          ["relative maximum", "A point where the function is higher than at all nearby points."],
          ["relative minimum", "A point where the function is lower than at all nearby points."],
          ["optimization", "The process of finding the largest or smallest value of a quantity."]
        ],
        points: [
          "Chain Rule: dy/dx = (dy/du) × (du/dx).",
          "General Power Rule: d/dx[uⁿ] = n·uⁿ⁻¹ × du/dx. Do not forget the derivative of the inside.",
          "Maximum and minimum values of a smooth function occur where the derivative is zero.",
          "f″(c) < 0 means a maximum; f″(c) > 0 means a minimum.",
          "In word problems, write the quantity as a function of one variable before differentiating."
        ]
      }
    ],
    questions: [
      ["Which statement must be true for f to be continuous at x = c?", "The limit of f(x) as x approaches c equals f(c)", "The value of f(c) is equal to zero", "The derivative of f at c is equal to zero", "The value f(c) is undefined but the limit exists", 0, "Continuity at c requires that f(c) is defined, that the limit at c exists, and that the limit equals f(c)."],
      ["At what value of x is f(x) = (x + 1)/(x − 6) discontinuous?", "x = 6", "x = −1", "x = 0", "x = −6", 0, "A rational function is discontinuous only where its denominator is zero: x − 6 = 0 gives x = 6."],
      ["What kind of discontinuity does f(x) = (x² − 9)/(x − 3) have at x = 3?", "A removable (hole) discontinuity", "A jump discontinuity", "An infinite discontinuity", "None; it is continuous there", 0, "f(3) is undefined, but for x ≠ 3 the function equals x + 3, so the limit is 6. A limit that exists with a missing function value is a removable discontinuity."],
      ["Let f(x) = x + 2 if x < 3, and f(x) = 2x + k if x ≥ 3. What value of k makes f continuous at x = 3?", "−1", "1", "5", "11", 0, "The left-hand limit is 3 + 2 = 5 and the right-hand value is 2(3) + k = 6 + k. Setting 6 + k = 5 gives k = −1."],
      ["What is the derivative of y = (5x + 2)³?", "15(5x + 2)²", "3(5x + 2)²", "5(5x + 2)³", "15(5x + 2)³", 1, "By the Chain Rule, dy/dx = 3(5x + 2)² × 5 = 15(5x + 2)². The factor 5 is the derivative of the inside."],
      ["What is the derivative of y = (x² + 1)⁵?", "10x(x² + 1)⁴", "5(x² + 1)⁴", "5x(x² + 1)⁴", "10x(x² + 1)⁵", 1, "dy/dx = 5(x² + 1)⁴ × 2x = 10x(x² + 1)⁴, since the derivative of the inside x² + 1 is 2x."],
      ["At what value of x does f(x) = x² − 8x + 3 have its minimum?", "x = 4", "x = −4", "x = 8", "x = 3", 1, "f′(x) = 2x − 8 = 0 gives x = 4. Since f″(x) = 2 is positive, this critical number gives a minimum."],
      ["The daily profit of a small bakery, in pesos, is P(x) = −2x² + 80x − 300, where x is the number of trays of bread baked. How many trays give the maximum profit?", "20", "40", "80", "10", 1, "P′(x) = −4x + 80 = 0 gives x = 20. Since P″(x) = −4 is negative, x = 20 gives the maximum profit."]
    ]
  }
});
