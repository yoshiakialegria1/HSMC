/* Senior High School STEM strand — specialized subjects (Grades 11–12). */

registerSubject({
  id: "precalc",
  name: "Pre-Calculus and Basic Calculus",
  icon: "📈",
  desc: "Conics, series, trigonometry and calculus",
  strands: ["stem"],
  grades: {
    11: {
      course: "Pre-Calculus",
      lessons: [
        {
          title: "Conic Sections: Circle, Parabola, Ellipse and Hyperbola",
          summary: "Conic sections are the four curves you get by slicing a cone with a plane. They describe satellite dishes, planetary orbits, bridges and many other real shapes, and each one has a standard equation you can read like a map.",
          sections: [
            {
              heading: "What is a conic section?",
              body: [
                "Imagine two ice-cream cones joined tip to tip (a double cone). If you cut this shape with a flat plane, the edge of the cut is a curve called a conic section, or conic. The tilt of the cut decides which curve appears.",
                "A level cut gives a circle. A slightly tilted cut gives an ellipse (an oval). A cut parallel to the slanted side of the cone gives a parabola. A steep cut that passes through both cones gives a hyperbola, which has two separate branches."
              ]
            },
            {
              heading: "Circle and parabola",
              body: [
                "A circle is the set of all points at the same distance (the radius r) from a fixed point (the center). If the center is (h, k), its standard equation is (x − h)² + (y − k)² = r².",
                "A parabola is the set of all points that are equally far from a fixed point called the focus and a fixed line called the directrix. Its turning point is the vertex. For a parabola that opens up or down with vertex (h, k), the standard equation is (x − h)² = 4p(y − k). The number p is the distance from the vertex to the focus. If p is positive the parabola opens upward; if p is negative it opens downward. The focus is at (h, k + p) and the directrix is the line y = k − p.",
                "A satellite dish is shaped like a parabola because signals that hit the dish all bounce to the focus, where the receiver is placed."
              ]
            },
            {
              heading: "Ellipse and hyperbola",
              body: [
                "An ellipse is the set of points whose distances from two fixed points (the foci) always add up to the same number. With center at the origin and the longer axis along the x-axis, the equation is x²/a² + y²/b² = 1, where a > b. The vertices are (±a, 0), and the foci are (±c, 0) where c² = a² − b².",
                "A hyperbola is the set of points whose distances from two foci always differ by the same number. With center at the origin and branches opening left and right, the equation is x²/a² − y²/b² = 1. The vertices are (±a, 0), the foci are (±c, 0) where c² = a² + b², and the branches approach the lines y = ±(b/a)x, called asymptotes.",
                "Notice the difference: for the ellipse you subtract to get c², for the hyperbola you add."
              ]
            },
            {
              heading: "Recognizing a conic from its equation",
              body: ["Many equations are given in the general form Ax² + Cy² + Dx + Ey + F = 0. For ordinary (non-degenerate) conics, look at the coefficients A and C of the squared terms:"],
              list: [
                "A = C (same number): circle.",
                "Only one squared term (A = 0 or C = 0): parabola.",
                "A and C have the same sign but are different numbers: ellipse.",
                "A and C have opposite signs: hyperbola."
              ]
            }
          ],
          examples: [
            {
              title: "Center and radius by completing the square",
              problem: "Find the center and radius of the circle x² + y² − 6x + 4y − 12 = 0.",
              steps: [
                "Group the x-terms and y-terms and move the constant: (x² − 6x) + (y² + 4y) = 12.",
                "Complete the square for x: half of −6 is −3, and (−3)² = 9. Add 9 to both sides.",
                "Complete the square for y: half of 4 is 2, and 2² = 4. Add 4 to both sides.",
                "Now (x² − 6x + 9) + (y² + 4y + 4) = 12 + 9 + 4, so (x − 3)² + (y + 2)² = 25.",
                "Compare with (x − h)² + (y − k)² = r²: h = 3, k = −2, r² = 25."
              ],
              answer: "The center is (3, −2) and the radius is 5."
            },
            {
              title: "Vertices and foci of an ellipse",
              problem: "Find the vertices and foci of the ellipse 9x² + 25y² = 225.",
              steps: [
                "Divide every term by 225 to make the right side 1: x²/25 + y²/9 = 1.",
                "So a² = 25 and b² = 9, which gives a = 5 and b = 3. The larger number is under x², so the long axis lies along the x-axis.",
                "Find c: c² = a² − b² = 25 − 9 = 16, so c = 4."
              ],
              answer: "The vertices are (5, 0) and (−5, 0); the foci are (4, 0) and (−4, 0)."
            }
          ],
          terms: [
            ["conic section", "A curve formed when a plane cuts a double cone: circle, parabola, ellipse or hyperbola."],
            ["focus (plural: foci)", "A fixed point used to define a parabola, ellipse or hyperbola."],
            ["directrix", "The fixed line used, together with the focus, to define a parabola."],
            ["vertex", "The turning point of a parabola, or an endpoint of the main axis of an ellipse or hyperbola."],
            ["asymptote", "A line that a curve gets closer and closer to but never touches."]
          ],
          points: [
            "Circle: (x − h)² + (y − k)² = r², with center (h, k) and radius r.",
            "Parabola: (x − h)² = 4p(y − k); the focus is p units from the vertex.",
            "Ellipse: c² = a² − b². Hyperbola: c² = a² + b².",
            "In Ax² + Cy² + Dx + Ey + F = 0, comparing A and C tells you the type of conic."
          ]
        },
        {
          title: "Series, Sigma Notation, Mathematical Induction and the Binomial Theorem",
          summary: "This lesson shows a short way to write long sums, a method for proving that a formula works for every natural number, and a pattern for expanding powers like (x + y)ⁿ without multiplying everything out.",
          sections: [
            {
              heading: "Series and sigma notation",
              body: [
                "A sequence is a list of numbers in order, such as 2, 5, 8, 11. A series is what you get when you add the terms of a sequence: 2 + 5 + 8 + 11.",
                "Writing long sums is tiring, so we use sigma notation. The Greek capital letter sigma, Σ, means ‘add up’. The expression Σ (i = 1 to 4) of 2i means: replace i with 1, 2, 3 and 4 in turn, then add. That gives 2 + 4 + 6 + 8 = 20. The letter i is called the index; 1 is the lower limit and 4 is the upper limit.",
                "Useful facts: a constant factor can be taken outside the sigma, and the sigma of a sum can be split into two sigmas. Two formulas are worth memorizing: 1 + 2 + 3 + … + n = n(n + 1)/2, and 1² + 2² + 3² + … + n² = n(n + 1)(2n + 1)/6. Also, adding the constant c a total of n times gives cn."
              ]
            },
            {
              heading: "Mathematical induction",
              body: [
                "How can we be sure a formula is true for every natural number n, when there are infinitely many of them? Mathematical induction works like a line of dominoes: if the first domino falls, and every falling domino knocks down the next one, then all the dominoes fall."
              ],
              list: [
                "Step 1 (base case): show the statement is true for the first value, usually n = 1.",
                "Step 2 (induction hypothesis): assume the statement is true for some natural number n = k.",
                "Step 3 (inductive step): using that assumption, prove the statement is also true for n = k + 1.",
                "Conclusion: the statement is true for all natural numbers n."
              ]
            },
            {
              heading: "The binomial theorem",
              body: [
                "A binomial is an expression with two terms, like x + y. The binomial theorem says that when (x + y)ⁿ is expanded, there are n + 1 terms, the powers of x go down from n to 0 while the powers of y go up from 0 to n, and the coefficient of the term with yʳ is the combination C(n, r) = n! ÷ [r!(n − r)!].",
                "The coefficients also appear as the rows of Pascal's triangle: 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; and so on. Each number is the sum of the two numbers above it.",
                "For example, (x + 2)⁴ uses the row 1, 4, 6, 4, 1: x⁴ + 4·x³·2 + 6·x²·2² + 4·x·2³ + 2⁴ = x⁴ + 8x³ + 24x² + 32x + 16."
              ]
            }
          ],
          examples: [
            {
              title: "Evaluating a sum in sigma notation",
              problem: "Evaluate Σ (i = 1 to 5) of (3i − 1).",
              steps: [
                "Split the sum: 3 × Σ i − Σ 1, with i from 1 to 5.",
                "Σ i from 1 to 5 is n(n + 1)/2 = 5(6)/2 = 15.",
                "Σ 1 from 1 to 5 means adding 1 five times, which is 5.",
                "So the sum is 3(15) − 5 = 45 − 5 = 40.",
                "Check by listing the terms: 2 + 5 + 8 + 11 + 14 = 40."
              ],
              answer: "The sum is 40."
            },
            {
              title: "A proof by mathematical induction",
              problem: "Prove that 1 + 3 + 5 + … + (2n − 1) = n² for every natural number n.",
              steps: [
                "Base case, n = 1: the left side is 1 and the right side is 1² = 1. The statement is true.",
                "Induction hypothesis: assume 1 + 3 + 5 + … + (2k − 1) = k² for some natural number k.",
                "Inductive step: the next odd number after 2k − 1 is 2(k + 1) − 1 = 2k + 1. Add it to both sides: 1 + 3 + … + (2k − 1) + (2k + 1) = k² + 2k + 1.",
                "Factor the right side: k² + 2k + 1 = (k + 1)². This is exactly the formula with n = k + 1.",
                "Since the base case is true and truth for k forces truth for k + 1, the formula holds for all n."
              ],
              answer: "The sum of the first n odd numbers is n². For instance, 1 + 3 + 5 + 7 = 16 = 4²."
            }
          ],
          terms: [
            ["series", "The sum of the terms of a sequence."],
            ["sigma notation", "A short way of writing a sum using the symbol Σ, an index and limits."],
            ["index", "The letter (often i or k) that takes each whole-number value from the lower limit to the upper limit."],
            ["mathematical induction", "A proof method: show a base case, then show that truth for k leads to truth for k + 1."],
            ["binomial theorem", "The rule for expanding (x + y)ⁿ using combinations C(n, r) as coefficients."]
          ],
          points: [
            "Σ means add: substitute each index value, then sum the results.",
            "1 + 2 + … + n = n(n + 1)/2 and 1² + 2² + … + n² = n(n + 1)(2n + 1)/6.",
            "Induction needs both a base case and an inductive step; one without the other proves nothing.",
            "(x + y)ⁿ has n + 1 terms, with coefficients from Pascal's triangle or C(n, r)."
          ]
        },
        {
          title: "Trigonometry: Radian Measure, the Unit Circle and Identities",
          summary: "Grade 9 trigonometry used right triangles. Here angles can be of any size, are measured in radians, and are placed on the unit circle. You will also meet identities, which are equations that are true for every angle.",
          sections: [
            {
              heading: "Radian measure",
              body: [
                "Degrees divide a full turn into 360 parts. Radians measure an angle by the arc it cuts on a circle: an angle of 1 radian cuts an arc exactly as long as the radius. A full circle has circumference 2πr, so a full turn is 2π radians. Therefore 180° = π radians.",
                "To change degrees to radians, multiply by π/180. To change radians to degrees, multiply by 180/π. Common values: 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2.",
                "When the angle θ is in radians, the length of the arc on a circle of radius r is simply s = rθ."
              ]
            },
            {
              heading: "The unit circle",
              body: [
                "The unit circle is the circle with center at the origin and radius 1. Start at the point (1, 0) and rotate counterclockwise through an angle θ. The point where you land has coordinates (cos θ, sin θ). In other words, cosine is the x-coordinate and sine is the y-coordinate. Tangent is their quotient: tan θ = sin θ ÷ cos θ.",
                "This definition works for any angle, even those bigger than 90° or negative ones. The signs follow the quadrants: in Quadrant I both sine and cosine are positive; in Quadrant II only sine is positive; in Quadrant III only tangent is positive; in Quadrant IV only cosine is positive.",
                "Values to remember: sin 30° = ½ and cos 30° = √3/2; sin 45° = cos 45° = √2/2; sin 60° = √3/2 and cos 60° = ½. Also, at 0° the point is (1, 0), at 90° it is (0, 1), at 180° it is (−1, 0) and at 270° it is (0, −1)."
              ]
            },
            {
              heading: "Fundamental identities",
              body: ["An identity is an equation that is true for every value of the angle for which both sides are defined. Because (cos θ, sin θ) lies on the circle x² + y² = 1, we get the most important identity of all, the Pythagorean identity."],
              list: [
                "Pythagorean identity: sin²θ + cos²θ = 1.",
                "Reciprocal identities: csc θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.",
                "Sum formulas: sin(A + B) = sin A cos B + cos A sin B; cos(A + B) = cos A cos B − sin A sin B.",
                "Double-angle formulas: sin 2θ = 2 sin θ cos θ; cos 2θ = cos²θ − sin²θ."
              ]
            }
          ],
          examples: [
            {
              title: "Radians and arc length",
              problem: "A circular fountain in a town plaza has radius 12 m. Convert 150° to radians, then find the length of the arc of the fountain's edge cut by a central angle of 150°.",
              steps: [
                "Convert: 150° × π/180 = 150π/180 = 5π/6 radians.",
                "Use s = rθ with r = 12 m and θ = 5π/6: s = 12 × 5π/6 = 10π m.",
                "Approximate: 10 × 3.1416 ≈ 31.4 m."
              ],
              answer: "150° = 5π/6 radians, and the arc is 10π m, about 31.4 m long."
            },
            {
              title: "Using identities",
              problem: "If sin θ = 3/5 and θ is in Quadrant II, find cos θ, tan θ and sin 2θ.",
              steps: [
                "Use sin²θ + cos²θ = 1: cos²θ = 1 − (3/5)² = 1 − 9/25 = 16/25, so cos θ = ±4/5.",
                "In Quadrant II cosine is negative, so cos θ = −4/5.",
                "tan θ = sin θ ÷ cos θ = (3/5) ÷ (−4/5) = −3/4.",
                "sin 2θ = 2 sin θ cos θ = 2 × (3/5) × (−4/5) = −24/25."
              ],
              answer: "cos θ = −4/5, tan θ = −3/4 and sin 2θ = −24/25."
            }
          ],
          terms: [
            ["radian", "The angle that cuts an arc equal in length to the radius; π radians = 180°."],
            ["unit circle", "The circle of radius 1 centered at the origin, used to define sine and cosine for any angle."],
            ["identity", "An equation that is true for all values of the variable where it is defined."],
            ["quadrant", "One of the four regions of the coordinate plane, numbered I to IV counterclockwise."],
            ["arc length", "The distance along part of a circle; s = rθ when θ is in radians."]
          ],
          points: [
            "180° = π radians; multiply by π/180 to go from degrees to radians.",
            "On the unit circle, the point at angle θ is (cos θ, sin θ).",
            "sin²θ + cos²θ = 1 for every angle θ.",
            "The quadrant of the angle decides the signs of sine, cosine and tangent."
          ]
        }
      ],
      questions: [
        ["What are the center and radius of the circle (x + 1)² + (y − 4)² = 49?", "Center (−1, 4), radius 7", "Center (1, −4), radius 7", "Center (−1, 4), radius 49", "Center (1, −4), radius 49", 0, "Comparing with (x − h)² + (y − k)² = r² gives h = −1, k = 4 and r² = 49, so r = 7."],
        ["What is the focus of the parabola x² = 12y?", "(0, 3)", "(0, 12)", "(3, 0)", "(0, −3)", 0, "The form is x² = 4py with 4p = 12, so p = 3. The vertex is (0, 0) and the parabola opens upward, so the focus is (0, 3)."],
        ["What are the foci of the hyperbola x²/9 − y²/16 = 1?", "(5, 0) and (−5, 0)", "(√7, 0) and (−√7, 0)", "(3, 0) and (−3, 0)", "(4, 0) and (−4, 0)", 0, "For a hyperbola c² = a² + b² = 9 + 16 = 25, so c = 5 and the foci are (±5, 0)."],
        ["Which conic is the graph of 4x² + 9y² − 36 = 0?", "An ellipse", "A circle", "A parabola", "A hyperbola", 0, "The coefficients of x² and y² have the same sign but are different (4 and 9), so the graph is an ellipse."],
        ["What is the value of Σ (k = 1 to 4) of k²?", "30", "10", "16", "100", 1, "The sum is 1² + 2² + 3² + 4² = 1 + 4 + 9 + 16 = 30."],
        ["Using the formula n(n + 1)/2, what is 1 + 2 + 3 + … + 20?", "210", "200", "400", "420", 1, "With n = 20, the sum is 20 × 21 ÷ 2 = 210."],
        ["In a proof by mathematical induction, what is done in the inductive step?", "Assume the statement for n = k and prove it for n = k + 1", "Check the statement for n = 1, 2 and 3 only", "Assume the statement for n = k + 1 and prove it for n = 1", "Test the statement with a very large value of n", 1, "The inductive step uses the assumption that the statement is true for k to show it must also be true for k + 1."],
        ["What is the coefficient of x² in the expansion of (x + 3)³?", "9", "3", "6", "27", 1, "(x + 3)³ = x³ + 3·x²·3 + 3·x·9 + 27 = x³ + 9x² + 27x + 27, so the coefficient of x² is 9."],
        ["What is 3π/4 radians in degrees?", "135°", "120°", "150°", "270°", 2, "Multiply by 180/π: (3π/4) × (180/π) = 540/4 = 135°."],
        ["A wheel has radius 2 m. How long is the arc cut by a central angle of 1.5 radians?", "3 m", "0.75 m", "3.5 m", "6 m", 2, "Arc length is s = rθ = 2 × 1.5 = 3 m."],
        ["If cos θ = 5/13 and θ is in Quadrant IV, what is sin θ?", "−12/13", "12/13", "−5/12", "8/13", 2, "sin²θ = 1 − 25/169 = 144/169, so sin θ = ±12/13. Sine is negative in Quadrant IV, so sin θ = −12/13."],
        ["Using sin(A + B) = sin A cos B + cos A sin B, what is the exact value of sin 75°?", "(√6 + √2)/4", "(√6 − √2)/4", "(√3 + 1)/2", "(√3 + √2)/4", 2, "sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(½) = √6/4 + √2/4 = (√6 + √2)/4."]
      ]
    },
    12: {
      course: "Basic Calculus",
      lessons: [
        {
          title: "Continuity and Limits of Transcendental Functions",
          summary: "A continuous function is one whose graph you can draw without lifting your pen. This lesson gives the exact test for continuity and introduces the special limits needed for sine, cosine and exponential functions.",
          sections: [
            {
              heading: "Continuity at a point",
              body: [
                "Recall that the limit of f(x) as x approaches c is the value that f(x) gets close to as x gets close to c. The limit does not care about what happens exactly at c. Continuity does.",
                "A function f is continuous at x = c if three conditions are all true:"
              ],
              list: [
                "f(c) is defined (there is a point on the graph at x = c).",
                "The limit of f(x) as x approaches c exists (the left-hand and right-hand limits are equal).",
                "The limit equals the function value: lim f(x) as x → c is equal to f(c)."
              ]
            },
            {
              heading: "Kinds of discontinuity",
              body: [
                "If any condition fails, f is discontinuous at c. There are three common kinds.",
                "A removable discontinuity is a hole: the limit exists, but f(c) is missing or has the wrong value. It can be repaired by redefining f(c). A jump discontinuity happens when the left-hand and right-hand limits are different numbers, as in a taxi fare that suddenly steps up. An infinite discontinuity happens at a vertical asymptote, such as f(x) = 1/(x − 2) at x = 2, where the function values grow without bound.",
                "Polynomials, sine, cosine and exponential functions are continuous everywhere. Rational functions are continuous wherever the denominator is not zero.",
                "One important result is the Intermediate Value Theorem: if f is continuous on the interval [a, b], then f takes every value between f(a) and f(b). In particular, if f(a) and f(b) have opposite signs, the equation f(x) = 0 has at least one solution between a and b."
              ]
            },
            {
              heading: "Special limits of transcendental functions",
              body: [
                "Transcendental functions are functions that are not algebraic, such as trigonometric, exponential and logarithmic functions. Because they are continuous, most of their limits can be found by direct substitution: the limit of cos x as x → 0 is cos 0 = 1.",
                "Three limits give the form 0/0 and must be memorized. In all of them x is in radians."
              ],
              list: [
                "lim (sin x)/x as x → 0 is 1.",
                "lim (1 − cos x)/x as x → 0 is 0.",
                "lim (eˣ − 1)/x as x → 0 is 1.",
                "Useful consequence: lim sin(kx)/x as x → 0 is k, and lim (e^(kx) − 1)/x as x → 0 is k."
              ]
            }
          ],
          examples: [
            {
              title: "Making a function continuous",
              problem: "Let f(x) = (x² − 9)/(x − 3) when x ≠ 3, and f(3) = k. What value of k makes f continuous at x = 3?",
              steps: [
                "Substituting x = 3 in the fraction gives 0/0, so simplify first.",
                "Factor: (x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3) = x + 3 for x ≠ 3.",
                "The limit as x → 3 is 3 + 3 = 6.",
                "For continuity the function value must equal the limit, so f(3) = k must be 6."
              ],
              answer: "k = 6. The hole at x = 3 is a removable discontinuity, and choosing k = 6 fills it."
            },
            {
              title: "A trigonometric limit",
              problem: "Evaluate the limit of sin(5x)/(2x) as x → 0.",
              steps: [
                "Direct substitution gives 0/0, so use lim (sin u)/u = 1.",
                "We need 5x under the sine. Rewrite: sin(5x)/(2x) = (5/2) × sin(5x)/(5x).",
                "Let u = 5x. As x → 0, u → 0, so sin(5x)/(5x) → 1.",
                "The limit is (5/2) × 1 = 5/2."
              ],
              answer: "The limit is 5/2, or 2.5."
            }
          ],
          terms: [
            ["continuous at c", "f(c) is defined, the limit at c exists, and the limit equals f(c)."],
            ["removable discontinuity", "A hole in the graph that can be fixed by defining or redefining one function value."],
            ["jump discontinuity", "A break where the left-hand and right-hand limits are different numbers."],
            ["infinite discontinuity", "A break at a vertical asymptote, where the function grows without bound."],
            ["transcendental function", "A non-algebraic function, such as a trigonometric, exponential or logarithmic function."]
          ],
          points: [
            "Continuity at c needs three things: f(c) defined, the limit exists, and they are equal.",
            "Discontinuities may be removable (hole), jump, or infinite (asymptote).",
            "lim (sin x)/x = 1, lim (1 − cos x)/x = 0 and lim (eˣ − 1)/x = 1 as x → 0.",
            "A continuous function that changes sign on [a, b] has a zero between a and b."
          ]
        },
        {
          title: "Chain Rule, Implicit Differentiation, Optimization and Related Rates",
          summary: "You already know the power, sum and product rules. This lesson adds the chain rule for functions inside functions, a way to differentiate equations not solved for y, and two major uses of derivatives: finding the best value and linking rates that change together.",
          sections: [
            {
              heading: "The chain rule",
              body: [
                "A composite function is a function inside another function, like y = (3x² + 1)⁵. Here the inside function is u = 3x² + 1 and the outside function is u⁵.",
                "The chain rule says: differentiate the outside function (leaving the inside alone), then multiply by the derivative of the inside. In symbols, if y = f(g(x)), then dy/dx = f′(g(x)) × g′(x).",
                "For y = (3x² + 1)⁵: the outside derivative is 5(3x² + 1)⁴ and the inside derivative is 6x, so dy/dx = 5(3x² + 1)⁴ × 6x = 30x(3x² + 1)⁴.",
                "Some derivatives to know: the derivative of sin x is cos x; of cos x is −sin x; of eˣ is eˣ; of ln x is 1/x. With the chain rule, the derivative of sin(3x) is cos(3x) × 3 = 3 cos(3x)."
              ]
            },
            {
              heading: "Implicit differentiation",
              body: [
                "Some equations, such as the circle x² + y² = 25, are not written as y = something. We can still find dy/dx by differentiating both sides with respect to x and treating y as a function of x. Every time we differentiate a term containing y, the chain rule adds a factor dy/dx.",
                "For x² + y² = 25: 2x + 2y(dy/dx) = 0, so dy/dx = −x/y. At the point (3, 4), the slope of the tangent line is −3/4."
              ]
            },
            {
              heading: "Optimization",
              body: ["Optimization means finding the largest or smallest value of a quantity: the biggest area, the lowest cost, the highest profit. At a maximum or minimum of a smooth function, the tangent line is flat, so the derivative is zero."],
              list: [
                "Write the quantity to be optimized as a function of one variable.",
                "Differentiate and set the derivative equal to zero. The solutions are called critical numbers.",
                "Test each critical number: if the second derivative is negative there, it is a maximum; if positive, a minimum.",
                "Answer the question asked, with units."
              ]
            },
            {
              heading: "Related rates",
              body: [
                "In a related rates problem, two or more quantities change with time and are linked by an equation. Differentiate the equation with respect to time t (using the chain rule), then substitute the known values. Substitute numbers only after differentiating."
              ]
            }
          ],
          examples: [
            {
              title: "Optimization: the largest pen",
              problem: "A farmer in Nueva Ecija has 80 m of fencing to make a rectangular pen for goats against a long wall, so only three sides need fencing. What dimensions give the largest area?",
              steps: [
                "Let x be the length of each of the two sides perpendicular to the wall. The side parallel to the wall is then 80 − 2x.",
                "Area: A(x) = x(80 − 2x) = 80x − 2x².",
                "Differentiate: A′(x) = 80 − 4x. Set A′(x) = 0: 80 − 4x = 0, so x = 20.",
                "Test: A″(x) = −4, which is negative, so x = 20 gives a maximum.",
                "The other side is 80 − 2(20) = 40 m, and the area is 20 × 40 = 800 m²."
              ],
              answer: "The pen should be 20 m by 40 m (the 40 m side along the wall), giving a maximum area of 800 m²."
            },
            {
              title: "Related rates: a spreading ripple",
              problem: "A stone dropped into a calm pond makes a circular ripple whose radius grows at 0.5 m/s. How fast is the area of the circle growing when the radius is 4 m?",
              steps: [
                "Equation linking the quantities: A = πr².",
                "Differentiate with respect to time: dA/dt = 2πr × (dr/dt).",
                "Substitute r = 4 m and dr/dt = 0.5 m/s: dA/dt = 2π × 4 × 0.5 = 4π.",
                "Approximate: 4 × 3.1416 ≈ 12.57."
              ],
              answer: "The area is growing at 4π m²/s, about 12.57 m²/s."
            }
          ],
          terms: [
            ["composite function", "A function placed inside another function, written f(g(x))."],
            ["chain rule", "Derivative of a composite function: outside derivative times inside derivative."],
            ["implicit differentiation", "Differentiating both sides of an equation in x and y without first solving for y."],
            ["critical number", "A value of x where the derivative is zero or undefined; a candidate for a maximum or minimum."],
            ["related rates", "Rates of change of quantities that are linked by an equation."]
          ],
          points: [
            "Chain rule: dy/dx = f′(g(x)) × g′(x).",
            "In implicit differentiation, each derivative of a y-term carries a factor dy/dx.",
            "To optimize, set the derivative to zero and test the critical numbers.",
            "In related rates, differentiate with respect to time first, then substitute."
          ]
        },
        {
          title: "Definite Integrals, the Fundamental Theorem, Substitution and Area Between Curves",
          summary: "The definite integral measures accumulated quantities such as area. The Fundamental Theorem of Calculus lets you compute it with antiderivatives, and substitution lets you integrate composite functions.",
          sections: [
            {
              heading: "The Fundamental Theorem of Calculus",
              body: [
                "The definite integral of f from a to b, written ∫ₐᵇ f(x) dx, is defined as the limit of sums of areas of thin rectangles under the graph of f. The numbers a and b are the lower and upper limits of integration. Computing such sums directly is long and tiring.",
                "The Fundamental Theorem of Calculus (FTC) gives a shortcut. If F is any antiderivative of f (that is, F′(x) = f(x)), then ∫ₐᵇ f(x) dx = F(b) − F(a). In words: find an antiderivative, plug in the upper limit, plug in the lower limit, and subtract. No constant C is needed because it cancels in the subtraction.",
                "For example, ∫₁³ (3x² + 2) dx: an antiderivative is x³ + 2x. At x = 3 it equals 27 + 6 = 33. At x = 1 it equals 1 + 2 = 3. The integral is 33 − 3 = 30.",
                "The theorem shows that differentiation and integration are opposite processes."
              ]
            },
            {
              heading: "Integration by substitution",
              body: ["Substitution is the chain rule in reverse. Use it when the integrand contains a function together with (a multiple of) its derivative."],
              list: [
                "Choose u to be the inside function, and compute du = (derivative of u) dx.",
                "Rewrite the whole integral in terms of u and du only.",
                "For a definite integral, change the limits too: put the old x-limits into the formula for u.",
                "Integrate with respect to u and evaluate."
              ]
            },
            {
              heading: "Area between two curves",
              body: [
                "To find the area of the region between two graphs, first find where they cross by setting the two functions equal. These crossing points are usually the limits of integration.",
                "Then integrate the top function minus the bottom function: Area = ∫ₐᵇ [top − bottom] dx. Subtracting in this order keeps the answer positive. If you are unsure which graph is on top, test a value of x between the limits."
              ]
            }
          ],
          examples: [
            {
              title: "A definite integral by substitution",
              problem: "Evaluate ∫₀² 2x(x² + 1)³ dx.",
              steps: [
                "The inside function is x² + 1 and its derivative 2x is also present. Let u = x² + 1, so du = 2x dx.",
                "Change the limits: when x = 0, u = 0² + 1 = 1; when x = 2, u = 2² + 1 = 5.",
                "The integral becomes ∫₁⁵ u³ du.",
                "An antiderivative of u³ is u⁴/4. Evaluate: 5⁴/4 − 1⁴/4 = 625/4 − 1/4 = 624/4 = 156."
              ],
              answer: "The value of the integral is 156."
            },
            {
              title: "Area between a line and a parabola",
              problem: "Find the area of the region enclosed by y = x and y = x².",
              steps: [
                "Find the crossing points: x = x² gives x² − x = 0, so x(x − 1) = 0 and x = 0 or x = 1.",
                "Decide which is on top between 0 and 1. Test x = ½: the line gives ½ and the parabola gives ¼, so y = x is on top.",
                "Area = ∫₀¹ (x − x²) dx.",
                "An antiderivative is x²/2 − x³/3. At x = 1: ½ − ⅓ = 1/6. At x = 0: 0.",
                "Area = 1/6 − 0 = 1/6."
              ],
              answer: "The enclosed area is 1/6 square unit."
            }
          ],
          terms: [
            ["definite integral", "A number, written ∫ₐᵇ f(x) dx, that measures the accumulated value (such as area) of f from a to b."],
            ["limits of integration", "The numbers a and b that mark where the integration starts and ends."],
            ["Fundamental Theorem of Calculus", "The rule ∫ₐᵇ f(x) dx = F(b) − F(a), where F is an antiderivative of f."],
            ["substitution", "Replacing an inside function with u to turn a hard integral into a simple one."],
            ["integrand", "The function being integrated."]
          ],
          points: [
            "FTC: ∫ₐᵇ f(x) dx = F(b) − F(a), where F′ = f.",
            "Substitution: let u be the inside function; rewrite everything, including the limits, in terms of u.",
            "Area between curves = ∫ (top − bottom) dx between the crossing points.",
            "Integration and differentiation undo each other."
          ]
        }
      ],
      questions: [
        ["What is the limit of sin(4x)/x as x approaches 0?", "4", "1", "0", "1/4", 0, "Since lim sin(kx)/x = k as x → 0, the limit is 4. (Write it as 4 × sin(4x)/(4x), which approaches 4 × 1.)"],
        ["What kind of discontinuity does f(x) = 1/(x − 2) have at x = 2?", "An infinite discontinuity", "A removable discontinuity", "A jump discontinuity", "No discontinuity at all", 0, "The denominator is zero at x = 2 and the function grows without bound there, so the graph has a vertical asymptote: an infinite discontinuity."],
        ["Let f(x) = 2x + 1 for x < 1 and f(x) = x² + c for x ≥ 1. What value of c makes f continuous at x = 1?", "2", "1", "3", "0", 0, "The left-hand limit is 2(1) + 1 = 3 and the right-hand value is 1 + c. Setting 1 + c = 3 gives c = 2."],
        ["A function f is continuous on [1, 2] with f(1) = −3 and f(2) = 5. What does the Intermediate Value Theorem guarantee?", "f(x) = 0 for at least one x between 1 and 2", "f(x) = 0 for exactly two values of x", "f has a maximum value of exactly 5", "f is increasing everywhere on [1, 2]", 0, "A continuous function takes every value between f(1) = −3 and f(2) = 5, including 0, somewhere between x = 1 and x = 2."],
        ["What is the derivative of y = (2x − 5)⁴?", "8(2x − 5)³", "4(2x − 5)³", "8(2x − 5)⁴", "4(2x)³", 1, "By the chain rule: 4(2x − 5)³ times the inside derivative 2, which is 8(2x − 5)³."],
        ["What is the derivative of y = sin(3x)?", "3 cos(3x)", "cos(3x)", "−3 cos(3x)", "3 sin(3x)", 1, "The outside derivative is cos(3x) and the inside derivative is 3, so dy/dx = 3 cos(3x)."],
        ["For the circle x² + y² = 100, what is dy/dx at the point (8, 6)?", "−4/3", "4/3", "−3/4", "3/4", 1, "Implicit differentiation gives 2x + 2y(dy/dx) = 0, so dy/dx = −x/y = −8/6 = −4/3."],
        ["The side of a square is growing at 3 cm/s. How fast is its area growing when the side is 10 cm?", "60 cm²/s", "30 cm²/s", "100 cm²/s", "9 cm²/s", 1, "A = s², so dA/dt = 2s(ds/dt) = 2 × 10 × 3 = 60 cm²/s."],
        ["What is the value of ∫₀² 3x² dx?", "8", "6", "12", "4", 2, "An antiderivative of 3x² is x³. By the FTC, 2³ − 0³ = 8."],
        ["What is the value of ∫₁⁴ (2x + 1) dx?", "18", "20", "15", "21", 2, "An antiderivative is x² + x. At 4 it is 20; at 1 it is 2. The integral is 20 − 2 = 18."],
        ["Which substitution is best for ∫ 2x cos(x²) dx?", "u = x²", "u = 2x", "u = cos x", "u = cos(x²)", 2, "The inside function is x², and its derivative 2x appears in the integrand, so u = x² turns the integral into ∫ cos u du."],
        ["What is the area of the region between y = 4 and y = x²?", "32/3 square units", "16/3 square units", "8 square units", "16 square units", 2, "The graphs cross at x = −2 and x = 2. Area = ∫ (4 − x²) dx from −2 to 2 = [4x − x³/3] = (8 − 8/3) − (−8 + 8/3) = 32/3."]
      ]
    }
  }
});

