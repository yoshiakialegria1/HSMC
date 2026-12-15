/*
 * Extra lessons for the Senior High core mathematics subjects:
 * General Mathematics (logic) and Statistics and Probability
 * (sampling, estimation and tests of hypothesis).
 */

extendSubject("genmath", {
  11: {
    lessons: [
      {
        title: "Logic: Propositions, Truth Tables and Valid Arguments",
        summary: "Logic gives us exact rules for deciding when a statement is true and when a conclusion really follows from its reasons. Learn propositions, the five logical operators, truth tables, tautologies, and how to tell a valid argument from a fallacy.",
        sections: [
          {
            heading: "Propositions",
            body: [
              "A proposition is a declarative sentence that is either true or false, but not both. “Manila is the capital of the Philippines” is a proposition (it is true). “7 + 5 = 13” is also a proposition (it is false). Questions, commands and exclamations, such as “Is it raining?” or “Close the door,” are not propositions because they are neither true nor false.",
              "We name propositions with small letters such as p, q and r. The truth value of a proposition is T (true) or F (false). A simple proposition states one idea. A compound proposition joins simple propositions using logical operators."
            ]
          },
          {
            heading: "The five logical operators",
            body: [
              "Let p and q be propositions. Each operator has a rule that gives the truth value of the compound from the truth values of its parts:"
            ],
            list: [
              "Negation ~p (“not p”): true when p is false, false when p is true.",
              "Conjunction p ∧ q (“p and q”): true only when both p and q are true.",
              "Disjunction p ∨ q (“p or q”): false only when both p and q are false.",
              "Conditional p → q (“if p, then q”): false only when p is true and q is false. Here p is the hypothesis and q is the conclusion.",
              "Biconditional p ↔ q (“p if and only if q”): true when p and q have the same truth value.",
              "From p → q we can form the converse q → p, the inverse ~p → ~q, and the contrapositive ~q → ~p. Only the contrapositive always has the same truth value as the original conditional."
            ]
          },
          {
            heading: "Truth tables, tautologies and contradictions",
            body: [
              "A truth table lists every possible combination of truth values of the simple propositions and the resulting value of the compound. With two propositions there are 2² = 4 rows; with three there are 2³ = 8 rows.",
              "A tautology is a compound proposition that is true in every row, such as p ∨ ~p. A contradiction is false in every row, such as p ∧ ~p. A compound that is true in some rows and false in others is called a contingency."
            ]
          },
          {
            heading: "Valid arguments and fallacies",
            body: [
              "An argument is a set of propositions called premises followed by a conclusion. An argument is valid if the conclusion must be true whenever all the premises are true. To test it, join the premises with ∧ and make the conditional (premises) → (conclusion). If this conditional is a tautology, the argument is valid. An argument that is not valid is a fallacy."
            ],
            list: [
              "Modus ponens (valid): p → q; p; therefore q.",
              "Modus tollens (valid): p → q; ~q; therefore ~p.",
              "Hypothetical syllogism (valid): p → q; q → r; therefore p → r.",
              "Disjunctive syllogism (valid): p ∨ q; ~p; therefore q.",
              "Fallacy of affirming the consequent: p → q; q; therefore p.",
              "Fallacy of denying the antecedent: p → q; ~p; therefore ~q."
            ]
          }
        ],
        examples: [
          {
            title: "Proving modus ponens is valid",
            problem: "Use a truth table to show that [(p → q) ∧ p] → q is a tautology.",
            steps: [
              "Row 1: p = T, q = T. p → q = T; (p → q) ∧ p = T; T → T = T.",
              "Row 2: p = T, q = F. p → q = F; (p → q) ∧ p = F; F → F = T.",
              "Row 3: p = F, q = T. p → q = T; (p → q) ∧ p = F; F → T = T.",
              "Row 4: p = F, q = F. p → q = T; (p → q) ∧ p = F; F → F = T.",
              "The last column is T, T, T, T: true in every row."
            ],
            answer: "The compound is a tautology, so modus ponens is a valid form of argument."
          },
          {
            title: "A jeepney argument",
            problem: "Is this argument valid? “If it rains, the jeepney is crowded. The jeepney is crowded. Therefore, it rained.”",
            steps: [
              "Let p: “It rains.” and q: “The jeepney is crowded.” The form is p → q; q; therefore p.",
              "Look for a row where both premises are true but the conclusion is false.",
              "Take p = F and q = T. Then p → q = T (premise 1 true) and q = T (premise 2 true), but the conclusion p = F.",
              "So [(p → q) ∧ q] → p is F in that row, and it is not a tautology. In real life the jeepney can be crowded for other reasons, such as rush hour."
            ],
            answer: "The argument is invalid. It is the fallacy of affirming the consequent."
          }
        ],
        terms: [
          ["proposition", "a declarative sentence that is either true or false, but not both"],
          ["conditional", "the compound “if p, then q,” false only when p is true and q is false"],
          ["truth table", "a table showing the truth value of a compound for every combination of its parts"],
          ["tautology", "a compound proposition that is true in every possible case"],
          ["contradiction", "a compound proposition that is false in every possible case"],
          ["fallacy", "an argument that is not valid; its conclusion does not necessarily follow"]
        ],
        points: [
          "Questions, commands and exclamations are not propositions.",
          "Conjunction needs both parts true; disjunction needs at least one true; a conditional fails only when T → F.",
          "A conditional and its contrapositive always have the same truth value.",
          "An argument is valid when (premises) → (conclusion) is a tautology.",
          "Affirming the consequent and denying the antecedent are common fallacies."
        ]
      }
    ],
    questions: [
      ["Which of the following is a proposition?", "Manila is the capital of the Philippines.", "Please close the classroom door.", "Is it going to rain today?", "What a beautiful sunset!", 0, "A proposition is a declarative sentence that is either true or false. The other choices are a command, a question and an exclamation."],
      ["If p is true and q is false, what is the truth value of p → q?", "False", "True", "Both true and false", "It cannot be determined", 0, "A conditional is false only when the hypothesis is true and the conclusion is false, which is exactly this case."],
      ["A compound proposition that is true in every row of its truth table is called a", "tautology", "contradiction", "contingency", "fallacy", 0, "A tautology is always true; a contradiction is always false; a contingency is sometimes true and sometimes false."],
      ["Which argument form is “If p, then q. q is true. Therefore p is true”?", "Fallacy of affirming the consequent", "Modus ponens", "Modus tollens", "Disjunctive syllogism", 0, "Concluding p from p → q and q is invalid; when p is false and q is true, both premises are true but the conclusion is false."]
    ]
  }
});

