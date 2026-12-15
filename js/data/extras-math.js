/* Tips and activities: Mathematics (Grades 7–10), General Mathematics, Statistics and Probability, Pre-Calculus and Basic Calculus, Business Math and Finance. */

addExtras("math", 7, {
  tips: {
    spot: [
      ["Braces { }, the symbols ∈, ∪ or ∩, or the words ‘element’, ‘union’, ‘intersection’", 0, "This is a sets problem. ∪ (or the word OR) means list every element of both sets once; ∩ (AND, ‘in both’) means keep only the common elements."],
      ["Negative numbers with signs, fractions with different denominators, or ‘Is √5 rational?’", 0, "Real numbers and their operations. Classify first (natural, whole, integer, rational, irrational), then apply the sign rules or find the LCD before adding fractions."],
      ["Phrases like ‘twice a number’, ‘seven less than’, ‘a number increased by’, and an equal sign", 1, "Algebra. Let a letter stand for the unknown, translate word by word (careful: ‘less than’ reverses the order), then solve the equation with the balance method."],
      ["‘Simplify 4x + 3y − x’ or ‘Evaluate when x = −2’", 1, "Simplify means combine like terms only. Evaluate means substitute the value in parentheses and compute. Neither one uses an equal sign to solve."],
      ["Two pairs of matching quantities: ‘3 kg cost ₱165, how much for 5 kg?’ or ‘boys to girls’", 2, "Ratio and proportion. Write the two ratios in the same order (kg to pesos and kg to pesos) and cross-multiply."],
      ["‘% off’, ‘discount’, ‘increased from ₱12 to ₱15, by what percent?’", 2, "Percent. For percent change, divide the change by the ORIGINAL amount, not the new one."],
      ["‘Complementary’, ‘supplementary’, ‘vertical angles’, ‘linear pair’", 3, "Angle pairs. Complementary adds to 90°, supplementary and a linear pair add to 180°, vertical angles are equal. Then write an equation."],
      ["‘Sum of the interior angles’, ‘regular hexagon’, ‘each exterior angle’", 3, "Polygon angles. Count the sides n, then use (n − 2) × 180° for the sum and 360° ÷ n for each exterior angle of a regular polygon."],
      ["‘Average’, ‘most common’, ‘middle value’, ‘highest minus lowest’", 4, "Measures of central tendency: average = mean, most common = mode, middle = median (arrange first!), highest − lowest = range."],
      ["One value much bigger or smaller than the rest, and ‘Which measure best describes a typical value?’", 4, "An outlier pulls the mean. Choose the median for a typical value when there is an outlier."]
    ],
    study: [
      "Keep a sign-rules card (same signs positive, different signs negative) beside you until you no longer need to look at it.",
      "When translating words to algebra, underline ‘less than’ and ‘subtracted from’: they reverse the order of the numbers.",
      "For every percent problem, first write what the base (the original amount) is; most mistakes come from dividing by the wrong amount.",
      "Draw the angle or polygon every time, even a rough sketch, and label the angles you know before writing an equation.",
      "Before finding a median, always rewrite the data from lowest to highest and count the values: odd or even?"
    ]
  },
  activities: [
    {
      title: "Sari-sari Sets and Numbers",
      kind: "Practice",
      goal: "Use union, intersection and the rules for integers and fractions on everyday things at home.",
      steps: ["Read each task and write the sets or numbers on paper.", "For sets, list each element only once.", "For integers and fractions, write every step, then check your answer key."],
      items: [
        ["Aling Nena’s store sells S = {pandesal, kape, asukal, sardinas, toyo}. Carlo’s grocery list is C = {kape, sardinas, bigas, itlog}. Find S ∪ C.", "S ∪ C = {pandesal, kape, asukal, sardinas, toyo, bigas, itlog}. Every item from both sets, with kape and sardinas written only once."],
        ["Using the same sets, find S ∩ C. What does it mean for Carlo?", "S ∩ C = {kape, sardinas}. These are the only items on Carlo’s list that he can buy at Aling Nena’s store."],
        ["Classify each number as natural, whole, integer, rational or irrational (give all that apply): −4, 0.25, √3, 7, 2/3.", "−4: integer, rational. 0.25: rational. √3: irrational. 7: natural, whole, integer, rational. 2/3: rational."],
        ["An elevator in a mall starts at basement level −3 and goes up 8 floors. On which floor does it stop?", "(−3) + 8 = 5. Different signs: 8 − 3 = 5, and the sign of 8 is positive. It stops on the 5th floor."],
        ["Lola used ¾ kg of sugar for leche flan and ⅔ kg for yema. How much sugar did she use in all?", "LCD is 12: 9/12 + 8/12 = 17/12 = 1 5/12 kg."],
        ["A ¾-metre ribbon is cut into pieces ⅛ m long. How many pieces are there?", "¾ ÷ ⅛ = ¾ × 8/1 = 24/4 = 6 pieces."]
      ],
      reflection: "Where at home or in your barangay do you see two groups that overlap, like an intersection of sets?"
    },
    {
      title: "Translate, Then Solve",
      kind: "Practice",
      goal: "Translate word phrases into expressions and equations and solve linear equations in one variable.",
      steps: ["Let a letter stand for the unknown number.", "Translate the words, watching for ‘less than’.", "Solve using the balance method and check by substituting."],
      items: [
        ["Translate: ‘five more than three times a number’.", "3n + 5"],
        ["Translate: ‘eight less than a number’.", "n − 8 (not 8 − n, because ‘less than’ reverses the order)."],
        ["Simplify 5a + 2b − 3a + 4b.", "Combine like terms: (5a − 3a) + (2b + 4b) = 2a + 6b."],
        ["Evaluate 2x² − 3x + 1 when x = −3.", "2(−3)² − 3(−3) + 1 = 2(9) + 9 + 1 = 18 + 9 + 1 = 28."],
        ["Mika paid ₱20 for a tricycle ride and took 3 jeepney rides with the same fare. She spent ₱59 in all. How much is one jeepney fare?", "3f + 20 = 59, so 3f = 39 and f = 13. One jeepney fare is ₱13. Check: 3(13) + 20 = 59."],
        ["Solve 5(x − 2) = 3x + 6.", "5x − 10 = 3x + 6 → 2x = 16 → x = 8. Check: 5(6) = 30 and 3(8) + 6 = 30."]
      ],
      reflection: "Think of a purchase you made recently. Can you write it as an equation with one unknown price?"
    },
    {
      title: "Palengke Price Watch",
      kind: "Data hunt",
      goal: "Use ratios, proportions and percents to compare prices and changes in prices.",
      steps: ["Ask a family member for the price of rice, fish or vegetables now and a few months ago, or use the prices below.", "Solve each item, showing the ratio, proportion or percent you used.", "For any percent change, circle the original amount before dividing."],
      items: [
        ["A household has 4 adults and 6 children. Write the ratio of adults to children in simplest form.", "4:6 = 2:3 (divide both by 2)."],
        ["2 kg of galunggong cost ₱360. At the same price, how much do 3 kg cost?", "2/360 = 3/c → 2c = 1,080 → c = ₱540. (Check: ₱180 per kg × 3 = ₱540.)"],
        ["A rice cooker costs ₱850. What is 12% of its price?", "0.12 × 850 = ₱102."],
        ["Rubber shoes priced ₱1,200 are sold at 25% off. What is the sale price?", "Discount = 0.25 × 1,200 = ₱300. Sale price = 1,200 − 300 = ₱900 (or 0.75 × 1,200)."],
        ["Rice went from ₱50 to ₱56 per kilo. What is the percent increase?", "Change = ₱6. 6 ÷ 50 = 0.12 = 12% increase."],
        ["Tomatoes dropped from ₱80 to ₱60 per kilo. What is the percent decrease?", "Change = ₱20. 20 ÷ 80 = 0.25 = 25% decrease. Divide by the original ₱80, not ₱60."]
      ],
      reflection: "Which item in your family’s budget changed the most in price this year, and by what percent?"
    },
    {
      title: "Angle Hunt at Home",
      kind: "Hands-on",
      goal: "Name kinds of angles and angle pairs, and compute angles of polygons.",
      steps: ["Look around the house for corners, scissors, fans, tiles and window grills.", "Name each angle you see as acute, right, obtuse or straight.", "Solve the computation items using the angle-pair and polygon rules."],
      items: [
        ["Classify: the corner of a door; open scissors at about 40°; an open folding fan at about 150°.", "Door corner: right angle. Scissors: acute. Fan: obtuse."],
        ["Find the complement and the supplement of a 35° angle.", "Complement: 90° − 35° = 55°. Supplement: 180° − 35° = 145°."],
        ["Two straight sticks cross. One of the angles is 72°. Find the other three angles.", "The vertical angle is also 72°. The two angles next to it form linear pairs: 180° − 72° = 108° each. So 72°, 108°, 72°, 108°."],
        ["Some floor tiles are regular hexagons. Find the sum of the interior angles, each interior angle and each exterior angle.", "Sum = (6 − 2) × 180° = 720°. Each interior = 720° ÷ 6 = 120°. Each exterior = 360° ÷ 6 = 60°."],
        ["Each exterior angle of a regular polygon is 30°. How many sides does it have?", "n = 360° ÷ 30° = 12 sides (a dodecagon). Each interior angle is 150°."]
      ],
      reflection: "Why do you think builders use hexagons and squares for tiles but not regular pentagons?"
    },
    {
      title: "Family Data Survey",
      kind: "Data hunt",
      goal: "Find the mean, median, mode and range of real data and choose the best measure.",
      steps: ["Record a small set of data at home, such as daily load spending for a week, or use the data below.", "Arrange the data from lowest to highest.", "Compute the four measures and decide which one best describes the data."],
      items: [
        ["Daily load spending (₱) for a week: 20, 15, 30, 15, 25, 15, 20. Find the mean, median, mode and range.", "Sum = 140, mean = 140 ÷ 7 = ₱20. Ordered: 15, 15, 15, 20, 20, 25, 30, so median = ₱20 (4th value). Mode = ₱15. Range = 30 − 15 = ₱15."],
        ["Jomar scored 12, 8, 15, 10, 30 and 9 points in six basketball games. Find the mean and the median.", "Sum = 84, mean = 84 ÷ 6 = 14. Ordered: 8, 9, 10, 12, 15, 30; median = (10 + 12) ÷ 2 = 11."],
        ["In the basketball data, which measure better describes a typical game for Jomar? Why?", "The median (11), because the 30-point game is an outlier that pulls the mean up to 14."],
        ["The mean of Rina’s 5 quiz scores is 18. Her first four scores add up to 70. What is her fifth score?", "Total = 18 × 5 = 90. Fifth score = 90 − 70 = 20."],
        ["You asked your cousins for their favourite merienda (turon, banana cue, turon, puto, turon, puto). Which measure can you use, and what is it?", "Only the mode works for non-number data. The mode is turon (3 votes)."]
      ],
      reflection: "If your class average in a quiz is high but most students failed, what could explain it?"
    }
  ]
});