registerSubject({
  id: "genbio",
  name: "General Biology",
  icon: "🧬",
  desc: "Cells, energy, genetics and body systems",
  strands: ["stem"],
  grades: {
    11: {
      course: "General Biology 1",
      lessons: [
        {
          title: "Cell Structure, Membrane Transport and the Cell Cycle",
          summary: "Every living thing is made of cells. This lesson looks closely at the parts of a cell, how materials cross the cell membrane, and how one cell becomes two.",
          sections: [
            {
              heading: "Cell theory and cell parts",
              body: [
                "The cell theory, built on the work of Matthias Schleiden, Theodor Schwann and Rudolf Virchow in the 1800s, has three statements: all living things are made of one or more cells; the cell is the basic unit of structure and function of life; and all cells come from cells that already exist.",
                "Eukaryotic cells (those of plants, animals, fungi and protists) contain organelles, which are small structures with special jobs."
              ],
              list: [
                "Nucleus: holds the DNA and directs the cell's activities.",
                "Ribosomes: build proteins.",
                "Rough endoplasmic reticulum (ER): has ribosomes; makes and transports proteins. Smooth ER: makes lipids.",
                "Golgi apparatus: modifies, packs and ships proteins.",
                "Mitochondria: release energy from food through cellular respiration.",
                "Lysosomes: contain enzymes that digest worn-out parts and food particles.",
                "Chloroplasts, a cell wall and a large central vacuole: found in plant cells, not animal cells."
              ]
            },
            {
              heading: "The cell membrane and transport",
              body: [
                "The cell membrane is described by the fluid mosaic model: a double layer of phospholipids (a bilayer) with proteins floating in it like boats on water. The membrane is selectively permeable, meaning it lets some substances pass and blocks others.",
                "Passive transport needs no energy because substances move down their concentration gradient, from where there is more to where there is less. It includes simple diffusion (small molecules such as oxygen pass straight through), facilitated diffusion (molecules such as glucose pass through protein channels or carriers) and osmosis (the diffusion of water across the membrane).",
                "Active transport moves substances against the gradient, from low to high concentration, so it needs energy from ATP. The sodium–potassium pump is an example. Very large materials move by bulk transport: endocytosis brings material in by wrapping it in membrane, and exocytosis releases material out.",
                "In osmosis, compare the solution outside the cell with the inside. A hypertonic solution has more dissolved solute, so water leaves the cell and it shrinks. A hypotonic solution has less solute, so water enters and the cell swells. An isotonic solution has equal solute, so there is no net movement of water."
              ]
            },
            {
              heading: "The cell cycle",
              body: [
                "The cell cycle is the life of a cell from its formation to its own division. Most of the time is spent in interphase, which has three parts: G1 (the cell grows), S (DNA is copied, or synthesized) and G2 (the cell prepares to divide).",
                "Next is mitosis, the division of the nucleus, in four stages: prophase (chromosomes condense and become visible), metaphase (chromosomes line up in the middle), anaphase (sister chromatids are pulled apart) and telophase (two new nuclei form). Cytokinesis then splits the cytoplasm. The result is two daughter cells with the same chromosome number as the parent. Mitosis is used for growth and repair.",
                "Meiosis is a different division that happens only when making sex cells (gametes). It has two rounds of division and produces four cells, each with half the chromosome number.",
                "Checkpoints in the cycle make sure each step is finished correctly. When control fails and cells divide without stopping, the result may be cancer."
              ]
            }
          ],
          examples: [
            {
              title: "Osmosis in the kitchen",
              problem: "Wilted kangkong becomes crisp again when soaked in fresh water, but sliced cucumber sprinkled with salt becomes soft and watery. Explain both using osmosis.",
              steps: [
                "Fresh water has less dissolved solute than the inside of the kangkong cells, so it is hypotonic.",
                "Water moves into the cells by osmosis. The cells swell and press against their cell walls, making the leaves firm.",
                "Salt on the cucumber makes the outside hypertonic: there is more solute outside the cells than inside.",
                "Water moves out of the cucumber cells, so the cells shrink and the slices become limp while water collects on the plate."
              ],
              answer: "Water moves by osmosis toward the side with more solute: into the kangkong cells (hypotonic surroundings) and out of the cucumber cells (hypertonic surroundings)."
            },
            {
              title: "Counting chromosomes",
              problem: "A human body cell has 46 chromosomes. How many chromatids does it have after the S phase, and how many chromosomes are in each cell produced by mitosis and by meiosis?",
              steps: [
                "In the S phase every chromosome is copied. Each chromosome now consists of 2 sister chromatids joined together.",
                "Chromatids after S phase: 46 × 2 = 92. The chromosome count is still 46, because joined chromatids count as one chromosome.",
                "Mitosis separates the sister chromatids equally, so each of the 2 daughter cells gets 46 chromosomes.",
                "Meiosis halves the number: 46 ÷ 2 = 23 chromosomes in each of the 4 gametes."
              ],
              answer: "92 chromatids after S phase; 46 chromosomes per cell after mitosis; 23 chromosomes per cell after meiosis."
            }
          ],
          terms: [
            ["organelle", "A small structure inside a cell that does a specific job."],
            ["selectively permeable", "Allowing some substances to pass through while blocking others."],
            ["osmosis", "The diffusion of water across a selectively permeable membrane."],
            ["active transport", "Movement of substances against the concentration gradient using energy from ATP."],
            ["mitosis", "Division of the nucleus that produces two nuclei with the same chromosome number as the parent."],
            ["interphase", "The long part of the cell cycle (G1, S, G2) when the cell grows and copies its DNA."]
          ],
          points: [
            "All living things are made of cells, and all cells come from existing cells.",
            "Passive transport needs no energy; active transport uses ATP to move substances against the gradient.",
            "Water moves by osmosis toward the side with more dissolved solute.",
            "Mitosis gives 2 identical cells; meiosis gives 4 cells with half the chromosome number."
          ]
        },
        {
          title: "Biological Molecules and Enzymes",
          summary: "Living things are built from four families of large molecules: carbohydrates, lipids, proteins and nucleic acids. Enzymes, which are mostly proteins, make the chemical reactions of life fast enough to keep us alive.",
          sections: [
            {
              heading: "Building and breaking large molecules",
              body: [
                "Many biological molecules are polymers: long chains made of repeating small units called monomers, like a necklace made of beads.",
                "Cells join monomers by dehydration synthesis: each time two units are linked, one molecule of water is removed. Cells break polymers apart by hydrolysis: one water molecule is added to break each bond. Digestion of food is hydrolysis."
              ]
            },
            {
              heading: "The four families",
              body: ["Each family has its own building blocks and jobs."],
              list: [
                "Carbohydrates: monomers are simple sugars (monosaccharides) such as glucose, joined by glycosidic bonds. They are the main quick energy source. Starch stores energy in plants (rice, kamote), glycogen stores energy in animals, and cellulose builds plant cell walls.",
                "Lipids: fats, oils, phospholipids and steroids such as cholesterol. They do not mix with water. A fat is made of glycerol and three fatty acids. Lipids store energy for the long term, form cell membranes and act as some hormones. They are not true polymers.",
                "Proteins: monomers are amino acids (20 kinds) joined by peptide bonds. Proteins work as enzymes, build muscle and hair, carry oxygen (hemoglobin) and defend the body (antibodies). A protein's function depends on its folded three-dimensional shape.",
                "Nucleic acids: monomers are nucleotides, each made of a sugar, a phosphate group and a nitrogenous base. DNA stores hereditary information; RNA helps make proteins."
              ]
            },
            {
              heading: "How enzymes work",
              body: [
                "A catalyst speeds up a chemical reaction without being used up. Enzymes are biological catalysts. Every reaction needs a starting push of energy called activation energy; enzymes lower it, so reactions happen quickly at body temperature.",
                "The molecule an enzyme acts on is its substrate. The substrate fits into a pocket on the enzyme called the active site. As the substrate binds, the active site changes shape slightly to hold it snugly; this is called the induced-fit model. After the reaction the products leave and the enzyme can be used again. Each enzyme is specific: amylase in saliva breaks down starch only, not protein. Many enzyme names end in -ase."
              ]
            },
            {
              heading: "Factors that affect enzymes",
              body: [
                "Each enzyme works best at an optimum temperature and an optimum pH. Most human enzymes work best near 37 °C. Pepsin in the stomach works best at about pH 2, while amylase in the mouth prefers a pH near 7.",
                "Too much heat or the wrong pH unfolds the enzyme and changes the shape of its active site. This is denaturation, and a denatured enzyme no longer works. Low temperature only slows the enzyme because molecules move and collide less often.",
                "Adding more substrate speeds the reaction until all active sites are busy (saturation). Inhibitors slow enzymes: a competitive inhibitor blocks the active site, while a noncompetitive inhibitor binds elsewhere and changes the enzyme's shape."
              ]
            }
          ],
          examples: [
            {
              title: "Counting bonds and water molecules",
              problem: "A cell joins 10 glucose molecules into one straight chain. How many glycosidic bonds form, and how many water molecules are released? How many water molecules are needed to digest the chain completely?",
              steps: [
                "Joining 2 units needs 1 bond; 3 units need 2 bonds. In a straight chain, the number of bonds is always one less than the number of units.",
                "For 10 glucose units: 10 − 1 = 9 glycosidic bonds.",
                "Dehydration synthesis releases one water molecule per bond, so 9 water molecules are released.",
                "Hydrolysis is the reverse and uses one water molecule per bond broken: 9 water molecules."
              ],
              answer: "9 bonds form and 9 water molecules are released; complete digestion uses 9 water molecules."
            },
            {
              title: "Fresh pineapple and gelatin",
              problem: "Gelatin dessert does not set when fresh pineapple is added, but it sets with canned pineapple. Why?",
              steps: [
                "Gelatin is a protein. It sets when its long protein chains form a network that traps water.",
                "Fresh pineapple contains bromelain, an enzyme that breaks down proteins. It cuts the gelatin chains into short pieces, so no network forms.",
                "Canned pineapple was heated during canning. High heat denatures bromelain by changing the shape of its active site.",
                "The denatured enzyme can no longer bind gelatin, so the gelatin stays whole and sets."
              ],
              answer: "Bromelain in fresh pineapple digests the gelatin protein; heating during canning denatures the enzyme, so canned pineapple does not stop the gelatin from setting."
            }
          ],
          terms: [
            ["monomer", "A small unit that can join with others to form a polymer."],
            ["hydrolysis", "Breaking a bond between units by adding a water molecule."],
            ["enzyme", "A biological catalyst, usually a protein, that speeds up a specific reaction."],
            ["substrate", "The substance that an enzyme acts on."],
            ["active site", "The pocket on an enzyme where the substrate binds."],
            ["denaturation", "Loss of a protein's shape, and so its function, caused by heat or extreme pH."]
          ],
          points: [
            "The four biological molecules are carbohydrates, lipids, proteins and nucleic acids.",
            "Dehydration synthesis builds polymers and releases water; hydrolysis breaks them and uses water.",
            "Enzymes lower activation energy and are specific to their substrates.",
            "Temperature, pH, substrate concentration and inhibitors change enzyme activity."
          ]
        },
        {
          title: "Energy Transformation: Photosynthesis and Cellular Respiration in Detail",
          summary: "Photosynthesis stores light energy in glucose, and cellular respiration releases that energy as ATP. This lesson follows the stages of each process and where in the cell they happen.",
          sections: [
            {
              heading: "ATP: the energy currency",
              body: [
                "ATP (adenosine triphosphate) is made of adenine, the sugar ribose and three phosphate groups. When the last phosphate is removed, ATP becomes ADP (adenosine diphosphate) and energy is released for cell work such as muscle movement and active transport. Energy from food is used to attach the phosphate again. ATP is like a rechargeable battery.",
                "Cells also use electron carriers. NADH and FADH₂ (in respiration) and NADPH (in photosynthesis) carry high-energy electrons from one reaction to another, like trucks carrying goods."
              ]
            },
            {
              heading: "Photosynthesis",
              body: [
                "Overall equation: 6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂. It happens in the chloroplast in two stages.",
                "The light-dependent reactions take place in the thylakoid membranes, where chlorophyll absorbs light. Water molecules are split, releasing oxygen gas, and the energy is used to make ATP and NADPH.",
                "The Calvin cycle (light-independent reactions) takes place in the stroma, the fluid around the thylakoids. The enzyme RuBisCO attaches CO₂ to a five-carbon molecule; this is carbon fixation. Using ATP and NADPH from the light reactions, the cycle builds a three-carbon sugar called G3P, which the plant uses to make glucose. Fixing 3 CO₂ molecules uses 9 ATP and 6 NADPH and gives a net of 1 G3P. Two G3P are needed for one glucose."
              ]
            },
            {
              heading: "Cellular respiration",
              body: ["Overall equation: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (ATP). Aerobic respiration has four stages."],
              list: [
                "Glycolysis (cytoplasm): one glucose is split into 2 pyruvate. Net gain: 2 ATP and 2 NADH. No oxygen is needed.",
                "Pyruvate oxidation (mitochondrion): each pyruvate becomes acetyl-CoA. Per glucose: 2 CO₂ and 2 NADH.",
                "Krebs cycle, or citric acid cycle (mitochondrial matrix): per glucose it gives 2 ATP, 6 NADH, 2 FADH₂ and 4 CO₂.",
                "Electron transport chain, or ETC (inner mitochondrial membrane): NADH and FADH₂ hand over their electrons, which pass along a chain of proteins. The energy pumps hydrogen ions across the membrane; the ions flow back through the enzyme ATP synthase, which makes most of the cell's ATP. Oxygen is the final electron acceptor and forms water."
              ]
            },
            {
              heading: "Without oxygen: fermentation",
              body: [
                "If there is no oxygen, the ETC stops. Cells can still run glycolysis and then fermentation, which makes only 2 ATP per glucose. In lactic acid fermentation, pyruvate becomes lactic acid; this happens in hard-working muscle cells and in the bacteria that make yogurt. In alcohol fermentation, yeast turns pyruvate into ethanol and CO₂; this is used in making bread and in fermenting coconut sap into tuba.",
                "Aerobic respiration yields about 30 to 32 ATP per glucose (some older books say 36 to 38), far more than fermentation."
              ]
            }
          ],
          examples: [
            {
              title: "Tallying ATP from one glucose",
              problem: "Using about 2.5 ATP per NADH and 1.5 ATP per FADH₂, estimate the total ATP from one glucose molecule in aerobic respiration.",
              steps: [
                "Count NADH: glycolysis 2 + pyruvate oxidation 2 + Krebs cycle 6 = 10 NADH.",
                "Count FADH₂: 2, all from the Krebs cycle.",
                "ATP made directly: glycolysis 2 + Krebs cycle 2 = 4 ATP.",
                "ATP from the ETC: 10 × 2.5 = 25 from NADH, and 2 × 1.5 = 3 from FADH₂, for a total of 28.",
                "Total: 4 + 28 = 32 ATP."
              ],
              answer: "About 32 ATP per glucose, with 28 of them made through the electron transport chain."
            },
            {
              title: "Supplies for the Calvin cycle",
              problem: "How many CO₂, ATP and NADPH are needed for the Calvin cycle to make 2 glucose molecules?",
              steps: [
                "One glucose has 6 carbon atoms, so it needs 6 CO₂ (two G3P).",
                "Every 3 CO₂ fixed uses 9 ATP and 6 NADPH. For 6 CO₂: 18 ATP and 12 NADPH per glucose.",
                "For 2 glucose, double everything: 12 CO₂, 36 ATP and 24 NADPH."
              ],
              answer: "12 CO₂, 36 ATP and 24 NADPH."
            }
          ],
          terms: [
            ["ATP", "Adenosine triphosphate, the molecule that supplies energy for cell work."],
            ["Calvin cycle", "The stage of photosynthesis in the stroma that uses ATP and NADPH to build sugar from CO₂."],
            ["glycolysis", "The splitting of glucose into two pyruvate in the cytoplasm, with a net gain of 2 ATP."],
            ["Krebs cycle", "The cycle in the mitochondrial matrix that releases CO₂ and loads NADH and FADH₂ with electrons."],
            ["electron transport chain", "Membrane proteins that use electrons from NADH and FADH₂ to power the making of ATP."],
            ["fermentation", "A way of getting a little ATP from glucose without oxygen."]
          ],
          points: [
            "Light reactions (thylakoid) make ATP, NADPH and O₂; the Calvin cycle (stroma) uses ATP and NADPH to make sugar.",
            "Respiration order: glycolysis → pyruvate oxidation → Krebs cycle → electron transport chain.",
            "Oxygen is the final electron acceptor of the ETC and forms water.",
            "Aerobic respiration gives about 30–32 ATP per glucose; fermentation gives only 2."
          ]
        }
      ],
      questions: [
        ["Which organelle modifies, packs and ships proteins?", "Golgi apparatus", "Lysosome", "Mitochondrion", "Smooth ER", 0, "The Golgi apparatus receives proteins, modifies them, and packs them for delivery inside or outside the cell."],
        ["A red blood cell is placed in a very salty (hypertonic) solution. What happens?", "Water leaves the cell and it shrinks", "Water enters the cell and it swells", "Salt leaves the cell and it swells", "Nothing moves across the membrane", 0, "A hypertonic solution has more solute outside, so water moves out of the cell by osmosis and the cell shrinks."],
        ["Which type of transport requires ATP?", "The sodium–potassium pump", "Simple diffusion of oxygen", "Osmosis of water", "Facilitated diffusion of glucose", 0, "The sodium–potassium pump is active transport: it moves ions against their concentration gradient, which needs energy from ATP."],
        ["A dog's body cell has 78 chromosomes. How many chromosomes are in each cell produced by meiosis?", "39", "78", "156", "26", 0, "Meiosis halves the chromosome number: 78 ÷ 2 = 39."],
        ["Which pair correctly matches a biological molecule with its monomer?", "Protein – amino acid", "Protein – nucleotide", "Starch – amino acid", "DNA – monosaccharide", 1, "Proteins are chains of amino acids joined by peptide bonds. Starch is made of glucose and DNA of nucleotides."],
        ["How many water molecules are released when 6 amino acids are joined into one chain?", "5", "6", "7", "12", 1, "A chain of 6 units has 6 − 1 = 5 bonds, and dehydration synthesis releases one water molecule per bond."],
        ["How do enzymes speed up reactions?", "By lowering the activation energy", "By raising the activation energy", "By increasing the temperature of the cell", "By being used up as a reactant", 1, "Enzymes are catalysts: they lower the activation energy needed to start the reaction and are not used up."],
        ["An enzyme stops working after being boiled. What is the best explanation?", "Heat denatured it and changed its active site", "Heat used up all of the substrate", "Heat turned the enzyme into a substrate", "Heat lowered its activation energy too far", 1, "High heat unfolds the protein (denaturation), so the active site loses the shape needed to bind the substrate."],
        ["Where in the chloroplast does the Calvin cycle take place?", "In the stroma", "In the thylakoid membranes", "In the outer membrane", "In the matrix", 2, "The Calvin cycle happens in the stroma, the fluid surrounding the thylakoids; the light reactions happen in the thylakoid membranes."],
        ["What is the net gain of glycolysis from one glucose molecule?", "2 ATP and 2 NADH", "4 ATP and 6 NADH", "2 ATP and 2 FADH₂", "32 ATP and 10 NADH", 2, "Glycolysis splits glucose into 2 pyruvate with a net gain of 2 ATP and 2 NADH."],
        ["What is the role of oxygen in aerobic respiration?", "It is the final electron acceptor of the ETC", "It splits glucose during glycolysis", "It supplies carbon for the Krebs cycle", "It is the source of electrons for NADH", 2, "Oxygen accepts the electrons at the end of the electron transport chain and combines with hydrogen ions to form water."],
        ["How many ATP and NADPH does the Calvin cycle need to fix 6 CO₂ molecules?", "18 ATP and 12 NADPH", "9 ATP and 6 NADPH", "12 ATP and 18 NADPH", "6 ATP and 6 NADPH", 2, "Fixing 3 CO₂ uses 9 ATP and 6 NADPH, so 6 CO₂ need double: 18 ATP and 12 NADPH."]
      ]
    },
    12: {
      course: "General Biology 2",
      lessons: [
        {
          title: "Genetics, the Central Dogma and Recombinant DNA",
          summary: "Genes are stretches of DNA that carry instructions for making proteins. This lesson explains how traits on the sex chromosomes are inherited, how DNA is copied and read, and how scientists move genes from one organism to another.",
          sections: [
            {
              heading: "Beyond Mendel: sex-linked inheritance",
              body: [
                "Gregor Mendel showed that traits are controlled by pairs of factors, now called genes, whose different versions are called alleles. A dominant allele shows its effect even with one copy; a recessive allele shows only when two copies are present.",
                "Humans have 23 pairs of chromosomes. One pair is the sex chromosomes: females are XX and males are XY. Genes located on the X chromosome are called X-linked (sex-linked). Because a male has only one X, a single recessive allele on it is enough to show the trait. A female needs two copies; with only one copy she is a carrier, healthy but able to pass the allele on. This is why X-linked recessive conditions such as red-green color blindness and hemophilia are more common in males."
              ]
            },
            {
              heading: "The central dogma: DNA → RNA → protein",
              body: [
                "DNA is a double helix of two strands held by base pairs: adenine (A) with thymine (T), and guanine (G) with cytosine (C). Because of this pairing, the amount of A in DNA equals T, and G equals C. The central dogma describes how genetic information flows."
              ],
              list: [
                "Replication (DNA → DNA): before a cell divides, the enzyme helicase unzips the helix, DNA polymerase builds a new strand on each old one, and ligase seals the pieces. Each new DNA molecule has one old and one new strand, so replication is called semiconservative.",
                "Transcription (DNA → RNA): in the nucleus, RNA polymerase reads one DNA strand, the template, and builds messenger RNA (mRNA). RNA uses uracil (U) instead of thymine, so A on the template pairs with U.",
                "Translation (RNA → protein): at the ribosome, the mRNA is read three bases at a time. Each triplet is a codon. Transfer RNA (tRNA) molecules bring the matching amino acids. AUG is the start codon (methionine); UAA, UAG and UGA are stop codons."
              ]
            },
            {
              heading: "Mutations",
              body: [
                "A mutation is a change in the DNA sequence. A substitution replaces one base with another and may change one amino acid, as in sickle cell disease. An insertion or deletion of a base shifts the reading of all the following codons; this is a frameshift mutation and usually has a larger effect."
              ]
            },
            {
              heading: "Recombinant DNA technology",
              body: [
                "Recombinant DNA is DNA made by joining pieces from different sources. Restriction enzymes act as molecular scissors that cut DNA at specific sequences. The gene of interest is cut out and pasted, using DNA ligase, into a plasmid, a small ring of DNA from bacteria. The plasmid is then put into a host cell (transformation), which copies it and makes the gene's protein.",
                "Applications include human insulin made by bacteria for people with diabetes, Bt corn that produces its own protein against the corn borer, and Golden Rice, developed with the International Rice Research Institute in Los Baños to contain beta-carotene, a source of vitamin A. Another tool, PCR (polymerase chain reaction), makes millions of copies of a chosen DNA segment and is used in disease testing and forensics. Genetically modified organisms pass through biosafety review before they are approved."
              ]
            }
          ],
          examples: [
            {
              title: "From DNA to protein",
              problem: "A DNA template strand reads 3′-TAC GGA CTT ATT-5′. Give the mRNA and the amino acid sequence. (Codons: AUG = Met, CCU = Pro, GAA = Glu, UAA = stop.)",
              steps: [
                "Transcribe by pairing each template base: T→A, A→U, C→G, G→C.",
                "TAC becomes AUG; GGA becomes CCU; CTT becomes GAA; ATT becomes UAA.",
                "The mRNA is 5′-AUG CCU GAA UAA-3′.",
                "Translate codon by codon: AUG = Met (start), CCU = Pro, GAA = Glu, UAA = stop."
              ],
              answer: "mRNA: AUG CCU GAA UAA. Protein: Met–Pro–Glu, three amino acids, because the stop codon adds none."
            },
            {
              title: "An X-linked cross",
              problem: "A woman who is a carrier of red-green color blindness (XᴺXⁿ) has children with a man with normal vision (XᴺY). What is the chance that a son is color-blind? That a daughter is color-blind?",
              steps: [
                "Mother's eggs carry either Xᴺ or Xⁿ. Father's sperm carry either Xᴺ or Y.",
                "Possible children: XᴺXᴺ (normal daughter), XᴺXⁿ (carrier daughter), XᴺY (normal son), XⁿY (color-blind son).",
                "Sons: 1 of the 2 types is color-blind, so the chance is ½, or 50%.",
                "Daughters: none is color-blind, because each receives a normal Xᴺ from the father; half are carriers."
              ],
              answer: "A son has a 50% chance of being color-blind; a daughter has a 0% chance, but a 50% chance of being a carrier."
            }
          ],
          terms: [
            ["allele", "One of the different versions of a gene."],
            ["transcription", "Making mRNA from a DNA template."],
            ["translation", "Building a protein at the ribosome by reading mRNA codons."],
            ["codon", "A group of three mRNA bases that codes for one amino acid or a stop signal."],
            ["plasmid", "A small ring of bacterial DNA used to carry genes into cells."],
            ["restriction enzyme", "An enzyme that cuts DNA at a specific base sequence."]
          ],
          points: [
            "Central dogma: DNA is replicated, transcribed into RNA, and translated into protein.",
            "A pairs with T (or U in RNA), and G pairs with C.",
            "X-linked recessive traits appear more often in males because they have only one X chromosome.",
            "Recombinant DNA joins genes from different sources using restriction enzymes, ligase and plasmids."
          ]
        },
        {
          title: "Evolution and Systematics",
          summary: "Evolution explains how populations change over generations and how new species arise. Systematics is the science of naming organisms and working out how they are related.",
          sections: [
            {
              heading: "Mechanisms of evolution",
              body: [
                "Evolution is the change in the inherited characteristics of a population over many generations. In genetic terms, it is a change in allele frequencies, meaning how common each allele is in the population. Individuals do not evolve; populations do.",
                "Five processes can change allele frequencies:"
              ],
              list: [
                "Natural selection: individuals with traits suited to the environment survive and reproduce more, so their alleles become more common.",
                "Mutation: random changes in DNA create new alleles.",
                "Genetic drift: chance events change allele frequencies, especially in small populations, as when a typhoon wipes out most of an island population.",
                "Gene flow: individuals or gametes move between populations and carry alleles with them.",
                "Nonrandom mating: individuals choose mates with particular traits."
              ]
            },
            {
              heading: "The Hardy–Weinberg principle",
              body: [
                "If none of the five processes is acting, allele frequencies stay the same from one generation to the next. This is Hardy–Weinberg equilibrium, and it is used as a baseline to test whether a population is evolving.",
                "For a gene with two alleles, let p be the frequency of the dominant allele and q the frequency of the recessive allele. Then p + q = 1. The genotype frequencies are given by p² + 2pq + q² = 1, where p² is the homozygous dominant fraction, 2pq the heterozygous fraction and q² the homozygous recessive fraction."
              ]
            },
            {
              heading: "Evidence and speciation",
              body: [
                "Evidence for evolution comes from fossils, which show how life changed through time; homologous structures, such as the same arm bones in a human arm, a bat wing and a whale flipper, which point to a common ancestor; similarities in embryo development; and comparisons of DNA and proteins, where more similar sequences mean a closer relationship.",
                "A species is a group of organisms that can interbreed in nature and produce fertile offspring. Speciation, the forming of new species, happens when populations become reproductively isolated. In allopatric speciation, a physical barrier such as a sea or mountain range separates populations. The many islands of the Philippines favor this, which helps explain why the country has so many endemic species, those found nowhere else."
              ]
            },
            {
              heading: "Systematics and taxonomy",
              body: [
                "Taxonomy is the naming and classifying of organisms. Carolus Linnaeus introduced binomial nomenclature, a two-part scientific name: the genus (capitalized) followed by the species name (lowercase), both in italics when printed. Rice is Oryza sativa, the carabao is Bubalus bubalis and the Philippine eagle is Pithecophaga jefferyi.",
                "The levels of classification, from broadest to most specific, are: domain, kingdom, phylum, class, order, family, genus, species. There are three domains: Bacteria, Archaea and Eukarya. The more levels two organisms share, the more closely related they are.",
                "Systematics studies evolutionary relationships and shows them in branching diagrams called phylogenetic trees or cladograms. Groups are formed from shared derived characters, which are traits inherited from a common ancestor that other groups lack."
              ]
            }
          ],
          examples: [
            {
              title: "A Hardy–Weinberg calculation",
              problem: "In a population of 500 plants in Hardy–Weinberg equilibrium, 16% show the recessive white-flower trait. Find the allele frequencies and the number of heterozygous plants.",
              steps: [
                "White flowers are homozygous recessive, so q² = 0.16.",
                "q = √0.16 = 0.4.",
                "p = 1 − q = 1 − 0.4 = 0.6.",
                "Heterozygous frequency: 2pq = 2 × 0.6 × 0.4 = 0.48.",
                "Number of heterozygous plants: 0.48 × 500 = 240.",
                "Check: p² = 0.36, and 0.36 + 0.48 + 0.16 = 1."
              ],
              answer: "p = 0.6, q = 0.4, and 240 of the 500 plants are heterozygous."
            },
            {
              title: "Reading scientific names",
              problem: "Asian rice is Oryza sativa, African rice is Oryza glaberrima, and corn is Zea mays. All three belong to the grass family Poaceae. Which two are most closely related, and how do you know?",
              steps: [
                "The first word of a scientific name is the genus.",
                "Asian rice and African rice share the genus Oryza; corn belongs to a different genus, Zea.",
                "Genus is a more specific level than family. Organisms that share a genus also share every level above it.",
                "Corn shares only the family (and higher levels) with the two rice species."
              ],
              answer: "Oryza sativa and Oryza glaberrima are most closely related because they belong to the same genus; corn is related to them only at the family level."
            }
          ],
          terms: [
            ["allele frequency", "How common an allele is in a population, written as a decimal or percent."],
            ["genetic drift", "Change in allele frequencies caused by chance, strongest in small populations."],
            ["speciation", "The formation of a new species."],
            ["binomial nomenclature", "The two-part scientific naming system: genus and species."],
            ["homologous structures", "Body parts with the same basic structure, inherited from a common ancestor, even if used differently."],
            ["cladogram", "A branching diagram showing relationships based on shared derived characters."]
          ],
          points: [
            "Evolution is a change in allele frequencies in a population over generations.",
            "Hardy–Weinberg: p + q = 1 and p² + 2pq + q² = 1.",
            "New species form when populations become reproductively isolated.",
            "Classification levels: domain, kingdom, phylum, class, order, family, genus, species."
          ]
        },
        {
          title: "Plant and Animal Organ Systems and Homeostasis",
          summary: "Plants and animals face the same problems of staying alive: getting food, exchanging gases, moving materials, and responding to change. This lesson compares their solutions and explains how feedback keeps internal conditions steady.",
          sections: [
            {
              heading: "Nutrition and gas exchange",
              body: [
                "Plants are autotrophs: they make their own food by photosynthesis. Their roots absorb water and mineral nutrients such as nitrogen, phosphorus and potassium from the soil. Animals are heterotrophs: they must eat other organisms. Food passes through four steps: ingestion (taking in), digestion (breaking down), absorption (nutrients enter the blood, mostly in the small intestine) and elimination (removing undigested waste).",
                "Both need to exchange gases with their surroundings. Plants do this through stomata, tiny openings mostly on the underside of leaves. Each stoma is bordered by two guard cells that open or close it. Animals use moist, thin surfaces with a large area: gills in fish, lungs in mammals, tubes called tracheae in insects, and moist skin in earthworms and frogs."
              ]
            },
            {
              heading: "Transport of materials",
              body: [
                "Plants have two transport tissues. Xylem carries water and minerals upward from the roots. The main driving force is transpiration, the evaporation of water from the leaves, which pulls the water column up like a drink through a straw. Phloem carries sugars from the leaves (the source) to the parts that need or store them (the sinks), such as roots, fruits and growing tips.",
                "Animals use a circulatory system. In an open circulatory system (insects, most mollusks), the heart pumps fluid into body spaces where it bathes the organs directly. In a closed circulatory system (earthworms, vertebrates), blood stays inside vessels and is pumped by the heart, which delivers materials faster."
              ]
            },
            {
              heading: "Chemical and nervous control",
              body: [
                "Plants have no nerves. They are coordinated by hormones: auxin makes cells elongate and causes stems to bend toward light; gibberellins promote stem growth and seed germination; ethylene, a gas, ripens fruit (which is why one ripe mango speeds up the ripening of others stored with it); and abscisic acid (ABA) closes the stomata during drought.",
                "Animals have two control systems. The nervous system sends fast electrical signals along neurons for quick, short-lived responses. The endocrine system releases hormones into the blood for slower, longer-lasting effects."
              ]
            },
            {
              heading: "Homeostasis and feedback",
              body: [
                "Homeostasis is keeping internal conditions, such as temperature, water content and blood sugar, within a narrow, healthy range even when the surroundings change. It works through a feedback loop with three parts: a receptor detects the change, a control center decides on a response, and an effector carries out the response.",
                "In negative feedback, the response reverses the change and brings the condition back toward its set point. Most homeostasis works this way. For example, when the body loses water, the brain releases antidiuretic hormone (ADH), the kidneys reabsorb more water, and less urine is produced. In positive feedback, the response increases the change; an example is the stronger and stronger contractions during childbirth."
              ]
            }
          ],
          examples: [
            {
              title: "Blood sugar after a meal",
              problem: "After a meal of rice, a person's blood glucose rises. Trace the negative feedback loop that returns it to normal, and say what happens hours later when glucose runs low.",
              steps: [
                "Stimulus: digestion of rice starch releases glucose, and blood glucose rises above the set point.",
                "Receptor and control center: cells in the pancreas detect the rise and release the hormone insulin.",
                "Effectors: body cells take in more glucose, and the liver stores the extra as glycogen.",
                "Result: blood glucose falls back to normal, and insulin release slows. The response reversed the change, so it is negative feedback.",
                "Hours later, when glucose drops too low, the pancreas releases glucagon, which tells the liver to break glycogen down into glucose."
              ],
              answer: "Insulin lowers blood glucose after a meal and glucagon raises it during fasting; together they keep blood sugar steady by negative feedback."
            },
            {
              title: "Noon in the rice field",
              problem: "At noon on a hot, dry day, a rice plant and the farmer beside it are both at risk of overheating and losing too much water. Compare how each responds.",
              steps: [
                "Plant: water loss causes the hormone abscisic acid to build up in the leaves. The guard cells lose water and go limp, closing the stomata.",
                "Effect on the plant: transpiration drops, saving water. The cost is that less CO₂ enters, so photosynthesis slows.",
                "Farmer: receptors sense the rising body temperature, and the hypothalamus in the brain acts as control center.",
                "Effect on the farmer: sweat glands release sweat, which cools the skin as it evaporates, and blood vessels near the skin widen to release heat. ADH makes the kidneys save water, and thirst prompts drinking."
              ],
              answer: "Both use feedback to stay within safe limits: the plant by hormone-controlled closing of stomata, the farmer by nervous and hormonal control of sweating, blood flow and water balance."
            }
          ],
          terms: [
            ["stomata", "Small openings in leaves, each controlled by two guard cells, for gas exchange."],
            ["xylem", "Plant tissue that carries water and minerals up from the roots."],
            ["phloem", "Plant tissue that carries sugars from leaves to the rest of the plant."],
            ["transpiration", "Loss of water vapor from leaves, which pulls water up the xylem."],
            ["homeostasis", "Keeping internal conditions steady despite changes outside."],
            ["negative feedback", "A response that reverses a change and returns a condition to its set point."]
          ],
          points: [
            "Plants are autotrophs with xylem and phloem; animals are heterotrophs with digestive and circulatory systems.",
            "Gas exchange needs thin, moist surfaces: stomata in plants; gills, lungs, tracheae or skin in animals.",
            "Plants are controlled by hormones only; animals use both nerves and hormones.",
            "A feedback loop has a receptor, a control center and an effector; negative feedback reverses the change."
          ]
        }
      ],
      questions: [
        ["A DNA template strand has the bases TAC GCA. What is the mRNA made from it?", "AUG CGU", "ATG CGT", "UAC GCA", "AUG GCU", 0, "Each template base pairs with its RNA partner: T→A, A→U, C→G, G→C, C→G, A→U, giving AUG CGU."],
        ["In a DNA molecule, 30% of the bases are adenine. What percent are guanine?", "20%", "30%", "40%", "70%", 0, "A pairs with T, so T is also 30%. The remaining 40% is shared equally by G and C, so guanine is 20%."],
        ["Why are X-linked recessive traits more common in males?", "Males have only one X chromosome", "Males have two X chromosomes", "The Y chromosome carries the same allele", "Females cannot inherit the allele", 0, "A male has a single X, so one recessive allele is enough to show the trait; a female needs two copies."],
        ["In recombinant DNA technology, what is the job of restriction enzymes?", "To cut DNA at specific sequences", "To join DNA fragments together", "To copy DNA millions of times", "To carry a gene into the host cell", 0, "Restriction enzymes are the molecular scissors. Ligase joins fragments, PCR copies DNA and plasmids carry genes."],
        ["In a population in Hardy–Weinberg equilibrium, 9% show a recessive trait. What is the frequency of the dominant allele?", "0.7", "0.3", "0.09", "0.91", 1, "q² = 0.09, so q = 0.3 and p = 1 − 0.3 = 0.7."],
        ["A typhoon kills most of a small island's lizards by chance, and the survivors happen to have mostly one allele. Which mechanism is this?", "Genetic drift", "Natural selection", "Gene flow", "Nonrandom mating", 1, "A chance event changing allele frequencies in a small population is genetic drift; the survivors were not better adapted."],
        ["The carabao is Bubalus bubalis. What does the word Bubalus tell you?", "Its genus", "Its species only", "Its family", "Its kingdom", 1, "In binomial nomenclature the first, capitalized word is the genus and the second word is the species name."],
        ["A human arm, a bat wing and a whale flipper have the same bone pattern. What are these called?", "Homologous structures", "Derived fossils", "Allopatric structures", "Binomial structures", 1, "Homologous structures share the same basic plan because they were inherited from a common ancestor."],
        ["Which plant tissue carries sugars from the leaves to the roots and fruits?", "Phloem", "Xylem", "Guard cells", "Stomata", 2, "Phloem moves sugars from sources (leaves) to sinks; xylem carries water and minerals upward."],
        ["Which plant hormone causes fruits to ripen?", "Ethylene", "Auxin", "Abscisic acid", "Gibberellin", 2, "Ethylene is a gas that triggers ripening, which is why a ripe fruit speeds up the ripening of fruits near it."],
        ["Blood glucose falls too low several hours after a meal. Which response restores it?", "The pancreas releases glucagon", "The pancreas releases insulin", "The liver stores more glycogen", "The kidneys release ADH", 2, "Glucagon signals the liver to break glycogen into glucose, raising blood sugar back to normal."],
        ["Which statement describes negative feedback?", "The response reverses the original change", "The response makes the change larger", "The response stops all body activity", "The response happens without a receptor", 2, "In negative feedback the effector's action brings the condition back toward its set point, reversing the change."]
      ]
    }
  }
});

