registerSubject({
  id: "math", name: "Mathematics", icon: "📐", desc: "Numbers, algebra, geometry, stats, calculus",
  grades: {
    7: {
      course: "Grade 7 Mathematics: Numbers, Beginning Algebra, Ratio and Percent",
      lessons: [
        {
          title: "Sets and the Real Number System",
          summary: "Learn how to group objects into sets, name the different kinds of numbers, and add, subtract, multiply and divide integers and fractions. These skills are the foundation of all high school mathematics.",
          sections: [
            { heading: "What is a set?",
              body: [
                "A set is a well-defined collection of objects. Each object in the set is called an element. We write a set using braces, for example A = {1, 2, 3, 4, 5}. The symbol ∈ means ‘is an element of’, so 3 ∈ A.",
                "Two sets can be combined or compared. The union A ∪ B contains every element that is in A or in B (or in both), written only once. The intersection A ∩ B contains only the elements that are in both sets. A set with no elements is called the empty set, written { } or ∅."
              ] },
            { heading: "Kinds of real numbers",
              body: ["Every number you can place on the number line is a real number. Real numbers are sorted into smaller groups:"],
              list: [
                "Natural (counting) numbers: 1, 2, 3, …",
                "Whole numbers: the natural numbers and 0.",
                "Integers: whole numbers and their negatives: …, −2, −1, 0, 1, 2, …",
                "Rational numbers: numbers that can be written as a fraction a/b where a and b are integers and b is not 0. Examples: ¾, −5 (which is −5/1), 0.75, and 0.333…",
                "Irrational numbers: numbers that cannot be written as such a fraction. Their decimals never end and never repeat. Examples: √2 and π."
              ] },
            { heading: "Operations on integers",
              body: ["The absolute value of a number is its distance from 0, so |−7| = 7. Use these rules:"],
              list: [
                "Adding with the same sign: add the absolute values and keep the sign. (−7) + (−5) = −12.",
                "Adding with different signs: subtract the smaller absolute value from the larger, and use the sign of the number with the larger absolute value. (−8) + 5 = −3.",
                "Subtracting: add the opposite. 4 − (−6) = 4 + 6 = 10.",
                "Multiplying or dividing: same signs give a positive answer; different signs give a negative answer. (−3) × (−4) = 12 and (−12) ÷ 4 = −3."
              ] },
            { heading: "Operations on fractions",
              body: [
                "To add or subtract fractions, first rewrite them with the same denominator (the least common denominator, or LCD), then add or subtract the numerators. To multiply, multiply numerators together and denominators together. To divide, multiply by the reciprocal (the flipped fraction) of the divisor. For example, ⅔ ÷ ⅘ = ⅔ × 5/4 = 10/12 = ⅚."
              ] }
          ],
          examples: [
            { title: "Union and intersection",
              problem: "Let A = {1, 2, 3, 4, 5} and B = {4, 5, 6, 7}. Find A ∪ B and A ∩ B.",
              steps: [
                "For the union, list every element of A: 1, 2, 3, 4, 5.",
                "Add the elements of B that are not yet listed: 6 and 7. Do not repeat 4 and 5.",
                "So A ∪ B = {1, 2, 3, 4, 5, 6, 7}.",
                "For the intersection, look for elements found in both sets. Only 4 and 5 appear in both A and B."
              ],
              answer: "A ∪ B = {1, 2, 3, 4, 5, 6, 7} and A ∩ B = {4, 5}." },
            { title: "Mixed operations on integers",
              problem: "Simplify (−8) + 5 − (−3) × 2.",
              steps: [
                "Follow the order of operations: multiply before adding or subtracting.",
                "(−3) × 2 = −6, because different signs give a negative product.",
                "The expression becomes (−8) + 5 − (−6).",
                "Work from left to right: (−8) + 5 = −3.",
                "Subtracting −6 means adding 6: −3 + 6 = 3."
              ],
              answer: "3" }
          ],
          terms: [
            ["set", "a well-defined collection of objects called elements"],
            ["union (∪)", "the set of all elements found in either of two sets"],
            ["intersection (∩)", "the set of elements found in both of two sets"],
            ["integer", "a whole number, its negative, or zero"],
            ["rational number", "a number that can be written as a fraction of two integers, with a non-zero denominator"],
            ["absolute value", "the distance of a number from zero on the number line"]
          ],
          points: [
            "Union means ‘in A or B’; intersection means ‘in both A and B’.",
            "Rational numbers have decimals that end or repeat; irrational numbers such as √2 and π do not.",
            "Subtracting a number is the same as adding its opposite.",
            "In multiplication and division, same signs give positive and different signs give negative.",
            "Fractions need a common denominator before you add or subtract them."
          ]
        },
        {
          title: "Algebraic Expressions and Linear Equations",
          summary: "Algebra uses letters to stand for numbers we do not know yet. In this lesson you will translate words into expressions, simplify and evaluate them, and solve linear equations in one variable.",
          sections: [
            { heading: "The language of algebra",
              body: [
                "A variable is a letter, such as x or n, that stands for a number. A constant is a fixed number, such as 7. An algebraic expression combines variables, constants and operations, for example 3x + 7. The parts separated by + or − signs are called terms. In the term 3x, the number 3 is the coefficient (the number multiplied by the variable).",
                "Word phrases can be translated into expressions. Be careful with ‘less than’, because it reverses the order."
              ],
              list: [
                "‘the sum of a number and 9’ → n + 9",
                "‘twice a number’ → 2n",
                "‘seven less than twice a number’ → 2n − 7",
                "‘a number divided by 4’ → n/4"
              ] },
            { heading: "Simplifying and evaluating",
              body: [
                "Like terms have exactly the same variable part, such as 4x and −x, or 3y and 2y. To simplify an expression, combine like terms by adding their coefficients. For example, 4x + 3y − x + 2y = (4x − x) + (3y + 2y) = 3x + 5y. Unlike terms such as 3x and 5y cannot be combined.",
                "To evaluate an expression, replace each variable with its given value and compute. Put negative values inside parentheses so that signs are not lost."
              ] },
            { heading: "Solving linear equations",
              body: [
                "An equation says that two expressions are equal, for example 2x − 9 = 15. To solve it means to find the value of the variable that makes it true. Think of an equation as a balanced weighing scale: whatever you do to one side, you must do to the other side."
              ],
              list: [
                "Step 1: Simplify each side (remove parentheses, combine like terms).",
                "Step 2: Add or subtract to bring variable terms to one side and constants to the other.",
                "Step 3: Multiply or divide to make the coefficient of the variable equal to 1.",
                "Step 4: Check by substituting your answer into the original equation."
              ] }
          ],
          examples: [
            { title: "Evaluating an expression",
              problem: "Evaluate 3x² − 2x + 5 when x = −2.",
              steps: [
                "Substitute −2 for x using parentheses: 3(−2)² − 2(−2) + 5.",
                "Work out the power first: (−2)² = (−2) × (−2) = 4.",
                "Multiply: 3 × 4 = 12, and −2 × (−2) = +4.",
                "Add: 12 + 4 + 5 = 21."
              ],
              answer: "21" },
            { title: "A word problem with an equation",
              problem: "Ana bought 4 notebooks of the same price and a ballpen that costs ₱15. She paid ₱135 in all. How much is one notebook?",
              steps: [
                "Let n be the price of one notebook in pesos.",
                "Four notebooks cost 4n. With the ballpen, the total is 4n + 15.",
                "Write the equation: 4n + 15 = 135.",
                "Subtract 15 from both sides: 4n = 120.",
                "Divide both sides by 4: n = 30.",
                "Check: 4(30) + 15 = 120 + 15 = 135. Correct."
              ],
              answer: "One notebook costs ₱30." }
          ],
          terms: [
            ["variable", "a letter that stands for an unknown or changing number"],
            ["coefficient", "the number multiplied by a variable, such as 3 in 3x"],
            ["term", "a part of an expression separated from other parts by + or − signs"],
            ["like terms", "terms with exactly the same variable part"],
            ["equation", "a statement that two expressions are equal"],
            ["solution", "the value of the variable that makes an equation true"]
          ],
          points: [
            "Only like terms can be combined.",
            "‘Less than’ reverses the order: seven less than 2n is 2n − 7.",
            "Do the same operation on both sides of an equation to keep it balanced.",
            "Always check your solution in the original equation."
          ]
        },
        {
          title: "Ratio, Proportion and Percent",
          summary: "Ratios, proportions and percents let us compare quantities. You use them every day when computing prices at the palengke, discounts at the mall, and fare increases.",
          sections: [
            { heading: "Ratio",
              body: [
                "A ratio compares two quantities by division. If a class has 18 boys and 24 girls, the ratio of boys to girls is 18:24, also written 18/24. Like a fraction, a ratio can be simplified by dividing both numbers by their greatest common factor. Here the greatest common factor is 6, so 18:24 = 3:4. This means there are 3 boys for every 4 girls.",
                "Order matters. The ratio of girls to boys is 4:3, which is a different ratio."
              ] },
            { heading: "Proportion",
              body: [
                "A proportion is a statement that two ratios are equal, such as 4/6 = 10/15. In a proportion, the cross products are equal: 4 × 15 = 6 × 10 = 60. We use this fact to find a missing number.",
                "To solve 4/6 = x/15, cross-multiply to get 6x = 4 × 15 = 60, then divide by 6 to get x = 10."
              ] },
            { heading: "Percent",
              body: [
                "Percent means ‘per hundred’. So 15% means 15/100 or 0.15. To change a percent to a decimal, move the decimal point two places to the left. To find a percent of a number, change the percent to a decimal and multiply. For example, 15% of 240 is 0.15 × 240 = 36."
              ],
              list: [
                "Discount = rate of discount × original price",
                "Sale price = original price − discount",
                "Percent change = (amount of change ÷ original amount) × 100%"
              ] },
            { heading: "Percent increase and decrease",
              body: [
                "Suppose the minimum jeepney fare rises from ₱12 to ₱15. The amount of change is ₱3. Compare this to the original fare: 3 ÷ 12 = 0.25 = 25%. The fare increased by 25%. Always divide by the original amount, not the new amount."
              ] }
          ],
          examples: [
            { title: "Buying rice using a proportion",
              problem: "At the palengke, 3 kilograms of rice cost ₱165. At the same price per kilogram, how much do 5 kilograms cost?",
              steps: [
                "Let c be the cost of 5 kg. Write a proportion comparing kilograms to pesos: 3/165 = 5/c.",
                "Cross-multiply: 3 × c = 165 × 5.",
                "Compute the right side: 165 × 5 = 825, so 3c = 825.",
                "Divide both sides by 3: c = 275.",
                "Check with the unit price: ₱165 ÷ 3 = ₱55 per kg, and ₱55 × 5 = ₱275."
              ],
              answer: "5 kilograms cost ₱275." },
            { title: "Finding a sale price",
              problem: "A shirt with an original price of ₱450 is on sale at 20% off. How much is the sale price?",
              steps: [
                "Change 20% to a decimal: 20% = 0.20.",
                "Find the discount: 0.20 × ₱450 = ₱90.",
                "Subtract the discount from the original price: ₱450 − ₱90 = ₱360.",
                "Check another way: paying 80% of the price gives 0.80 × ₱450 = ₱360."
              ],
              answer: "The sale price is ₱360." }
          ],
          terms: [
            ["ratio", "a comparison of two quantities by division"],
            ["proportion", "a statement that two ratios are equal"],
            ["cross products", "the products you get when you multiply diagonally across a proportion"],
            ["percent", "a ratio that compares a number to 100"],
            ["discount", "the amount taken off the original price"]
          ],
          points: [
            "Simplify a ratio by dividing both numbers by their greatest common factor.",
            "In a true proportion, the cross products are equal.",
            "To find a percent of a number, change the percent to a decimal and multiply.",
            "Percent change always compares the change to the original amount."
          ]
        }
      ],
      questions: [
        ["If A = {2, 4, 6, 8} and B = {4, 8, 12}, what is A ∩ B?", "{4, 8}", "{2, 4, 6, 8, 12}", "{2, 6, 12}", "{4, 8, 12}", 0, "The intersection contains only the elements found in both sets. Only 4 and 8 are in both A and B."],
        ["What is (−7) + (−5)?", "−12", "12", "−2", "2", 0, "When the signs are the same, add the absolute values (7 + 5 = 12) and keep the common sign, which is negative."],
        ["Which of the following is an irrational number?", "√2", "0.75", "−3", "⅔", 0, "√2 cannot be written as a fraction of two integers; its decimal never ends or repeats. The others can all be written as fractions."],
        ["What is ¾ + ½?", "5/4", "4/6", "3/8", "3/2", 0, "Use the common denominator 4: ¾ + 2/4 = 5/4, which is 1¼."],
        ["Simplify: 4x + 3y − x + 2y", "3x + 5y", "5x + 5y", "3x + y", "8xy", 1, "Combine like terms: 4x − x = 3x and 3y + 2y = 5y. Unlike terms cannot be combined further."],
        ["Solve for x: 2x − 9 = 15", "x = 12", "x = 3", "x = 6", "x = 24", 1, "Add 9 to both sides to get 2x = 24, then divide by 2 to get x = 12. Check: 2(12) − 9 = 15."],
        ["What is the value of 5a − b² when a = 4 and b = 3?", "11", "14", "29", "17", 1, "Substitute: 5(4) − 3² = 20 − 9 = 11."],
        ["Which expression means ‘seven less than twice a number n’?", "2n − 7", "7 − 2n", "2(n − 7)", "7n − 2", 1, "Twice a number is 2n. ‘Seven less than’ means 7 is taken away from it, giving 2n − 7."],
        ["What is the ratio 18:24 in simplest form?", "3:4", "2:3", "4:3", "6:7", 2, "Divide both numbers by their greatest common factor, 6: 18 ÷ 6 = 3 and 24 ÷ 6 = 4."],
        ["Solve the proportion 4/6 = x/15.", "x = 10", "x = 9", "x = 12", "x = 13", 2, "Cross-multiply: 6x = 4 × 15 = 60, so x = 10."],
        ["What is 15% of 240?", "36", "24", "16", "360", 2, "Change 15% to 0.15 and multiply: 0.15 × 240 = 36."],
        ["A jeepney fare rises from ₱12 to ₱15. What is the percent increase?", "25%", "20%", "3%", "80%", 2, "The change is ₱3. Divide by the original fare: 3 ÷ 12 = 0.25 = 25%."]
      ]
    },
    8: {
      course: "Grade 8 Mathematics: Factoring, Linear Equations and Triangle Geometry",
      lessons: [
        {
          title: "Special Products and Factoring Polynomials",
          summary: "Special products are shortcuts for multiplying certain polynomials. Factoring is the reverse process: rewriting a polynomial as a product. Both are needed for solving equations in later grades.",
          sections: [
            { heading: "Polynomials and special products",
              body: [
                "A polynomial is an expression made of terms added or subtracted, where the variables have whole-number exponents, such as x² + 7x + 12. A polynomial with two terms is a binomial; one with three terms is a trinomial.",
                "Some products appear so often that we memorize their patterns:"
              ],
              list: [
                "Square of a binomial: (a + b)² = a² + 2ab + b² and (a − b)² = a² − 2ab + b²",
                "Sum and difference of two terms: (a + b)(a − b) = a² − b²",
                "Product of two binomials: (x + m)(x + n) = x² + (m + n)x + mn"
              ] },
            { heading: "Using the patterns",
              body: [
                "To expand (x + 4)², use a = x and b = 4: x² + 2(x)(4) + 4² = x² + 8x + 16. A common mistake is to write x² + 16 and forget the middle term 8x.",
                "To expand (2x + 3)², use a = 2x and b = 3: (2x)² + 2(2x)(3) + 3² = 4x² + 12x + 9."
              ] },
            { heading: "Factoring: working backwards",
              body: ["To factor a polynomial is to write it as a product of simpler polynomials called factors. Try these methods in order:"],
              list: [
                "Greatest common factor (GCF): take out the largest factor shared by all terms. For 12x³ + 18x², the GCF is 6x², so 12x³ + 18x² = 6x²(2x + 3).",
                "Difference of two squares: a² − b² = (a + b)(a − b). So x² − 49 = (x + 7)(x − 7).",
                "Trinomial x² + bx + c: find two numbers whose product is c and whose sum is b. For x² + 5x + 6, the numbers are 2 and 3, so the factors are (x + 2)(x + 3).",
                "Perfect square trinomial: a² + 2ab + b² = (a + b)². So x² + 8x + 16 = (x + 4)²."
              ] },
            { heading: "Checking your factors",
              body: ["You can always check factoring by multiplying the factors back. If the product is the original polynomial, your answer is correct. A polynomial is factored completely when none of its factors can be factored further."] }
          ],
          examples: [
            { title: "Factoring completely",
              problem: "Factor 3x² − 12 completely.",
              steps: [
                "Look for a GCF first. Both 3x² and 12 are divisible by 3.",
                "Take out the GCF: 3x² − 12 = 3(x² − 4).",
                "Look inside the parentheses. x² − 4 is a difference of two squares, because x² = (x)² and 4 = 2².",
                "Apply a² − b² = (a + b)(a − b): x² − 4 = (x + 2)(x − 2).",
                "Check: (x + 2)(x − 2) = x² − 4, and 3(x² − 4) = 3x² − 12."
              ],
              answer: "3(x + 2)(x − 2)" },
            { title: "Factoring a trinomial",
              problem: "Factor x² − 5x − 14.",
              steps: [
                "We need two numbers whose product is −14 and whose sum is −5.",
                "Since the product is negative, one number is positive and the other is negative.",
                "List pairs with product −14: 1 and −14, −1 and 14, 2 and −7, −2 and 7.",
                "Find the pair with sum −5: 2 + (−7) = −5.",
                "Write the factors: (x + 2)(x − 7).",
                "Check: x² − 7x + 2x − 14 = x² − 5x − 14."
              ],
              answer: "(x + 2)(x − 7)" }
          ],
          terms: [
            ["polynomial", "an expression of terms whose variables have whole-number exponents"],
            ["binomial", "a polynomial with exactly two terms"],
            ["factor", "one of the expressions multiplied together to make a product"],
            ["greatest common factor (GCF)", "the largest factor shared by all the terms"],
            ["difference of two squares", "an expression of the form a² − b², which factors as (a + b)(a − b)"]
          ],
          points: [
            "(a + b)² = a² + 2ab + b²: never forget the middle term 2ab.",
            "(a + b)(a − b) = a² − b².",
            "When factoring, always look for a GCF first.",
            "For x² + bx + c, find two numbers with product c and sum b.",
            "Check factoring by multiplying the factors back."
          ]
        },
        {
          title: "Linear Equations in Two Variables, Slope and Systems",
          summary: "A linear equation in two variables has a straight line as its graph. You will learn to find the slope of a line, write its equation, and solve two linear equations at the same time.",
          sections: [
            { heading: "Lines on the coordinate plane",
              body: [
                "Points on the coordinate plane are named by ordered pairs (x, y). The x-coordinate tells how far left or right the point is, and the y-coordinate tells how far up or down.",
                "An equation such as y = 2x − 3 is a linear equation in two variables. Its solutions are all the ordered pairs that make it true. For example, (4, 5) is a solution because 2(4) − 3 = 5. If you plot all the solutions, they form a straight line."
              ] },
            { heading: "Slope",
              body: [
                "The slope of a line measures its steepness. It is the ratio of the rise (vertical change) to the run (horizontal change) between any two points on the line:",
                "slope m = (y₂ − y₁) ÷ (x₂ − x₁)",
                "A line that rises from left to right has a positive slope. A line that falls from left to right has a negative slope. A horizontal line has slope 0, and the slope of a vertical line is undefined."
              ] },
            { heading: "Slope-intercept form",
              body: [
                "The equation y = mx + b is called the slope-intercept form. Here m is the slope and b is the y-intercept, the y-value where the line crosses the y-axis. In y = −4x + 7, the slope is −4 and the y-intercept is 7."
              ] },
            { heading: "Systems of linear equations",
              body: ["A system of linear equations is a set of two (or more) equations with the same variables. Its solution is the ordered pair that makes both equations true: the point where the two lines meet. There are three common methods:"],
              list: [
                "Graphing: draw both lines and read the point of intersection.",
                "Substitution: solve one equation for one variable, then substitute into the other equation.",
                "Elimination: add or subtract the equations so that one variable disappears."
              ] }
          ],
          examples: [
            { title: "Slope and equation of a line",
              problem: "Find the slope and the equation of the line through the points (1, 2) and (4, 11).",
              steps: [
                "Label the points: (x₁, y₁) = (1, 2) and (x₂, y₂) = (4, 11).",
                "Slope: m = (11 − 2) ÷ (4 − 1) = 9 ÷ 3 = 3.",
                "Use y = mx + b with m = 3 and the point (1, 2): 2 = 3(1) + b.",
                "Solve for b: 2 = 3 + b, so b = −1.",
                "The equation is y = 3x − 1.",
                "Check with the other point: 3(4) − 1 = 11. Correct."
              ],
              answer: "Slope is 3; the equation is y = 3x − 1." },
            { title: "Solving a system by elimination",
              problem: "At a fruit stand, 2 kg of mangoes and 1 kg of bananas cost ₱250. One kilogram of mangoes and 1 kg of bananas cost ₱150. Find the price per kilogram of each fruit.",
              steps: [
                "Let m be the price of 1 kg of mangoes and b the price of 1 kg of bananas.",
                "Write the system: 2m + b = 250 and m + b = 150.",
                "Subtract the second equation from the first to eliminate b: (2m + b) − (m + b) = 250 − 150.",
                "This gives m = 100.",
                "Substitute m = 100 into m + b = 150: 100 + b = 150, so b = 50.",
                "Check in the first equation: 2(100) + 50 = 250. Correct."
              ],
              answer: "Mangoes cost ₱100 per kg and bananas cost ₱50 per kg." }
          ],
          terms: [
            ["ordered pair", "two numbers (x, y) that give the location of a point"],
            ["slope", "the steepness of a line; rise divided by run"],
            ["y-intercept", "the y-value of the point where a line crosses the y-axis"],
            ["slope-intercept form", "the equation y = mx + b, where m is the slope and b is the y-intercept"],
            ["system of linear equations", "two or more linear equations solved together"]
          ],
          points: [
            "Slope = (y₂ − y₁) ÷ (x₂ − x₁); subtract in the same order on top and bottom.",
            "In y = mx + b, m is the slope and b is the y-intercept.",
            "A point is on a line if its coordinates make the equation true.",
            "The solution of a system is the point that satisfies both equations."
          ]
        },
        {
          title: "Triangle Congruence and the Pythagorean Theorem",
          summary: "Congruent triangles have exactly the same size and shape. The Pythagorean theorem relates the three sides of a right triangle. Builders, carpenters and engineers use both ideas.",
          sections: [
            { heading: "Congruent triangles",
              body: [
                "Two figures are congruent if they have the same shape and the same size. The symbol for congruent is ≅. If △ABC ≅ △DEF, the order of the letters tells us which parts match: A matches D, B matches E, and C matches F. So side AB matches DE, side BC matches EF, and side AC matches DF.",
                "Corresponding parts of congruent triangles are congruent. This fact is often shortened to CPCTC."
              ] },
            { heading: "Ways to prove triangles congruent",
              body: ["You do not need to check all six parts (three sides and three angles). Any of these is enough:"],
              list: [
                "SSS (Side-Side-Side): the three sides of one triangle are congruent to the three sides of the other.",
                "SAS (Side-Angle-Side): two sides and the included angle (the angle between them) are congruent.",
                "ASA (Angle-Side-Angle): two angles and the included side (the side between them) are congruent.",
                "AAS (Angle-Angle-Side): two angles and a non-included side are congruent."
              ] },
            { heading: "What does not work",
              body: ["AAA (three pairs of equal angles) does not prove congruence, because triangles can have the same angles but different sizes. SSA (two sides and an angle that is not between them) also does not prove congruence in general."] },
            { heading: "The Pythagorean theorem",
              body: [
                "A right triangle has one 90° angle. The side opposite the right angle is the hypotenuse; it is always the longest side. The other two sides are the legs.",
                "The Pythagorean theorem says: in a right triangle with legs a and b and hypotenuse c, a² + b² = c². For legs 6 and 8, c² = 36 + 64 = 100, so c = 10.",
                "The converse is also true: if the sides of a triangle satisfy a² + b² = c², where c is the longest side, then it is a right triangle. The sides 9, 12 and 15 form a right triangle because 81 + 144 = 225 = 15²."
              ] }
          ],
          examples: [
            { title: "Choosing a congruence postulate",
              problem: "In △ABC and △DEF, AB = DE = 5 cm, ∠B = ∠E = 60°, and BC = EF = 7 cm. Are the triangles congruent? Which side of △DEF is congruent to AC?",
              steps: [
                "List what is given: two pairs of congruent sides (AB and DE, BC and EF) and one pair of congruent angles (∠B and ∠E).",
                "Check the position of the angle. ∠B is formed by sides AB and BC, so it is the included angle. In the same way, ∠E is between DE and EF.",
                "Two sides and the included angle are congruent, so the triangles are congruent by SAS.",
                "Write the correspondence: A ↔ D, B ↔ E, C ↔ F, so △ABC ≅ △DEF.",
                "By CPCTC, side AC corresponds to side DF."
              ],
              answer: "Yes, △ABC ≅ △DEF by SAS, and AC ≅ DF." },
            { title: "A ladder against a wall",
              problem: "A 13-metre ladder leans against a wall. Its foot is 5 metres from the base of the wall. How high up the wall does the ladder reach?",
              steps: [
                "The wall, the ground and the ladder form a right triangle. The ladder is the hypotenuse, so c = 13.",
                "One leg is the distance on the ground: a = 5. The other leg b is the height we want.",
                "Use a² + b² = c²: 5² + b² = 13².",
                "Compute the squares: 25 + b² = 169.",
                "Subtract 25: b² = 144.",
                "Take the positive square root: b = 12."
              ],
              answer: "The ladder reaches 12 metres up the wall." }
          ],
          terms: [
            ["congruent", "having exactly the same size and shape"],
            ["included angle", "the angle formed between two given sides"],
            ["CPCTC", "corresponding parts of congruent triangles are congruent"],
            ["hypotenuse", "the longest side of a right triangle, opposite the right angle"],
            ["leg", "either of the two sides that form the right angle"]
          ],
          points: [
            "Triangles can be proved congruent by SSS, SAS, ASA or AAS.",
            "AAA and SSA do not prove congruence.",
            "The order of letters in a congruence statement shows the matching parts.",
            "In a right triangle, a² + b² = c², where c is the hypotenuse.",
            "The Pythagorean theorem works only for right triangles."
          ]
        }
      ],
      questions: [
        ["What is the expanded form of (x + 4)²?", "x² + 8x + 16", "x² + 16", "x² + 4x + 16", "x² + 8x + 8", 0, "Use (a + b)² = a² + 2ab + b²: x² + 2(x)(4) + 4² = x² + 8x + 16."],
        ["What are the factors of x² − 49?", "(x + 7)(x − 7)", "(x − 7)(x − 7)", "(x + 7)(x + 7)", "(x − 49)(x + 1)", 0, "x² − 49 is a difference of two squares, x² − 7², which factors as (x + 7)(x − 7)."],
        ["What are the factors of x² + 5x + 6?", "(x + 2)(x + 3)", "(x + 1)(x + 6)", "(x − 2)(x − 3)", "(x + 5)(x + 1)", 0, "The two numbers with product 6 and sum 5 are 2 and 3, so the factors are (x + 2)(x + 3)."],
        ["What is the greatest common factor of 12x³ and 18x²?", "6x²", "6x³", "2x²", "36x³", 0, "The largest number dividing both 12 and 18 is 6, and the highest power of x in both terms is x²."],
        ["What is the slope of the line through (2, 3) and (6, 11)?", "2", "½", "4", "8", 1, "Slope = (11 − 3) ÷ (6 − 2) = 8 ÷ 4 = 2."],
        ["For the line y = −4x + 7, what are the slope and the y-intercept?", "slope −4, y-intercept 7", "slope 7, y-intercept −4", "slope 4, y-intercept 7", "slope −4, y-intercept −7", 1, "In y = mx + b, m is the slope and b is the y-intercept, so m = −4 and b = 7."],
        ["What is the solution of the system x + y = 10 and x − y = 4?", "(7, 3)", "(3, 7)", "(6, 4)", "(5, 5)", 1, "Adding the equations gives 2x = 14, so x = 7. Then 7 + y = 10 gives y = 3."],
        ["Which point lies on the line y = 2x − 3?", "(4, 5)", "(5, 4)", "(2, 3)", "(0, 3)", 1, "Substituting x = 4 gives y = 2(4) − 3 = 5, so (4, 5) makes the equation true. The other points do not."],
        ["The legs of a right triangle are 6 cm and 8 cm. How long is the hypotenuse?", "10 cm", "14 cm", "12 cm", "100 cm", 2, "c² = 6² + 8² = 36 + 64 = 100, so c = √100 = 10 cm."],
        ["Two angles and the side between them in one triangle are congruent to the matching parts of another triangle. Which postulate proves the triangles congruent?", "ASA", "SAS", "SSS", "SSA", 2, "Two angles and the included side is the Angle-Side-Angle (ASA) postulate."],
        ["Which set of side lengths forms a right triangle?", "9, 12, 15", "4, 5, 6", "5, 10, 12", "6, 7, 9", 2, "9² + 12² = 81 + 144 = 225 = 15². The other sets do not satisfy a² + b² = c²."],
        ["If △ABC ≅ △DEF, which side is congruent to BC?", "EF", "DE", "DF", "AC", 2, "The order of the letters gives the matching: B ↔ E and C ↔ F, so BC corresponds to EF."]
      ]
    },
    9: {
      course: "Grade 9 Mathematics: Quadratics, Variation, Radicals and Trigonometry",
      lessons: [
        {
          title: "Quadratic Equations and Functions",
          summary: "A quadratic equation contains the square of the variable. You will learn three tools: factoring, the quadratic formula and the discriminant, and you will find the vertex of a parabola.",
          sections: [
            { heading: "What is a quadratic equation?",
              body: [
                "A quadratic equation in standard form is ax² + bx + c = 0, where a, b and c are numbers and a is not 0. The solutions are also called roots. A quadratic equation can have two, one or no real roots.",
                "Before solving, always move every term to one side so that the other side is 0."
              ] },
            { heading: "Solving by factoring",
              body: [
                "The zero product property says: if a product is 0, then at least one of its factors is 0. So if (x − 2)(x − 5) = 0, then x − 2 = 0 or x − 5 = 0, which gives x = 2 or x = 5.",
                "To solve x² − 7x + 10 = 0, factor the left side into (x − 2)(x − 5) and use the property."
              ] },
            { heading: "The quadratic formula and the discriminant",
              body: [
                "Not every quadratic can be factored easily. The quadratic formula works for all of them:",
                "x = (−b ± √(b² − 4ac)) ÷ (2a)",
                "The expression under the radical sign, b² − 4ac, is called the discriminant. It tells us the number of real roots without solving:"
              ],
              list: [
                "If b² − 4ac is positive, there are two different real roots.",
                "If b² − 4ac is zero, there is exactly one real root (a repeated root).",
                "If b² − 4ac is negative, there are no real roots."
              ] },
            { heading: "Quadratic functions and the vertex",
              body: [
                "The graph of y = ax² + bx + c is a U-shaped curve called a parabola. It opens upward if a is positive and downward if a is negative. The turning point of the parabola is the vertex. It is the lowest point when the parabola opens upward and the highest point when it opens downward.",
                "The x-coordinate of the vertex is h = −b ÷ (2a). Substitute h into the function to get the y-coordinate k. For y = x² − 4x + 3: h = −(−4) ÷ 2(1) = 2, and k = 2² − 4(2) + 3 = −1. The vertex is (2, −1)."
              ] }
          ],
          examples: [
            { title: "Solving by factoring",
              problem: "Solve x² − 5x + 6 = 0.",
              steps: [
                "The equation is already in standard form with 0 on one side.",
                "Find two numbers with product 6 and sum −5: these are −2 and −3.",
                "Factor: (x − 2)(x − 3) = 0.",
                "Use the zero product property: x − 2 = 0 or x − 3 = 0.",
                "Solve each: x = 2 or x = 3.",
                "Check x = 2: 4 − 10 + 6 = 0. Check x = 3: 9 − 15 + 6 = 0."
              ],
              answer: "x = 2 or x = 3" },
            { title: "Using the quadratic formula",
              problem: "Solve 2x² + 3x − 2 = 0.",
              steps: [
                "Identify a = 2, b = 3, c = −2.",
                "Compute the discriminant: b² − 4ac = 3² − 4(2)(−2) = 9 + 16 = 25.",
                "Since 25 is positive, expect two real roots. √25 = 5.",
                "Substitute into the formula: x = (−3 ± 5) ÷ (2 × 2) = (−3 ± 5) ÷ 4.",
                "Using +: x = (−3 + 5) ÷ 4 = 2 ÷ 4 = ½.",
                "Using −: x = (−3 − 5) ÷ 4 = −8 ÷ 4 = −2.",
                "Check x = −2: 2(4) + 3(−2) − 2 = 8 − 6 − 2 = 0."
              ],
              answer: "x = ½ or x = −2" }
          ],
          terms: [
            ["quadratic equation", "an equation that can be written as ax² + bx + c = 0, with a not equal to 0"],
            ["root", "a solution of an equation"],
            ["zero product property", "if a product equals 0, at least one factor equals 0"],
            ["discriminant", "the value b² − 4ac, which tells the number of real roots"],
            ["parabola", "the U-shaped graph of a quadratic function"],
            ["vertex", "the turning point (highest or lowest point) of a parabola"]
          ],
          points: [
            "Write the equation in the form ax² + bx + c = 0 before solving.",
            "The quadratic formula solves every quadratic equation.",
            "Positive discriminant: two real roots; zero: one; negative: none.",
            "The vertex of y = ax² + bx + c has x-coordinate −b ÷ (2a)."
          ]
        },
        {
          title: "Variation and Radicals",
          summary: "Variation describes how one quantity changes when another changes. Radicals are expressions with roots, such as √72. Both are used in science formulas and in measurement.",
          sections: [
            { heading: "Direct variation",
              body: [
                "We say y varies directly as x if y = kx for some fixed number k, called the constant of variation. When x increases, y increases at the same rate; when x doubles, y doubles.",
                "Example: a worker’s pay varies directly as the hours worked. If the pay is ₱600 for 8 hours, then k = 600 ÷ 8 = 75. For 12 hours, the pay is 75 × 12 = ₱900."
              ] },
            { heading: "Inverse variation",
              body: [
                "We say y varies inversely as x if y = k/x, which is the same as xy = k. When x increases, y decreases; when x doubles, y is cut in half.",
                "Example: the time needed to travel a fixed distance varies inversely as the speed. The faster you go, the less time you need."
              ],
              list: [
                "Step 1: Write the equation (y = kx or y = k/x).",
                "Step 2: Substitute the given pair of values to find k.",
                "Step 3: Rewrite the equation with the value of k and use it to find the unknown."
              ] },
            { heading: "Simplifying radicals",
              body: [
                "The symbol √ is the radical sign, and the number under it is the radicand. √25 = 5 because 5² = 25.",
                "To simplify a square root, look for the largest perfect square factor of the radicand (4, 9, 16, 25, 36, …) and use the rule √(ab) = √a × √b. For example, √48 = √(16 × 3) = √16 × √3 = 4√3."
              ] },
            { heading: "Operations on radicals",
              body: [
                "Like radicals have the same radicand, such as 3√5 and 2√5. Add or subtract them the way you combine like terms: 3√5 + 2√5 = 5√5. The radicand stays the same. Unlike radicals such as √2 and √3 cannot be combined.",
                "To remove a radical from a denominator (called rationalizing), multiply the top and bottom by that radical: 6/√3 = (6 × √3)/(√3 × √3) = 6√3/3 = 2√3."
              ] }
          ],
          examples: [
            { title: "Inverse variation with workers",
              problem: "The number of days needed to finish painting a barangay hall varies inversely as the number of workers. If 6 workers can finish in 10 days, how many days will 15 workers need, working at the same rate?",
              steps: [
                "Let d be the number of days and w the number of workers. Inverse variation means d = k/w.",
                "Substitute d = 10 and w = 6: 10 = k/6.",
                "Solve for k: k = 10 × 6 = 60.",
                "The equation is d = 60/w.",
                "Substitute w = 15: d = 60 ÷ 15 = 4.",
                "This makes sense: more workers, fewer days."
              ],
              answer: "15 workers need 4 days." },
            { title: "Adding and subtracting radicals",
              problem: "Simplify √72 + √50 − √8.",
              steps: [
                "Simplify each radical by taking out the largest perfect square factor.",
                "√72 = √(36 × 2) = 6√2.",
                "√50 = √(25 × 2) = 5√2.",
                "√8 = √(4 × 2) = 2√2.",
                "Now all three are like radicals: 6√2 + 5√2 − 2√2.",
                "Combine the coefficients: 6 + 5 − 2 = 9."
              ],
              answer: "9√2" }
          ],
          terms: [
            ["direct variation", "a relationship of the form y = kx"],
            ["inverse variation", "a relationship of the form y = k/x, or xy = k"],
            ["constant of variation", "the fixed number k in a variation equation"],
            ["radicand", "the number or expression under the radical sign"],
            ["like radicals", "radicals with the same radicand and the same kind of root"],
            ["rationalize", "to rewrite a fraction so that its denominator has no radical"]
          ],
          points: [
            "Direct variation: y = kx, so k = y ÷ x.",
            "Inverse variation: y = k/x, so k = xy.",
            "Simplify √n by taking out the largest perfect square factor.",
            "Only like radicals can be added or subtracted."
          ]
        },
        {
          title: "Similarity and Right-Triangle Trigonometry",
          summary: "Similar triangles have the same shape but not always the same size. Trigonometry uses the ratios of sides in a right triangle to find unknown lengths, such as the height of a tree or a building.",
          sections: [
            { heading: "Similar triangles",
              body: [
                "Two triangles are similar (symbol ∼) if their corresponding angles are equal and their corresponding sides are proportional. Proportional means that the ratios of matching sides are all equal. This common ratio is called the scale factor.",
                "A quick test is AA similarity: if two angles of one triangle are equal to two angles of another triangle, the triangles are similar.",
                "For example, a triangle with sides 6, 8 and 10 is similar to a triangle with sides 9, 12 and 15, because 9/6 = 12/8 = 15/10 = 1.5."
              ] },
            { heading: "The three basic trigonometric ratios",
              body: [
                "In a right triangle, pick one of the acute angles and call it θ (theta). The side across from θ is the opposite side. The side next to θ that is not the hypotenuse is the adjacent side. The hypotenuse is opposite the right angle.",
                "Remember the ratios with the word SOH-CAH-TOA:"
              ],
              list: [
                "SOH: sin θ = opposite ÷ hypotenuse",
                "CAH: cos θ = adjacent ÷ hypotenuse",
                "TOA: tan θ = opposite ÷ adjacent"
              ] },
            { heading: "Trying the ratios",
              body: [
                "Consider a right triangle with sides 5, 12 and 13. Let θ be the angle opposite the side 5. Then the adjacent side is 12 and the hypotenuse is 13. So sin θ = 5/13, cos θ = 12/13 and tan θ = 5/12.",
                "Some values are worth memorizing: sin 30° = ½, cos 60° = ½, and tan 45° = 1."
              ] },
            { heading: "Angles of elevation and depression",
              body: ["The angle of elevation is the angle from the horizontal up to an object above you. The angle of depression is the angle from the horizontal down to an object below you. In problems, draw a right triangle, label what you know, and choose the ratio that connects the known side with the unknown side."] }
          ],
          examples: [
            { title: "Height of a flagpole using shadows",
              problem: "A student 1.5 m tall casts a shadow 2 m long. At the same time, the school flagpole casts a shadow 12 m long. How tall is the flagpole?",
              steps: [
                "The sun’s rays hit the student and the flagpole at the same angle, and both stand at 90° to the ground. By AA, the two triangles are similar.",
                "Let h be the height of the flagpole. Corresponding sides are proportional: height ÷ shadow is the same for both.",
                "Write the proportion: h/12 = 1.5/2.",
                "Cross-multiply: 2h = 1.5 × 12 = 18.",
                "Divide by 2: h = 9."
              ],
              answer: "The flagpole is 9 m tall." },
            { title: "Height of a kite",
              problem: "A kite string is 50 m long and pulled straight. It makes an angle of 30° with the level ground. How high is the kite above the ground?",
              steps: [
                "Draw a right triangle. The string is the hypotenuse (50 m). The height h is opposite the 30° angle.",
                "We know the hypotenuse and want the opposite side, so use sine (SOH).",
                "sin 30° = h ÷ 50.",
                "Since sin 30° = ½, we have ½ = h ÷ 50.",
                "Multiply both sides by 50: h = 25."
              ],
              answer: "The kite is 25 m above the ground." }
          ],
          terms: [
            ["similar triangles", "triangles with equal corresponding angles and proportional corresponding sides"],
            ["scale factor", "the common ratio of corresponding sides of similar figures"],
            ["sine (sin)", "the ratio opposite ÷ hypotenuse"],
            ["cosine (cos)", "the ratio adjacent ÷ hypotenuse"],
            ["tangent (tan)", "the ratio opposite ÷ adjacent"],
            ["angle of elevation", "the angle measured from the horizontal up to the line of sight"]
          ],
          points: [
            "Similar triangles have the same shape; their sides are proportional.",
            "Two equal pairs of angles (AA) are enough to show similarity.",
            "SOH-CAH-TOA: sin = opp/hyp, cos = adj/hyp, tan = opp/adj.",
            "Opposite and adjacent depend on which acute angle you choose.",
            "sin 30° = ½ and tan 45° = 1."
          ]
        }
      ],
      questions: [
        ["What are the roots of x² − 7x + 10 = 0?", "2 and 5", "−2 and −5", "1 and 10", "3 and 4", 0, "The equation factors as (x − 2)(x − 5) = 0, so x = 2 or x = 5."],
        ["What is the discriminant of 2x² − 3x − 5 = 0?", "49", "−31", "31", "19", 0, "b² − 4ac = (−3)² − 4(2)(−5) = 9 + 40 = 49."],
        ["If the discriminant of a quadratic equation is negative, how many real roots does the equation have?", "No real roots", "One real root", "Two real roots", "Three real roots", 0, "A negative discriminant means the square root in the quadratic formula is not a real number, so there are no real roots."],
        ["What is the vertex of the parabola y = x² − 6x + 5?", "(3, −4)", "(−3, 32)", "(3, 5)", "(6, 5)", 0, "h = −b ÷ (2a) = 6 ÷ 2 = 3, and k = 3² − 6(3) + 5 = −4."],
        ["y varies directly as x, and y = 15 when x = 3. What is y when x = 8?", "40", "24", "45", "20", 1, "k = 15 ÷ 3 = 5, so y = 5x. When x = 8, y = 5 × 8 = 40."],
        ["y varies inversely as x, and y = 6 when x = 4. What is y when x = 8?", "3", "12", "48", "2", 1, "k = xy = 4 × 6 = 24, so y = 24 ÷ 8 = 3."],
        ["What is √48 in simplest form?", "4√3", "16√3", "6√2", "2√6", 1, "√48 = √(16 × 3) = √16 × √3 = 4√3."],
        ["Simplify: 3√5 + 2√5", "5√5", "5√10", "6√5", "5√25", 1, "These are like radicals, so add the coefficients and keep the radicand: (3 + 2)√5 = 5√5."],
        ["In a right triangle, the side opposite angle θ is 5, the adjacent side is 12, and the hypotenuse is 13. What is cos θ?", "12/13", "5/13", "5/12", "13/12", 2, "Cosine is adjacent ÷ hypotenuse (CAH), which is 12/13."],
        ["A triangle with sides 6, 8 and 10 is similar to a larger triangle whose shortest side is 9. How long is the longest side of the larger triangle?", "15", "13", "12", "18", 2, "The scale factor is 9 ÷ 6 = 1.5, so the longest side is 10 × 1.5 = 15."],
        ["Which ratio gives tan θ in a right triangle?", "opposite ÷ adjacent", "adjacent ÷ opposite", "opposite ÷ hypotenuse", "adjacent ÷ hypotenuse", 2, "TOA in SOH-CAH-TOA stands for Tangent = Opposite ÷ Adjacent."],
        ["A straight ramp 10 m long makes an angle of 30° with the ground. How high does the ramp rise? (sin 30° = ½)", "5 m", "20 m", "15 m", "3 m", 2, "The rise is opposite the 30° angle and the ramp is the hypotenuse: rise = 10 × sin 30° = 10 × ½ = 5 m."]
      ]
    },
    10: {
      course: "Grade 10 Mathematics: Sequences, Circles, Coordinate Geometry and Probability",
      lessons: [
        {
          title: "Arithmetic and Geometric Sequences",
          summary: "A sequence is a list of numbers that follows a pattern. Arithmetic sequences grow by adding; geometric sequences grow by multiplying. They model savings, population growth and many other patterns.",
          sections: [
            { heading: "Sequences and terms",
              body: ["A sequence is an ordered list of numbers. Each number is called a term. We write a₁ for the first term, a₂ for the second term, and aₙ for the nth term (the term in position n)."] },
            { heading: "Arithmetic sequences",
              body: [
                "In an arithmetic sequence, you add the same number each time to get the next term. This number is the common difference, d. To find d, subtract any term from the term after it. In 5, 8, 11, 14, …, d = 8 − 5 = 3.",
                "To reach the nth term, start at a₁ and add d a total of (n − 1) times."
              ],
              list: [
                "nth term: aₙ = a₁ + (n − 1)d",
                "Sum of the first n terms: Sₙ = (n ÷ 2)(a₁ + aₙ)"
              ] },
            { heading: "Geometric sequences",
              body: [
                "In a geometric sequence, you multiply by the same number each time to get the next term. This number is the common ratio, r. To find r, divide any term by the term before it. In 2, 6, 18, 54, …, r = 6 ÷ 2 = 3."
              ],
              list: [
                "nth term: aₙ = a₁ × rⁿ⁻¹",
                "Sum of the first n terms (r not equal to 1): Sₙ = a₁(rⁿ − 1) ÷ (r − 1)"
              ] },
            { heading: "Which kind is it?",
              body: ["Check the differences first. If the differences between consecutive terms are all equal, the sequence is arithmetic. If not, check the ratios. If the ratios of consecutive terms are all equal, the sequence is geometric. For example, 7, 12, 17, 22 is arithmetic (d = 5), while 5, 10, 20, 40 is geometric (r = 2)."] }
          ],
          examples: [
            { title: "Weekly savings (arithmetic)",
              problem: "Carlo saves ₱20 in the first week. Each week he saves ₱5 more than the week before. How much does he save in the 10th week, and how much has he saved in all after 10 weeks?",
              steps: [
                "The weekly savings are 20, 25, 30, …, an arithmetic sequence with a₁ = 20 and d = 5.",
                "Use aₙ = a₁ + (n − 1)d with n = 10: a₁₀ = 20 + (10 − 1)(5).",
                "Compute: a₁₀ = 20 + 45 = 65. He saves ₱65 in the 10th week.",
                "For the total, use Sₙ = (n ÷ 2)(a₁ + aₙ): S₁₀ = (10 ÷ 2)(20 + 65).",
                "Compute: S₁₀ = 5 × 85 = 425."
              ],
              answer: "He saves ₱65 in the 10th week and ₱425 in all." },
            { title: "Doubling pattern (geometric)",
              problem: "For the sequence 3, 6, 12, 24, …, find the 8th term and the sum of the first 8 terms.",
              steps: [
                "Check the ratios: 6 ÷ 3 = 2 and 12 ÷ 6 = 2, so it is geometric with a₁ = 3 and r = 2.",
                "Use aₙ = a₁ × rⁿ⁻¹ with n = 8: a₈ = 3 × 2⁷.",
                "2⁷ = 128, so a₈ = 3 × 128 = 384.",
                "For the sum, use Sₙ = a₁(rⁿ − 1) ÷ (r − 1): S₈ = 3(2⁸ − 1) ÷ (2 − 1).",
                "2⁸ = 256, so S₈ = 3 × 255 ÷ 1 = 765."
              ],
              answer: "The 8th term is 384 and the sum of the first 8 terms is 765." }
          ],
          terms: [
            ["sequence", "an ordered list of numbers following a pattern"],
            ["term", "one of the numbers in a sequence"],
            ["arithmetic sequence", "a sequence in which the same number is added each time"],
            ["common difference", "the number added each time in an arithmetic sequence"],
            ["geometric sequence", "a sequence in which each term is multiplied by the same number"],
            ["common ratio", "the number multiplied each time in a geometric sequence"]
          ],
          points: [
            "Arithmetic: aₙ = a₁ + (n − 1)d.",
            "Geometric: aₙ = a₁ × rⁿ⁻¹.",
            "Find d by subtracting; find r by dividing consecutive terms.",
            "The exponent and the multiplier use n − 1, not n, because the first term needs no step."
          ]
        },
        {
          title: "Circles and Coordinate Geometry",
          summary: "This lesson reviews the parts of a circle and one key angle rule, then uses coordinates to find distances, midpoints and the equation of a circle.",
          sections: [
            { heading: "Parts of a circle",
              body: ["A circle is the set of all points in a plane that are the same distance from a fixed point called the center."],
              list: [
                "Radius: a segment from the center to a point on the circle.",
                "Chord: a segment joining two points on the circle.",
                "Diameter: a chord that passes through the center. Its length is twice the radius.",
                "Tangent: a line that touches the circle at exactly one point.",
                "Arc: a part of the circle between two points."
              ] },
            { heading: "Central and inscribed angles",
              body: [
                "A central angle has its vertex at the center of the circle. Its measure equals the measure of its intercepted arc (the arc cut off by its sides).",
                "An inscribed angle has its vertex on the circle, and its sides are chords. Its measure is half the measure of its intercepted arc. If an inscribed angle intercepts an arc of 80°, the angle measures 40°."
              ] },
            { heading: "Distance and midpoint formulas",
              body: ["For two points (x₁, y₁) and (x₂, y₂) on the coordinate plane:"],
              list: [
                "Distance: d = √((x₂ − x₁)² + (y₂ − y₁)²). This comes from the Pythagorean theorem.",
                "Midpoint: M = ((x₁ + x₂) ÷ 2, (y₁ + y₂) ÷ 2). The midpoint is the average of the x-coordinates and the average of the y-coordinates."
              ] },
            { heading: "Equation of a circle",
              body: [
                "A circle with center (h, k) and radius r has the equation (x − h)² + (y − k)² = r². This is called the standard form (or center-radius form).",
                "Watch the signs. In (x − 3)² + (y + 4)² = 36, rewrite y + 4 as y − (−4). The center is (3, −4) and the radius is √36 = 6. The right side is r², not r."
              ] }
          ],
          examples: [
            { title: "Distance and midpoint",
              problem: "Find the distance between A(1, 2) and B(7, 10), and the midpoint of segment AB.",
              steps: [
                "Subtract the coordinates: x₂ − x₁ = 7 − 1 = 6 and y₂ − y₁ = 10 − 2 = 8.",
                "Square and add: 6² + 8² = 36 + 64 = 100.",
                "Take the square root: d = √100 = 10.",
                "For the midpoint, average the x-coordinates: (1 + 7) ÷ 2 = 4.",
                "Average the y-coordinates: (2 + 10) ÷ 2 = 6."
              ],
              answer: "The distance is 10 units and the midpoint is (4, 6)." },
            { title: "Writing the equation of a circle",
              problem: "A circle has its center at (2, −3) and passes through the point (5, 1). Write its equation.",
              steps: [
                "The radius is the distance from the center to any point on the circle.",
                "Use the distance formula: r = √((5 − 2)² + (1 − (−3))²).",
                "Simplify: r = √(3² + 4²) = √(9 + 16) = √25 = 5.",
                "Substitute h = 2, k = −3 and r = 5 into (x − h)² + (y − k)² = r².",
                "(x − 2)² + (y − (−3))² = 5², which simplifies to (x − 2)² + (y + 3)² = 25.",
                "Check with the point (5, 1): (5 − 2)² + (1 + 3)² = 9 + 16 = 25. Correct."
              ],
              answer: "(x − 2)² + (y + 3)² = 25" }
          ],
          terms: [
            ["radius", "a segment (or its length) from the center of a circle to a point on the circle"],
            ["chord", "a segment whose endpoints are on the circle"],
            ["tangent", "a line that touches a circle at exactly one point"],
            ["inscribed angle", "an angle with its vertex on the circle and sides that are chords"],
            ["midpoint", "the point exactly halfway between two points"],
            ["standard form of a circle", "the equation (x − h)² + (y − k)² = r²"]
          ],
          points: [
            "An inscribed angle is half of its intercepted arc.",
            "Distance: d = √((x₂ − x₁)² + (y₂ − y₁)²).",
            "Midpoint: average the x’s and average the y’s.",
            "In (x − h)² + (y − k)² = r², the center is (h, k) and the right side is the radius squared."
          ]
        },
        {
          title: "Permutations, Combinations and Probability",
          summary: "Counting techniques tell us how many ways something can happen without listing every case. Probability uses those counts to measure how likely an event is.",
          sections: [
            { heading: "The counting principle and factorials",
              body: [
                "The fundamental counting principle says: if one choice can be made in m ways and a second choice in n ways, then both choices can be made in m × n ways. With 3 shirts and 4 pairs of pants, you can make 3 × 4 = 12 outfits.",
                "The factorial of n, written n!, is the product of all whole numbers from n down to 1. So 5! = 5 × 4 × 3 × 2 × 1 = 120. By definition, 0! = 1. The number of ways to arrange n different objects in a row is n!."
              ] },
            { heading: "Permutations: order matters",
              body: [
                "A permutation is an arrangement of objects where order matters. The number of permutations of n objects taken r at a time is nPr = n! ÷ (n − r)!.",
                "Use permutations for rankings, positions with different titles, passwords and seat arrangements. For example, first and second place among 7 runners can be awarded in 7 × 6 = 42 ways."
              ] },
            { heading: "Combinations: order does not matter",
              body: [
                "A combination is a selection of objects where order does not matter. The number of combinations of n objects taken r at a time is nCr = n! ÷ (r! × (n − r)!).",
                "Use combinations for committees, teams and groups where every member has the same role. Choosing 2 students from 6 can be done in 6C2 = (6 × 5) ÷ (2 × 1) = 15 ways."
              ] },
            { heading: "Probability",
              body: [
                "An experiment is an activity with uncertain results, such as rolling a die. Each result is an outcome, the set of all outcomes is the sample space, and an event is a set of outcomes we are interested in.",
                "When all outcomes are equally likely, P(event) = number of favorable outcomes ÷ total number of outcomes. A probability is always from 0 (impossible) to 1 (certain). Also, P(not A) = 1 − P(A).",
                "For a fair die, the outcomes greater than 4 are 5 and 6, so P(greater than 4) = 2/6 = ⅓."
              ] }
          ],
          examples: [
            { title: "Officers versus committee",
              problem: "Five students are candidates in a class election. (a) In how many ways can a president, a vice president and a secretary be chosen? (b) In how many ways can a 3-member committee be chosen?",
              steps: [
                "(a) The positions are different, so order matters. Use a permutation: 5P3 = 5! ÷ (5 − 3)! = 5! ÷ 2!.",
                "5P3 = 120 ÷ 2 = 60. (Or think: 5 choices for president × 4 for vice president × 3 for secretary = 60.)",
                "(b) Committee members have equal roles, so order does not matter. Use a combination: 5C3 = 5! ÷ (3! × 2!).",
                "5C3 = 120 ÷ (6 × 2) = 120 ÷ 12 = 10.",
                "Notice that there are fewer combinations than permutations, because the same 3 people in a different order count as only one committee."
              ],
              answer: "(a) 60 ways; (b) 10 ways." },
            { title: "Drawing a marble",
              problem: "A bag has 4 red, 5 blue and 3 green marbles of the same size. One marble is drawn without looking. Find the probability that it is (a) blue and (b) not blue.",
              steps: [
                "Count the total outcomes: 4 + 5 + 3 = 12 marbles, each equally likely.",
                "(a) There are 5 blue marbles, so P(blue) = 5/12.",
                "(b) Use the complement rule: P(not blue) = 1 − P(blue) = 1 − 5/12 = 7/12.",
                "Check by counting: marbles that are not blue are 4 red + 3 green = 7, and 7/12 agrees."
              ],
              answer: "P(blue) = 5/12 and P(not blue) = 7/12." }
          ],
          terms: [
            ["factorial (n!)", "the product of all whole numbers from n down to 1"],
            ["permutation", "an arrangement of objects in which order matters"],
            ["combination", "a selection of objects in which order does not matter"],
            ["sample space", "the set of all possible outcomes of an experiment"],
            ["event", "a set of outcomes we are interested in"],
            ["probability", "a number from 0 to 1 that measures how likely an event is"]
          ],
          points: [
            "Ask first: does order matter? Yes → permutation; no → combination.",
            "nPr = n! ÷ (n − r)! and nCr = n! ÷ (r! × (n − r)!).",
            "P(event) = favorable outcomes ÷ total outcomes, when outcomes are equally likely.",
            "P(not A) = 1 − P(A).",
            "A probability can never be less than 0 or greater than 1."
          ]
        }
      ],
      questions: [
        ["What is the 20th term of the arithmetic sequence 5, 8, 11, 14, …?", "62", "65", "60", "59", 0, "a₁ = 5 and d = 3, so a₂₀ = 5 + (20 − 1)(3) = 5 + 57 = 62."],
        ["What is the common ratio of the geometric sequence 2, 6, 18, 54, …?", "3", "4", "12", "⅓", 0, "Divide any term by the term before it: 6 ÷ 2 = 3, 18 ÷ 6 = 3."],
        ["What is the sum of the first 10 terms of the arithmetic sequence 4, 7, 10, …?", "175", "170", "350", "31", 0, "a₁₀ = 4 + 9(3) = 31, so S₁₀ = (10 ÷ 2)(4 + 31) = 5 × 35 = 175."],
        ["A geometric sequence has first term 5 and common ratio 2. What is its 5th term?", "80", "40", "160", "50", 0, "a₅ = 5 × 2⁴ = 5 × 16 = 80. The sequence is 5, 10, 20, 40, 80."],
        ["What is the distance between the points (−1, 3) and (2, 7)?", "5", "7", "25", "√7", 1, "d = √((2 − (−1))² + (7 − 3)²) = √(9 + 16) = √25 = 5."],
        ["What is the midpoint of the segment joining (−2, 5) and (6, −1)?", "(2, 2)", "(4, 4)", "(−4, 3)", "(2, 3)", 1, "Average the coordinates: (−2 + 6) ÷ 2 = 2 and (5 + (−1)) ÷ 2 = 2."],
        ["What are the center and radius of the circle (x − 3)² + (y + 4)² = 36?", "center (3, −4), radius 6", "center (−3, 4), radius 6", "center (3, −4), radius 36", "center (−3, 4), radius 36", 1, "Comparing with (x − h)² + (y − k)² = r² gives h = 3, k = −4 and r² = 36, so r = 6."],
        ["An inscribed angle intercepts an arc that measures 80°. What is the measure of the inscribed angle?", "40°", "80°", "160°", "100°", 1, "An inscribed angle is half the measure of its intercepted arc: 80° ÷ 2 = 40°."],
        ["What is the value of 5! (5 factorial)?", "120", "25", "20", "60", 2, "5! = 5 × 4 × 3 × 2 × 1 = 120."],
        ["In how many ways can 2 students be chosen from 6 students to form a team, if order does not matter?", "15", "30", "12", "36", 2, "This is a combination: 6C2 = (6 × 5) ÷ (2 × 1) = 15."],
        ["Seven runners join a race. In how many ways can first place and second place be awarded?", "42", "21", "14", "49", 2, "Order matters, so use a permutation: 7 choices for first place × 6 for second place = 42."],
        ["A fair six-sided die is rolled once. What is the probability of getting a number greater than 4?", "⅓", "½", "⅙", "⅔", 2, "The favorable outcomes are 5 and 6, so the probability is 2/6 = ⅓."]
      ]
    },
    11: {
      course: "Grade 11 General Mathematics and Statistics and Probability",
      lessons: [
        {
          title: "Functions, Exponential and Logarithmic Functions",
          summary: "A function is a rule that gives exactly one output for each input. Exponential functions describe fast growth or decay, and logarithms are the tool for undoing exponents.",
          sections: [
            { heading: "Functions and function notation",
              body: [
                "A function is a rule that assigns to each input exactly one output. The set of allowed inputs is the domain, and the set of outputs is the range. We write f(x), read ‘f of x’, for the output when the input is x.",
                "To evaluate a function, replace x with the given input. If f(x) = 2x + 3, then f(4) = 2(4) + 3 = 11. If g(x) = 3x² − 2, then g(−2) = 3(−2)² − 2 = 3(4) − 2 = 10."
              ] },
            { heading: "Exponential functions",
              body: [
                "An exponential function has the variable in the exponent: f(x) = a × bˣ, where b is positive and not equal to 1. The number a is the starting value (the value when x = 0), and b is the growth or decay factor.",
                "If b is greater than 1, the function shows exponential growth, such as a population that doubles. If b is between 0 and 1, it shows exponential decay, such as a medicine that loses half its strength every few hours.",
                "To solve a simple exponential equation, write both sides with the same base and then set the exponents equal. For 5ˣ⁻¹ = 125, write 125 as 5³. Then x − 1 = 3, so x = 4."
              ] },
            { heading: "Logarithms",
              body: [
                "A logarithm answers the question: ‘What exponent do I need?’ The statement logₐ x = y means exactly the same as aʸ = x. Here a is the base, and it must be positive and not equal to 1.",
                "For example, log₂ 8 = 3 because 2³ = 8, and log₂ 32 = 5 because 2⁵ = 32. Also, log₁₀ 1000 = 3 because 10³ = 1000."
              ],
              list: [
                "Product law: logₐ (MN) = logₐ M + logₐ N",
                "Quotient law: logₐ (M ÷ N) = logₐ M − logₐ N",
                "Power law: logₐ (Mⁿ) = n × logₐ M",
                "Special values: logₐ 1 = 0 and logₐ a = 1"
              ] }
          ],
          examples: [
            { title: "Growth of bacteria",
              problem: "A culture starts with 500 bacteria, and the number doubles every 3 hours. How many bacteria are there after 12 hours?",
              steps: [
                "Find the number of doubling periods: 12 hours ÷ 3 hours = 4 periods.",
                "Each period multiplies the count by 2, so the model is N = 500 × 2ⁿ, where n is the number of periods.",
                "Substitute n = 4: N = 500 × 2⁴.",
                "2⁴ = 16, so N = 500 × 16 = 8,000.",
                "Check by listing: 500 → 1,000 → 2,000 → 4,000 → 8,000 (four doublings)."
              ],
              answer: "There are 8,000 bacteria after 12 hours." },
            { title: "Solving a logarithmic equation",
              problem: "Solve log₂ (x − 1) = 3.",
              steps: [
                "Rewrite the logarithmic equation in exponential form. logₐ x = y means aʸ = x.",
                "Here the base is 2, the exponent is 3, and the result is x − 1. So 2³ = x − 1.",
                "Compute 2³ = 8, giving 8 = x − 1.",
                "Add 1 to both sides: x = 9.",
                "Check: log₂ (9 − 1) = log₂ 8 = 3. Correct. Also, x − 1 = 8 is positive, as a logarithm requires."
              ],
              answer: "x = 9" }
          ],
          terms: [
            ["function", "a rule that assigns exactly one output to each input"],
            ["domain", "the set of all allowed inputs of a function"],
            ["range", "the set of all outputs of a function"],
            ["exponential function", "a function of the form f(x) = a × bˣ, with the variable in the exponent"],
            ["logarithm", "the exponent to which a base must be raised to get a given number"],
            ["base", "the number that is raised to a power"]
          ],
          points: [
            "f(x) means the output of function f for input x; it does not mean f times x.",
            "Exponential growth has a factor greater than 1; decay has a factor between 0 and 1.",
            "logₐ x = y means aʸ = x.",
            "To solve equations like 5ˣ⁻¹ = 125, write both sides with the same base."
          ]
        },
        {
          title: "Simple and Compound Interest",
          summary: "Interest is the cost of borrowing money or the reward for saving it. Knowing how simple and compound interest work helps you compare loans, savings accounts and investments.",
          sections: [
            { heading: "Basic terms",
              body: ["When you deposit money in a bank or cooperative, the bank pays you interest. When you borrow money, you pay interest to the lender."],
              list: [
                "Principal (P): the amount of money borrowed or invested.",
                "Rate (r): the percent charged or earned per year, written as a decimal in formulas (6% = 0.06).",
                "Time (t): the length of the loan or investment, in years.",
                "Maturity value or future value (A or F): the principal plus the interest."
              ] },
            { heading: "Simple interest",
              body: [
                "Simple interest is computed on the original principal only. The interest is the same every year.",
                "Formula: I = Prt, and the maturity value is A = P + I.",
                "If you know the interest and need another quantity, rearrange the formula. For example, r = I ÷ (Pt). If ₱8,000 earns ₱960 in 2 years, then r = 960 ÷ (8,000 × 2) = 960 ÷ 16,000 = 0.06 = 6%."
              ] },
            { heading: "Compound interest",
              body: [
                "In compound interest, the interest earned in each period is added to the principal, and the next interest is computed on this bigger amount. In short, you earn interest on the principal plus the interest already earned.",
                "When interest is compounded once a year: F = P(1 + r)ᵗ.",
                "When interest is compounded m times a year: F = P(1 + r/m)ᵐᵗ. Use m = 2 for semi-annually, m = 4 for quarterly and m = 12 for monthly. For example, 8% compounded quarterly means 8% ÷ 4 = 2% is applied every quarter."
              ] },
            { heading: "Comparing the two",
              body: ["For the same principal, rate and time (longer than one year), compound interest gives a larger amount than simple interest, because the interest itself earns interest. This is good for savers and costly for borrowers. The compound interest earned is F − P."] }
          ],
          examples: [
            { title: "Simple interest on a loan",
              problem: "Aling Rosa borrows ₱20,000 from a cooperative at 6% simple interest per year for 3 years. How much interest will she pay, and what total amount must she pay back?",
              steps: [
                "List the given: P = 20,000, r = 6% = 0.06, t = 3.",
                "Use I = Prt: I = 20,000 × 0.06 × 3.",
                "20,000 × 0.06 = 1,200 (the interest for one year).",
                "1,200 × 3 = 3,600, so I = ₱3,600.",
                "Maturity value: A = P + I = 20,000 + 3,600 = ₱23,600."
              ],
              answer: "Interest is ₱3,600; she pays back ₱23,600 in all." },
            { title: "Compound interest on savings",
              problem: "Marco deposits ₱50,000 in an account that pays 8% interest compounded annually. How much will he have after 2 years, and how much interest will he earn?",
              steps: [
                "List the given: P = 50,000, r = 0.08, t = 2, compounded once a year.",
                "Use F = P(1 + r)ᵗ: F = 50,000 × (1.08)².",
                "(1.08)² = 1.08 × 1.08 = 1.1664.",
                "F = 50,000 × 1.1664 = 58,320.",
                "Interest earned: 58,320 − 50,000 = 8,320.",
                "Check year by year: end of year 1 is 50,000 + 4,000 = 54,000; year 2 interest is 54,000 × 0.08 = 4,320; 54,000 + 4,320 = 58,320.",
                "Compare: simple interest would give only 50,000 × 0.08 × 2 = ₱8,000."
              ],
              answer: "He will have ₱58,320, earning ₱8,320 in interest." }
          ],
          terms: [
            ["principal", "the original amount borrowed or invested"],
            ["interest", "the amount paid for the use of money"],
            ["rate", "the percent of the principal charged or earned per year"],
            ["maturity (future) value", "the principal plus the interest at the end of the term"],
            ["compound interest", "interest computed on the principal and on interest already earned"]
          ],
          points: [
            "Simple interest: I = Prt and A = P + I.",
            "Compound interest (yearly): F = P(1 + r)ᵗ.",
            "Always change the rate to a decimal and the time to years.",
            "Compound interest grows faster than simple interest because interest earns interest."
          ]
        },
        {
          title: "Basic Statistics and the Normal Distribution",
          summary: "Statistics is the science of collecting, organizing and interpreting data. You will learn to describe a data set by its center and spread, and to use the normal curve.",
          sections: [
            { heading: "Measures of central tendency",
              body: ["A measure of central tendency is a single value that describes the center of a data set."],
              list: [
                "Mean: the sum of all values divided by the number of values. This is the usual ‘average’.",
                "Median: the middle value when the data are arranged in order. If there are two middle values, take their mean.",
                "Mode: the value that appears most often. A data set can have one mode, more than one mode, or no mode."
              ] },
            { heading: "Measures of spread",
              body: [
                "Two classes can have the same mean score but very different spreads. The range is the highest value minus the lowest value. The standard deviation measures how far the values are, on average, from the mean. A small standard deviation means the values are close together; a large one means they are spread out.",
                "To compute the standard deviation of a whole population: find the mean, subtract the mean from each value, square each difference, find the mean of the squares (this is the variance), then take the square root.",
                "Try it with 2, 4, 4, 4, 5, 5, 7, 9. The mean is 40 ÷ 8 = 5. The squared differences are 9, 1, 1, 1, 0, 0, 4 and 16, which add up to 32. The variance is 32 ÷ 8 = 4, so the standard deviation is √4 = 2."
              ] },
            { heading: "The normal distribution",
              body: [
                "Many kinds of data, such as heights and test scores, form a bell-shaped curve called the normal distribution. It is symmetric about the mean, and its mean, median and mode are equal. We use μ (mu) for the mean and σ (sigma) for the standard deviation."
              ],
              list: [
                "About 68% of the data lie within 1 standard deviation of the mean.",
                "About 95% lie within 2 standard deviations.",
                "About 99.7% lie within 3 standard deviations."
              ] },
            { heading: "The z-score",
              body: ["A z-score tells how many standard deviations a value is above or below the mean: z = (x − μ) ÷ σ. A positive z means above the mean; a negative z means below it. If the mean is 80 and the standard deviation is 4, a score of 88 has z = (88 − 80) ÷ 4 = 2."] }
          ],
          examples: [
            { title: "Mean, median, mode and range",
              problem: "Eight students got these quiz scores: 6, 9, 7, 10, 9, 4, 9, 10. Find the mean, median, mode and range.",
              steps: [
                "Mean: add the scores. 6 + 9 + 7 + 10 + 9 + 4 + 9 + 10 = 64. Divide by 8: 64 ÷ 8 = 8.",
                "Median: arrange in order: 4, 6, 7, 9, 9, 9, 10, 10.",
                "There are 8 values, so the middle values are the 4th and 5th: 9 and 9. Their mean is 9.",
                "Mode: 9 appears three times, more than any other score.",
                "Range: highest − lowest = 10 − 4 = 6."
              ],
              answer: "Mean = 8, median = 9, mode = 9, range = 6." },
            { title: "Using a z-score",
              problem: "Scores in a test are normally distributed with mean 75 and standard deviation 5. Liza scored 85. What is her z-score, and about what percent of students scored higher than she did?",
              steps: [
                "Use z = (x − μ) ÷ σ with x = 85, μ = 75, σ = 5.",
                "z = (85 − 75) ÷ 5 = 10 ÷ 5 = 2. Liza is 2 standard deviations above the mean.",
                "About 95% of scores lie within 2 standard deviations of the mean, that is, from 65 to 85.",
                "The remaining 5% is outside that interval. Because the curve is symmetric, half of it (2.5%) is above 85 and half is below 65."
              ],
              answer: "z = 2; only about 2.5% of students scored higher than Liza." }
          ],
          terms: [
            ["mean", "the sum of the values divided by the number of values"],
            ["median", "the middle value of an ordered data set"],
            ["mode", "the value that occurs most often"],
            ["standard deviation", "a measure of how spread out the values are from the mean"],
            ["normal distribution", "a symmetric, bell-shaped distribution of data"],
            ["z-score", "the number of standard deviations a value is from the mean"]
          ],
          points: [
            "Arrange the data in order before finding the median.",
            "A larger standard deviation means more spread-out data.",
            "The normal curve is symmetric, and its mean, median and mode are equal.",
            "Remember 68%, 95% and 99.7% for 1, 2 and 3 standard deviations.",
            "z = (x − μ) ÷ σ."
          ]
        }
      ],
      questions: [
        ["If f(x) = 3x² − 2, what is f(−2)?", "10", "−14", "34", "−10", 0, "f(−2) = 3(−2)² − 2 = 3(4) − 2 = 10."],
        ["What is the value of log₂ 32?", "5", "16", "6", "4", 0, "log₂ 32 asks for the exponent that makes 2 become 32. Since 2⁵ = 32, the answer is 5."],
        ["Solve for x: 5ˣ⁻¹ = 125", "x = 4", "x = 3", "x = 5", "x = 25", 0, "Write 125 as 5³. Then x − 1 = 3, so x = 4."],
        ["A culture has 200 bacteria, and the number doubles every hour. How many bacteria are there after 5 hours?", "6,400", "1,000", "2,000", "3,200", 0, "After 5 doublings, the count is 200 × 2⁵ = 200 × 32 = 6,400."],
        ["How much simple interest is earned on ₱10,000 at 5% per year for 4 years?", "₱2,000", "₱500", "₱200", "₱12,000", 1, "I = Prt = 10,000 × 0.05 × 4 = ₱2,000."],
        ["₱10,000 is invested at 10% compounded annually. What is the amount after 2 years?", "₱12,100", "₱12,000", "₱11,000", "₱14,400", 1, "F = P(1 + r)ᵗ = 10,000 × (1.10)² = 10,000 × 1.21 = ₱12,100."],
        ["A loan of ₱8,000 earns ₱960 simple interest in 2 years. What is the yearly interest rate?", "6%", "12%", "8%", "3%", 1, "r = I ÷ (Pt) = 960 ÷ (8,000 × 2) = 960 ÷ 16,000 = 0.06 = 6%."],
        ["In compound interest, on what amount is each period’s interest computed?", "The principal plus the interest already earned", "The original principal only, every period", "The interest already earned, without the principal", "The maturity value at the end of the term", 1, "Compound interest adds earned interest to the principal, so the next interest is computed on the bigger amount."],
        ["What is the mean of 12, 15, 18, 20 and 25?", "18", "17", "19", "20", 2, "The sum is 12 + 15 + 18 + 20 + 25 = 90, and 90 ÷ 5 = 18."],
        ["What is the median of 3, 9, 4, 7 and 12?", "7", "4", "9", "8", 2, "Arrange in order: 3, 4, 7, 9, 12. The middle value is 7."],
        ["Test scores have a mean of 80 and a standard deviation of 4. What is the z-score of a score of 88?", "2", "8", "0.5", "22", 2, "z = (x − μ) ÷ σ = (88 − 80) ÷ 4 = 2."],
        ["In a normal distribution, about what percent of the data lie within 1 standard deviation of the mean?", "68%", "50%", "95%", "99.7%", 2, "By the empirical rule, about 68% of the data are within 1 standard deviation, 95% within 2, and 99.7% within 3."]
      ]
    },
    12: {
      course: "Grade 12 Basic Calculus: Limits, Derivatives and Integrals",
      lessons: [
        {
          title: "Limits",
          summary: "A limit describes the value that a function gets close to as its input gets close to some number. Limits are the foundation on which derivatives and integrals are built.",
          sections: [
            { heading: "The idea of a limit",
              body: [
                "The statement ‘the limit of f(x) as x approaches a is L’, written lim x→a f(x) = L, means that f(x) gets closer and closer to L as x gets closer and closer to a, from both sides.",
                "The limit is about what happens near a, not at a. The function does not even need to be defined at x = a. For f(x) = (x² − 1)/(x − 1), we cannot put x = 1 because the denominator becomes 0. But try values near 1: f(0.9) = 1.9, f(0.99) = 1.99, f(1.01) = 2.01, f(1.1) = 2.1. The outputs approach 2, so the limit is 2."
              ] },
            { heading: "One-sided limits",
              body: [
                "The left-hand limit uses values of x smaller than a; the right-hand limit uses values larger than a. The (two-sided) limit exists only if the left-hand and right-hand limits both exist and are equal. If the function approaches 4 from the left but 7 from the right, the limit does not exist."
              ] },
            { heading: "Computing limits",
              body: ["For polynomials, and for rational functions whose denominator is not 0 at a, simply substitute: lim x→2 (x² + 3x) = 2² + 3(2) = 10. Limits also follow simple laws:"],
              list: [
                "The limit of a constant is that constant.",
                "The limit of a sum or difference is the sum or difference of the limits.",
                "The limit of a product is the product of the limits.",
                "The limit of a quotient is the quotient of the limits, as long as the limit of the denominator is not 0."
              ] },
            { heading: "The form 0/0",
              body: ["If substitution gives 0/0, the limit is not yet known. This is called an indeterminate form. Simplify the expression first, usually by factoring and cancelling the common factor or by multiplying by a conjugate, then substitute again. Cancelling is allowed because x is only near a, never equal to a."] }
          ],
          examples: [
            { title: "Factor and cancel",
              problem: "Evaluate lim x→3 (x² − 9)/(x − 3).",
              steps: [
                "Try substitution: (3² − 9)/(3 − 3) = 0/0. This is indeterminate, so simplify.",
                "Factor the numerator as a difference of two squares: x² − 9 = (x + 3)(x − 3).",
                "The expression becomes (x + 3)(x − 3)/(x − 3).",
                "Cancel the common factor x − 3 (allowed because x is not equal to 3): we are left with x + 3.",
                "Substitute x = 3: 3 + 3 = 6."
              ],
              answer: "The limit is 6." },
            { title: "Multiplying by the conjugate",
              problem: "Evaluate lim x→4 (√x − 2)/(x − 4).",
              steps: [
                "Substitution gives (2 − 2)/(4 − 4) = 0/0, so simplify.",
                "Multiply the numerator and denominator by the conjugate of √x − 2, which is √x + 2.",
                "Numerator: (√x − 2)(√x + 2) = x − 4, using (a − b)(a + b) = a² − b².",
                "The expression becomes (x − 4)/((x − 4)(√x + 2)).",
                "Cancel x − 4 to get 1/(√x + 2).",
                "Substitute x = 4: 1/(√4 + 2) = 1/(2 + 2) = ¼."
              ],
              answer: "The limit is ¼." }
          ],
          terms: [
            ["limit", "the value a function approaches as its input approaches a given number"],
            ["one-sided limit", "a limit taken from only the left or only the right of a number"],
            ["direct substitution", "finding a limit by replacing x with the number it approaches"],
            ["indeterminate form", "a result such as 0/0 that does not yet tell the value of the limit"],
            ["conjugate", "the expression with the opposite middle sign, such as √x + 2 for √x − 2"]
          ],
          points: [
            "A limit describes behavior near a point, not the value at the point.",
            "The limit exists only if the left-hand and right-hand limits are equal.",
            "Try direct substitution first.",
            "If you get 0/0, factor or use the conjugate, cancel, then substitute again."
          ]
        },
        {
          title: "Derivatives",
          summary: "The derivative measures how fast a function is changing at a given instant. It gives the slope of a tangent line and the speed of a moving object.",
          sections: [
            { heading: "What is a derivative?",
              body: [
                "The slope of a straight line is the same everywhere, but a curve gets steeper or flatter from point to point. The tangent line to a curve at a point is the line that just touches the curve there and has the same direction as the curve. The derivative of f at x is the slope of this tangent line.",
                "Formally, f′(x) = lim h→0 [f(x + h) − f(x)] ÷ h. The fraction is the slope between two nearby points on the curve; the limit brings the two points together. The derivative is written f′(x) (read ‘f prime of x’) or dy/dx. Finding a derivative is called differentiation."
              ] },
            { heading: "Rules of differentiation",
              body: ["We rarely use the limit definition. These rules are faster:"],
              list: [
                "Constant rule: the derivative of a constant is 0.",
                "Power rule: the derivative of xⁿ is n × xⁿ⁻¹. So the derivative of x⁵ is 5x⁴, and the derivative of x is 1.",
                "Constant multiple rule: the derivative of c × f(x) is c × f′(x). So the derivative of 3x² is 3 × 2x = 6x.",
                "Sum and difference rule: differentiate term by term. The derivative of 3x² + 4x − 7 is 6x + 4.",
                "Product rule: the derivative of f(x) × g(x) is f′(x) × g(x) + f(x) × g′(x)."
              ] },
            { heading: "Trying the product rule",
              body: [
                "Let y = x²(3x + 1). Take f(x) = x² and g(x) = 3x + 1, so f′(x) = 2x and g′(x) = 3. Then y′ = 2x(3x + 1) + x²(3) = 6x² + 2x + 3x² = 9x² + 2x.",
                "Check by expanding first: y = 3x³ + x², and its derivative is 9x² + 2x. The answers agree. Notice that the derivative of a product is not simply the product of the derivatives."
              ] },
            { heading: "Rates of change",
              body: ["The derivative is an instantaneous rate of change. If s(t) gives the position of an object at time t, then s′(t) is its velocity at that instant. For s(t) = 5t² metres, the velocity is s′(t) = 10t, so at t = 2 seconds the velocity is 20 metres per second. When the derivative is 0, the tangent line is horizontal; this often marks a highest or lowest point."] }
          ],
          examples: [
            { title: "Slope of a tangent line",
              problem: "Find the derivative of f(x) = 4x³ − 5x² + 7x − 2, and the slope of the tangent line at x = 1.",
              steps: [
                "Differentiate term by term using the power rule.",
                "Derivative of 4x³: 4 × 3x² = 12x².",
                "Derivative of −5x²: −5 × 2x = −10x.",
                "Derivative of 7x: 7. Derivative of the constant −2: 0.",
                "So f′(x) = 12x² − 10x + 7.",
                "Slope at x = 1: f′(1) = 12(1)² − 10(1) + 7 = 12 − 10 + 7 = 9."
              ],
              answer: "f′(x) = 12x² − 10x + 7; the slope at x = 1 is 9." },
            { title: "A ball thrown upward",
              problem: "A ball is thrown straight up. Its height after t seconds is s(t) = 20t − 5t² metres. Find its velocity at t = 1 second, and its maximum height.",
              steps: [
                "Velocity is the derivative of position: v(t) = s′(t) = 20 − 10t.",
                "At t = 1: v(1) = 20 − 10(1) = 10 metres per second (positive, so the ball is still rising).",
                "At the highest point the ball stops for an instant, so the velocity is 0: 20 − 10t = 0.",
                "Solve: 10t = 20, so t = 2 seconds.",
                "Find the height at t = 2: s(2) = 20(2) − 5(2)² = 40 − 20 = 20 metres."
              ],
              answer: "The velocity at 1 second is 10 m/s, and the maximum height is 20 m (reached at 2 seconds)." }
          ],
          terms: [
            ["derivative", "the instantaneous rate of change of a function; the slope of its tangent line"],
            ["tangent line", "a line that touches a curve at a point and has the same direction as the curve there"],
            ["differentiation", "the process of finding a derivative"],
            ["power rule", "the derivative of xⁿ is n × xⁿ⁻¹"],
            ["velocity", "the rate of change of position with respect to time"]
          ],
          points: [
            "The derivative at a point is the slope of the tangent line at that point.",
            "Power rule: bring down the exponent, then subtract 1 from the exponent.",
            "The derivative of a constant is 0.",
            "Product rule: f′g + fg′, not f′ × g′.",
            "Velocity is the derivative of position."
          ]
        },
        {
          title: "Introduction to Integrals",
          summary: "Integration reverses differentiation. It lets us recover a function from its rate of change and find the exact area under a curve.",
          sections: [
            { heading: "Antiderivatives",
              body: [
                "An antiderivative of f(x) is a function F(x) whose derivative is f(x). Since the derivative of x² is 2x, an antiderivative of 2x is x².",
                "But x² + 5 and x² − 3 also have derivative 2x, because the derivative of any constant is 0. So there are many antiderivatives, and they differ only by a constant. We write all of them at once as x² + C, where C is called the constant of integration.",
                "The symbol ∫ f(x) dx is the indefinite integral of f(x). It means ‘the general antiderivative of f(x)’. So ∫ 2x dx = x² + C."
              ] },
            { heading: "Rules of integration",
              body: ["These rules come from reading the derivative rules backwards:"],
              list: [
                "Power rule: ∫ xⁿ dx = xⁿ⁺¹ ÷ (n + 1) + C, for n not equal to −1. Add 1 to the exponent, then divide by the new exponent. So ∫ x³ dx = x⁴/4 + C.",
                "Constant rule: ∫ k dx = kx + C. So ∫ 3 dx = 3x + C.",
                "Constant multiple rule: a constant factor can be moved outside the integral.",
                "Sum and difference rule: integrate term by term. So ∫ (4x + 3) dx = 2x² + 3x + C."
              ] },
            { heading: "Definite integrals and area",
              body: [
                "A definite integral has a lower limit a and an upper limit b, and its value is a number. To evaluate the definite integral of f(x) from a to b, find an antiderivative F(x) and compute F(b) − F(a). This is the Fundamental Theorem of Calculus. The constant C is not needed because it cancels in the subtraction.",
                "When f(x) is not negative between a and b, the definite integral equals the area of the region under the curve y = f(x), above the x-axis, from x = a to x = b.",
                "For example, the integral of 2x from 1 to 3 is 3² − 1² = 9 − 1 = 8."
              ] },
            { heading: "Checking your work",
              body: ["You can always check an indefinite integral by differentiating your answer. If the derivative gives back the original function, the integral is correct."] }
          ],
          examples: [
            { title: "An indefinite integral",
              problem: "Find ∫ (6x² − 4x + 5) dx.",
              steps: [
                "Integrate term by term.",
                "∫ 6x² dx = 6 × x³/3 = 2x³.",
                "∫ 4x dx = 4 × x²/2 = 2x², so the second term is −2x².",
                "∫ 5 dx = 5x.",
                "Add the constant of integration: 2x³ − 2x² + 5x + C.",
                "Check by differentiating: the derivative of 2x³ − 2x² + 5x + C is 6x² − 4x + 5. Correct."
              ],
              answer: "2x³ − 2x² + 5x + C" },
            { title: "Area under a curve",
              problem: "Find the area of the region under the curve y = x², above the x-axis, from x = 0 to x = 3.",
              steps: [
                "Since x² is never negative, the area equals the definite integral of x² from 0 to 3.",
                "Find an antiderivative using the power rule: F(x) = x³/3.",
                "Evaluate at the upper limit: F(3) = 3³/3 = 27/3 = 9.",
                "Evaluate at the lower limit: F(0) = 0³/3 = 0.",
                "Subtract: F(3) − F(0) = 9 − 0 = 9."
              ],
              answer: "The area is 9 square units." }
          ],
          terms: [
            ["antiderivative", "a function whose derivative is the given function"],
            ["indefinite integral", "the general antiderivative of a function, written with + C"],
            ["constant of integration", "the constant C added to an indefinite integral"],
            ["definite integral", "an integral with lower and upper limits, whose value is a number"],
            ["Fundamental Theorem of Calculus", "the rule that the definite integral of f from a to b equals F(b) − F(a), where F is an antiderivative of f"]
          ],
          points: [
            "Integration is the reverse of differentiation.",
            "Power rule: add 1 to the exponent and divide by the new exponent.",
            "Always write + C in an indefinite integral.",
            "Definite integral from a to b = F(b) − F(a).",
            "For a non-negative function, the definite integral gives the area under the curve."
          ]
        }
      ],
      questions: [
        ["What is lim x→2 (x² + 3x)?", "10", "8", "12", "5", 0, "This is a polynomial, so substitute directly: 2² + 3(2) = 4 + 6 = 10."],
        ["What is lim x→5 (x² − 25)/(x − 5)?", "10", "0", "5", "The limit does not exist", 0, "Factor the numerator: (x + 5)(x − 5)/(x − 5) = x + 5. Substituting x = 5 gives 10."],
        ["As x approaches 2, a function approaches 4 from the left and 7 from the right. What is the limit of the function as x approaches 2?", "The limit does not exist", "The limit is 4", "The limit is 7", "The limit is 5.5", 0, "A limit exists only when the left-hand and right-hand limits are equal. Here 4 and 7 are different."],
        ["What does lim x→a f(x) = L mean?", "f(x) gets close to L as x gets close to a", "f(a) must be exactly equal to L", "f(x) is not defined when x equals a", "x gets close to L as f(x) gets close to a", 0, "A limit describes the value the outputs approach as the inputs approach a; it does not depend on the value at a itself."],
        ["What is the derivative of x⁵?", "5x⁴", "5x⁵", "x⁴", "4x⁵", 1, "By the power rule, bring down the exponent and subtract 1 from it: 5x⁴."],
        ["What is the derivative of 3x² + 4x − 7?", "6x + 4", "6x − 7", "3x + 4", "6x² + 4", 1, "Differentiate term by term: 3x² gives 6x, 4x gives 4, and the constant −7 gives 0."],
        ["What is the slope of the tangent line to y = x² at x = 3?", "6", "9", "3", "2", 1, "The derivative is 2x. At x = 3, the slope is 2(3) = 6."],
        ["The position of an object is s(t) = 5t² metres. What is its velocity at t = 2 seconds?", "20 m/s", "10 m/s", "5 m/s", "40 m/s", 1, "Velocity is the derivative: s′(t) = 10t, so s′(2) = 20 m/s."],
        ["What is ∫ x³ dx?", "x⁴/4 + C", "3x² + C", "x⁴ + C", "x³/3 + C", 2, "Add 1 to the exponent and divide by the new exponent: x⁴/4 + C."],
        ["What is ∫ (4x + 3) dx?", "2x² + 3x + C", "4x² + 3x + C", "2x² + 3 + C", "4x + 3x + C", 2, "∫ 4x dx = 2x² and ∫ 3 dx = 3x, so the answer is 2x² + 3x + C."],
        ["What is the value of the definite integral of 3x² from x = 0 to x = 2?", "8", "12", "6", "4", 2, "An antiderivative of 3x² is x³. Then 2³ − 0³ = 8."],
        ["Why do we add + C to an indefinite integral?", "The derivative of any constant is 0, so antiderivatives can differ by a constant", "The constant C always stands for the area under the curve", "The power rule adds 1 to the exponent of each term", "The upper and lower limits of the integral are added together", 2, "Functions such as x² + 5 and x² − 3 have the same derivative, so the general antiderivative must include an unknown constant C."]
      ]
    }
  }
});