addExtras("math", 8, {
  tips: {
    spot: [
      ["‘Expand’ or ‘find the product’ of (x + 5)², (2x − 3)(2x + 3)", 0, "Special products. Match the pattern: square of a binomial gives three terms (don’t forget 2ab); sum times difference gives a² − b²."],
      ["‘Factor completely’ with x² − 49, x² + 7x + 12 or 3x² − 12", 0, "Factoring. Take out the GCF first, then check for a difference of squares or a trinomial (two numbers with product c and sum b)."],
      ["Two points given, ‘slope’, ‘rise over run’, ‘equation of the line’, y = mx + b", 1, "Linear equations. Use m = (y₂ − y₁) ÷ (x₂ − x₁), then substitute a point in y = mx + b to find b."],
      ["Two unknowns and two facts that are EQUAL totals (‘2 kg mangoes and 1 kg bananas cost ₱250…’)", 1, "A system of linear equations. Write two equations and use elimination or substitution. If the totals say ‘at most’ or ‘at least’, it is an inequality (Lesson 5) instead."],
      ["Two triangles with marked sides or angles, ‘congruent’, SSS, SAS, ASA, AAS, CPCTC", 2, "Triangle congruence. Check whether the angle is INCLUDED between the two sides (SAS) or the side is between the two angles (ASA). AAA and SSA do not prove congruence."],
      ["A right triangle, ladder, diagonal of a screen, ‘how far’, two sides known", 2, "Pythagorean theorem: a² + b² = c², where c is the side opposite the right angle (the longest)."],
      ["A fraction with x in the denominator, ‘excluded value’, ‘simplify (x² − 9)/(x + 3)’", 3, "Rational algebraic expressions. Factor top and bottom, set the original denominator to zero for excluded values, then cancel only common FACTORS."],
      ["‘At most’, ‘at least’, ‘not more than’, ‘a budget of’ with two kinds of items", 4, "Linear inequality in two variables. At most / not more than → ≤; at least → ≥. Graph the boundary line and shade using a test point."],
      ["‘Is (2, 3) a solution of 2x + y > 6?’, a shaded half-plane or a dashed line", 4, "Substitute the pair and check if the inequality is true. Dashed line means < or >; solid line means ≤ or ≥."]
    ],
    study: [
      "Memorize the three special-product patterns by writing each one ten times with different numbers, then say the factoring version backwards.",
      "Always check factoring by multiplying the factors back; it takes 30 seconds and catches sign errors.",
      "Draw a quick coordinate grid in your notebook and plot the two points before computing a slope, so you can see whether it should be positive or negative.",
      "In congruence problems, copy the triangles and mark equal parts with ticks and arcs before naming the postulate.",
      "For word problems, circle ‘at most’, ‘at least’ and ‘equal’ first: they decide whether you write an equation or an inequality."
    ]
  },
  activities: [
    {
      title: "Pattern Detective",
      kind: "Practice",
      goal: "Use special-product patterns to multiply quickly and factor polynomials completely.",
      steps: ["Identify the pattern before you multiply or factor.", "Write the answer using the pattern.", "Check every factoring answer by multiplying back."],
      items: [
        ["Expand (x + 6)².", "x² + 2(x)(6) + 36 = x² + 12x + 36."],
        ["Expand (3x − 2)².", "(3x)² − 2(3x)(2) + 2² = 9x² − 12x + 4."],
        ["Find the product (y + 8)(y − 8).", "Sum times difference: y² − 64."],
        ["Factor x² + 9x + 20.", "Two numbers with product 20 and sum 9: 4 and 5. Answer: (x + 4)(x + 5)."],
        ["Factor 2x² − 50 completely.", "GCF first: 2(x² − 25). Difference of squares: 2(x + 5)(x − 5)."],
        ["Mental math: compute 51 × 49 using a special product.", "(50 + 1)(50 − 1) = 50² − 1² = 2,500 − 1 = 2,499."]
      ],
      reflection: "Which pattern do you confuse most often, and what trick will you use to remember the middle term?"
    },
    {
      title: "Tricycle Fare Lines",
      kind: "Practice",
      goal: "Find slopes, write equations of lines and solve systems from real situations.",
      steps: ["Read the fare rule or the two points given.", "Find the slope and the y-intercept.", "For systems, write two equations and use elimination or substitution."],
      items: [
        ["A tricycle charges ₱15 plus ₱5 per kilometre. Write the fare y for x km, and give the slope and y-intercept.", "y = 5x + 15. Slope 5 (₱5 more per km), y-intercept 15 (the starting charge)."],
        ["Using that rule, how much is a 4-km ride?", "y = 5(4) + 15 = ₱35."],
        ["Find the slope of the line through (2, 25) and (6, 45).", "m = (45 − 25) ÷ (6 − 2) = 20 ÷ 4 = 5."],
        ["Write the equation of the line through (0, 3) and (2, −1). Does it rise or fall?", "m = (−1 − 3) ÷ (2 − 0) = −2; b = 3. y = −2x + 3. It falls from left to right (negative slope)."],
        ["3 pandesal and 2 ensaymada cost ₱54; 1 pandesal and 1 ensaymada cost ₱24. Find each price.", "3p + 2e = 54 and p + e = 24. Multiply the second by 2: 2p + 2e = 48. Subtract: p = 6, so e = 18. Pandesal ₱6, ensaymada ₱18."],
        ["Solve by substitution: y = 2x − 1 and x + y = 8.", "x + (2x − 1) = 8 → 3x = 9 → x = 3, y = 5. Solution (3, 5)."]
      ],
      reflection: "What does the slope mean in a fare or pay rule you know, like a load promo or a daily wage?"
    },
    {
      title: "Right Corners and Matching Triangles",
      kind: "Hands-on",
      goal: "Decide when two triangles are congruent and use the Pythagorean theorem to find or check lengths.",
      steps: ["Use a ruler or tape measure on a table, a phone or a door.", "Mark equal parts on any triangle you draw.", "Answer each item and compare with the key."],
      items: [
        ["Two triangles both have sides 5 cm, 7 cm and 9 cm. Are they congruent? By what postulate?", "Yes, by SSS (three pairs of congruent sides)."],
        ["In △ABC and △DEF, ∠A ≅ ∠D, AB ≅ DE and ∠B ≅ ∠E. Are they congruent? Which side matches BC?", "Yes, by ASA (AB is between ∠A and ∠B). By CPCTC, BC ≅ EF."],
        ["Two triangles have all three angles equal (60°, 60°, 60°). Are they congruent?", "Not necessarily. AAA does not prove congruence: one can be bigger than the other."],
        ["A phone screen is 9 cm wide and 12 cm tall. How long is its diagonal?", "c² = 81 + 144 = 225, so c = 15 cm."],
        ["A carpenter measures 60 cm and 80 cm along two edges of a table and 100 cm across. Is the corner a right angle?", "60² + 80² = 3,600 + 6,400 = 10,000 = 100². Yes, by the converse of the Pythagorean theorem."],
        ["A 10-m ladder leans on a wall with its foot 6 m from the wall. How high does it reach?", "6² + b² = 10² → b² = 64 → b = 8 m."]
      ],
      reflection: "How could you check whether a corner of your room or a table is really square using only a tape measure?"
    },
    {
      title: "Fraction Fixer",
      kind: "Practice",
      goal: "Find excluded values and simplify, multiply, divide and add rational algebraic expressions.",
      steps: ["Factor every numerator and denominator.", "Write the excluded values from the original denominators.", "Cancel only common factors, then simplify."],
      items: [
        ["Find the excluded values of (x + 1)/(x² − 4x).", "x² − 4x = x(x − 4) = 0, so x ≠ 0 and x ≠ 4."],
        ["Simplify (x² − 16)/(x² + 4x).", "(x − 4)(x + 4) / [x(x + 4)] = (x − 4)/x, where x ≠ 0 and x ≠ −4."],
        ["Can (x + 5)/(x + 2) be simplified by cancelling x?", "No. x is a term, not a factor. The expression is already in simplest form."],
        ["Multiply: (3x/4) × (8/(9x²)).", "24x/(36x²) = 2/(3x)."],
        ["Divide: (x² − 1)/5 ÷ (x + 1)/10.", "(x − 1)(x + 1)/5 × 10/(x + 1) = 2(x − 1), where x ≠ −1."],
        ["Add: 2/x + 3/(2x).", "LCD = 2x: 4/(2x) + 3/(2x) = 7/(2x)."]
      ],
      reflection: "Why is it dangerous to ‘cancel’ terms that are added? Try it with numbers, like (2 + 3)/(2 + 5)."
    },
    {
      title: "Class Party Budget",
      kind: "Performance",
      goal: "Write, test and graph a linear inequality for a real budget.",
      steps: ["Read the situation and name the variables.", "Write the inequality using the key phrase.", "Test ordered pairs and describe the boundary line and the shaded side."],
      items: [
        ["A tray of spaghetti costs ₱400 and a buko pie costs ₱250. The class can spend at most ₱2,000. Write the inequality (x = trays, y = pies).", "400x + 250y ≤ 2,000."],
        ["Can the class buy 3 trays and 3 pies?", "400(3) + 250(3) = 1,200 + 750 = 1,950 ≤ 2,000. Yes."],
        ["Can the class buy 4 trays and 2 pies?", "1,600 + 500 = 2,100, which is more than 2,000. No."],
        ["Find the intercepts of the boundary line and say whether it is solid or broken.", "If y = 0, x = 5: (5, 0). If x = 0, y = 8: (0, 8). Solid line, because the symbol is ≤."],
        ["Which side do you shade? Use (0, 0) as the test point.", "0 ≤ 2,000 is true, so shade the side that contains the origin."],
        ["They need at least 30 cups of drinks. A bottle fills 6 cups and a pitcher fills 10. Write the inequality and test (2, 1).", "6x + 10y ≥ 30. (2, 1): 12 + 10 = 22, not ≥ 30, so it is not enough."]
      ],
      reflection: "What spending limit do you have each week, and how would you write it as an inequality?"
    }
  ]
});