registerSubject({
  id: "genchem",
  name: "General Chemistry",
  icon: "⚗️",
  desc: "Stoichiometry, gases, bonding and reactions",
  strands: ["stem"],
  grades: {
    11: {
      course: "General Chemistry 1",
      lessons: [
        {
          title: "Atoms, Molecules, Ions and Stoichiometry",
          summary: "Stoichiometry is the arithmetic of chemistry. It lets you work out how much of each substance is in a compound and how much product a reaction can make, which matters in every laboratory and factory.",
          sections: [
            {
              heading: "Atoms, isotopes, molecules and ions",
              body: [
                "An atom has a nucleus of protons (positive) and neutrons (no charge), surrounded by electrons (negative). The atomic number is the number of protons and identifies the element. The mass number is protons plus neutrons. Isotopes are atoms of the same element with different numbers of neutrons, such as carbon-12 and carbon-14.",
                "A molecule is two or more atoms bonded together, like H₂O. An ion is an atom or group of atoms with a charge. Losing electrons gives a positive ion, or cation (Na⁺); gaining electrons gives a negative ion, or anion (Cl⁻).",
                "In measurements, significant figures show how precise a value is. As a working rule, give a calculated answer with the same number of significant figures as the least precise measurement used."
              ]
            },
            {
              heading: "The mole, molar mass and percent composition",
              body: [
                "Atoms are far too small to count one by one, so chemists count by the mole. One mole contains 6.022 × 10²³ particles (Avogadro's number). The molar mass is the mass of one mole of a substance in grams per mole (g/mol); it is found by adding the atomic masses in the formula. For water: 2(1.008) + 16.00 = 18.02 g/mol.",
                "To convert: moles = mass ÷ molar mass, and mass = moles × molar mass.",
                "Percent composition tells what percent of a compound's mass comes from each element: % element = (mass of that element in one mole ÷ molar mass of the compound) × 100.",
                "An empirical formula shows the simplest whole-number ratio of atoms in a compound; glucose, C₆H₁₂O₆, has the empirical formula CH₂O."
              ]
            },
            {
              heading: "Reaction stoichiometry and the limiting reagent",
              body: [
                "A balanced equation is a recipe. In 2H₂ + O₂ → 2H₂O, the coefficients say that 2 moles of hydrogen react with 1 mole of oxygen to give 2 moles of water. These mole ratios are the bridge between substances.",
                "Usually the reactants are not mixed in the exact ratio. The limiting reagent (or limiting reactant) is the one that is used up first; it decides how much product can form. The other is the excess reagent. Think of making sandwiches: with 10 slices of bread and 20 slices of cheese, the bread runs out first."
              ],
              list: [
                "Step 1: convert each reactant's mass to moles.",
                "Step 2: use the mole ratio to see how much of one reactant the other needs.",
                "Step 3: the reactant you do not have enough of is limiting.",
                "Step 4: calculate the product from the limiting reagent. This amount is the theoretical yield.",
                "Percent yield = (actual yield ÷ theoretical yield) × 100."
              ]
            }
          ],
          examples: [
            {
              title: "Percent composition of calcium carbonate",
              problem: "Find the percent composition by mass of CaCO₃, the main compound in limestone and seashells. (Ca = 40.08, C = 12.01, O = 16.00)",
              steps: [
                "Molar mass: 40.08 + 12.01 + 3(16.00) = 40.08 + 12.01 + 48.00 = 100.09 g/mol.",
                "% Ca = (40.08 ÷ 100.09) × 100 = 40.04%.",
                "% C = (12.01 ÷ 100.09) × 100 = 12.00%.",
                "% O = (48.00 ÷ 100.09) × 100 = 47.96%.",
                "Check: 40.04 + 12.00 + 47.96 = 100.00%."
              ],
              answer: "CaCO₃ is 40.04% calcium, 12.00% carbon and 47.96% oxygen by mass."
            },
            {
              title: "Finding the limiting reagent",
              problem: "10.0 g of H₂ is mixed with 64.0 g of O₂ and ignited: 2H₂ + O₂ → 2H₂O. Which reactant is limiting, and what mass of water can form? (H₂ = 2.016 g/mol, O₂ = 32.00 g/mol, H₂O = 18.02 g/mol)",
              steps: [
                "Moles of H₂: 10.0 ÷ 2.016 = 4.96 mol.",
                "Moles of O₂: 64.0 ÷ 32.00 = 2.00 mol.",
                "The ratio is 2 mol H₂ per 1 mol O₂, so 2.00 mol O₂ needs 4.00 mol H₂. We have 4.96 mol H₂, which is more than enough. So O₂ is limiting and H₂ is in excess.",
                "Water formed: 2.00 mol O₂ × (2 mol H₂O ÷ 1 mol O₂) = 4.00 mol H₂O.",
                "Mass of water: 4.00 × 18.02 = 72.1 g.",
                "Leftover H₂: 4.96 − 4.00 = 0.96 mol, which is 0.96 × 2.016 = 1.9 g."
              ],
              answer: "O₂ is the limiting reagent; 72.1 g of water can form, and about 1.9 g of H₂ is left over."
            }
          ],
          terms: [
            ["isotopes", "Atoms of the same element with different numbers of neutrons."],
            ["mole", "The counting unit of chemistry: 6.022 × 10²³ particles."],
            ["molar mass", "The mass in grams of one mole of a substance."],
            ["percent composition", "The percent by mass of each element in a compound."],
            ["limiting reagent", "The reactant that is completely used up first and limits the amount of product."],
            ["theoretical yield", "The maximum amount of product calculated from the limiting reagent."]
          ],
          points: [
            "moles = mass ÷ molar mass.",
            "% element = (mass of element in one mole ÷ molar mass) × 100.",
            "The coefficients of a balanced equation give mole ratios, not mass ratios.",
            "Always base the amount of product on the limiting reagent."
          ]
        },
        {
          title: "Gases: The Ideal Gas Law and Dalton's Law",
          summary: "Grade 10 introduced Boyle's and Charles's laws. Here they are combined into one powerful equation, the ideal gas law, and extended to mixtures of gases such as air.",
          sections: [
            {
              heading: "Kinetic molecular theory and pressure",
              body: [
                "The kinetic molecular theory explains gas behavior with a simple picture: gas particles are tiny and very far apart; they move constantly in straight lines in random directions; they collide with each other and the walls without losing energy; they do not attract or repel each other; and their average kinetic energy depends only on the absolute (Kelvin) temperature.",
                "Pressure is the result of particles hitting the walls of the container. Common units: 1 atm = 760 mmHg = 760 torr = 101.325 kPa. Gas calculations always use Kelvin: K = °C + 273.15 (273 is close enough for most problems)."
              ]
            },
            {
              heading: "The ideal gas law",
              body: [
                "Boyle's law (volume is inversely proportional to pressure), Charles's law (volume is directly proportional to Kelvin temperature) and Avogadro's law (volume is directly proportional to the number of moles) combine into one equation: PV = nRT.",
                "Here P is pressure in atm, V is volume in liters, n is the number of moles, T is temperature in kelvin, and R is the gas constant, 0.0821 L·atm/(mol·K). If you know any three of P, V, n and T, you can find the fourth.",
                "An ideal gas is an imaginary gas that follows this law exactly. Real gases follow it closely at ordinary conditions, but not at very high pressure or very low temperature.",
                "Standard temperature and pressure (STP) is 0 °C (273.15 K) and 1 atm. At STP, one mole of any ideal gas occupies 22.4 L, called the molar volume."
              ]
            },
            {
              heading: "Dalton's law of partial pressures",
              body: [
                "In a mixture of gases that do not react, each gas behaves as if it were alone. The pressure each gas would exert by itself is its partial pressure. Dalton's law says the total pressure is the sum of the partial pressures: P(total) = P₁ + P₂ + P₃ + …",
                "The mole fraction of a gas is its moles divided by the total moles. The partial pressure of a gas equals its mole fraction times the total pressure.",
                "A common use: when a gas is collected by bubbling it through water, it is mixed with water vapor. Subtract the vapor pressure of water from the total to get the pressure of the dry gas."
              ]
            }
          ],
          examples: [
            {
              title: "Volume from the ideal gas law",
              problem: "What volume does 0.500 mol of oxygen gas occupy at 27 °C and 1.50 atm?",
              steps: [
                "Convert the temperature: 27 + 273 = 300 K.",
                "Rearrange PV = nRT to V = nRT ÷ P.",
                "Multiply the top: 0.500 mol × 0.0821 L·atm/(mol·K) × 300 K = 12.3 L·atm.",
                "Divide by the pressure: 12.3 ÷ 1.50 = 8.21 L."
              ],
              answer: "The oxygen occupies 8.21 L."
            },
            {
              title: "Partial pressures in a tank",
              problem: "A diving tank contains 2.0 mol of nitrogen and 3.0 mol of oxygen at a total pressure of 10.0 atm. Find the partial pressure of each gas.",
              steps: [
                "Total moles: 2.0 + 3.0 = 5.0 mol.",
                "Mole fraction of N₂: 2.0 ÷ 5.0 = 0.40. Mole fraction of O₂: 3.0 ÷ 5.0 = 0.60.",
                "Partial pressure of N₂: 0.40 × 10.0 atm = 4.0 atm.",
                "Partial pressure of O₂: 0.60 × 10.0 atm = 6.0 atm.",
                "Check with Dalton's law: 4.0 + 6.0 = 10.0 atm."
              ],
              answer: "Nitrogen exerts 4.0 atm and oxygen exerts 6.0 atm."
            }
          ],
          terms: [
            ["kinetic molecular theory", "The model that explains gas behavior by the constant random motion of particles."],
            ["ideal gas law", "The equation PV = nRT relating pressure, volume, moles and temperature of a gas."],
            ["STP", "Standard temperature and pressure: 0 °C and 1 atm."],
            ["partial pressure", "The pressure one gas in a mixture would exert if it were alone in the container."],
            ["mole fraction", "Moles of one component divided by the total moles in the mixture."]
          ],
          points: [
            "PV = nRT, with R = 0.0821 L·atm/(mol·K), P in atm, V in L and T in K.",
            "Always convert Celsius to Kelvin before using a gas law.",
            "At STP, one mole of an ideal gas occupies 22.4 L.",
            "Dalton's law: total pressure equals the sum of the partial pressures."
          ]
        },
        {
          title: "Electronic Structure, Periodic Trends and Chemical Bonding",
          summary: "The way electrons are arranged in an atom explains the layout of the periodic table, how atoms bond, and the three-dimensional shapes of molecules.",
          sections: [
            {
              heading: "Orbitals and electron configuration",
              body: [
                "Electrons do not circle the nucleus like planets. In the quantum mechanical model, each electron occupies an orbital, a region where it is most likely to be found. Orbitals are grouped into main energy levels (n = 1, 2, 3, …) and sublevels named s, p, d and f. An s sublevel has 1 orbital, p has 3, d has 5 and f has 7. Each orbital holds at most 2 electrons, so the sublevels hold 2, 6, 10 and 14 electrons.",
                "An electron configuration lists where the electrons are. Three rules guide it:"
              ],
              list: [
                "Aufbau principle: fill the lowest-energy sublevels first, in the order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.",
                "Pauli exclusion principle: an orbital holds at most two electrons, and they must have opposite spins.",
                "Hund's rule: in a sublevel with several orbitals, electrons enter empty orbitals one at a time before pairing up."
              ]
            },
            {
              heading: "Periodic trends",
              body: [
                "Valence electrons are the electrons in the outermost energy level; they take part in bonding. Elements in the same group (column) have the same number of valence electrons, which is why they behave alike.",
                "Atomic radius, the size of the atom, decreases from left to right across a period because more protons pull the electrons closer, and increases down a group because new energy levels are added.",
                "Ionization energy is the energy needed to remove an electron. Electronegativity is an atom's ability to attract shared electrons in a bond. Both follow the opposite pattern from radius: they increase across a period and decrease down a group. Fluorine is the most electronegative element."
              ]
            },
            {
              heading: "Lewis structures",
              body: [
                "A Lewis structure shows valence electrons as dots and shared pairs as lines. Most atoms bond until they have eight valence electrons (the octet rule); hydrogen needs only two."
              ],
              list: [
                "Add up the valence electrons of all the atoms.",
                "Put the least electronegative atom (never hydrogen) in the center and join the atoms with single bonds.",
                "Complete the octets of the outer atoms, then place any leftover electrons on the central atom.",
                "If the central atom lacks an octet, turn lone pairs from outer atoms into double or triple bonds."
              ]
            },
            {
              heading: "VSEPR and molecular shape",
              body: [
                "VSEPR (valence shell electron pair repulsion) theory says that electron groups around a central atom push each other as far apart as possible. A single bond, a double bond, a triple bond or a lone pair each counts as one electron group.",
                "Two groups give a linear shape with a 180° angle, as in CO₂ (O=C=O). Three groups give trigonal planar, 120°. Four groups give tetrahedral, 109.5°, as in CH₄. Lone pairs take up space but are not counted in the name of the shape: water has four groups, two of them lone pairs, so its shape is bent, with an angle of about 104.5°.",
                "Shape decides polarity. CO₂ has polar bonds, but they point in opposite directions and cancel, so the molecule is nonpolar. In bent H₂O they do not cancel, so water is polar."
              ]
            }
          ],
          examples: [
            {
              title: "Electron configuration of phosphorus",
              problem: "Write the electron configuration of phosphorus (atomic number 15). How many valence electrons does it have, and how many are unpaired?",
              steps: [
                "A neutral P atom has 15 electrons. Fill in order: 1s² (2 used), 2s² (4), 2p⁶ (10), 3s² (12), 3p³ (15).",
                "Configuration: 1s² 2s² 2p⁶ 3s² 3p³.",
                "The outermost level is n = 3, which holds 2 + 3 = 5 valence electrons. This matches its place in Group 15.",
                "The 3p sublevel has 3 orbitals. By Hund's rule, the 3 electrons go one into each orbital, so all 3 are unpaired."
              ],
              answer: "1s² 2s² 2p⁶ 3s² 3p³; 5 valence electrons, 3 of them unpaired."
            },
            {
              title: "Lewis structure and shape of ammonia",
              problem: "Draw the Lewis structure of NH₃ and predict its shape.",
              steps: [
                "Count valence electrons: N has 5 and each H has 1, so 5 + 3(1) = 8.",
                "Put N in the center with three N–H single bonds. This uses 3 × 2 = 6 electrons.",
                "The remaining 2 electrons go on nitrogen as one lone pair. Nitrogen now has 8 electrons, an octet.",
                "Electron groups around N: 3 bonds + 1 lone pair = 4, arranged tetrahedrally.",
                "Naming only the atoms, the shape is trigonal pyramidal. The lone pair pushes the bonds together a little, so the angle is about 107°, slightly less than 109.5°."
              ],
              answer: "NH₃ has three single bonds and one lone pair on N; its shape is trigonal pyramidal, and the molecule is polar."
            }
          ],
          terms: [
            ["orbital", "A region around the nucleus where an electron is most likely to be found; it holds up to 2 electrons."],
            ["electron configuration", "The arrangement of an atom's electrons in sublevels, such as 1s² 2s² 2p⁶."],
            ["valence electrons", "Electrons in the outermost energy level, which take part in bonding."],
            ["electronegativity", "The ability of an atom to attract shared electrons in a bond."],
            ["VSEPR theory", "The idea that electron groups around an atom repel each other and so set the molecule's shape."],
            ["lone pair", "A pair of valence electrons that is not shared in a bond."]
          ],
          points: [
            "Sublevels s, p, d and f hold 2, 6, 10 and 14 electrons.",
            "Across a period, radius decreases while ionization energy and electronegativity increase.",
            "Count total valence electrons first when drawing a Lewis structure.",
            "Electron groups: 2 → linear, 3 → trigonal planar, 4 → tetrahedral; lone pairs change the named shape."
          ]
        }
      ],
      questions: [
        ["What is the molar mass of H₂SO₄? (H = 1.008, S = 32.07, O = 16.00)", "98.09 g/mol", "49.08 g/mol", "82.09 g/mol", "114.09 g/mol", 0, "2(1.008) + 32.07 + 4(16.00) = 2.016 + 32.07 + 64.00 = 98.09 g/mol."],
        ["How many moles are in 54.0 g of water? (H₂O = 18.02 g/mol)", "3.00 mol", "0.334 mol", "36.0 mol", "973 mol", 0, "Moles = mass ÷ molar mass = 54.0 ÷ 18.02 = 3.00 mol."],
        ["What is the percent by mass of oxygen in water? (O = 16.00, H₂O = 18.02 g/mol)", "88.79%", "11.21%", "33.33%", "66.67%", 0, "% O = (16.00 ÷ 18.02) × 100 = 88.79%."],
        ["In 2Al + 3Cl₂ → 2AlCl₃, 4 mol of Al is mixed with 3 mol of Cl₂. Which is limiting, and how much AlCl₃ can form?", "Cl₂ is limiting; 2 mol AlCl₃", "Al is limiting; 4 mol AlCl₃", "Cl₂ is limiting; 3 mol AlCl₃", "Al is limiting; 2 mol AlCl₃", 0, "4 mol Al would need 6 mol Cl₂, but only 3 mol is present, so Cl₂ is limiting. 3 mol Cl₂ × (2 ÷ 3) = 2 mol AlCl₃."],
        ["How many moles of gas are in a 24.63 L container at 1.00 atm and 300 K? (R = 0.0821 L·atm/(mol·K))", "1.00 mol", "0.100 mol", "2.00 mol", "24.6 mol", 1, "n = PV ÷ RT = (1.00 × 24.63) ÷ (0.0821 × 300) = 24.63 ÷ 24.63 = 1.00 mol."],
        ["What volume do 2.00 mol of an ideal gas occupy at STP?", "44.8 L", "22.4 L", "11.2 L", "2.00 L", 1, "At STP one mole occupies 22.4 L, so 2.00 mol occupy 2.00 × 22.4 = 44.8 L."],
        ["Hydrogen gas is collected over water at a total pressure of 760 mmHg. The vapor pressure of water is 24 mmHg. What is the pressure of the dry hydrogen?", "736 mmHg", "784 mmHg", "760 mmHg", "24 mmHg", 1, "By Dalton's law, the total is the sum of the partial pressures: 760 − 24 = 736 mmHg for hydrogen."],
        ["According to the kinetic molecular theory, the average kinetic energy of gas particles depends on which quantity?", "The absolute temperature", "The volume of the container", "The size of the particles", "The pressure of the gas only", 1, "The theory states that average kinetic energy depends only on the Kelvin temperature."],
        ["What is the electron configuration of chlorine (atomic number 17)?", "1s² 2s² 2p⁶ 3s² 3p⁵", "1s² 2s² 2p⁶ 3s² 3p⁷", "1s² 2s² 2p⁶ 3s¹ 3p⁶", "1s² 2s² 2p⁸ 3s² 3p³", 2, "Filling in order gives 2 + 2 + 6 + 2 + 5 = 17 electrons: 1s² 2s² 2p⁶ 3s² 3p⁵. A p sublevel cannot hold more than 6."],
        ["What is the maximum number of electrons in a d sublevel?", "10", "6", "14", "2", 2, "A d sublevel has 5 orbitals with 2 electrons each, for a maximum of 10."],
        ["Which Period 3 element has the largest atomic radius?", "Sodium (Na)", "Magnesium (Mg)", "Aluminum (Al)", "Chlorine (Cl)", 2, "Atomic radius decreases from left to right across a period, so sodium, at the far left, is the largest."],
        ["Methane, CH₄, has four bonds and no lone pairs on carbon. What is its shape?", "Tetrahedral, 109.5°", "Trigonal planar, 120°", "Linear, 180°", "Bent, 104.5°", 2, "Four electron groups with no lone pairs spread out into a tetrahedral shape with 109.5° angles."]
      ]
    },
    12: {
      course: "General Chemistry 2",
      lessons: [
        {
          title: "Intermolecular Forces, Solutions and Colligative Properties",
          summary: "Forces between molecules decide whether a substance is a gas, liquid or solid and how it behaves. This lesson links those forces to the properties of liquids, then shows how to express the concentration of a solution and how a solute changes its freezing and boiling points.",
          sections: [
            {
              heading: "Intermolecular forces and the properties of liquids",
              body: [
                "Intermolecular forces (IMFs) are attractions between molecules. They are much weaker than the covalent bonds inside a molecule. From weakest to strongest: London dispersion forces act between all molecules and are the only force between nonpolar ones; dipole–dipole forces act between polar molecules; hydrogen bonds are especially strong dipole forces that occur when hydrogen is bonded to nitrogen, oxygen or fluorine. Ion–dipole forces act between ions and polar molecules, as when salt dissolves in water.",
                "Stronger IMFs hold molecules together more tightly. This gives a higher boiling point, higher viscosity (resistance to flowing), higher surface tension (the ‘skin’ on a liquid's surface) and lower vapor pressure (fewer molecules escape as vapor). Water's hydrogen bonds explain why such a small molecule is a liquid that boils at 100 °C, while methane, of similar mass, boils at about −162 °C."
              ]
            },
            {
              heading: "Ways of expressing concentration",
              body: ["A solution is a uniform mixture of a solute (the substance dissolved) in a solvent (the substance that does the dissolving). Concentration tells how much solute is present."],
              list: [
                "Percent by mass = (mass of solute ÷ mass of solution) × 100.",
                "Molarity (M) = moles of solute ÷ liters of solution.",
                "Molality (m) = moles of solute ÷ kilograms of solvent.",
                "Mole fraction = moles of one component ÷ total moles.",
                "Dilution: adding solvent does not change the moles of solute, so M₁V₁ = M₂V₂."
              ]
            },
            {
              heading: "Colligative properties",
              body: [
                "Colligative properties depend only on the number of dissolved particles, not on what they are. A solute lowers the vapor pressure of the solvent, raises its boiling point, lowers its freezing point and creates osmotic pressure.",
                "Boiling point elevation: ΔTb = i × Kb × m. Freezing point depression: ΔTf = i × Kf × m. Here m is the molality, and Kb and Kf are constants of the solvent; for water, Kb = 0.512 °C/m and Kf = 1.86 °C/m.",
                "The van't Hoff factor i is the number of particles each formula unit gives in solution. Sugar does not break apart, so i = 1. Ideally, NaCl gives 2 ions (i = 2) and CaCl₂ gives 3 ions (i = 3).",
                "This is why ice mixed with rock salt gets colder than 0 °C, cold enough to freeze the mixture when making ice cream by hand."
              ]
            }
          ],
          examples: [
            {
              title: "Calculating molarity",
              problem: "A technician dissolves 29.22 g of NaCl in enough water to make 250.0 mL of solution. What is the molarity? (NaCl = 58.44 g/mol)",
              steps: [
                "Moles of NaCl: 29.22 g ÷ 58.44 g/mol = 0.5000 mol.",
                "Volume in liters: 250.0 mL ÷ 1000 = 0.2500 L.",
                "Molarity = 0.5000 mol ÷ 0.2500 L = 2.000 M."
              ],
              answer: "The solution is 2.000 M NaCl."
            },
            {
              title: "Freezing and boiling points of a sugar solution",
              problem: "90.0 g of glucose (C₆H₁₂O₆, 180.2 g/mol) is dissolved in 500 g of water. Find the freezing point and boiling point of the solution. (Kf = 1.86 °C/m, Kb = 0.512 °C/m)",
              steps: [
                "Moles of glucose: 90.0 ÷ 180.2 = 0.499 mol.",
                "Mass of solvent in kilograms: 500 g = 0.500 kg.",
                "Molality: 0.499 mol ÷ 0.500 kg = 0.999 m, which is about 1.00 m.",
                "Glucose does not break into ions, so i = 1.",
                "ΔTf = 1 × 1.86 × 1.00 = 1.86 °C. Freezing point: 0.00 − 1.86 = −1.86 °C.",
                "ΔTb = 1 × 0.512 × 1.00 = 0.51 °C. Boiling point: 100.00 + 0.51 = 100.51 °C."
              ],
              answer: "The solution freezes at about −1.86 °C and boils at about 100.51 °C."
            }
          ],
          terms: [
            ["intermolecular forces", "Attractions between molecules, weaker than the bonds within them."],
            ["hydrogen bond", "A strong attraction between an H atom bonded to N, O or F and a lone pair on a nearby N, O or F atom."],
            ["molarity", "Moles of solute per liter of solution."],
            ["molality", "Moles of solute per kilogram of solvent."],
            ["colligative property", "A property of a solution that depends only on the number of solute particles."],
            ["van't Hoff factor", "The number of particles one formula unit of solute produces in solution."]
          ],
          points: [
            "Stronger intermolecular forces mean higher boiling point, viscosity and surface tension, and lower vapor pressure.",
            "Molarity uses liters of solution; molality uses kilograms of solvent.",
            "For dilution, M₁V₁ = M₂V₂.",
            "ΔTf = i·Kf·m and ΔTb = i·Kb·m; more particles mean a bigger change."
          ]
        },
        {
          title: "Thermochemistry, Chemical Kinetics and Chemical Equilibrium",
          summary: "Three questions can be asked of any reaction: how much heat does it involve, how fast does it go, and how far does it go? Thermochemistry, kinetics and equilibrium answer them in turn.",
          sections: [
            {
              heading: "Thermochemistry: heat in reactions",
              body: [
                "An exothermic process releases heat to the surroundings, like burning LPG. An endothermic process absorbs heat, like ice melting. The heat change of a reaction at constant pressure is the enthalpy change, ΔH. It is negative for exothermic reactions and positive for endothermic ones.",
                "The heat gained or lost by a substance when its temperature changes is q = mcΔT, where m is mass, c is the specific heat (the heat needed to raise 1 g by 1 °C) and ΔT is the final temperature minus the initial temperature. For water, c = 4.18 J/(g·°C).",
                "Hess's law says that if a reaction can be written as the sum of steps, its ΔH is the sum of the ΔH values of the steps. This lets chemists calculate heats of reactions that are hard to measure directly."
              ]
            },
            {
              heading: "Kinetics: how fast?",
              body: [
                "The reaction rate is how quickly reactants are used up or products are formed. Particles must collide with enough energy, called the activation energy, to react. Higher concentration, higher temperature, larger surface area and a catalyst all increase the rate. A catalyst provides a pathway with lower activation energy and is not consumed.",
                "A rate law shows how the rate depends on concentration: rate = k[A]ᵐ[B]ⁿ. The square brackets mean concentration in mol/L, k is the rate constant, and the exponents m and n are the orders of reaction. Orders are found from experiments, not from the coefficients of the balanced equation. If doubling [A] doubles the rate, the order in A is 1. If doubling [A] makes the rate four times faster, the order is 2. If the rate does not change, the order is 0."
              ]
            },
            {
              heading: "Equilibrium: how far?",
              body: [
                "Many reactions are reversible. Chemical equilibrium is reached when the forward and reverse reactions happen at the same rate, so concentrations stop changing even though both reactions continue.",
                "For aA + bB ⇌ cC + dD, the equilibrium constant is Kc = [C]ᶜ[D]ᵈ ÷ ([A]ᵃ[B]ᵇ), products over reactants, each raised to its coefficient. Pure solids and pure liquids are left out. A large K means mostly products at equilibrium; a small K means mostly reactants. The value of K changes only with temperature.",
                "Le Chatelier's principle: when a system at equilibrium is disturbed, it shifts in the direction that reduces the disturbance."
              ],
              list: [
                "Adding a reactant shifts the reaction toward products; removing a product does the same.",
                "Increasing the pressure (by shrinking the volume) shifts toward the side with fewer moles of gas.",
                "Raising the temperature shifts in the endothermic direction; cooling shifts in the exothermic direction.",
                "A catalyst speeds up both directions equally, so it does not shift the equilibrium."
              ]
            }
          ],
          examples: [
            {
              title: "Heat needed to boil water",
              problem: "How much heat is needed to warm 250 g of water from 25.0 °C to 100.0 °C? (c = 4.18 J/(g·°C))",
              steps: [
                "Temperature change: ΔT = 100.0 − 25.0 = 75.0 °C.",
                "q = mcΔT = 250 g × 4.18 J/(g·°C) × 75.0 °C.",
                "250 × 4.18 = 1045; 1045 × 75.0 = 78,375 J.",
                "Convert to kilojoules and round to three significant figures: 78.4 kJ."
              ],
              answer: "About 78,400 J, or 78.4 kJ, of heat is needed."
            },
            {
              title: "Equilibrium constant and Le Chatelier's principle",
              problem: "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), ΔH = −92 kJ. At equilibrium, [N₂] = 0.50 M, [H₂] = 2.0 M and [NH₃] = 1.0 M. Find Kc. Then predict the effect of raising the pressure and of raising the temperature.",
              steps: [
                "Write the expression: Kc = [NH₃]² ÷ ([N₂][H₂]³).",
                "Substitute: Kc = (1.0)² ÷ (0.50 × (2.0)³) = 1.0 ÷ (0.50 × 8.0) = 1.0 ÷ 4.0 = 0.25.",
                "Pressure: the left side has 1 + 3 = 4 moles of gas and the right side has 2. Higher pressure shifts the equilibrium to the right, the side with fewer moles, making more NH₃.",
                "Temperature: ΔH is negative, so the forward reaction is exothermic. Raising the temperature shifts the equilibrium in the endothermic direction, to the left, giving less NH₃."
              ],
              answer: "Kc = 0.25. Higher pressure favors NH₃; higher temperature favors N₂ and H₂."
            }
          ],
          terms: [
            ["enthalpy change (ΔH)", "The heat absorbed or released by a reaction at constant pressure."],
            ["specific heat", "The heat needed to raise the temperature of 1 g of a substance by 1 °C."],
            ["activation energy", "The minimum energy colliding particles need in order to react."],
            ["rate law", "An equation showing how reaction rate depends on reactant concentrations."],
            ["chemical equilibrium", "The state in which forward and reverse reactions occur at equal rates."],
            ["Le Chatelier's principle", "A disturbed equilibrium shifts to reduce the disturbance."]
          ],
          points: [
            "q = mcΔT; ΔH is negative for exothermic and positive for endothermic reactions.",
            "Rate = k[A]ᵐ[B]ⁿ, with orders found by experiment.",
            "Kc is products over reactants, each concentration raised to its coefficient.",
            "Concentration, pressure and temperature can shift an equilibrium; a catalyst cannot."
          ]
        },
        {
          title: "Acids, Bases and Electrochemistry",
          summary: "Acid–base reactions transfer protons, and redox reactions transfer electrons. This lesson shows how to calculate pH and how electron transfer is put to work in batteries and other cells.",
          sections: [
            {
              heading: "Acids, bases and conjugate pairs",
              body: [
                "In the Arrhenius definition, an acid produces H⁺ ions in water and a base produces OH⁻ ions. The broader Brønsted–Lowry definition says an acid is a proton (H⁺) donor and a base is a proton acceptor.",
                "When an acid gives up a proton, what remains is its conjugate base. When a base accepts a proton, it becomes its conjugate acid. In NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, ammonia is the base and NH₄⁺ is its conjugate acid; water is the acid and OH⁻ is its conjugate base. A conjugate pair differs by exactly one H⁺.",
                "Strong acids (such as HCl, HNO₃ and H₂SO₄) and strong bases (such as NaOH and KOH) ionize completely in water. Weak acids, like the acetic acid in vinegar, ionize only partly. A buffer is a mixture of a weak acid and its conjugate base that resists changes in pH; blood is buffered near pH 7.4."
              ]
            },
            {
              heading: "pH calculations",
              body: [
                "Water ionizes very slightly. At 25 °C, [H₃O⁺] × [OH⁻] = 1.0 × 10⁻¹⁴; this number is called Kw. In pure water both concentrations are 1.0 × 10⁻⁷ M.",
                "The pH scale turns these tiny numbers into simple ones: pH = −log[H₃O⁺] and pOH = −log[OH⁻]. At 25 °C, pH + pOH = 14. A pH below 7 is acidic, 7 is neutral and above 7 is basic. Each pH unit means a tenfold change in [H₃O⁺].",
                "For a strong acid with one ionizable hydrogen, [H₃O⁺] equals the acid's concentration. For a strong base like NaOH, [OH⁻] equals the base's concentration: 0.010 M NaOH has pOH = 2.00, so its pH is 14.00 − 2.00 = 12.00."
              ]
            },
            {
              heading: "Redox reactions and electrochemical cells",
              body: [
                "Oxidation is the loss of electrons and reduction is the gain of electrons; the two always happen together in a redox reaction. A memory aid is OIL RIG: Oxidation Is Loss, Reduction Is Gain.",
                "A galvanic (voltaic) cell turns a spontaneous redox reaction into electricity. The two half-reactions take place at separate electrodes. Oxidation occurs at the anode and reduction at the cathode. Electrons flow through the wire from anode to cathode, and a salt bridge lets ions move to keep the charges balanced.",
                "Each half-reaction has a standard reduction potential, E°, in volts. The half-cell with the higher E° is reduced and acts as the cathode. The cell voltage is E°cell = E°cathode − E°anode. A positive value means the reaction is spontaneous.",
                "An electrolytic cell does the opposite: it uses electricity to force a non-spontaneous reaction, as in electroplating or recharging a phone battery. Rusting is unwanted electrochemistry, in which iron is oxidized by oxygen and water; it is faster near the sea because salt water conducts ions well."
              ]
            }
          ],
          examples: [
            {
              title: "pH of a strong acid",
              problem: "Find the pH and pOH of 0.0020 M HCl at 25 °C.",
              steps: [
                "HCl is a strong acid, so it ionizes completely: [H₃O⁺] = 0.0020 M = 2.0 × 10⁻³ M.",
                "pH = −log(2.0 × 10⁻³) = 3 − log 2.0 = 3 − 0.30 = 2.70.",
                "pOH = 14.00 − 2.70 = 11.30.",
                "The pH is below 7, so the solution is acidic, as expected."
              ],
              answer: "pH = 2.70 and pOH = 11.30."
            },
            {
              title: "Voltage of a zinc–copper cell",
              problem: "A galvanic cell uses Zn²⁺/Zn (E° = −0.76 V) and Cu²⁺/Cu (E° = +0.34 V). Identify the anode and cathode and calculate E°cell.",
              steps: [
                "Copper has the higher reduction potential, so Cu²⁺ is reduced: Cu²⁺ + 2e⁻ → Cu. Copper is the cathode.",
                "Zinc is oxidized: Zn → Zn²⁺ + 2e⁻. Zinc is the anode.",
                "E°cell = E°cathode − E°anode = 0.34 − (−0.76) = 0.34 + 0.76 = 1.10 V.",
                "Electrons flow through the wire from the zinc electrode to the copper electrode."
              ],
              answer: "Zinc is the anode, copper is the cathode, and E°cell = +1.10 V, so the cell reaction is spontaneous."
            }
          ],
          terms: [
            ["Brønsted–Lowry acid", "A substance that donates a proton (H⁺)."],
            ["conjugate base", "What remains of an acid after it has donated a proton."],
            ["pH", "The negative logarithm of the hydronium ion concentration; a measure of acidity."],
            ["oxidation", "Loss of electrons."],
            ["anode", "The electrode where oxidation takes place."],
            ["galvanic cell", "A cell that produces electricity from a spontaneous redox reaction."]
          ],
          points: [
            "pH = −log[H₃O⁺], and pH + pOH = 14 at 25 °C.",
            "A conjugate acid–base pair differs by one H⁺.",
            "Oxidation happens at the anode; reduction happens at the cathode.",
            "E°cell = E°cathode − E°anode; a positive value means a spontaneous cell reaction."
          ]
        }
      ],
      questions: [
        ["Why does water boil at a much higher temperature than methane, which has a similar molar mass?", "Water molecules form hydrogen bonds", "Water molecules have ionic bonds", "Methane molecules are much more polar", "Methane has stronger dispersion forces", 0, "Hydrogen bonds between water molecules are strong intermolecular forces, so more energy is needed to separate them. Methane has only weak dispersion forces."],
        ["50.0 mL of 6.0 M HCl is diluted with water to a final volume of 300 mL. What is the new molarity?", "1.0 M", "0.50 M", "3.0 M", "36 M", 0, "M₁V₁ = M₂V₂, so M₂ = (6.0 × 50.0) ÷ 300 = 1.0 M."],
        ["0.50 mol of a solute is dissolved in 250 g of water. What is the molality?", "2.0 m", "0.50 m", "0.125 m", "0.0020 m", 0, "Molality = moles of solute ÷ kilograms of solvent = 0.50 ÷ 0.250 = 2.0 m."],
        ["Which 1.0 m aqueous solution should have the lowest freezing point, assuming ideal behavior?", "CaCl₂", "NaCl", "Glucose", "Sucrose", 0, "ΔTf = i·Kf·m. CaCl₂ gives 3 ions (i = 3), more particles than NaCl (2), glucose (1) or sucrose (1), so its freezing point drops the most."],
        ["How much heat is needed to raise the temperature of 100 g of water by 10.0 °C? (c = 4.18 J/(g·°C))", "4,180 J", "418 J", "41.8 J", "41,800 J", 1, "q = mcΔT = 100 × 4.18 × 10.0 = 4,180 J."],
        ["A reaction has the rate law rate = k[A]²[B]. What happens to the rate if [A] is doubled while [B] stays the same?", "It becomes 4 times faster", "It becomes 2 times faster", "It becomes 8 times faster", "It stays the same", 1, "The rate depends on [A]², so doubling [A] multiplies the rate by 2² = 4."],
        ["For H₂(g) + I₂(g) ⇌ 2HI(g), the equilibrium concentrations are [H₂] = 0.10 M, [I₂] = 0.10 M and [HI] = 0.70 M. What is Kc?", "49", "70", "7.0", "0.020", 1, "Kc = [HI]² ÷ ([H₂][I₂]) = (0.70)² ÷ (0.10 × 0.10) = 0.49 ÷ 0.010 = 49."],
        ["For N₂O₄(g) ⇌ 2NO₂(g), ΔH = +57 kJ. What happens when the mixture at equilibrium is heated?", "It shifts right, forming more NO₂", "It shifts left, forming more N₂O₄", "It does not shift at all", "Both gases are completely used up", 1, "The forward reaction is endothermic. Raising the temperature shifts the equilibrium in the endothermic direction, toward NO₂."],
        ["What is the pH of 1.0 × 10⁻⁴ M HNO₃?", "4.00", "10.00", "1.00", "−4.00", 2, "HNO₃ is a strong acid, so [H₃O⁺] = 1.0 × 10⁻⁴ M and pH = −log(1.0 × 10⁻⁴) = 4.00."],
        ["A solution at 25 °C has a pOH of 3.5. What is its pH, and is it acidic or basic?", "10.5, basic", "10.5, acidic", "3.5, acidic", "17.5, basic", 2, "pH = 14 − 3.5 = 10.5. A pH above 7 is basic."],
        ["What is the conjugate base of NH₄⁺?", "NH₃", "NH₂⁻", "NH₅²⁺", "OH⁻", 2, "A conjugate base is what remains after the acid donates one H⁺: NH₄⁺ minus H⁺ is NH₃."],
        ["A galvanic cell uses Ag⁺/Ag (E° = +0.80 V) and Cu²⁺/Cu (E° = +0.34 V). What are E°cell and the anode?", "0.46 V, with Cu as the anode", "1.14 V, with Cu as the anode", "0.46 V, with Ag as the anode", "1.14 V, with Ag as the anode", 2, "Silver has the higher E°, so it is the cathode and copper is the anode. E°cell = 0.80 − 0.34 = 0.46 V."]
      ]
    }
  }
});