extendSubject("statprob", {
  11: {
    lessons: [
      {
        title: "Sampling Distributions, the Central Limit Theorem and Estimating the Mean",
        summary: "We rarely can measure a whole population, so we study a sample and use it to describe the population. Learn the random sampling techniques, the sampling distribution of the sample mean, the Central Limit Theorem, and how to build a confidence interval for the population mean.",
        sections: [
          {
            heading: "Populations, samples and random sampling",
            body: [
              "A population is the whole group we want to study; a sample is the part we actually observe. A number that describes a population is a parameter (such as the population mean μ and standard deviation σ). A number computed from a sample is a statistic (such as the sample mean x̄ and sample standard deviation s).",
              "To be fair, a sample should be chosen at random. The common random sampling techniques are:"
            ],
            list: [
              "Simple random sampling: every member has an equal chance, for example by drawing names from a box (lottery method).",
              "Systematic sampling: choose a random starting point, then take every kth member of a list.",
              "Stratified sampling: divide the population into groups (strata), such as grade levels, and randomly sample from each group.",
              "Cluster sampling: divide the population into clusters, such as barangays, randomly pick whole clusters, and study everyone in them."
            ]
          },
          {
            heading: "The sampling distribution of the sample mean",
            body: [
              "Different samples give different sample means. If we list the means of all possible samples of size n, together with their probabilities, we get the sampling distribution of the sample mean.",
              "Its mean equals the population mean: μx̄ = μ. Its standard deviation, called the standard error, is σx̄ = σ ÷ √n. Larger samples give a smaller standard error, so sample means cluster more tightly around μ."
            ]
          },
          {
            heading: "The Central Limit Theorem",
            body: [
              "The Central Limit Theorem (CLT) says that when the sample size is large, usually n ≥ 30, the sampling distribution of x̄ is approximately normal, whatever the shape of the population. If the population itself is normal, x̄ is normal for any n.",
              "This lets us use z-scores for sample means: z = (x̄ − μ) ÷ (σ ÷ √n)."
            ]
          },
          {
            heading: "Point and interval estimates",
            body: [
              "A point estimate is a single number used to estimate a parameter; x̄ is the point estimate of μ. An interval estimate, or confidence interval, gives a range: x̄ − E to x̄ + E, where E is the margin of error.",
              "When σ is known, E = z × σ ÷ √n, with z = 1.645 for 90%, 1.96 for 95% and 2.576 for 99% confidence. For example, if x̄ = 85, σ = 10 and n = 25, the 95% interval uses E = 1.96 × 10 ÷ 5 = 3.92, giving 81.08 to 88.92.",
              "When σ is unknown and the sample is small, replace σ with s and z with a value from the t-distribution with n − 1 degrees of freedom (df). A 95% confidence level means that if we repeated the sampling many times, about 95% of the intervals built this way would contain μ."
            ]
          }
        ],
        examples: [
          {
            title: "Daily baon and the Central Limit Theorem",
            problem: "The daily baon of students in a large school has mean μ = ₱120 and standard deviation σ = ₱30. A random sample of 36 students is taken. Find the standard error and the probability that the sample mean is more than ₱130.",
            steps: [
              "Since n = 36 ≥ 30, the CLT says x̄ is approximately normal with mean ₱120.",
              "Standard error: σx̄ = 30 ÷ √36 = 30 ÷ 6 = ₱5.",
              "z = (130 − 120) ÷ 5 = 10 ÷ 5 = 2.00.",
              "From the z-table, the area to the left of z = 2.00 is 0.9772.",
              "P(x̄ > 130) = 1 − 0.9772 = 0.0228."
            ],
            answer: "The standard error is ₱5, and P(x̄ > ₱130) ≈ 0.0228, about 2.28%."
          },
          {
            title: "A 95% confidence interval using t",
            problem: "A commuter times 10 randomly chosen jeepney trips to school. The sample mean is 42 minutes and the sample standard deviation is s = 5 minutes. Assuming trip times are normally distributed, find a 95% confidence interval for the mean trip time.",
            steps: [
              "σ is unknown and n = 10 is small, so use t with df = 10 − 1 = 9.",
              "From the t-table, the 95% (two-tailed α = 0.05) critical value for df = 9 is t = 2.262.",
              "Standard error: s ÷ √n = 5 ÷ √10 ≈ 5 ÷ 3.1623 ≈ 1.5811.",
              "Margin of error: E = 2.262 × 1.5811 ≈ 3.58.",
              "Interval: 42 − 3.58 = 38.42 and 42 + 3.58 = 45.58."
            ],
            answer: "We are 95% confident that the mean trip time is between about 38.42 and 45.58 minutes."
          }
        ],
        terms: [
          ["parameter", "a number that describes a population, such as μ or σ"],
          ["statistic", "a number computed from a sample, such as x̄ or s"],
          ["standard error", "the standard deviation of the sampling distribution of x̄, equal to σ ÷ √n"],
          ["Central Limit Theorem", "for large samples (usually n ≥ 30), the sample mean is approximately normally distributed"],
          ["confidence interval", "a range of values, x̄ ± E, likely to contain the population parameter"],
          ["degrees of freedom", "for the t-distribution in this lesson, df = n − 1"]
        ],
        points: [
          "Random sampling techniques: simple random, systematic, stratified and cluster.",
          "The mean of all sample means equals μ; the standard error is σ ÷ √n.",
          "By the CLT, x̄ is approximately normal when n ≥ 30.",
          "Use z = 1.645, 1.96 or 2.576 for 90%, 95% or 99% confidence when σ is known.",
          "Use t with df = n − 1 when σ is unknown and the sample is small."
        ]
      },
      {
        title: "Tests of Hypothesis About a Population Mean",
        summary: "A test of hypothesis uses sample data to decide whether a claim about a population is believable. Learn to state the null and alternative hypotheses, choose the level of significance, find the rejection region, compute a z or t test statistic, and draw a conclusion.",
        sections: [
          {
            heading: "Null and alternative hypotheses",
            body: [
              "A hypothesis is a claim about a population parameter. The null hypothesis, H₀, says there is no change or no difference; it always contains an equal sign, for example H₀: μ = 50. The alternative hypothesis, H₁ (or Hₐ), is what we accept if the evidence is strong enough against H₀: μ ≠ 50, μ < 50 or μ > 50.",
              "Because we decide using a sample, we can make mistakes. A Type I error is rejecting H₀ when it is actually true. A Type II error is failing to reject H₀ when it is actually false."
            ]
          },
          {
            heading: "Level of significance and the rejection region",
            body: [
              "The level of significance, α, is the probability of a Type I error that we are willing to accept. Common choices are α = 0.05 and α = 0.01.",
              "The rejection region (critical region) contains the values of the test statistic that lead us to reject H₀. Its boundary is the critical value. The direction of H₁ decides where the region is:"
            ],
            list: [
              "Two-tailed test (H₁: μ ≠ μ₀): the region is split between both tails. At α = 0.05, reject if z < −1.96 or z > 1.96.",
              "Right-tailed test (H₁: μ > μ₀): the region is in the right tail. At α = 0.05, reject if z > 1.645.",
              "Left-tailed test (H₁: μ < μ₀): the region is in the left tail. At α = 0.05, reject if z < −1.645."
            ]
          },
          {
            heading: "The test statistic for a mean",
            body: [
              "If σ is known (or n ≥ 30), use z = (x̄ − μ₀) ÷ (σ ÷ √n), where μ₀ is the value in H₀.",
              "If σ is unknown and the population is normal, use t = (x̄ − μ₀) ÷ (s ÷ √n) with df = n − 1, and take the critical value from the t-table."
            ]
          },
          {
            heading: "Steps in testing a hypothesis",
            list: [
              "State H₀ and H₁.",
              "Choose α and decide whether the test is one-tailed or two-tailed.",
              "Find the critical value(s) and the rejection region.",
              "Compute the test statistic from the sample.",
              "Decide: reject H₀ if the statistic falls in the rejection region; otherwise, fail to reject H₀.",
              "Write the conclusion in words about the original situation."
            ]
          }
        ],
        examples: [
          {
            title: "Are the rice sacks really 50 kg? (z-test)",
            problem: "A rice dealer claims his sacks weigh 50 kg on average, with σ = 0.5 kg. A barangay store weighs 25 random sacks and finds x̄ = 49.8 kg. Test the claim at α = 0.05.",
            steps: [
              "H₀: μ = 50; H₁: μ ≠ 50. This is a two-tailed test.",
              "At α = 0.05 two-tailed, the critical values are ±1.96. Reject H₀ if z < −1.96 or z > 1.96.",
              "Standard error: 0.5 ÷ √25 = 0.5 ÷ 5 = 0.1.",
              "z = (49.8 − 50) ÷ 0.1 = −0.2 ÷ 0.1 = −2.00.",
              "Since −2.00 < −1.96, z is in the rejection region, so reject H₀."
            ],
            answer: "Reject H₀. At the 0.05 level, there is enough evidence that the mean weight of the sacks is not 50 kg."
          },
          {
            title: "Did the review method raise scores? (t-test)",
            problem: "The usual mean score on a quiz is 75. After a new review method, 16 randomly chosen students have x̄ = 78 and s = 6. Assuming scores are normal, test at α = 0.05 whether the mean is now higher than 75.",
            steps: [
              "H₀: μ = 75; H₁: μ > 75. This is a right-tailed test.",
              "σ is unknown, so use t with df = 16 − 1 = 15. The one-tailed critical value at α = 0.05 is t = 1.753. Reject H₀ if t > 1.753.",
              "Standard error: 6 ÷ √16 = 6 ÷ 4 = 1.5.",
              "t = (78 − 75) ÷ 1.5 = 3 ÷ 1.5 = 2.00.",
              "Since 2.00 > 1.753, t is in the rejection region, so reject H₀."
            ],
            answer: "Reject H₀. At the 0.05 level, the data support the claim that the mean score is now higher than 75."
          }
        ],
        terms: [
          ["null hypothesis (H₀)", "the claim of no change or no difference; it contains an equal sign"],
          ["alternative hypothesis (H₁)", "the claim accepted when the evidence against H₀ is strong enough"],
          ["level of significance (α)", "the probability of rejecting H₀ when it is actually true"],
          ["rejection region", "the values of the test statistic that lead to rejecting H₀"],
          ["Type I error", "rejecting a null hypothesis that is actually true"],
          ["Type II error", "failing to reject a null hypothesis that is actually false"]
        ],
        points: [
          "H₀ always has the equal sign; H₁ uses ≠, < or >.",
          "≠ means a two-tailed test; < means left-tailed; > means right-tailed.",
          "At α = 0.05, the z critical values are ±1.96 (two-tailed) and 1.645 (one-tailed).",
          "Use z when σ is known; use t with df = n − 1 when σ is unknown.",
          "We say “fail to reject H₀,” not “accept H₀,” when the statistic is outside the rejection region."
        ]
      }
    ],
    questions: [
      ["A population has σ = 12. What is the standard error of the mean for samples of size n = 36?", "2", "0.33", "6", "12", 0, "The standard error is σ ÷ √n = 12 ÷ √36 = 12 ÷ 6 = 2."],
      ["According to the Central Limit Theorem, the sampling distribution of the sample mean is approximately normal when", "the sample size is large, usually n ≥ 30", "the sample size is smaller than 10", "the population has no outliers at all", "the sample standard deviation is zero", 0, "The CLT says that for large samples (usually n ≥ 30), x̄ is approximately normal whatever the shape of the population."],
      ["Which z value is used for a 99% confidence interval when σ is known?", "2.576", "1.645", "1.96", "2.33", 0, "The critical z values are 1.645 for 90%, 1.96 for 95% and 2.576 for 99% confidence."],
      ["A researcher picks a random starting name, then every 10th name on a class list. Which sampling technique is this?", "Systematic sampling", "Stratified sampling", "Cluster sampling", "Lottery sampling", 0, "Systematic sampling chooses a random start and then every kth member of a list."],
      ["A test has H₀: μ = 50 and H₁: μ ≠ 50. What kind of test is this?", "A two-tailed test", "A left-tailed test", "A right-tailed test", "A test of the sample mean", 1, "An alternative hypothesis with ≠ puts the rejection region in both tails, so the test is two-tailed."],
      ["What is a Type I error?", "Rejecting H₀ when H₀ is true", "Failing to reject H₀ when H₀ is false", "Rejecting H₀ when H₀ is false", "Failing to reject H₀ when H₀ is true", 1, "A Type I error means rejecting a true null hypothesis; its probability is the level of significance α."],
      ["In a two-tailed z-test at α = 0.05, the computed test statistic is z = 1.50. What is the decision?", "Fail to reject H₀", "Reject H₀", "Reject both H₀ and H₁", "Change α to 0.10 and reject H₀", 1, "The critical values are ±1.96. Since 1.50 lies between −1.96 and 1.96, it is not in the rejection region."],
      ["When σ is unknown and a small sample of size n comes from a normal population, the test statistic for a mean uses", "the t-distribution with n − 1 degrees of freedom", "the z-distribution with n degrees of freedom", "the t-distribution with n + 1 degrees of freedom", "the z-distribution with the sample mean as σ", 1, "With σ unknown, we use s in place of σ and the t-distribution with df = n − 1."]
    ]
  }
});