registerSubject({
  id: "genphys",
  name: "General Physics",
  icon: "🧲",
  desc: "Motion, electricity, light, modern physics",
  strands: ["stem"],
  grades: {
    11: {
      course: "General Physics 1",
      lessons: [
        {
          title: "Vectors and Kinematics in One and Two Dimensions",
          summary: "Kinematics describes how things move without asking why. With vectors and four equations of motion you can predict where a jeepney, a falling stone or a kicked ball will be at any moment.",
          sections: [
            {
              heading: "Scalars, vectors and components",
              body: [
                "A scalar has size (magnitude) only: distance, speed, mass, time. A vector has both magnitude and direction: displacement, velocity, acceleration, force. ‘5 km’ is a scalar; ‘5 km north’ is a vector.",
                "Any vector can be split into two perpendicular parts called components. For a vector of magnitude A that makes an angle θ with the positive x-axis: Aₓ = A cos θ and Aᵧ = A sin θ.",
                "To add vectors, add their x-components and their y-components separately to get Rₓ and Rᵧ. The sum, called the resultant, has magnitude R = √(Rₓ² + Rᵧ²) and direction θ = tan⁻¹(Rᵧ ÷ Rₓ)."
              ]
            },
            {
              heading: "Motion in one dimension",
              body: [
                "Displacement is the change in position. Velocity is the rate of change of displacement, and acceleration is the rate of change of velocity, measured in m/s². When acceleration a is constant, these equations hold, where v₀ is the initial velocity, v the final velocity, t the time and x the displacement:"
              ],
              list: [
                "v = v₀ + at",
                "x = v₀t + ½at²",
                "v² = v₀² + 2ax",
                "x = ½(v₀ + v)t",
                "Free fall: an object moving under gravity alone has a downward acceleration of g = 9.8 m/s², whatever its mass (air resistance ignored)."
              ]
            },
            {
              heading: "Projectile motion",
              body: [
                "A projectile is an object that is thrown or launched and then moves under gravity alone, like a basketball on its way to the ring. Its path is a parabola.",
                "The key idea is that the horizontal and vertical motions are independent. Horizontally there is no acceleration, so the horizontal velocity stays constant: vₓ = v₀ cos θ. Vertically the object is in free fall, starting with v₀ sin θ and accelerating downward at 9.8 m/s².",
                "At the highest point, the vertical velocity is zero, but the projectile is still moving horizontally. For a projectile that lands at the same height from which it was launched: time of flight T = 2v₀ sin θ ÷ g, maximum height H = (v₀ sin θ)² ÷ (2g), and range R = v₀ cos θ × T. For a given speed, the range is greatest at a launch angle of 45°."
              ]
            }
          ],
          examples: [
            {
              title: "Adding two displacements",
              problem: "A banca travels 30 m east, then 40 m north. Find its resultant displacement.",
              steps: [
                "Take east as +x and north as +y. The components of the resultant are Rₓ = 30 m and Rᵧ = 40 m.",
                "Magnitude: R = √(30² + 40²) = √(900 + 1600) = √2500 = 50 m.",
                "Direction: θ = tan⁻¹(40 ÷ 30) = tan⁻¹(1.333) ≈ 53.1° north of east.",
                "Note that the distance traveled is 70 m, but the displacement is only 50 m."
              ],
              answer: "The resultant displacement is 50 m at about 53.1° north of east."
            },
            {
              title: "A kicked football",
              problem: "A ball is kicked from the ground at 20 m/s at an angle of 30° above the horizontal. Find its time of flight, maximum height and range. (g = 9.8 m/s²; sin 30° = 0.500, cos 30° = 0.866)",
              steps: [
                "Components of the initial velocity: horizontal 20 × 0.866 = 17.3 m/s; vertical 20 × 0.500 = 10.0 m/s.",
                "Time of flight: T = 2 × 10.0 ÷ 9.8 = 2.04 s.",
                "Maximum height: H = (10.0)² ÷ (2 × 9.8) = 100 ÷ 19.6 = 5.10 m.",
                "Range: R = horizontal velocity × time = 17.3 × 2.04 = 35.3 m."
              ],
              answer: "The ball is in the air for about 2.04 s, rises to 5.10 m and lands about 35.3 m away."
            }
          ],
          terms: [
            ["vector", "A quantity with both magnitude and direction."],
            ["component", "The part of a vector along the x-axis or the y-axis."],
            ["resultant", "The single vector that is the sum of two or more vectors."],
            ["acceleration", "The rate of change of velocity, in m/s²."],
            ["free fall", "Motion under the influence of gravity only."],
            ["projectile", "A launched object that moves under gravity alone, following a parabolic path."]
          ],
          points: [
            "Components: Aₓ = A cos θ and Aᵧ = A sin θ.",
            "The kinematic equations apply only when acceleration is constant.",
            "All objects in free fall accelerate at 9.8 m/s² downward, regardless of mass.",
            "In projectile motion, horizontal velocity is constant while vertical motion is free fall."
          ]
        },
        {
          title: "Newton's Laws, Work–Energy and Momentum",
          summary: "Dynamics explains why motion changes. This lesson applies Newton's laws with friction, then uses two conservation laws, of energy and of momentum, that make difficult problems easier.",
          sections: [
            {
              heading: "Applying Newton's laws",
              body: [
                "Newton's first law: an object stays at rest or moves at constant velocity unless a net force acts on it. Second law: the net force equals mass times acceleration, F(net) = ma. Third law: forces come in pairs; if A pushes B, then B pushes A with an equal and opposite force.",
                "To solve a problem, draw a free-body diagram: a sketch of the object showing every force on it. Common forces are weight (W = mg, downward), the normal force N (the push of a surface, perpendicular to it), tension (the pull of a rope) and friction.",
                "Friction opposes sliding. Its size is f = μN, where μ (mu) is the coefficient of friction, a number without units that depends on the two surfaces. On a level floor with no other vertical forces, N = mg."
              ]
            },
            {
              heading: "Work and energy",
              body: [
                "Work is done when a force moves an object: W = Fd cos θ, where θ is the angle between the force and the displacement. Work and energy are measured in joules (J).",
                "Kinetic energy is energy of motion: KE = ½mv². Gravitational potential energy is energy of position: PE = mgh. The work–energy theorem says the net work done on an object equals its change in kinetic energy.",
                "If there is no friction or air resistance, mechanical energy is conserved: KE + PE stays constant. A mango falling from a height h turns its potential energy into kinetic energy: mgh = ½mv², so v = √(2gh). The mass cancels. A mango falling 5.0 m lands at √(2 × 9.8 × 5.0) = √98 ≈ 9.9 m/s, whether it is big or small."
              ]
            },
            {
              heading: "Momentum and collisions",
              body: [
                "Momentum is mass times velocity, p = mv, in kg·m/s. It is a vector. Impulse is force multiplied by the time it acts, and it equals the change in momentum: FΔt = Δp. This is why airbags and padded helmets help; they lengthen the stopping time, so the force is smaller.",
                "The law of conservation of momentum says that if no outside net force acts on a system, its total momentum before an interaction equals its total momentum after.",
                "In an elastic collision, kinetic energy is also conserved (billiard balls come close). In an inelastic collision, some kinetic energy becomes heat, sound and deformation. If the objects stick together, the collision is perfectly inelastic. Momentum is conserved in all of these."
              ]
            }
          ],
          examples: [
            {
              title: "Pulling a crate with friction",
              problem: "A 10 kg crate of mangoes is pulled across a level floor by a horizontal force of 50 N. The coefficient of kinetic friction is 0.30. Find the acceleration.",
              steps: [
                "Weight: W = mg = 10 × 9.8 = 98 N. On a level floor the normal force is N = 98 N.",
                "Friction: f = μN = 0.30 × 98 = 29.4 N, acting opposite to the motion.",
                "Net force: 50 − 29.4 = 20.6 N.",
                "Acceleration: a = F(net) ÷ m = 20.6 ÷ 10 = 2.06 m/s²."
              ],
              answer: "The crate accelerates at about 2.1 m/s²."
            },
            {
              title: "A perfectly inelastic collision",
              problem: "A 1200 kg car moving at 15 m/s hits a parked 800 kg car, and the two lock together. Find their speed just after the collision and the kinetic energy lost.",
              steps: [
                "Momentum before: (1200 × 15) + (800 × 0) = 18,000 kg·m/s.",
                "After the collision the combined mass is 1200 + 800 = 2000 kg, moving at speed v.",
                "Conservation of momentum: 2000 × v = 18,000, so v = 9.0 m/s.",
                "Kinetic energy before: ½ × 1200 × 15² = 600 × 225 = 135,000 J.",
                "Kinetic energy after: ½ × 2000 × 9.0² = 1000 × 81 = 81,000 J.",
                "Energy lost: 135,000 − 81,000 = 54,000 J, which became heat, sound and bent metal."
              ],
              answer: "The cars move together at 9.0 m/s, and 54,000 J of kinetic energy is lost."
            }
          ],
          terms: [
            ["free-body diagram", "A sketch showing all the forces acting on one object."],
            ["normal force", "The force a surface exerts on an object, perpendicular to the surface."],
            ["coefficient of friction", "A unitless number, μ, that relates friction to the normal force."],
            ["work–energy theorem", "Net work done on an object equals its change in kinetic energy."],
            ["momentum", "Mass times velocity; a vector quantity."],
            ["impulse", "Force multiplied by time; equal to the change in momentum."]
          ],
          points: [
            "F(net) = ma; find the net force with a free-body diagram.",
            "Friction: f = μN, and N = mg on a level surface.",
            "Without friction, KE + PE is constant.",
            "Momentum is conserved in every collision; kinetic energy only in elastic ones."
          ]
        },
        {
          title: "Rotational Motion and Gravitation",
          summary: "Forces can turn things as well as push them, and the same gravity that pulls a mango to the ground keeps the Moon and satellites in orbit. This lesson covers torque, circular motion and Newton's law of universal gravitation.",
          sections: [
            {
              heading: "Torque and rotational equilibrium",
              body: [
                "Torque is the turning effect of a force. It depends on the size of the force and on how far from the pivot (the axis of rotation) it is applied: τ = rF sin θ, where r is the distance from the pivot and θ is the angle between r and the force. When the force is perpendicular to r, τ = rF. The unit is the newton-meter (N·m). A door is easy to open at the knob, far from the hinges, and hard to open near the hinges.",
                "An object is in rotational equilibrium when the clockwise torques equal the counterclockwise torques, so the net torque is zero. This is how a seesaw or a balance scale works.",
                "Just as mass resists changes in straight-line motion, moment of inertia resists changes in rotation. It depends on the mass and on how far the mass is spread from the axis: the farther out the mass, the harder the object is to spin up or to stop."
              ]
            },
            {
              heading: "Circular motion",
              body: [
                "Angular velocity ω (omega) tells how fast something rotates, in radians per second. A point at distance r from the axis has linear speed v = rω, so points farther from the center of a spinning wheel move faster.",
                "An object moving in a circle at constant speed is still accelerating, because its direction keeps changing. This centripetal (center-seeking) acceleration is a = v² ÷ r, directed toward the center. The net force that causes it is the centripetal force, F = mv² ÷ r. It is not a new kind of force; it is supplied by friction for a tricycle rounding a corner, by tension for a stone on a string, and by gravity for a satellite."
              ]
            },
            {
              heading: "Universal gravitation",
              body: [
                "Newton's law of universal gravitation: every two masses attract each other with a force F = Gm₁m₂ ÷ r², where r is the distance between their centers and G = 6.67 × 10⁻¹¹ N·m²/kg². The force is an inverse-square law: at twice the distance it is one-fourth as strong; at three times the distance, one-ninth.",
                "At the surface of a planet of mass M and radius R, the acceleration due to gravity is g = GM ÷ R².",
                "Johannes Kepler described planetary motion in three laws."
              ],
              list: [
                "First law: planets move in ellipses with the Sun at one focus.",
                "Second law: a line from the Sun to a planet sweeps out equal areas in equal times, so a planet moves fastest when it is nearest the Sun.",
                "Third law: the square of a planet's period is proportional to the cube of its average distance from the Sun, so farther planets take longer to orbit."
              ]
            }
          ],
          examples: [
            {
              title: "Balancing a seesaw",
              problem: "A 30 kg child sits 2.0 m from the pivot of a seesaw. Where must a 40 kg child sit on the other side to balance it?",
              steps: [
                "For balance, clockwise torque = counterclockwise torque.",
                "Each child's weight acts perpendicular to the board, so torque = distance × weight: (30 × 9.8) × 2.0 = (40 × 9.8) × d.",
                "The factor 9.8 cancels: 30 × 2.0 = 40 × d.",
                "d = 60 ÷ 40 = 1.5 m."
              ],
              answer: "The 40 kg child must sit 1.5 m from the pivot. The heavier child sits closer."
            },
            {
              title: "Computing g at the Earth's surface",
              problem: "Use g = GM ÷ R² with the Earth's mass M = 5.97 × 10²⁴ kg and radius R = 6.37 × 10⁶ m to find the acceleration due to gravity at the surface.",
              steps: [
                "Numerator: GM = (6.67 × 10⁻¹¹)(5.97 × 10²⁴) = 39.8 × 10¹³ = 3.98 × 10¹⁴.",
                "Denominator: R² = (6.37 × 10⁶)² = 40.6 × 10¹² = 4.06 × 10¹³.",
                "Divide: g = (3.98 × 10¹⁴) ÷ (4.06 × 10¹³) = 0.98 × 10¹ = 9.8 m/s²."
              ],
              answer: "g ≈ 9.8 m/s², the familiar value used in free-fall problems."
            }
          ],
          terms: [
            ["torque", "The turning effect of a force about a pivot; τ = rF sin θ."],
            ["moment of inertia", "A measure of how strongly an object resists changes in its rotation."],
            ["angular velocity", "How fast an object rotates, in radians per second."],
            ["centripetal force", "The net force toward the center that keeps an object moving in a circle."],
            ["universal gravitation", "The attraction between any two masses, F = Gm₁m₂ ÷ r²."]
          ],
          points: [
            "Torque = distance from pivot × perpendicular force; balanced torques mean rotational equilibrium.",
            "Circular motion needs a centripetal force F = mv² ÷ r toward the center.",
            "Gravity follows an inverse-square law: double the distance, one-fourth the force.",
            "Kepler's laws describe elliptical orbits, changing speed and longer periods for farther planets."
          ]
        }
      ],
      questions: [
        ["A force of 10 N acts at 60° above the positive x-axis. What is its x-component? (cos 60° = 0.5)", "5.0 N", "8.7 N", "10 N", "20 N", 0, "Aₓ = A cos θ = 10 × 0.5 = 5.0 N."],
        ["A jeepney starts from rest and accelerates at 2.0 m/s² for 5.0 s. How far does it travel?", "25 m", "10 m", "50 m", "5.0 m", 0, "x = v₀t + ½at² = 0 + ½ × 2.0 × 5.0² = 25 m."],
        ["A stone dropped from a bridge hits the water 2.0 s later. How high is the bridge above the water? (g = 9.8 m/s²)", "19.6 m", "9.8 m", "39.2 m", "4.9 m", 0, "x = ½gt² = ½ × 9.8 × 2.0² = 19.6 m."],
        ["What is true of a projectile at the highest point of its path?", "Its vertical velocity is zero", "Its horizontal velocity is zero", "Its acceleration is zero", "Its speed is at its greatest", 0, "At the top, the vertical velocity is momentarily zero, but the horizontal velocity is unchanged and gravity still acts."],
        ["A 20 kg box rests on a level floor where the coefficient of friction is 0.25. What is the friction force when it slides? (g = 9.8 m/s²)", "49 N", "196 N", "5.0 N", "78 N", 1, "N = mg = 20 × 9.8 = 196 N, and f = μN = 0.25 × 196 = 49 N."],
        ["A coconut falls from a height of 20 m. Ignoring air resistance, how fast is it moving just before it hits the ground?", "About 19.8 m/s", "About 9.8 m/s", "About 14.0 m/s", "About 392 m/s", 1, "v = √(2gh) = √(2 × 9.8 × 20) = √392 ≈ 19.8 m/s."],
        ["A 0.15 kg ball at rest is hit and leaves the bat at 40 m/s. What impulse did the ball receive?", "6.0 kg·m/s", "0.0038 kg·m/s", "267 kg·m/s", "120 kg·m/s", 1, "Impulse equals the change in momentum: 0.15 × (40 − 0) = 6.0 kg·m/s."],
        ["A 2 kg cart moving at 3 m/s hits and sticks to a 1 kg cart at rest. What is their speed afterward?", "2 m/s", "3 m/s", "1 m/s", "6 m/s", 1, "Momentum is conserved: 2 × 3 = (2 + 1) × v, so v = 6 ÷ 3 = 2 m/s."],
        ["A 20 N force is applied perpendicular to a wrench, 0.30 m from the bolt. What torque is produced?", "6.0 N·m", "67 N·m", "0.015 N·m", "20.3 N·m", 2, "τ = rF = 0.30 × 20 = 6.0 N·m."],
        ["The distance between two masses is doubled. What happens to the gravitational force between them?", "It becomes one-fourth as large", "It becomes one-half as large", "It becomes twice as large", "It becomes four times as large", 2, "Gravity is an inverse-square law: doubling r divides the force by 2² = 4."],
        ["A 1000 kg car rounds a curve of radius 50 m at 10 m/s. What centripetal force is needed?", "2000 N", "200 N", "5000 N", "20,000 N", 2, "F = mv² ÷ r = 1000 × 10² ÷ 50 = 2000 N."],
        ["According to Kepler's second law, when does a planet move fastest in its orbit?", "When it is nearest the Sun", "When it is farthest from the Sun", "When it is halfway between the two", "It always moves at the same speed", 2, "Equal areas are swept in equal times, so the planet must move faster when it is closer to the Sun."]
      ]
    },
    12: {
      course: "General Physics 2",
      lessons: [
        {
          title: "Electrostatics: Coulomb's Law, Electric Field and Electric Potential",
          summary: "Electrostatics is the study of electric charges at rest. The ideas of force, field and potential explain everything from lightning to the way a phone's touchscreen senses a finger.",
          sections: [
            {
              heading: "Electric charge and Coulomb's law",
              body: [
                "There are two kinds of electric charge, positive and negative. Like charges repel; unlike charges attract. Charge is measured in coulombs (C). One coulomb is very large, so we often use the microcoulomb (1 μC = 10⁻⁶ C) and the nanocoulomb (1 nC = 10⁻⁹ C). Charge is conserved: it can be moved from one object to another, but not created or destroyed.",
                "Coulomb's law gives the size of the force between two point charges: F = kq₁q₂ ÷ r², where q₁ and q₂ are the sizes of the charges, r is the distance between them and k = 9.0 × 10⁹ N·m²/C². Like gravitation, it is an inverse-square law: halving the distance makes the force four times stronger. Unlike gravity, the force can be attractive or repulsive."
              ]
            },
            {
              heading: "The electric field",
              body: [
                "A charge changes the space around it, creating an electric field. Any other charge placed in the field feels a force. The electric field strength E at a point is the force per unit of positive charge placed there: E = F ÷ q, in newtons per coulomb (N/C). So the force on a charge q in a field is F = qE.",
                "At a distance r from a point charge Q, the field is E = kQ ÷ r².",
                "Fields are drawn with electric field lines. The lines point away from positive charges and toward negative charges, showing the direction of the force on a positive test charge. Where the lines are closer together, the field is stronger."
              ]
            },
            {
              heading: "Electric potential and potential difference",
              body: [
                "Lifting a stone stores gravitational potential energy. In the same way, pushing a positive charge toward another positive charge stores electric potential energy. Electric potential V is the potential energy per unit charge, measured in volts: 1 V = 1 J/C. At a distance r from a point charge Q, V = kQ ÷ r. Potential is a scalar, so it has no direction.",
                "The potential difference, or voltage, between two points is what makes charges move. The work done, or energy transferred, in moving a charge q through a potential difference ΔV is W = qΔV. A 1.5 V dry cell gives 1.5 joules of energy to every coulomb of charge that passes through it.",
                "A capacitor stores charge and energy on two plates. Its capacitance is C = Q ÷ V, measured in farads (F)."
              ]
            }
          ],
          examples: [
            {
              title: "Force between two charges",
              problem: "A +2.0 μC charge and a −3.0 μC charge are 0.30 m apart. Find the size and nature of the force between them.",
              steps: [
                "Convert: 2.0 μC = 2.0 × 10⁻⁶ C and 3.0 μC = 3.0 × 10⁻⁶ C.",
                "Multiply the charges: (2.0 × 10⁻⁶)(3.0 × 10⁻⁶) = 6.0 × 10⁻¹² C².",
                "Multiply by k: (9.0 × 10⁹)(6.0 × 10⁻¹²) = 54 × 10⁻³ = 0.054 N·m².",
                "Divide by r²: r² = (0.30)² = 0.090 m², so F = 0.054 ÷ 0.090 = 0.60 N.",
                "The charges have opposite signs, so the force is attractive."
              ],
              answer: "Each charge pulls the other with a force of 0.60 N."
            },
            {
              title: "Field and potential near a point charge",
              problem: "Find the electric field strength and the electric potential at a point 0.50 m from a +4.0 nC charge.",
              steps: [
                "Convert: 4.0 nC = 4.0 × 10⁻⁹ C.",
                "kQ = (9.0 × 10⁹)(4.0 × 10⁻⁹) = 36 N·m²/C.",
                "Field: E = kQ ÷ r² = 36 ÷ (0.50)² = 36 ÷ 0.25 = 144 N/C, directed away from the positive charge.",
                "Potential: V = kQ ÷ r = 36 ÷ 0.50 = 72 V."
              ],
              answer: "E = 144 N/C pointing away from the charge, and V = 72 V."
            }
          ],
          terms: [
            ["coulomb", "The SI unit of electric charge."],
            ["Coulomb's law", "The force between two point charges: F = kq₁q₂ ÷ r²."],
            ["electric field", "The region around a charge where other charges feel a force; E = F ÷ q."],
            ["electric potential", "Electric potential energy per unit charge, in volts."],
            ["potential difference", "The difference in electric potential between two points; also called voltage."],
            ["capacitor", "A device that stores electric charge and energy."]
          ],
          points: [
            "Like charges repel and unlike charges attract.",
            "F = kq₁q₂ ÷ r², with k = 9.0 × 10⁹ N·m²/C².",
            "E = F ÷ q; field lines point away from positive and toward negative charges.",
            "V = kQ ÷ r for a point charge, and W = qΔV."
          ]
        },
        {
          title: "Electric Circuits, Magnetism and Electromagnetic Induction",
          summary: "Moving charges make currents, currents make magnetic fields, and changing magnetic fields make currents. These links power every home appliance, motor and generator.",
          sections: [
            {
              heading: "Current, resistance and Ohm's law",
              body: [
                "Electric current I is the rate of flow of charge, measured in amperes (A): one ampere is one coulomb per second. Resistance R is the opposition to current, measured in ohms (Ω). Ohm's law relates them to voltage: V = IR.",
                "Electric power is the rate at which energy is used: P = IV, in watts (W). Using Ohm's law, this can also be written as P = I²R or P = V² ÷ R. Electric companies bill energy in kilowatt-hours (kWh): energy = power in kW × time in hours. A 1000 W flat iron used for 2 hours uses 2 kWh."
              ]
            },
            {
              heading: "Series and parallel circuits; Kirchhoff's rules",
              body: ["Resistors can be connected in two basic ways, and two rules named after Gustav Kirchhoff apply to every circuit."],
              list: [
                "Series (one path): the current is the same through each resistor, the voltages add, and R(total) = R₁ + R₂ + …",
                "Parallel (separate branches): the voltage is the same across each branch, the currents add, and 1/R(total) = 1/R₁ + 1/R₂ + … The total is always less than the smallest branch resistance.",
                "Kirchhoff's junction rule: the total current entering a junction equals the total current leaving it. This follows from conservation of charge.",
                "Kirchhoff's loop rule: around any closed loop, the voltage gains and voltage drops add up to zero. This follows from conservation of energy.",
                "House wiring is parallel, so each appliance gets the full 220 V used in the Philippines and can be switched on or off independently."
              ]
            },
            {
              heading: "Magnetism and electromagnetic induction",
              body: [
                "Every magnet has a north and a south pole and is surrounded by a magnetic field B, measured in teslas (T). An electric current also produces a magnetic field, which is how electromagnets work.",
                "A magnetic field pushes on moving charges: F = qvB sin θ. A wire of length L that carries current I at right angles to a field feels a force F = ILB. This force turns electric motors.",
                "The reverse also happens. Michael Faraday discovered that a changing magnetic field induces a voltage. Magnetic flux Φ is a measure of how much magnetic field passes through a loop, in webers (Wb). Faraday's law says the induced emf (voltage) in a coil of N turns equals N times the rate of change of flux: emf = N × ΔΦ ÷ Δt in size. Lenz's law gives the direction: the induced current always opposes the change that caused it.",
                "Generators in power plants use induction by rotating coils in a magnetic field. A transformer uses it to change voltage: Vs ÷ Vp = Ns ÷ Np, where p stands for the primary (input) coil, s for the secondary (output) coil and N for the number of turns."
              ]
            }
          ],
          examples: [
            {
              title: "A series–parallel circuit",
              problem: "A 12 V battery is connected to a 4 Ω resistor in series with a parallel pair of 6 Ω and 12 Ω resistors. Find the total resistance, the total current and the current in each parallel branch.",
              steps: [
                "Combine the parallel pair: 1/R = 1/6 + 1/12 = 2/12 + 1/12 = 3/12, so R = 4 Ω.",
                "Add the series resistor: R(total) = 4 + 4 = 8 Ω.",
                "Total current: I = V ÷ R = 12 ÷ 8 = 1.5 A.",
                "Voltage across the 4 Ω series resistor: V = IR = 1.5 × 4 = 6 V. By the loop rule, the parallel pair gets the rest: 12 − 6 = 6 V.",
                "Branch currents: 6 V ÷ 6 Ω = 1.0 A and 6 V ÷ 12 Ω = 0.5 A.",
                "Check with the junction rule: 1.0 + 0.5 = 1.5 A, the total current."
              ],
              answer: "Total resistance 8 Ω; total current 1.5 A; 1.0 A flows through the 6 Ω resistor and 0.5 A through the 12 Ω resistor."
            },
            {
              title: "Induced emf in a coil",
              problem: "The magnetic flux through each turn of a 200-turn coil rises from 0.010 Wb to 0.040 Wb in 0.50 s. What is the size of the induced emf?",
              steps: [
                "Change in flux: ΔΦ = 0.040 − 0.010 = 0.030 Wb.",
                "Rate of change: ΔΦ ÷ Δt = 0.030 ÷ 0.50 = 0.060 Wb/s.",
                "Multiply by the number of turns: emf = 200 × 0.060 = 12 V."
              ],
              answer: "The induced emf is 12 V."
            }
          ],
          terms: [
            ["current", "The rate of flow of electric charge, in amperes."],
            ["resistance", "Opposition to the flow of current, in ohms."],
            ["Kirchhoff's rules", "The junction rule (currents in = currents out) and the loop rule (voltages around a loop sum to zero)."],
            ["magnetic flux", "A measure of the amount of magnetic field passing through a loop, in webers."],
            ["electromagnetic induction", "The production of a voltage by a changing magnetic flux."],
            ["transformer", "A device that raises or lowers AC voltage using two coils with different numbers of turns."]
          ],
          points: [
            "V = IR and P = IV.",
            "Series: resistances add. Parallel: reciprocals add, and the total is smaller than any branch.",
            "Junction rule: current in = current out. Loop rule: voltages around a loop add to zero.",
            "A changing magnetic flux induces an emf (Faraday); the induced current opposes the change (Lenz)."
          ]
        },
        {
          title: "Optics and an Introduction to Modern Physics",
          summary: "Optics explains how mirrors and lenses form images. Modern physics, born in the early 1900s, showed that light also behaves as particles and that time and mass are not as fixed as they seem.",
          sections: [
            {
              heading: "Reflection and refraction",
              body: [
                "When light bounces off a surface, the angle of incidence equals the angle of reflection; both are measured from the normal, a line perpendicular to the surface.",
                "Refraction is the bending of light as it passes from one material into another, because its speed changes. The index of refraction of a material is n = c ÷ v, where c = 3.00 × 10⁸ m/s is the speed of light in a vacuum and v is its speed in the material. For air n is about 1.00, for water 1.33 and for ordinary glass about 1.5.",
                "Snell's law gives the amount of bending: n₁ sin θ₁ = n₂ sin θ₂. Light going into a material with a higher index bends toward the normal. Going from higher to lower index, it bends away; beyond a certain critical angle it is completely reflected back. This total internal reflection keeps light inside the optical fibers that carry internet signals."
              ]
            },
            {
              heading: "Mirrors and lenses",
              body: [
                "Curved mirrors and thin lenses follow the same equation: 1/f = 1/dₒ + 1/dᵢ, where f is the focal length, dₒ the object distance and dᵢ the image distance. The magnification is m = −dᵢ ÷ dₒ."
              ],
              list: [
                "f is positive for a concave mirror and a converging (convex) lens; f is negative for a convex mirror and a diverging (concave) lens.",
                "A positive dᵢ means a real image, which can be caught on a screen. A negative dᵢ means a virtual image, which cannot.",
                "A negative m means the image is inverted; a positive m means it is upright.",
                "If the size of m is greater than 1, the image is enlarged; if less than 1, it is reduced."
              ]
            },
            {
              heading: "The photoelectric effect",
              body: [
                "When light shines on certain metals, electrons are knocked out. This is the photoelectric effect. Experiments showed something the wave model could not explain: below a certain threshold frequency no electrons come out, however bright the light.",
                "In 1905 Albert Einstein explained it by treating light as packets of energy called photons, each with energy E = hf, where h = 6.63 × 10⁻³⁴ J·s is Planck's constant and f is the frequency. One photon gives its energy to one electron. The electron needs a minimum energy, the work function φ, to escape the metal. Whatever is left becomes its kinetic energy: KE(max) = hf − φ. Brighter light means more photons and so more electrons, but not more energy for each one. Solar panels rely on the closely related photovoltaic effect."
              ]
            },
            {
              heading: "Ideas of special relativity",
              body: [
                "Einstein's special theory of relativity rests on two postulates: the laws of physics are the same for all observers moving at constant velocity, and the speed of light in a vacuum is the same for all observers.",
                "One consequence is time dilation: a moving clock runs slow when measured by an observer who sees it moving. If t₀ is the time on the moving clock, the observer measures t = γt₀, where γ = 1 ÷ √(1 − v²/c²). At everyday speeds γ is almost exactly 1, so we never notice. At v = 0.60c, γ = 1 ÷ √(1 − 0.36) = 1 ÷ 0.80 = 1.25.",
                "Another consequence is that mass and energy are equivalent: E = mc². Because c² is enormous, a tiny mass corresponds to a huge energy. One gram (0.001 kg) is equivalent to 0.001 × (3.00 × 10⁸)² = 9.0 × 10¹³ J. This is the source of the energy of the Sun and of nuclear power plants."
              ]
            }
          ],
          examples: [
            {
              title: "Image formed by a converging lens",
              problem: "An object is placed 30 cm from a converging lens of focal length 10 cm. Where is the image, and what is it like?",
              steps: [
                "Use 1/f = 1/dₒ + 1/dᵢ, so 1/dᵢ = 1/f − 1/dₒ = 1/10 − 1/30.",
                "With a common denominator: 3/30 − 1/30 = 2/30, so dᵢ = 30 ÷ 2 = 15 cm.",
                "dᵢ is positive, so the image is real and forms on the other side of the lens.",
                "Magnification: m = −dᵢ ÷ dₒ = −15 ÷ 30 = −0.50. The negative sign means inverted; 0.50 means half the size of the object."
              ],
              answer: "The image is 15 cm from the lens; it is real, inverted and half as tall as the object."
            },
            {
              title: "Energy of photoelectrons",
              problem: "Light of frequency 1.0 × 10¹⁵ Hz shines on a metal whose work function is 3.0 × 10⁻¹⁹ J. Find the photon energy, the maximum kinetic energy of the emitted electrons and the threshold frequency.",
              steps: [
                "Photon energy: E = hf = (6.63 × 10⁻³⁴)(1.0 × 10¹⁵) = 6.63 × 10⁻¹⁹ J.",
                "Maximum kinetic energy: KE(max) = hf − φ = 6.63 × 10⁻¹⁹ − 3.0 × 10⁻¹⁹ = 3.63 × 10⁻¹⁹ J, about 3.6 × 10⁻¹⁹ J.",
                "At the threshold frequency f₀ the photon energy just equals the work function: hf₀ = φ.",
                "f₀ = φ ÷ h = (3.0 × 10⁻¹⁹) ÷ (6.63 × 10⁻³⁴) = 0.45 × 10¹⁵ = 4.5 × 10¹⁴ Hz."
              ],
              answer: "Each photon carries 6.63 × 10⁻¹⁹ J; electrons leave with up to about 3.6 × 10⁻¹⁹ J; no electrons are emitted below about 4.5 × 10¹⁴ Hz."
            }
          ],
          terms: [
            ["index of refraction", "The ratio of the speed of light in a vacuum to its speed in a material, n = c ÷ v."],
            ["focal length", "The distance from a lens or mirror to the point where parallel rays meet (or appear to come from)."],
            ["real image", "An image formed where light rays actually meet; it can be shown on a screen."],
            ["photon", "A packet (quantum) of light energy, E = hf."],
            ["work function", "The minimum energy needed to free an electron from a metal surface."],
            ["time dilation", "The slowing of a moving clock as measured by an observer who sees it moving."]
          ],
          points: [
            "n = c ÷ v, and Snell's law is n₁ sin θ₁ = n₂ sin θ₂.",
            "1/f = 1/dₒ + 1/dᵢ and m = −dᵢ ÷ dₒ for thin lenses and curved mirrors.",
            "Photoelectric effect: KE(max) = hf − φ; light comes in photons of energy hf.",
            "Relativity: the speed of light is the same for all observers, moving clocks run slow, and E = mc²."
          ]
        }
      ],
      questions: [
        ["The distance between two point charges is halved. What happens to the electric force between them?", "It becomes four times as large", "It becomes twice as large", "It becomes half as large", "It becomes one-fourth as large", 0, "Coulomb's law is an inverse-square law: halving r multiplies the force by 2² = 4."],
        ["A 2.0 μC charge is placed in an electric field of 500 N/C. What force acts on it?", "1.0 × 10⁻³ N", "1.0 × 10³ N", "2.5 × 10⁸ N", "4.0 × 10⁻⁹ N", 0, "F = qE = (2.0 × 10⁻⁶ C)(500 N/C) = 1.0 × 10⁻³ N."],
        ["How much work is done in moving 3.0 C of charge through a potential difference of 12 V?", "36 J", "4.0 J", "0.25 J", "15 J", 0, "W = qΔV = 3.0 × 12 = 36 J."],
        ["Which statement about electric field lines is correct?", "They point away from positive charges", "They point away from negative charges", "They are closest where the field is weakest", "They show the path of a neutral particle", 0, "Field lines show the force direction on a positive test charge: away from positive charges and toward negative ones."],
        ["Three 6 Ω resistors are connected in parallel. What is their total resistance?", "2 Ω", "18 Ω", "6 Ω", "0.5 Ω", 1, "1/R = 1/6 + 1/6 + 1/6 = 3/6, so R = 2 Ω."],
        ["An appliance plugged into a 220 V outlet draws 5 A. How much power does it use?", "1100 W", "44 W", "225 W", "5500 W", 1, "P = IV = 5 × 220 = 1100 W."],
        ["A current of 5 A enters a junction and splits into two branches. One branch carries 2 A. What is the current in the other?", "3 A", "7 A", "2.5 A", "10 A", 1, "By Kirchhoff's junction rule, current in equals current out: 5 − 2 = 3 A."],
        ["A transformer has 1000 turns in its primary coil and 50 turns in its secondary. If the primary voltage is 220 V, what is the secondary voltage?", "11 V", "4400 V", "22 V", "110 V", 1, "Vs = Vp × (Ns ÷ Np) = 220 × (50 ÷ 1000) = 11 V."],
        ["What is the speed of light in glass with index of refraction 1.5? (c = 3.00 × 10⁸ m/s)", "2.0 × 10⁸ m/s", "4.5 × 10⁸ m/s", "3.0 × 10⁸ m/s", "1.5 × 10⁸ m/s", 2, "v = c ÷ n = (3.00 × 10⁸) ÷ 1.5 = 2.0 × 10⁸ m/s."],
        ["An object is placed 40 cm from a concave mirror of focal length 20 cm. Where is the image formed?", "40 cm from the mirror", "20 cm from the mirror", "13 cm from the mirror", "60 cm from the mirror", 2, "1/dᵢ = 1/20 − 1/40 = 1/40, so dᵢ = 40 cm."],
        ["What is the energy of a photon of frequency 5.0 × 10¹⁴ Hz? (h = 6.63 × 10⁻³⁴ J·s)", "3.3 × 10⁻¹⁹ J", "1.3 × 10⁻⁴⁸ J", "7.5 × 10⁴⁷ J", "3.3 × 10⁻⁴⁹ J", 2, "E = hf = (6.63 × 10⁻³⁴)(5.0 × 10¹⁴) = 33 × 10⁻²⁰ = 3.3 × 10⁻¹⁹ J."],
        ["A spacecraft passes Earth at 0.60c, where γ = 1.25. If 8.0 s pass on the spacecraft's clock, how much time does an observer on Earth measure?", "10 s", "6.4 s", "8.0 s", "4.8 s", 2, "Time dilation: t = γt₀ = 1.25 × 8.0 = 10 s. The moving clock runs slow as seen from Earth."]
      ]
    }
  }
});
