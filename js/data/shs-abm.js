/* Senior High School — ABM strand specialized subjects (Grades 11–12). */

registerSubject({
  id: "fabm",
  name: "Accounting (FABM)",
  icon: "🧾",
  desc: "Record, report and read business money",
  strands: ["abm"],
  grades: {
    11: {
      course: "Fundamentals of Accountancy, Business and Management 1",
      lessons: [
        {
          title: "Introduction to Accounting and the Accounting Equation",
          summary: "Accounting is called the language of business. This lesson explains what accounting does, who uses it, the main forms of business, the basic rules accountants follow, and the equation on which every record is built.",
          sections: [
            {
              heading: "What accounting is and who uses it",
              body: [
                "Accounting is the process of identifying, recording and communicating the financial events of a business so that people can make good decisions. Identifying means choosing the events that involve money, such as a sale or a payment of rent. Recording means writing them down in an orderly way. Communicating means preparing reports, called financial statements, and explaining what they show.",
                "The people who read these reports are called users. Internal users work inside the business. External users are outside it but still need information about it."
              ],
              list: [
                "Internal users: owners, managers and employees. Example: a manager checks if the store can afford a new freezer.",
                "External users: creditors and banks (will the loan be paid?), investors (is the business earning?), suppliers, customers, and the government (the Bureau of Internal Revenue or BIR checks the taxes due)."
              ]
            },
            {
              heading: "Forms and types of business",
              body: [
                "By ownership, a business can be a sole proprietorship (one owner), a partnership (two or more owners who agree to share profits), a corporation (a separate legal person owned by shareholders), or a cooperative (owned by members who also use its services).",
                "By activity, a service business sells work or skill, like a barbershop or a laundry shop. A merchandising business buys goods and sells them without changing them, like a sari-sari store. A manufacturing business turns raw materials into finished goods, like a bakery or a furniture maker."
              ]
            },
            {
              heading: "Basic accounting concepts and principles",
              body: ["Accountants everywhere follow shared rules so that reports can be trusted and compared."],
              list: [
                "Business entity: the business is separate from its owner. The owner's grocery money at home is not a business expense.",
                "Going concern: we assume the business will continue operating in the future.",
                "Time period (periodicity): the life of the business is divided into equal periods, such as a month or a year, for reporting.",
                "Monetary unit: only events measurable in money (pesos) are recorded.",
                "Accrual basis: revenue is recorded when earned and expenses when incurred, not only when cash moves.",
                "Matching: expenses are reported in the same period as the revenue they helped to earn.",
                "Historical cost: assets are recorded at the price actually paid for them."
              ]
            },
            {
              heading: "The accounting equation",
              body: [
                "Everything a business owns was paid for either with borrowed money or with the owner's money. This gives the accounting equation: Assets = Liabilities + Owner's Equity.",
                "Assets are resources the business owns or controls, such as cash, supplies and equipment. Liabilities are debts owed to outsiders. Owner's equity (also called capital) is the owner's share, equal to assets minus liabilities. Equity grows through owner investments and income, and shrinks through owner withdrawals and expenses.",
                "Every transaction changes at least two items, and after every transaction the equation must still balance."
              ]
            }
          ],
          examples: [
            {
              title: "Finding owner's equity",
              problem: "Aling Rosa's laundry shop has total assets of ₱500,000 and owes ₱180,000 to the bank and to suppliers. How much is her equity?",
              steps: [
                "Write the equation: Assets = Liabilities + Owner's Equity.",
                "Rearrange it: Owner's Equity = Assets − Liabilities.",
                "Substitute: ₱500,000 − ₱180,000 = ₱320,000.",
                "Check: ₱180,000 + ₱320,000 = ₱500,000, which equals total assets."
              ],
              answer: "Aling Rosa's equity is ₱320,000."
            },
            {
              title: "Effects of transactions on the equation",
              problem: "Marco opens a printing shop. (1) He invests ₱200,000 cash. (2) The shop buys a printer worth ₱80,000 on account (to be paid later). (3) The shop pays ₱30,000 of that debt. Show the equation after the three transactions.",
              steps: [
                "(1) Cash +₱200,000 and Marco, Capital +₱200,000. Equation: ₱200,000 = ₱0 + ₱200,000.",
                "(2) Equipment +₱80,000 and Accounts Payable +₱80,000. Assets are now ₱280,000 = ₱80,000 + ₱200,000.",
                "(3) Cash −₱30,000 and Accounts Payable −₱30,000. Cash is ₱170,000 and the debt is ₱50,000.",
                "Total assets: Cash ₱170,000 + Equipment ₱80,000 = ₱250,000.",
                "Liabilities + equity: ₱50,000 + ₱200,000 = ₱250,000. The equation balances."
              ],
              answer: "Assets ₱250,000 = Liabilities ₱50,000 + Owner's Equity ₱200,000."
            }
          ],
          terms: [
            ["accounting", "the process of identifying, recording and communicating financial information about a business"],
            ["asset", "a resource owned or controlled by the business, such as cash or equipment"],
            ["liability", "a debt or obligation the business owes to outsiders"],
            ["owner's equity", "the owner's claim on the business; assets minus liabilities"],
            ["accrual basis", "recording revenue when earned and expenses when incurred, whether or not cash has moved"],
            ["on account", "bought or sold on credit, with payment to be made later"]
          ],
          points: [
            "Accounting identifies, records and communicates financial information to internal and external users.",
            "The business is always treated as separate from its owner (business entity concept).",
            "Assets = Liabilities + Owner's Equity, and the equation balances after every transaction.",
            "Service, merchandising and manufacturing businesses differ in what they sell."
          ]
        },
        {
          title: "Debits and Credits: Journal, Ledger and Trial Balance",
          summary: "This lesson shows how a service business records its transactions step by step: analyzing with the rules of debit and credit, writing journal entries, posting to the ledger and proving equality with a trial balance.",
          sections: [
            {
              heading: "Accounts and the rules of debit and credit",
              body: [
                "An account is a record of the increases and decreases in one item, such as Cash or Salaries Expense. The list of all accounts a business uses is its chart of accounts. There are five kinds of accounts: assets, liabilities, owner's equity, revenue (income) and expenses.",
                "A simple picture of an account is the T-account. The left side is the debit side (Dr) and the right side is the credit side (Cr). Debit and credit do not mean good or bad; they only mean left and right.",
                "Under the double-entry system, every transaction is recorded with debits equal to credits. The side on which an account increases is called its normal balance."
              ],
              list: [
                "Assets: increase with a debit, decrease with a credit.",
                "Expenses and owner's withdrawals: increase with a debit, decrease with a credit.",
                "Liabilities: increase with a credit, decrease with a debit.",
                "Owner's capital: increases with a credit, decreases with a debit.",
                "Revenue: increases with a credit, decreases with a debit."
              ]
            },
            {
              heading: "Journalizing",
              body: [
                "The journal is the book of original entry, where transactions are first written in order of date. Recording there is called journalizing. Each entry shows the date, the account debited, the account credited (written below and indented), the amounts, and a short explanation.",
                "To analyze a transaction, ask three questions: Which accounts are affected? Did each one increase or decrease? Given its kind, is that a debit or a credit?"
              ]
            },
            {
              heading: "Posting and the trial balance",
              body: [
                "The ledger is the book of final entry. It gathers all the entries for each account in one place. Copying amounts from the journal to the ledger accounts is called posting. After posting, find each account's balance: the difference between its total debits and total credits.",
                "A trial balance is a list of all ledger accounts and their balances at a certain date. Debit balances go in one column and credit balances in another. If the totals are equal, the ledger is in balance.",
                "Equal totals do not prove that everything is correct. An entry left out completely, or an amount posted to the wrong account on the correct side, will not make the totals unequal."
              ]
            }
          ],
          examples: [
            {
              title: "Journalizing the transactions of a salon",
              problem: "Liza opens a salon in June. June 1: she invests ₱150,000 cash. June 5: the salon buys supplies for ₱12,000 cash. June 10: it renders services worth ₱25,000 to a client on account. June 15: it pays salaries of ₱8,000. Journalize.",
              steps: [
                "June 1: Cash (asset) increases and capital increases. Debit Cash ₱150,000; credit Liza, Capital ₱150,000.",
                "June 5: Supplies (asset) increase and cash decreases. Debit Supplies ₱12,000; credit Cash ₱12,000.",
                "June 10: the client will pay later, so Accounts Receivable (asset) increases and revenue increases. Debit Accounts Receivable ₱25,000; credit Service Revenue ₱25,000.",
                "June 15: an expense increases and cash decreases. Debit Salaries Expense ₱8,000; credit Cash ₱8,000.",
                "Check: total debits = 150,000 + 12,000 + 25,000 + 8,000 = ₱195,000; total credits are the same ₱195,000."
              ],
              answer: "Four entries, each with equal debit and credit; total debits and credits in the journal are both ₱195,000."
            },
            {
              title: "Preparing the trial balance",
              problem: "Post Liza's four entries and prepare the trial balance as of June 15.",
              steps: [
                "Cash: debit ₱150,000; credits ₱12,000 and ₱8,000. Balance = 150,000 − 20,000 = ₱130,000 debit.",
                "Accounts Receivable: ₱25,000 debit. Supplies: ₱12,000 debit. Salaries Expense: ₱8,000 debit.",
                "Liza, Capital: ₱150,000 credit. Service Revenue: ₱25,000 credit.",
                "Debit column: 130,000 + 25,000 + 12,000 + 8,000 = ₱175,000.",
                "Credit column: 150,000 + 25,000 = ₱175,000."
              ],
              answer: "The trial balance totals ₱175,000 on both sides, so the ledger is in balance."
            }
          ],
          terms: [
            ["debit", "an entry on the left side of an account"],
            ["credit", "an entry on the right side of an account"],
            ["journal", "the book of original entry, where transactions are first recorded by date"],
            ["ledger", "the book of final entry, which groups all entries by account"],
            ["posting", "transferring amounts from the journal to the ledger accounts"],
            ["trial balance", "a list of account balances that tests whether total debits equal total credits"]
          ],
          points: [
            "Debit means left and credit means right; every entry has equal debits and credits.",
            "Assets, expenses and withdrawals increase with debits; liabilities, capital and revenue increase with credits.",
            "The order is: analyze, journalize, post, then prepare the trial balance.",
            "A balanced trial balance shows equality of debits and credits, not the absence of all errors."
          ]
        },
        {
          title: "Adjusting Entries, the Accounting Cycle and Merchandising Basics",
          summary: "At the end of a period, some account balances are not yet up to date. This lesson explains adjusting entries, the worksheet, the full accounting cycle, and the special accounts of a business that buys and sells goods.",
          sections: [
            {
              heading: "Why adjusting entries are needed",
              body: [
                "Under the accrual basis, revenue belongs to the period when it is earned, and expenses belong to the period when they are used up. Some of these events happen little by little and are not recorded daily. Adjusting entries are journal entries made at the end of the period to bring such accounts up to date. An adjusting entry always affects one statement of financial position account and one income statement account, and never touches Cash."
              ],
              list: [
                "Prepaid expenses: paid in advance and used up over time, such as supplies and prepaid rent. Debit the expense; credit the asset.",
                "Depreciation: spreading the cost of equipment over its useful life. Debit Depreciation Expense; credit Accumulated Depreciation (a contra-asset that reduces the equipment's book value).",
                "Accrued expenses: already incurred but not yet paid, such as unpaid salaries. Debit the expense; credit a payable.",
                "Accrued revenue: already earned but not yet recorded or collected. Debit a receivable; credit revenue.",
                "Unearned revenue: cash received before the service is done. As it is earned, debit Unearned Revenue (a liability); credit revenue."
              ]
            },
            {
              heading: "The worksheet and the accounting cycle",
              body: [
                "A worksheet is a working paper with columns for the trial balance, adjustments, adjusted trial balance, income statement and statement of financial position. It is not a formal report; it helps the accountant organize figures before preparing the statements.",
                "The accounting cycle is the set of steps repeated every period."
              ],
              list: [
                "1. Analyze transactions from source documents (receipts, invoices).",
                "2. Journalize.",
                "3. Post to the ledger.",
                "4. Prepare the trial balance.",
                "5. Journalize and post adjusting entries (often with a worksheet).",
                "6. Prepare the financial statements.",
                "7. Journalize and post closing entries, which bring revenue, expense and withdrawal accounts to zero and move the result to capital.",
                "8. Prepare the post-closing trial balance."
              ]
            },
            {
              heading: "Merchandising basics",
              body: [
                "A merchandising business earns by selling goods for more than they cost. The goods on hand for sale are called merchandise inventory. Its main new accounts are Sales, Sales Returns and Allowances, Sales Discounts, Purchases, Purchase Returns and Allowances, Purchase Discounts and Freight-In.",
                "Net sales = Sales − Sales Returns and Allowances − Sales Discounts.",
                "Cost of goods sold = Beginning inventory + Net cost of purchases − Ending inventory.",
                "Gross profit = Net sales − Cost of goods sold. Net income = Gross profit − Operating expenses.",
                "Under the periodic inventory system, inventory is counted only at the end of the period. Under the perpetual system, the inventory record is updated after every purchase and sale."
              ]
            }
          ],
          examples: [
            {
              title: "Three adjusting entries",
              problem: "On June 30 Liza's salon has: (a) Supplies account ₱12,000, but a count shows only ₱4,500 on hand; (b) equipment costing ₱96,000 with a useful life of 4 years and no scrap value; (c) salaries of ₱3,000 earned by staff but not yet paid. Prepare the adjusting entries for June.",
              steps: [
                "(a) Supplies used = 12,000 − 4,500 = ₱7,500. Debit Supplies Expense ₱7,500; credit Supplies ₱7,500.",
                "(b) Straight-line depreciation per year = 96,000 ÷ 4 = ₱24,000; per month = 24,000 ÷ 12 = ₱2,000. Debit Depreciation Expense ₱2,000; credit Accumulated Depreciation ₱2,000.",
                "(c) Debit Salaries Expense ₱3,000; credit Salaries Payable ₱3,000.",
                "Check: total debits = 7,500 + 2,000 + 3,000 = ₱12,500 = total credits."
              ],
              answer: "Expenses increase by ₱12,500 in total; Supplies now shows ₱4,500 and the equipment's book value is ₱94,000."
            },
            {
              title: "Gross profit of a merchandiser",
              problem: "A school supplies store reports: Sales ₱400,000; Sales Returns ₱15,000; Sales Discounts ₱5,000; Beginning inventory ₱60,000; Net cost of purchases ₱250,000; Ending inventory ₱70,000; Operating expenses ₱85,000. Find net sales, cost of goods sold, gross profit and net income.",
              steps: [
                "Net sales = 400,000 − 15,000 − 5,000 = ₱380,000.",
                "Goods available for sale = 60,000 + 250,000 = ₱310,000.",
                "Cost of goods sold = 310,000 − 70,000 = ₱240,000.",
                "Gross profit = 380,000 − 240,000 = ₱140,000.",
                "Net income = 140,000 − 85,000 = ₱55,000."
              ],
              answer: "Net sales ₱380,000; cost of goods sold ₱240,000; gross profit ₱140,000; net income ₱55,000."
            }
          ],
          terms: [
            ["adjusting entry", "an end-of-period entry that brings an account up to date under the accrual basis"],
            ["depreciation", "the portion of an asset's cost charged as expense for each period of its useful life"],
            ["accrued expense", "an expense already incurred but not yet paid or recorded"],
            ["worksheet", "a columnar working paper used to organize figures before preparing financial statements"],
            ["merchandise inventory", "goods held by a business for sale to customers"],
            ["cost of goods sold", "the cost of the merchandise that was sold during the period"]
          ],
          points: [
            "Adjusting entries update accounts at period end and never involve Cash.",
            "Each adjustment affects one income statement account and one statement of financial position account.",
            "The accounting cycle runs from analyzing transactions to the post-closing trial balance.",
            "Gross profit = Net sales − Cost of goods sold; Net income = Gross profit − Operating expenses."
          ]
        }
      ],
      questions: [
        ["Which user of accounting information is an internal user?", "The manager of the business", "The bank that lent it money", "The Bureau of Internal Revenue", "A supplier selling to it on credit", 0, "Internal users work inside the business, such as owners, managers and employees. Banks, the BIR and suppliers are external users."],
        ["A store owner pays her child's tuition from her own pocket and does not record it in the store's books. Which concept is she following?", "Business entity concept", "Going concern concept", "Historical cost concept", "Time period concept", 0, "The business entity concept treats the business as separate from its owner, so personal spending is not a business transaction."],
        ["A bakeshop has assets of ₱750,000 and liabilities of ₱290,000. How much is the owner's equity?", "₱460,000", "₱1,040,000", "₱290,000", "₱540,000", 0, "Owner's Equity = Assets − Liabilities = 750,000 − 290,000 = ₱460,000."],
        ["A shop buys equipment worth ₱40,000 on account. What happens to the accounting equation?", "Assets and liabilities both increase by ₱40,000", "Assets increase and equity increases by ₱40,000", "Assets and liabilities both decrease by ₱40,000", "One asset increases and another asset decreases", 0, "Buying on account adds equipment (an asset) and adds a debt, Accounts Payable (a liability), by the same amount."],
        ["Which account normally increases with a credit?", "Service Revenue", "Salaries Expense", "Supplies", "Cash", 1, "Revenue, liabilities and capital increase with credits. Expenses and assets such as Supplies and Cash increase with debits."],
        ["A barbershop receives ₱5,000 cash for haircuts done today. What is the correct journal entry?", "Debit Cash; credit Service Revenue", "Debit Service Revenue; credit Cash", "Debit Cash; credit Accounts Payable", "Debit Accounts Receivable; credit Cash", 1, "Cash (an asset) increases, so it is debited; revenue increases, so Service Revenue is credited."],
        ["What is the process of transferring amounts from the journal to the ledger called?", "Posting", "Journalizing", "Adjusting", "Closing", 1, "Posting copies each journal amount to its ledger account. Journalizing is the earlier step of writing entries in the journal."],
        ["Cash has debits of ₱90,000 and credits of ₱34,000. What is its balance?", "₱56,000 debit", "₱56,000 credit", "₱124,000 debit", "₱34,000 credit", 1, "The balance is the difference: 90,000 − 34,000 = ₱56,000, on the debit side because debits are larger."],
        ["Supplies shows ₱9,000 before adjustment, and ₱2,500 of supplies are still on hand. How much is Supplies Expense?", "₱6,500", "₱2,500", "₱9,000", "₱11,500", 2, "Supplies used = 9,000 − 2,500 = ₱6,500, which is debited to Supplies Expense and credited to Supplies."],
        ["Which account is never part of an adjusting entry?", "Cash", "Depreciation Expense", "Salaries Payable", "Supplies", 2, "Adjusting entries update accruals and prepayments. They pair an income statement account with a statement of financial position account and never involve Cash."],
        ["Net sales are ₱500,000, beginning inventory ₱80,000, net purchases ₱300,000 and ending inventory ₱60,000. What is the gross profit?", "₱180,000", "₱320,000", "₱200,000", "₱120,000", 2, "Cost of goods sold = 80,000 + 300,000 − 60,000 = ₱320,000. Gross profit = 500,000 − 320,000 = ₱180,000."],
        ["Which step comes last in the accounting cycle?", "Preparing the post-closing trial balance", "Preparing the financial statements", "Journalizing the adjusting entries", "Posting entries to the ledger", 2, "After closing entries are journalized and posted, the post-closing trial balance is prepared as the final step of the cycle."]
      ]
    },
    12: {
      course: "Fundamentals of Accountancy, Business and Management 2",
      lessons: [
        {
          title: "Statement of Financial Position and Statement of Comprehensive Income",
          summary: "The two best-known financial statements answer two questions: What does the business own and owe on a certain date? Did it earn or lose during the period? This lesson shows how each is built.",
          sections: [
            {
              heading: "The statement of financial position (SFP)",
              body: [
                "The statement of financial position, once called the balance sheet, lists the assets, liabilities and owner's equity of a business as of one date, for example “As of December 31, 2026”. It is like a photograph: it shows the situation at one moment. It follows the accounting equation, so total assets must equal total liabilities plus equity.",
                "Assets and liabilities are grouped as current or noncurrent."
              ],
              list: [
                "Current assets: cash and other assets expected to be turned into cash, sold or used up within one year or one operating cycle. Examples: Cash, Accounts Receivable, Inventory, Prepaid Expenses.",
                "Noncurrent assets: assets used for more than a year. Examples: land, buildings, equipment (shown net of accumulated depreciation), long-term investments.",
                "Current liabilities: debts due within one year. Examples: Accounts Payable, Salaries Payable, short-term loans.",
                "Noncurrent liabilities: debts due after more than one year, such as a five-year bank loan.",
                "Report form shows assets on top, then liabilities and equity below. Account form shows assets on the left, and liabilities and equity on the right."
              ]
            },
            {
              heading: "The statement of comprehensive income (SCI)",
              body: [
                "The statement of comprehensive income, commonly called the income statement, reports revenue and expenses for a period of time, for example “For the year ended December 31, 2026”. It is like a video: it shows what happened during the period. If revenue is greater than expenses, the result is net income (profit); if less, a net loss.",
                "A service business usually uses the single-step format: total revenue minus total expenses. A merchandising business usually uses the multi-step format, which shows several levels of profit."
              ],
              list: [
                "Net sales − Cost of goods sold = Gross profit",
                "Gross profit − Operating expenses = Operating income",
                "Operating income + Other income − Other expenses (such as interest) = Net income before tax"
              ]
            },
            {
              heading: "How the two statements connect",
              body: [
                "Operating expenses are often split into selling expenses (costs of making sales, like advertising and sales salaries) and general and administrative expenses (costs of running the office, like office rent and utilities).",
                "The net income from the SCI is added to the owner's capital. That is why the SCI is prepared first: its result is needed to complete the equity section of the SFP."
              ]
            }
          ],
          examples: [
            {
              title: "Classifying and totaling an SFP",
              problem: "On December 31, a hardware store in Cebu has: Cash ₱120,000; Accounts Receivable ₱45,000; Inventory ₱85,000; Equipment (net) ₱250,000; Accounts Payable ₱60,000; Loan Payable due in 3 years ₱140,000. Prepare the totals and find the owner's equity.",
              steps: [
                "Current assets = 120,000 + 45,000 + 85,000 = ₱250,000.",
                "Noncurrent assets = Equipment (net) ₱250,000.",
                "Total assets = 250,000 + 250,000 = ₱500,000.",
                "Current liabilities = Accounts Payable ₱60,000. Noncurrent liabilities = Loan Payable ₱140,000. Total liabilities = ₱200,000.",
                "Owner's equity = 500,000 − 200,000 = ₱300,000.",
                "Check: 200,000 + 300,000 = ₱500,000 = total assets."
              ],
              answer: "Total assets ₱500,000; total liabilities ₱200,000; owner's equity ₱300,000."
            },
            {
              title: "Multi-step income statement",
              problem: "For the year, the same store had: Net sales ₱900,000; Cost of goods sold ₱540,000; Salaries ₱120,000; Rent ₱60,000; Utilities ₱24,000; Depreciation ₱16,000; Interest expense ₱10,000. Compute gross profit, operating income and net income before tax.",
              steps: [
                "Gross profit = 900,000 − 540,000 = ₱360,000.",
                "Operating expenses = 120,000 + 60,000 + 24,000 + 16,000 = ₱220,000.",
                "Operating income = 360,000 − 220,000 = ₱140,000.",
                "Net income before tax = 140,000 − 10,000 (interest) = ₱130,000."
              ],
              answer: "Gross profit ₱360,000; operating income ₱140,000; net income before tax ₱130,000."
            }
          ],
          terms: [
            ["statement of financial position", "a report of assets, liabilities and equity as of a specific date"],
            ["statement of comprehensive income", "a report of revenue and expenses, and the resulting profit or loss, for a period"],
            ["current asset", "cash or an asset expected to be converted to cash, sold or used up within one year"],
            ["noncurrent liability", "a debt that is due more than one year from the reporting date"],
            ["gross profit", "net sales minus cost of goods sold"],
            ["operating expenses", "selling and administrative costs of running the business"]
          ],
          points: [
            "The SFP is dated “as of” one day; the SCI covers “for the period ended”.",
            "Current items are expected to be settled or used within one year; noncurrent items take longer.",
            "Multi-step format: net sales, gross profit, operating income, then net income.",
            "Net income from the SCI flows into owner's equity on the SFP."
          ]
        },
        {
          title: "Changes in Equity, Cash Flows and Financial Statement Analysis",
          summary: "This lesson completes the set of statements with the statement of changes in equity and the cash flow statement, then shows how to read the numbers using horizontal analysis, vertical analysis and ratios.",
          sections: [
            {
              heading: "Statement of changes in equity (SCE)",
              body: [
                "The statement of changes in equity explains how the owner's capital moved from its beginning balance to its ending balance during the period. For a sole proprietorship:",
                "Ending capital = Beginning capital + Additional investments + Net income − Withdrawals (and − Net loss, if any).",
                "The ending capital here is the equity figure shown on the statement of financial position."
              ]
            },
            {
              heading: "Cash flow statement (CFS)",
              body: [
                "A business can show a profit and still run out of cash, for example when customers have not yet paid. The cash flow statement shows where cash came from and where it went during the period. Cash flows are grouped into three activities."
              ],
              list: [
                "Operating activities: day-to-day business. Cash received from customers; cash paid to suppliers, employees, and for rent and utilities.",
                "Investing activities: buying or selling long-term assets such as equipment, land or investments.",
                "Financing activities: dealings with owners and lenders. Owner investments and withdrawals; borrowing and repaying the principal of loans.",
                "Net change in cash = operating + investing + financing. Beginning cash + net change = ending cash, which must match Cash on the SFP."
              ]
            },
            {
              heading: "Analyzing financial statements",
              body: [
                "Horizontal analysis compares the same item across periods. Percentage change = (Current year − Base year) ÷ Base year × 100. Vertical analysis shows each item as a percentage of a base in the same year: total assets on the SFP, net sales on the SCI.",
                "Ratio analysis relates two figures to judge liquidity (ability to pay short-term debts), solvency (ability to pay long-term debts) and profitability (ability to earn)."
              ],
              list: [
                "Current ratio = Current assets ÷ Current liabilities",
                "Quick (acid-test) ratio = (Current assets − Inventory) ÷ Current liabilities",
                "Debt ratio = Total liabilities ÷ Total assets",
                "Gross profit margin = Gross profit ÷ Net sales",
                "Net profit margin = Net income ÷ Net sales",
                "A ratio means more when compared with past years or with similar businesses."
              ]
            }
          ],
          examples: [
            {
              title: "SCE and cash flow totals",
              problem: "A store owner's capital on January 1 was ₱300,000. During the year she invested another ₱50,000, the store earned net income of ₱130,000, and she withdrew ₱40,000. Cash flows were: operating +₱150,000; investing −₱90,000 (new equipment). Beginning cash was ₱120,000. Find ending capital and ending cash.",
              steps: [
                "Ending capital = 300,000 + 50,000 + 130,000 − 40,000 = ₱440,000.",
                "Financing cash flow = +50,000 (investment) − 40,000 (withdrawal) = +₱10,000.",
                "Net change in cash = 150,000 − 90,000 + 10,000 = +₱70,000.",
                "Ending cash = 120,000 + 70,000 = ₱190,000."
              ],
              answer: "Ending capital is ₱440,000 and ending cash is ₱190,000."
            },
            {
              title: "Computing and reading ratios",
              problem: "A trading firm has current assets ₱300,000 (including inventory ₱90,000), current liabilities ₱120,000, total assets ₱600,000, total liabilities ₱240,000, net sales ₱800,000 and net income ₱120,000. Compute the current ratio, quick ratio, debt ratio and net profit margin.",
              steps: [
                "Current ratio = 300,000 ÷ 120,000 = 2.5. The firm has ₱2.50 of current assets for every ₱1 of current debt.",
                "Quick ratio = (300,000 − 90,000) ÷ 120,000 = 210,000 ÷ 120,000 = 1.75.",
                "Debt ratio = 240,000 ÷ 600,000 = 0.40, so 40% of assets are financed by debt.",
                "Net profit margin = 120,000 ÷ 800,000 = 0.15 = 15%. The firm keeps ₱0.15 as profit from each peso of sales."
              ],
              answer: "Current ratio 2.5; quick ratio 1.75; debt ratio 40%; net profit margin 15%."
            }
          ],
          terms: [
            ["withdrawal", "cash or other assets taken by the owner from the business for personal use"],
            ["operating activities", "cash flows from the main day-to-day work of the business"],
            ["liquidity", "the ability to pay debts that are due in the short term"],
            ["solvency", "the ability to pay long-term debts and survive over many years"],
            ["horizontal analysis", "comparing the same item across two or more periods"],
            ["vertical analysis", "expressing each item as a percentage of a base figure in the same statement"]
          ],
          points: [
            "Ending capital = Beginning capital + Investments + Net income − Withdrawals.",
            "Cash flows are classified as operating, investing or financing.",
            "Profit and cash are not the same; a profitable business can still be short of cash.",
            "Ratios measure liquidity, solvency and profitability and are most useful when compared."
          ]
        },
        {
          title: "Bank Reconciliation and Basic Income Taxation",
          summary: "A business must make sure its cash record agrees with the bank's record, and it must pay the correct income tax. This lesson teaches the bank reconciliation statement and the basic ideas of income tax for individuals.",
          sections: [
            {
              heading: "Bank accounts and documents",
              body: [
                "Businesses keep cash in a bank for safety and control. A savings account earns interest and is usually accessed with a passbook or ATM card. A current (checking) account lets the depositor pay by writing checks. A deposit slip is used to put money in; a check orders the bank to pay money out.",
                "Each month the bank sends a bank statement listing all deposits, checks paid and other items. The balance on the bank statement rarely equals the Cash in Bank balance in the business's books, mostly because of timing differences."
              ]
            },
            {
              heading: "Reconciling items",
              body: ["A bank reconciliation statement explains the difference and arrives at the correct (adjusted) cash balance. Some items adjust the bank side; others adjust the book side."],
              list: [
                "Deposits in transit: deposits recorded in the books but not yet on the bank statement. Add to the bank balance.",
                "Outstanding checks: checks issued and recorded in the books but not yet paid by the bank. Deduct from the bank balance.",
                "Credit memos: amounts the bank added that the business did not yet record, such as collections made by the bank or interest earned. Add to the book balance.",
                "Debit memos: amounts the bank deducted, such as service charges and NSF (no sufficient funds) checks from customers. Deduct from the book balance.",
                "Errors: correct them on the side that made the error.",
                "After the reconciliation, the adjusted bank balance must equal the adjusted book balance. Only book-side items need journal entries."
              ]
            },
            {
              heading: "Basic income taxation for individuals",
              body: [
                "Taxes are compulsory payments to the government that fund public services such as roads, schools and health centers. In the Philippines, national taxes are collected by the Bureau of Internal Revenue (BIR). Every taxpayer has a Taxpayer Identification Number (TIN).",
                "Income tax is a tax on what a person earns. Compensation income comes from employment (salaries and wages). Business income comes from trade; professional income comes from practicing a profession. Not everything received is taxed: the law excludes certain items, such as an employee's mandatory contributions to SSS or GSIS, PhilHealth and Pag-IBIG.",
                "The general idea is: Taxable income = Gross income − Exclusions and allowed deductions. Tax due is computed by applying the tax rates to taxable income. For individuals the rates are graduated (progressive): higher slices of income are taxed at higher rates. Employers deduct withholding tax from salaries each payday and send it to the BIR, so at year-end: Tax still payable = Tax due − Tax already withheld.",
                "Tax rates, brackets and rules are changed by law from time to time. Always check the current BIR tax table before computing a real tax."
              ]
            }
          ],
          examples: [
            {
              title: "Bank reconciliation statement",
              problem: "On March 31 the bank statement of a water refilling station shows ₱84,500, while the books show Cash in Bank of ₱85,950. Found: deposit in transit ₱12,000; outstanding checks ₱9,300; a customer's note collected by the bank ₱2,000; bank service charge ₱250; an NSF check ₱500. Reconcile.",
              steps: [
                "Bank side: 84,500 + 12,000 (deposit in transit) = ₱96,500.",
                "Bank side: 96,500 − 9,300 (outstanding checks) = ₱87,200 adjusted bank balance.",
                "Book side: 85,950 + 2,000 (collection by bank) = ₱87,950.",
                "Book side: 87,950 − 250 (service charge) − 500 (NSF check) = ₱87,200 adjusted book balance.",
                "Both sides agree at ₱87,200, so the reconciliation is complete."
              ],
              answer: "The correct cash balance is ₱87,200."
            },
            {
              title: "Income tax idea with a made-up tax table",
              problem: "For practice only, suppose a made-up tax table says: the first ₱200,000 of taxable income is taxed at 0%, and the excess over ₱200,000 at 10%. (These are NOT the real BIR rates.) Carla earned gross compensation of ₱420,000, of which ₱20,000 were mandatory contributions. Her employer withheld ₱18,000. How much tax is still payable?",
              steps: [
                "Taxable income = 420,000 − 20,000 = ₱400,000.",
                "Excess over ₱200,000 = 400,000 − 200,000 = ₱200,000.",
                "Tax due = 0 on the first ₱200,000 + 10% × 200,000 = ₱20,000.",
                "Tax still payable = 20,000 − 18,000 withheld = ₱2,000."
              ],
              answer: "Under this made-up table, tax due is ₱20,000 and ₱2,000 is still payable."
            }
          ],
          terms: [
            ["bank reconciliation", "a statement that explains the difference between the bank's balance and the book balance of cash"],
            ["deposit in transit", "a deposit already recorded in the books but not yet reflected by the bank"],
            ["outstanding check", "a check issued by the business that the bank has not yet paid"],
            ["NSF check", "a customer's check that the bank rejected because the customer's account lacked funds"],
            ["taxable income", "the part of income on which tax is computed, after exclusions and allowed deductions"],
            ["withholding tax", "tax deducted from a payment, such as a salary, and sent to the BIR by the payer"]
          ],
          points: [
            "Deposits in transit are added to, and outstanding checks deducted from, the bank balance.",
            "Credit memos are added to, and debit memos deducted from, the book balance.",
            "Adjusted bank balance must equal adjusted book balance.",
            "Taxable income = gross income less exclusions and allowed deductions; individual rates are graduated.",
            "Tax rates change by law, so always use the current BIR table."
          ]
        }
      ],
      questions: [
        ["Which heading is correct for a statement of financial position?", "As of December 31, 2026", "For the year ended December 31, 2026", "For the month of December 2026", "From January to December 2026", 0, "The SFP shows balances at one moment, so it is dated “as of” a specific day. The SCI covers a period of time."],
        ["A bank loan that must be paid four years from now is classified as what?", "Noncurrent liability", "Current liability", "Noncurrent asset", "Owner's equity", 0, "Debts due more than one year after the reporting date are noncurrent liabilities."],
        ["Net sales are ₱600,000 and cost of goods sold is ₱390,000. What is the gross profit?", "₱210,000", "₱990,000", "₱390,000", "₱190,000", 0, "Gross profit = Net sales − Cost of goods sold = 600,000 − 390,000 = ₱210,000."],
        ["Gross profit is ₱210,000 and operating expenses are ₱150,000. What is the operating income?", "₱60,000", "₱360,000", "₱150,000", "₱90,000", 0, "Operating income = Gross profit − Operating expenses = 210,000 − 150,000 = ₱60,000."],
        ["Beginning capital is ₱200,000, net income ₱80,000, additional investment ₱20,000 and withdrawals ₱30,000. What is the ending capital?", "₱270,000", "₱330,000", "₱250,000", "₱290,000", 1, "Ending capital = 200,000 + 20,000 + 80,000 − 30,000 = ₱270,000."],
        ["Cash paid to buy a delivery truck is reported under which activity in the cash flow statement?", "Investing activities", "Operating activities", "Financing activities", "Adjusting activities", 1, "Buying or selling long-term assets such as vehicles and equipment is an investing activity."],
        ["Current assets are ₱180,000 and current liabilities are ₱90,000. What is the current ratio?", "2.0", "0.5", "1.5", "9.0", 1, "Current ratio = Current assets ÷ Current liabilities = 180,000 ÷ 90,000 = 2.0."],
        ["Net income is ₱50,000 on net sales of ₱400,000. What is the net profit margin?", "12.5%", "8%", "25%", "20%", 1, "Net profit margin = 50,000 ÷ 400,000 = 0.125 = 12.5%."],
        ["In a bank reconciliation, outstanding checks are treated how?", "Deducted from the bank balance", "Added to the bank balance", "Deducted from the book balance", "Added to the book balance", 2, "The books already deducted these checks, but the bank has not yet paid them, so they are deducted from the bank balance."],
        ["The bank balance is ₱50,000, deposits in transit are ₱8,000 and outstanding checks are ₱6,500. What is the adjusted bank balance?", "₱51,500", "₱64,500", "₱48,500", "₱35,500", 2, "Adjusted bank balance = 50,000 + 8,000 − 6,500 = ₱51,500."],
        ["Which item requires a deduction from the book balance?", "A bank service charge", "A deposit in transit", "An outstanding check", "Interest earned on the deposit", 2, "A service charge is a debit memo: the bank already deducted it, but the books have not, so it is deducted from the book balance."],
        ["What does a graduated (progressive) income tax mean?", "Higher slices of income are taxed at higher rates", "Every peso of income is taxed at one single rate", "Only business owners are required to pay the tax", "The tax is the same fixed amount for everyone", 2, "Under graduated rates, the rate rises as taxable income moves into higher brackets. The actual rates are set by law and change over time."]
      ]
    }
  }
});

registerSubject({
  id: "bizmath",
  name: "Business Math and Finance",
  icon: "💹",
  desc: "Pricing, pay, interest and money decisions",
  strands: ["abm"],
  grades: {
    11: {
      course: "Business Mathematics",
      lessons: [
        {
          title: "Fractions, Decimals, Percent, Ratio and Proportion in Business",
          summary: "Almost every business computation uses a part of a whole. This lesson reviews fractions, decimals and percent, then applies ratio and proportion to sharing profits and scaling costs.",
          sections: [
            {
              heading: "Three ways to write a part of a whole",
              body: [
                "A fraction, a decimal and a percent can all describe the same part. One half of a cake is ½ as a fraction, 0.5 as a decimal and 50% as a percent. Percent means “per hundred”, so 50% is 50 out of 100.",
                "Business people switch between the three forms all the time: prices are in decimals, discounts are in percent, and shares of ownership are often in fractions."
              ],
              list: [
                "Fraction to decimal: divide the numerator by the denominator. 3/8 = 3 ÷ 8 = 0.375.",
                "Decimal to percent: multiply by 100 (move the decimal point two places to the right). 0.375 = 37.5%.",
                "Percent to decimal: divide by 100 (move the point two places to the left). 12% = 0.12.",
                "Percent to fraction: write over 100 and simplify. 25% = 25/100 = ¼."
              ]
            },
            {
              heading: "Base, rate and percentage",
              body: [
                "In percent problems there are three quantities. The base (B) is the whole amount. The rate (R) is the percent. The percentage (P) is the part taken from the base.",
                "The main formula is P = B × R. From it we get R = P ÷ B and B = P ÷ R. Always change the rate to a decimal before multiplying or dividing.",
                "Tip: the base usually follows the word “of”. In “30% of ₱8,000”, the base is ₱8,000."
              ]
            },
            {
              heading: "Ratio and proportion",
              body: [
                "A ratio compares two or more quantities by division. If a store has 3 cashiers and 2 baggers, the ratio of cashiers to baggers is 3:2. A ratio compares quantities of the same kind; a rate compares different kinds, such as ₱85 per kilo.",
                "A proportion says that two ratios are equal, such as a:b = c:d. In a proportion, the product of the means (b and c) equals the product of the extremes (a and d), so a × d = b × c. This lets us solve for a missing number."
              ],
              list: [
                "Direct proportion: both quantities rise or fall together. More kilos bought, higher total cost.",
                "Inverse proportion: one rises as the other falls. More workers, fewer days to finish the same job.",
                "Partitive proportion: a total is divided into parts according to a given ratio, as when partners share a profit."
              ]
            }
          ],
          examples: [
            {
              title: "Percent of daily sales",
              problem: "A sari-sari store in Barangay San Roque sold ₱8,000 worth of goods today. Softdrinks made up 3/8 of the sales, and rice sales were ₱2,400. (a) How much were the softdrink sales, and what percent is that? (b) What percent of the sales came from rice?",
              steps: [
                "(a) Softdrink sales = 3/8 × 8,000 = 8,000 ÷ 8 × 3 = ₱3,000.",
                "As a percent: 3 ÷ 8 = 0.375 = 37.5%.",
                "(b) Use R = P ÷ B with P = ₱2,400 and B = ₱8,000.",
                "R = 2,400 ÷ 8,000 = 0.30 = 30%."
              ],
              answer: "Softdrinks: ₱3,000 or 37.5% of sales. Rice: 30% of sales."
            },
            {
              title: "Sharing a profit and scaling a cost",
              problem: "(a) Ana and Ben share the ₱45,000 profit of their food cart in the ratio 3:2. How much does each receive? (b) If 5 kilos of sugar cost ₱425, how much do 12 kilos cost at the same price?",
              steps: [
                "(a) Total parts = 3 + 2 = 5. One part = 45,000 ÷ 5 = ₱9,000.",
                "Ana = 3 × 9,000 = ₱27,000. Ben = 2 × 9,000 = ₱18,000. Check: 27,000 + 18,000 = ₱45,000.",
                "(b) Set up the proportion 5 : 425 = 12 : x.",
                "Product of extremes = product of means: 5x = 425 × 12 = 5,100.",
                "x = 5,100 ÷ 5 = ₱1,020. (Check: ₱85 per kilo × 12 = ₱1,020.)"
              ],
              answer: "Ana gets ₱27,000 and Ben gets ₱18,000; 12 kilos of sugar cost ₱1,020."
            }
          ],
          terms: [
            ["percent", "a part expressed out of one hundred"],
            ["base", "the whole amount from which a percentage is taken"],
            ["rate", "the percent applied to the base"],
            ["percentage", "the part of the base found by multiplying base and rate"],
            ["ratio", "a comparison of quantities by division, written a:b"],
            ["proportion", "a statement that two ratios are equal"]
          ],
          points: [
            "Fractions, decimals and percents are three forms of the same value.",
            "P = B × R, R = P ÷ B, B = P ÷ R; change the percent to a decimal first.",
            "In a proportion, the product of the means equals the product of the extremes.",
            "To divide a total by a ratio, add the parts, find the value of one part, then multiply."
          ]
        },
        {
          title: "Buying and Selling: Markup, Margin, Discounts and Break-Even",
          summary: "A trader must know how to set a price, how discounts change what is paid, and how many units must be sold to avoid a loss. This lesson covers the mathematics of buying and selling.",
          sections: [
            {
              heading: "Markup, margin and markdown",
              body: [
                "Cost (C) is what the seller pays to get the item. Selling price (SP) is what the customer pays. Markup (M) is the amount added to cost: SP = C + M. The markup must cover operating expenses and still leave a profit.",
                "Markup can be stated as a percent of cost or as a percent of selling price. Markup on cost = M ÷ C. Markup on selling price, often called margin, = M ÷ SP. The same peso markup gives a smaller percent when based on selling price, because the selling price is larger than the cost.",
                "A markdown is a reduction of the selling price, usually to sell slow-moving or old stock. Sale price = SP − Markdown. If the sale price is still above cost, the seller still earns; if it falls below cost, the seller takes a loss."
              ]
            },
            {
              heading: "Trade discounts and cash discounts",
              body: [
                "A trade discount is a reduction from the list price (catalog price) that a supplier gives to resellers. Net price = List price − Trade discount. When discounts are given in a series, such as 20% and 10%, apply them one after another, not by adding them: multiply the list price by 0.80 and then by 0.90.",
                "A cash discount rewards a buyer for paying early. The credit terms 2/10, n/30 mean: take 2% off if you pay within 10 days; otherwise pay the full (net) amount within 30 days."
              ]
            },
            {
              heading: "Profit, loss and break-even",
              body: [
                "Profit = Total revenue − Total cost. Costs are of two kinds. Fixed costs stay the same whatever the number of units sold, such as monthly stall rent. Variable costs change with each unit, such as ingredients and packaging.",
                "The break-even point is the level of sales where total revenue equals total cost, so profit is zero. Each unit sold contributes (selling price − variable cost per unit) toward covering fixed costs.",
                "Break-even units = Fixed costs ÷ (Selling price per unit − Variable cost per unit). Selling more than this gives a profit; selling less gives a loss."
              ]
            }
          ],
          examples: [
            {
              title: "Markup, margin and markdown on a T-shirt",
              problem: "A stall in Divisoria buys a T-shirt for ₱240 and adds a markup of 25% on cost. (a) Find the selling price. (b) What is the markup as a percent of selling price? (c) If the shirt is later marked down by 10%, what is the sale price and is there still a profit?",
              steps: [
                "(a) Markup = 25% × 240 = 0.25 × 240 = ₱60. Selling price = 240 + 60 = ₱300.",
                "(b) Margin = 60 ÷ 300 = 0.20 = 20%.",
                "(c) Markdown = 10% × 300 = ₱30. Sale price = 300 − 30 = ₱270.",
                "Profit at the sale price = 270 − 240 = ₱30."
              ],
              answer: "Selling price ₱300; margin 20%; sale price ₱270, still ₱30 above cost."
            },
            {
              title: "Trade discount series and cash discount",
              problem: "An appliance dealer orders goods with a list price of ₱50,000, less trade discounts of 20% and 10%, terms 2/10, n/30. How much does the dealer pay if the invoice is settled within 10 days?",
              steps: [
                "After the first discount: 50,000 × 0.80 = ₱40,000.",
                "After the second discount: 40,000 × 0.90 = ₱36,000. This is the net price (invoice amount).",
                "Note: the single discount equal to the series is 1 − (0.80 × 0.90) = 1 − 0.72 = 28%, not 30%.",
                "Cash discount = 2% × 36,000 = ₱720.",
                "Amount paid = 36,000 − 720 = ₱35,280."
              ],
              answer: "The dealer pays ₱35,280."
            },
            {
              title: "Break-even point of a siomai stall",
              problem: "A siomai stall pays fixed costs of ₱18,000 a month. Each order sells for ₱50 and has a variable cost of ₱30. How many orders must be sold in a month to break even?",
              steps: [
                "Contribution per order = 50 − 30 = ₱20.",
                "Break-even units = 18,000 ÷ 20 = 900 orders.",
                "Check: revenue = 900 × 50 = ₱45,000; total cost = 18,000 + (900 × 30) = 18,000 + 27,000 = ₱45,000."
              ],
              answer: "The stall breaks even at 900 orders, or ₱45,000 of sales, per month."
            }
          ],
          terms: [
            ["markup", "the amount added to the cost of an item to get its selling price"],
            ["margin", "the markup expressed as a percent of the selling price"],
            ["markdown", "a reduction from the original selling price"],
            ["trade discount", "a reduction from list price given by a supplier to resellers"],
            ["cash discount", "a reduction given for paying an invoice within a stated period"],
            ["break-even point", "the sales level at which total revenue equals total cost"]
          ],
          points: [
            "Selling price = Cost + Markup; always check whether a markup percent is based on cost or on selling price.",
            "Apply a series of trade discounts one after another; never add the percents.",
            "2/10, n/30 means 2% off if paid within 10 days, full amount due in 30 days.",
            "Break-even units = Fixed costs ÷ (Selling price − Variable cost per unit)."
          ]
        },
        {
          title: "Salaries, Wages, Commissions, Interest and Presenting Business Data",
          summary: "This lesson covers how workers are paid, how interest on business loans is computed, and how to present business figures in tables and graphs so that they are easy to understand.",
          sections: [
            {
              heading: "Salaries, wages and deductions",
              body: [
                "A salary is a fixed amount paid for a period, usually a month, whatever the exact number of hours worked. A wage is pay based on hours or days worked, or on the number of pieces finished (piece rate). Income is a wider word: it includes salaries and wages plus other earnings such as commissions and tips.",
                "Gross pay is the total earned before deductions. Net pay, or take-home pay, is what the worker actually receives: Net pay = Gross pay − Deductions. Common mandatory deductions in the Philippines are the employee's contributions to SSS (or GSIS for government workers), PhilHealth and Pag-IBIG, and withholding tax.",
                "Work beyond eight hours in a day is overtime. Under the Labor Code, overtime on an ordinary working day is paid at the regular hourly rate plus at least 25% more. Employees also receive benefits such as 13th month pay."
              ]
            },
            {
              heading: "Commissions",
              body: ["A commission is pay based on the amount of sales made. It motivates salespeople to sell more."],
              list: [
                "Straight commission: pay is only a percent of sales. Commission = Sales × Rate.",
                "Salary plus commission: a fixed basic salary and a percent of sales.",
                "Graduated commission: the rate goes up as sales reach higher levels."
              ]
            },
            {
              heading: "Interest on business loans",
              body: [
                "Interest is the price of borrowed money. With simple interest, only the principal earns interest: I = P × r × t, where P is the principal, r the yearly rate as a decimal and t the time in years. The maturity value is P + I.",
                "With compound interest, interest is added to the principal each period and then earns interest too: Maturity value = P × (1 + r)ⁿ for yearly compounding over n years. For the same rate and time longer than one period, compound interest is larger than simple interest."
              ]
            },
            {
              heading: "Presenting business data",
              body: ["Raw numbers are hard to read. Tables and graphs turn them into information that owners can act on. Spreadsheet software can draw these graphs quickly from a table."],
              list: [
                "Table: exact figures in rows and columns, such as monthly sales per product.",
                "Bar graph: compares amounts across categories, such as sales per branch.",
                "Line graph: shows a trend over time, such as sales from January to December.",
                "Pie chart: shows the parts of one whole, such as each expense as a percent of total expenses. The percents must add up to 100%.",
                "Every graph needs a clear title, labels and units, and a scale that does not mislead."
              ]
            }
          ],
          examples: [
            {
              title: "Weekly pay with overtime",
              problem: "Jun earns ₱640 for an 8-hour day. This week he worked 6 ordinary days plus 3 hours of overtime on one of those days, paid at 125% of his hourly rate. His deductions total ₱290. Find his gross and net pay.",
              steps: [
                "Hourly rate = 640 ÷ 8 = ₱80.",
                "Regular pay = 6 × 640 = ₱3,840.",
                "Overtime rate = 80 × 1.25 = ₱100 per hour. Overtime pay = 3 × 100 = ₱300.",
                "Gross pay = 3,840 + 300 = ₱4,140.",
                "Net pay = 4,140 − 290 = ₱3,850."
              ],
              answer: "Gross pay is ₱4,140; net pay is ₱3,850."
            },
            {
              title: "Salary plus commission",
              problem: "Mia, an appliance sales agent, receives a basic salary of ₱12,000 a month plus a 5% commission on her sales. In October she sold ₱180,000 worth of appliances. What is her gross pay for October?",
              steps: [
                "Commission = 5% × 180,000 = 0.05 × 180,000 = ₱9,000.",
                "Gross pay = 12,000 + 9,000 = ₱21,000."
              ],
              answer: "Mia's gross pay for October is ₱21,000."
            },
            {
              title: "Simple versus compound interest on a loan",
              problem: "A carinderia owner borrows ₱50,000 for 2 years at 8% per year. Find the amount to be repaid (a) at simple interest and (b) at interest compounded yearly.",
              steps: [
                "(a) I = P × r × t = 50,000 × 0.08 × 2 = ₱8,000. Maturity value = 50,000 + 8,000 = ₱58,000.",
                "(b) Maturity value = 50,000 × (1.08)² = 50,000 × 1.1664 = ₱58,320.",
                "Difference = 58,320 − 58,000 = ₱320, which is the interest earned on the first year's interest (8% × 4,000)."
              ],
              answer: "₱58,000 at simple interest; ₱58,320 at compound interest."
            }
          ],
          terms: [
            ["salary", "a fixed amount paid to an employee per period, usually monthly"],
            ["wage", "pay based on hours or days worked or on pieces produced"],
            ["gross pay", "total earnings before any deductions"],
            ["net pay", "take-home pay; gross pay minus deductions"],
            ["commission", "pay computed as a percent of the sales a person makes"],
            ["maturity value", "the total amount repaid at the end of a loan: principal plus interest"]
          ],
          points: [
            "Net pay = Gross pay − Deductions.",
            "Commission = Sales × Commission rate; it may be added to a basic salary.",
            "Simple interest: I = P × r × t. Compound: maturity value = P × (1 + r)ⁿ.",
            "Use bar graphs to compare, line graphs for trends over time and pie charts for parts of a whole."
          ]
        }
      ],
      questions: [
        ["What is 3/5 written as a percent?", "60%", "35%", "0.6%", "53%", 0, "3 ÷ 5 = 0.6, and 0.6 × 100 = 60%."],
        ["A store's sales today were ₱12,000 and 15% came from school supplies. How much were the school supplies sales?", "₱1,800", "₱180", "₱8,000", "₱10,200", 0, "P = B × R = 12,000 × 0.15 = ₱1,800."],
        ["Carlo and Dina share a profit of ₱60,000 in the ratio 2:3. How much does Dina get?", "₱36,000", "₱24,000", "₱40,000", "₱30,000", 0, "Total parts = 5; one part = 60,000 ÷ 5 = ₱12,000. Dina has 3 parts: 3 × 12,000 = ₱36,000."],
        ["If 4 sacks of rice cost ₱9,200, how much do 7 sacks cost at the same price?", "₱16,100", "₱13,800", "₱18,400", "₱5,257", 0, "One sack costs 9,200 ÷ 4 = ₱2,300, so 7 sacks cost 7 × 2,300 = ₱16,100."],
        ["A bag costs the seller ₱400 and is marked up 30% on cost. What is the selling price?", "₱520", "₱430", "₱571", "₱120", 1, "Markup = 0.30 × 400 = ₱120, so selling price = 400 + 120 = ₱520."],
        ["An item costs ₱150 and sells for ₱200. What is the markup as a percent of selling price (margin)?", "25%", "33⅓%", "50%", "75%", 1, "Markup = ₱50. Margin = 50 ÷ 200 = 25%. (Based on cost it would be 33⅓%.)"],
        ["What do the credit terms 3/15, n/45 mean?", "3% discount if paid within 15 days; full amount due in 45 days", "15% discount if paid within 3 days; full amount due in 45 days", "3% interest is charged after 15 days and 45% after one year", "Pay in 3 installments, one every 15 days, for 45 days in all", 1, "The first number is the discount rate, the second the discount period in days, and n/45 means the net (full) amount is due within 45 days."],
        ["Fixed costs are ₱24,000 a month. Each unit sells for ₱80 and has a variable cost of ₱50. How many units must be sold to break even?", "800 units", "300 units", "480 units", "185 units", 1, "Contribution per unit = 80 − 50 = ₱30. Break-even = 24,000 ÷ 30 = 800 units."],
        ["Lita's gross pay is ₱18,500 and her deductions total ₱1,950. What is her net pay?", "₱16,550", "₱20,450", "₱17,550", "₱16,650", 2, "Net pay = Gross pay − Deductions = 18,500 − 1,950 = ₱16,550."],
        ["A sales agent earns a straight commission of 4% and sells ₱250,000 worth of goods. How much is the commission?", "₱10,000", "₱1,000", "₱100,000", "₱6,250", 2, "Commission = Sales × Rate = 250,000 × 0.04 = ₱10,000."],
        ["How much simple interest is charged on a ₱30,000 loan at 6% per year for 3 years?", "₱5,400", "₱1,800", "₱540", "₱35,400", 2, "I = P × r × t = 30,000 × 0.06 × 3 = ₱5,400."],
        ["Which graph is best for showing how a shop's monthly sales moved from January to December?", "Line graph", "Pie chart", "Organizational chart", "Flow chart", 2, "A line graph shows a trend over time. A pie chart shows parts of a whole at one time."]
      ]
    },
    12: {
      course: "Business Finance",
      lessons: [
        {
          title: "Financial Management, Planning and Working Capital",
          summary: "Finance is about getting money and using it wisely. This lesson introduces the work of a financial manager, the planning and budgeting process, and the management of working capital.",
          sections: [
            {
              heading: "What financial management is",
              body: [
                "Financial management is the planning, getting and using of funds to reach the goals of a business. The usual goal is to maximize the wealth of the owners (shareholders) over the long run, which is wider than simply making the biggest profit this year. A decision that lifts profit today but puts the firm in danger tomorrow does not increase wealth.",
                "A financial manager makes four main kinds of decisions."
              ],
              list: [
                "Investing decisions: which long-term assets or projects to put money in (also called capital budgeting).",
                "Financing decisions: where the money will come from, debt or equity.",
                "Operating decisions: managing day-to-day cash, receivables and inventory (working capital).",
                "Dividend decisions: how much profit to give to owners and how much to keep in the business.",
                "The financial system links savers and borrowers through financial institutions (such as banks), financial markets (where instruments are traded) and financial instruments (such as loans, bonds and shares of stock)."
              ]
            },
            {
              heading: "Financial planning and budgeting",
              body: [
                "Financial planning sets targets in peso terms and shows how they will be reached. Long-term plans cover two to ten years; short-term plans cover a year or less and are detailed in budgets.",
                "A budget is a plan expressed in numbers. Planning usually begins with the sales budget, because expected sales determine production, purchases and expenses. The cash budget lists expected cash receipts and cash disbursements for each period so that the firm can see in advance when it will be short of cash or have extra cash.",
                "Ending cash = Beginning cash + Cash receipts − Cash disbursements. If ending cash is below the minimum balance the firm wants to keep, it must plan to borrow or cut spending. Projected financial statements, prepared from the budgets, show the expected results of the plan."
              ]
            },
            {
              heading: "Working capital management",
              body: [
                "Working capital is the money tied up in daily operations. Net working capital = Current assets − Current liabilities. A positive figure means the firm can cover its short-term debts.",
                "The aim is balance: enough cash, inventory and credit to customers to keep sales going, but not so much that money sits idle. The cash conversion cycle measures how many days cash is tied up: Days of inventory + Days of receivables − Days of payables. A shorter cycle means the business gets its cash back sooner."
              ]
            }
          ],
          examples: [
            {
              title: "A one-month cash budget",
              problem: "A rice retailer in Nueva Ecija expects for July: beginning cash ₱40,000; cash receipts ₱150,000; cash disbursements ₱165,000. The owner wants at least ₱30,000 in cash at all times. Will the store need to borrow?",
              steps: [
                "Ending cash = 40,000 + 150,000 − 165,000 = ₱25,000.",
                "Required minimum balance = ₱30,000.",
                "Shortage = 30,000 − 25,000 = ₱5,000.",
                "The owner should arrange to borrow at least ₱5,000, delay some payments, or speed up collections."
              ],
              answer: "Ending cash is ₱25,000, so about ₱5,000 must be borrowed to keep the ₱30,000 minimum."
            },
            {
              title: "Net working capital and the cash conversion cycle",
              problem: "A trading firm has current assets of ₱280,000 and current liabilities of ₱160,000. It holds inventory for 45 days, collects from customers in 30 days and pays suppliers in 25 days. Find its net working capital, current ratio and cash conversion cycle.",
              steps: [
                "Net working capital = 280,000 − 160,000 = ₱120,000.",
                "Current ratio = 280,000 ÷ 160,000 = 1.75.",
                "Cash conversion cycle = 45 + 30 − 25 = 50 days.",
                "Meaning: the firm's cash is tied up for about 50 days between paying suppliers and collecting from customers."
              ],
              answer: "Net working capital ₱120,000; current ratio 1.75; cash conversion cycle 50 days."
            }
          ],
          terms: [
            ["financial management", "planning, obtaining and using funds to reach the goals of a business"],
            ["capital budgeting", "deciding which long-term assets or projects to invest in"],
            ["budget", "a plan for a future period expressed in numbers"],
            ["cash budget", "a schedule of expected cash receipts and disbursements for a period"],
            ["working capital", "funds used in day-to-day operations; current assets less current liabilities when stated as a net figure"],
            ["cash conversion cycle", "the number of days cash is tied up in inventory and receivables, less the days credit from suppliers"]
          ],
          points: [
            "The goal of financial management is to maximize owners' wealth in the long run.",
            "Financial managers decide on investing, financing, operations and dividends.",
            "Ending cash = Beginning cash + Receipts − Disbursements.",
            "Net working capital = Current assets − Current liabilities; a shorter cash conversion cycle frees up cash."
          ]
        },
        {
          title: "Time Value of Money: Future Value, Present Value, Annuities and Loans",
          summary: "A peso today is worth more than a peso next year because today's peso can earn interest. This lesson teaches how to move money forward and backward in time, and how loan payments are split into interest and principal.",
          sections: [
            {
              heading: "Future value and compounding",
              body: [
                "The time value of money is the idea that money available now is worth more than the same amount in the future, because it can be invested and earn interest in the meantime.",
                "Future value (FV) is what an amount today will grow to. With compound interest, FV = PV × (1 + r)ⁿ, where PV is the present value (the amount today), r is the interest rate per period and n is the number of periods. Finding a future value is called compounding.",
                "If interest is compounded more than once a year, divide the yearly rate by the number of periods per year and multiply the years by the same number. For 8% compounded quarterly for 1 year, r = 2% and n = 4."
              ]
            },
            {
              heading: "Present value and discounting",
              body: [
                "Present value answers the opposite question: how much is a future amount worth today? PV = FV ÷ (1 + r)ⁿ. Finding a present value is called discounting, and the rate used is called the discount rate.",
                "Present value lets us compare amounts received at different times. It is the basis for judging investments: a project is attractive when the present value of the cash it will bring in is greater than what it costs today."
              ]
            },
            {
              heading: "Annuities",
              body: [
                "An annuity is a series of equal payments made at equal intervals, such as monthly rent or a yearly deposit. In an ordinary annuity, payments are made at the end of each period."
              ],
              list: [
                "Future value of an ordinary annuity: FV = PMT × [(1 + r)ⁿ − 1] ÷ r",
                "Present value of an ordinary annuity: PV = PMT × [1 − (1 + r)⁻ⁿ] ÷ r",
                "PMT is the equal payment, r the rate per period and n the number of payments."
              ]
            },
            {
              heading: "Loan amortization",
              body: [
                "Amortization means paying off a loan through equal regular payments. Each payment has two parts: interest on the balance still unpaid, and a repayment of principal. Because the balance falls after each payment, the interest part gets smaller and the principal part gets bigger over time.",
                "The equal payment is found from the annuity formula: PMT = Loan × r ÷ [1 − (1 + r)⁻ⁿ]. An amortization schedule is a table that shows, for every payment, the interest, the principal paid and the remaining balance."
              ]
            }
          ],
          examples: [
            {
              title: "Future value and present value of a single amount",
              problem: "(a) Paolo deposits ₱20,000 in an account that earns 6% compounded yearly. How much will he have after 3 years? (b) Tess needs ₱100,000 in 2 years. How much must she deposit today at 5% compounded yearly?",
              steps: [
                "(a) (1.06)³ = 1.06 × 1.06 × 1.06 = 1.191016.",
                "FV = 20,000 × 1.191016 = ₱23,820.32.",
                "(b) (1.05)² = 1.1025.",
                "PV = 100,000 ÷ 1.1025 = ₱90,702.95 (rounded to the nearest centavo).",
                "Check: 90,702.95 × 1.1025 ≈ ₱100,000."
              ],
              answer: "(a) ₱23,820.32 after 3 years. (b) Tess must deposit about ₱90,702.95 today."
            },
            {
              title: "Annuity and a two-payment loan schedule",
              problem: "(a) A vendor deposits ₱10,000 at the end of each year for 3 years at 5% compounded yearly. How much is in the account after the third deposit? (b) A ₱100,000 loan at 10% per year is to be repaid in 2 equal year-end payments. Find the payment and show the schedule.",
              steps: [
                "(a) FV = 10,000 × [(1.05)³ − 1] ÷ 0.05 = 10,000 × (1.157625 − 1) ÷ 0.05 = 10,000 × 3.1525 = ₱31,525.",
                "Check deposit by deposit: 10,000 × 1.1025 = 11,025; 10,000 × 1.05 = 10,500; last deposit 10,000. Sum = ₱31,525.",
                "(b) (1.10)⁻² = 1 ÷ 1.21 = 0.8264463. PMT = 100,000 × 0.10 ÷ (1 − 0.8264463) = 10,000 ÷ 0.1735537 = ₱57,619.05.",
                "Year 1: interest = 10% × 100,000 = ₱10,000; principal paid = 57,619.05 − 10,000 = ₱47,619.05; balance = ₱52,380.95.",
                "Year 2: interest = 10% × 52,380.95 = ₱5,238.10; principal paid = 57,619.05 − 5,238.10 = ₱52,380.95; balance = ₱0."
              ],
              answer: "(a) ₱31,525. (b) Two payments of ₱57,619.05; total interest = 10,000 + 5,238.10 = ₱15,238.10."
            }
          ],
          terms: [
            ["time value of money", "the idea that money now is worth more than the same amount later because it can earn interest"],
            ["future value", "the amount a sum of money will grow to after earning interest"],
            ["present value", "the value today of an amount to be received or paid in the future"],
            ["discounting", "computing the present value of a future amount"],
            ["annuity", "a series of equal payments made at equal time intervals"],
            ["amortization", "repaying a loan through regular equal payments of interest and principal"]
          ],
          points: [
            "FV = PV × (1 + r)ⁿ; PV = FV ÷ (1 + r)ⁿ.",
            "A higher discount rate or a longer time gives a smaller present value.",
            "An ordinary annuity has equal payments at the end of each period.",
            "In an amortized loan, the interest portion falls and the principal portion rises with each payment."
          ]
        },
        {
          title: "Risk and Return, Investments, Sources of Funds and Personal Finance",
          summary: "Where should a business or a person put money, and where can money be obtained? This lesson explains the link between risk and return, common investments, sources of financing, and basic money management for your own life.",
          sections: [
            {
              heading: "Risk and return",
              body: [
                "Return is what an investor earns on an investment, usually stated as a percent of the amount invested. Risk is the chance that the actual return will be different from what was expected, including the chance of losing money.",
                "The risk-return trade-off is a basic rule of finance: investments that offer higher possible returns carry higher risk. Anyone who promises a very high return with no risk should be doubted; that promise is a common sign of an investment scam.",
                "Diversification means spreading money over different investments so that a loss in one may be offset by gains in others. It is the idea behind the saying “Do not put all your eggs in one basket.”"
              ],
              list: [
                "Holding period return = (Ending value − Beginning value + Income received) ÷ Beginning value",
                "Expected return = the sum of each possible return multiplied by its probability"
              ]
            },
            {
              heading: "Common types of investments",
              body: ["Investments differ in risk, return and liquidity (how fast they can be turned into cash)."],
              list: [
                "Savings and time deposits in banks: low risk, low return, very liquid. Bank deposits are insured by the PDIC up to a limit set by law.",
                "Government securities such as Treasury bills and bonds: loans to the government, generally low risk.",
                "Corporate bonds: loans to companies that pay interest; riskier than government securities.",
                "Stocks (shares): part-ownership of a corporation; returns come from dividends and price increases, but prices can fall.",
                "Mutual funds and UITFs: pooled money managed by professionals and spread over many securities.",
                "Real estate and one's own business: can earn well but need large capital and are not easy to sell quickly."
              ]
            },
            {
              heading: "Sources of funds for a business",
              body: [
                "Equity financing is money from the owners: their own investments, new partners or shareholders, and profits kept in the business (retained earnings). It does not have to be repaid, but ownership and profits are shared.",
                "Debt financing is borrowed money that must be repaid with interest. Short-term sources (repaid within a year) include trade credit from suppliers and short-term bank loans. Long-term sources include long-term bank loans, bonds and leasing. Debt keeps ownership intact, but the firm must pay interest and principal on time even when sales are weak."
              ]
            },
            {
              heading: "Personal finance",
              body: [
                "Personal finance applies the same ideas to your own money. Make a budget, spend less than you earn, and save first before spending. Keep an emergency fund, commonly suggested at three to six months of living expenses. Borrow only what you can repay and compare the interest rates of lenders. A popular starting guide is the 50/30/20 budget: about 50% of take-home pay for needs, 30% for wants and 20% for savings. It is only a guide and can be adjusted to your situation."
              ]
            }
          ],
          examples: [
            {
              title: "Holding period return and expected return",
              problem: "(a) Gina bought a share of stock for ₱50, received a ₱1 dividend, and sold the share for ₱54 after a year. What was her return? (b) An investment has a 50% chance of earning 12%, a 30% chance of earning 6% and a 20% chance of losing 4%. What is its expected return?",
              steps: [
                "(a) Gain in price = 54 − 50 = ₱4. Total gain = 4 + 1 dividend = ₱5.",
                "Holding period return = 5 ÷ 50 = 0.10 = 10%.",
                "(b) Multiply each return by its probability: 0.50 × 12% = 6.0%; 0.30 × 6% = 1.8%; 0.20 × (−4%) = −0.8%.",
                "Expected return = 6.0% + 1.8% − 0.8% = 7.0%.",
                "The actual result could still be a 4% loss; the expected return is only an average over many possible outcomes."
              ],
              answer: "(a) 10% return. (b) Expected return of 7%."
            },
            {
              title: "A simple personal budget and emergency fund",
              problem: "Rico, a new employee in Davao, takes home ₱25,000 a month and spends about ₱18,000 a month on living expenses. (a) Split his pay using the 50/30/20 guide. (b) If he saves the 20% every month, how long will it take to build an emergency fund equal to 3 months of expenses?",
              steps: [
                "(a) Needs = 50% × 25,000 = ₱12,500. Wants = 30% × 25,000 = ₱7,500. Savings = 20% × 25,000 = ₱5,000.",
                "Check: 12,500 + 7,500 + 5,000 = ₱25,000.",
                "(b) Emergency fund target = 3 × 18,000 = ₱54,000.",
                "Months needed = 54,000 ÷ 5,000 = 10.8, so 11 months (ignoring interest)."
              ],
              answer: "Needs ₱12,500, wants ₱7,500, savings ₱5,000; the ₱54,000 fund is reached in the 11th month."
            }
          ],
          terms: [
            ["return", "the gain or loss on an investment, usually stated as a percent of the amount invested"],
            ["risk", "the chance that the actual return will differ from the expected return"],
            ["diversification", "spreading money across different investments to reduce risk"],
            ["equity financing", "funds that come from owners or from profits kept in the business"],
            ["debt financing", "borrowed funds that must be repaid, usually with interest"],
            ["emergency fund", "savings set aside for unexpected needs such as illness or loss of a job"]
          ],
          points: [
            "Higher expected return comes with higher risk; be wary of “high return, no risk” offers.",
            "Diversification reduces risk by not relying on a single investment.",
            "Businesses raise funds through equity (owners) or debt (lenders), short-term or long-term.",
            "Budget, save first, keep an emergency fund and borrow carefully."
          ]
        }
      ],
      questions: [
        ["What is the main goal of financial management?", "To maximize the owners' wealth in the long run", "To record all transactions in the journal", "To pay the lowest possible wages to workers", "To keep as much idle cash as possible", 0, "Financial management plans, obtains and uses funds so that the value of the owners' stake grows over the long term."],
        ["Deciding whether to borrow from a bank or to ask the owners for more capital is which kind of decision?", "Financing decision", "Investing decision", "Dividend decision", "Marketing decision", 0, "Financing decisions deal with where funds will come from, whether debt or equity."],
        ["Beginning cash is ₱20,000, expected receipts are ₱90,000 and expected disbursements are ₱85,000. What is the expected ending cash?", "₱25,000", "₱15,000", "₱195,000", "₱5,000", 0, "Ending cash = 20,000 + 90,000 − 85,000 = ₱25,000."],
        ["Current assets are ₱350,000 and current liabilities are ₱210,000. What is the net working capital?", "₱140,000", "₱560,000", "₱210,000", "₱160,000", 0, "Net working capital = Current assets − Current liabilities = 350,000 − 210,000 = ₱140,000."],
        ["How much will ₱10,000 grow to after 2 years at 10% compounded yearly?", "₱12,100", "₱12,000", "₱11,000", "₱20,000", 1, "FV = 10,000 × (1.10)² = 10,000 × 1.21 = ₱12,100."],
        ["What is the present value of ₱12,100 to be received in 2 years if the discount rate is 10% per year?", "₱10,000", "₱9,680", "₱14,641", "₱11,000", 1, "PV = 12,100 ÷ (1.10)² = 12,100 ÷ 1.21 = ₱10,000."],
        ["Which of these is an example of an annuity?", "Paying ₱5,000 rent at the end of every month", "Depositing ₱5,000 once and leaving it for years", "Buying goods of different amounts each week", "Receiving a single prize of ₱5,000 next year", 1, "An annuity is a series of equal payments at equal intervals, such as a fixed monthly rent."],
        ["In an amortized loan with equal payments, what happens to the interest part of each payment over time?", "It gets smaller as the balance falls", "It gets bigger as the balance falls", "It stays exactly the same each time", "It becomes zero after the first payment", 1, "Interest is computed on the unpaid balance. As the balance decreases, the interest portion shrinks and the principal portion grows."],
        ["Ben bought a share for ₱80, received a ₱2 dividend and sold the share for ₱86. What was his holding period return?", "10%", "7.5%", "2.5%", "8%", 2, "Return = (86 − 80 + 2) ÷ 80 = 8 ÷ 80 = 10%."],
        ["Someone offers an investment that will “double your money in a month with no risk”. What does the risk-return trade-off suggest?", "Be doubtful, because high returns come with high risk", "Invest at once, because high returns are always safe", "Borrow money so that you can invest a larger amount", "Trust it, because risk only applies to bank deposits", 2, "Higher possible returns always carry higher risk. A promise of very high return with no risk is a common sign of a scam."],
        ["Which is a source of equity financing?", "Profits kept in the business", "A five-year bank loan", "Trade credit from suppliers", "Bonds sold to lenders", 2, "Equity comes from owners and retained earnings. Loans, trade credit and bonds are debt that must be repaid."],
        ["Using the 50/30/20 guide, how much should a worker with ₱30,000 take-home pay set aside for savings?", "₱6,000", "₱9,000", "₱15,000", "₱3,000", 2, "The guide suggests 20% for savings: 0.20 × 30,000 = ₱6,000."]
      ]
    }
  }
});

registerSubject({
  id: "orgman",
  name: "Management and Marketing",
  icon: "🏢",
  desc: "Run organizations and reach customers",
  strands: ["abm", "gas"],
  grades: {
    11: {
      course: "Organization and Management",
      lessons: [
        {
          title: "The Nature, Functions and Theories of Management",
          summary: "Every group that wants to get something done, from a barangay basketball league to a large company, needs management. This lesson explains what managers do, the skills they need and the main ideas that shaped management.",
          sections: [
            {
              heading: "What management is",
              body: [
                "An organization is a group of people who work together in a structured way to reach common goals. Management is the process of getting things done through and with other people, using resources wisely. The resources are often remembered as the M's: manpower (people), money, materials, machines and methods.",
                "Good management is both effective and efficient. Effectiveness means doing the right things, that is, reaching the goal. Efficiency means doing things right, that is, reaching the goal with the least waste of time, money and effort. A canteen that serves all students on time but throws away half its food is effective but not efficient."
              ]
            },
            {
              heading: "The five functions of management",
              body: ["Managers perform five connected functions. They are not done once in a row; they repeat as a cycle."],
              list: [
                "Planning: setting goals and deciding in advance how to reach them.",
                "Organizing: arranging tasks, people and resources, and deciding who does what and who reports to whom.",
                "Staffing: finding, hiring, training and keeping the right people.",
                "Leading (directing): guiding, motivating and communicating with people so they do their best work.",
                "Controlling: checking actual results against the plan and correcting what is off-track."
              ]
            },
            {
              heading: "Levels, roles and skills of managers",
              body: [
                "Top-level managers, such as the president or general manager, set the overall direction. Middle-level managers, such as department or branch heads, turn that direction into plans for their units. First-line (lower-level) managers, such as supervisors and team leaders, direct the daily work of employees.",
                "Robert Katz named three skills managers need. Technical skills are knowledge of the actual work and are most needed by first-line managers. Human skills are the ability to work well with people and are needed at every level. Conceptual skills are the ability to see the whole organization and think ahead, and are most needed by top managers.",
                "Henry Mintzberg observed that managers play interpersonal roles (dealing with people), informational roles (receiving and sharing information) and decisional roles (making choices)."
              ]
            },
            {
              heading: "Management theories",
              body: ["Ideas about management developed over time. Each theory looked at a different part of the manager's job."],
              list: [
                "Scientific management (Frederick W. Taylor): study each task scientifically to find the one best way to do it, then select and train workers for it.",
                "Administrative management (Henri Fayol): looked at the whole organization; he listed the functions of management and 14 principles such as division of work and unity of command (each worker takes orders from only one boss).",
                "Bureaucratic management (Max Weber): clear rules, a clear hierarchy, and hiring and promotion based on qualifications.",
                "Human relations approach (Elton Mayo and the Hawthorne studies): workers produce more when they feel noticed and valued; social needs matter, not only pay.",
                "Quality management (W. Edwards Deming and others): everyone in the organization works for continuous improvement and customer satisfaction."
              ]
            }
          ],
          examples: [
            {
              title: "Spotting the five functions in a school fair",
              problem: "Bea is the student chair of a school foundation-day food fair. Identify the management function in each of her actions: (a) she sets a target of ₱20,000 in sales and lists the steps to reach it; (b) she forms cooking, selling and cashier committees; (c) she chooses classmates with the right skills for each committee and teaches them their tasks; (d) she encourages the teams during the fair; (e) at noon she compares sales with the target and adds a second selling table.",
              steps: [
                "(a) Setting a goal and the steps to reach it is planning.",
                "(b) Grouping tasks into committees and assigning responsibility is organizing.",
                "(c) Choosing and training people for the jobs is staffing.",
                "(d) Encouraging and guiding people is leading.",
                "(e) Comparing actual results with the target and taking corrective action is controlling."
              ],
              answer: "Planning, organizing, staffing, leading and controlling, in that order."
            },
            {
              title: "Effective or efficient?",
              problem: "Two print shops each promised to deliver 1,000 school IDs by Friday. Shop A delivered on Friday but wasted 300 ID cards through misprints. Shop B delivered on Friday with only 10 wasted cards. Compare them.",
              steps: [
                "Ask first: was the goal reached? Both delivered 1,000 IDs on time, so both were effective.",
                "Ask next: how well were resources used? Shop A wasted 300 cards; Shop B wasted 10.",
                "Shop B used far fewer materials for the same result, so it was more efficient.",
                "A manager aims for both: reach the goal and waste as little as possible."
              ],
              answer: "Both shops were effective, but only Shop B was also efficient."
            }
          ],
          terms: [
            ["management", "the process of reaching goals through and with people by using resources wisely"],
            ["effectiveness", "doing the right things; achieving the goal"],
            ["efficiency", "doing things right; achieving the goal with the least waste of resources"],
            ["conceptual skills", "the ability to see the organization as a whole and plan for its future"],
            ["unity of command", "Fayol's principle that each employee should receive orders from only one superior"],
            ["scientific management", "Taylor's approach of studying work scientifically to find the best way to do each task"]
          ],
          points: [
            "Management means reaching goals through people, effectively and efficiently.",
            "The five functions are planning, organizing, staffing, leading and controlling.",
            "Technical skills matter most to first-line managers, conceptual skills to top managers, and human skills to all.",
            "Taylor, Fayol, Weber and Mayo each added a different view of how to manage."
          ]
        },
        {
          title: "The Firm and Its Environment, Forms of Business and Planning",
          summary: "No business operates alone. This lesson shows how to study the forces around a firm using PEST and SWOT, compares the legal forms of business in the Philippines, and explains how managers plan.",
          sections: [
            {
              heading: "The business environment",
              body: [
                "The business environment is everything inside and outside a firm that affects how it performs. The internal environment includes things the firm controls: its people, money, equipment, culture and ways of working.",
                "The external environment has two layers. The specific (task) environment directly touches the firm every day: customers, suppliers, competitors, and government agencies that regulate it. The general environment covers wide forces that affect all businesses. A common tool for studying it is PEST analysis."
              ],
              list: [
                "Political (and legal): laws, taxes, permits, government stability. Example: a new city rule on plastic packaging.",
                "Economic: inflation, interest rates, employment, people's income. Example: higher fuel prices raise delivery costs.",
                "Sociocultural: population, lifestyle, beliefs, tastes. Example: more people want healthier snacks.",
                "Technological: new tools and ways of doing things. Example: customers paying through e-wallets and ordering online."
              ]
            },
            {
              heading: "SWOT analysis",
              body: [
                "SWOT analysis puts the internal and external pictures together. Strengths and weaknesses are internal: they are about the firm itself and can be changed by it. Opportunities and threats are external: they come from outside and cannot be controlled, only responded to.",
                "A simple test: if the firm can fix or build it directly, it is a strength or a weakness. If it would exist even if the firm did not, it is an opportunity or a threat. Managers then use strengths to grab opportunities, and work on weaknesses that make threats more dangerous."
              ]
            },
            {
              heading: "Forms of business organization",
              body: ["The owner's choice of legal form affects control, risk and how money is raised."],
              list: [
                "Sole proprietorship: owned by one person; easy to start and the owner keeps all the profit, but has unlimited liability (personal property can be used to pay business debts). The business name is registered with the DTI.",
                "Partnership: two or more persons agree to put in money, property or skill and share profits; more capital and talent, but general partners also have unlimited liability and disagreements can arise. Registered with the SEC.",
                "Corporation: a legal person separate from its owners (shareholders), who have limited liability, meaning they can lose only what they invested; it can raise large capital and continue even if owners change, but it is costlier to form and more regulated. Registered with the SEC.",
                "Cooperative: owned and democratically run by members who pool resources for their common benefit. Registered with the Cooperative Development Authority (CDA)."
              ]
            },
            {
              heading: "Planning",
              body: [
                "Planning answers: Where are we now? Where do we want to go? How do we get there? A vision describes what the organization wants to become; a mission states its purpose; goals and objectives are specific targets. Good objectives are SMART: specific, measurable, attainable, relevant and time-bound.",
                "Strategic plans are long-term and made by top managers. Tactical plans are made by middle managers for their departments. Operational plans are short-term and guide daily work at the first-line level. A contingency plan is a backup plan for when things go wrong.",
                "Steps in planning: set objectives, study the environment, list possible courses of action, evaluate them, choose the best, put it into action, and review the results."
              ]
            }
          ],
          examples: [
            {
              title: "SWOT analysis of a milk tea shop",
              problem: "A milk tea shop near a public high school in Iloilo has these facts: (1) its staff are friendly and fast; (2) it has only two tables; (3) a new senior high building will open nearby next year; (4) a large franchise is opening across the street. Classify each as strength, weakness, opportunity or threat.",
              steps: [
                "(1) Friendly, fast staff is inside the shop and helps it: a strength.",
                "(2) Too few tables is inside the shop and hurts it: a weakness.",
                "(3) More students nearby comes from outside and can help sales: an opportunity.",
                "(4) A new competitor comes from outside and can hurt sales: a threat.",
                "Possible action: use the fast service (strength) to offer take-out combos for the new students (opportunity), which also eases the problem of few tables (weakness)."
              ],
              answer: "(1) Strength, (2) Weakness, (3) Opportunity, (4) Threat."
            },
            {
              title: "Choosing a form of business",
              problem: "Three friends want to open a computer repair shop in Dagupan. They will each put in ₱50,000, share the work, and want a simple setup. One friend worries about losing her family's house if the shop fails. Which forms should they consider?",
              steps: [
                "A sole proprietorship does not fit, because there are three owners.",
                "A general partnership is simple and lets them combine ₱150,000 and their skills, but each partner has unlimited liability, which is exactly the friend's worry.",
                "A corporation gives limited liability: each can lose only the amount invested. It needs more paperwork and follows more rules.",
                "They must weigh simplicity (partnership) against protection of personal property (corporation)."
              ],
              answer: "A partnership is the simplest fit, but if protecting personal property matters most, a corporation with its limited liability is the better choice."
            }
          ],
          terms: [
            ["business environment", "all the internal and external forces that affect how a firm performs"],
            ["PEST analysis", "a study of political, economic, sociocultural and technological forces"],
            ["SWOT analysis", "a study of internal strengths and weaknesses and external opportunities and threats"],
            ["unlimited liability", "the owner's personal property may be used to pay the debts of the business"],
            ["limited liability", "owners can lose only the amount they invested in the business"],
            ["contingency plan", "a backup plan prepared in case the main plan fails"]
          ],
          points: [
            "Strengths and weaknesses are internal; opportunities and threats are external.",
            "PEST stands for political, economic, sociocultural and technological forces.",
            "Sole proprietors and general partners have unlimited liability; shareholders of a corporation have limited liability.",
            "Strategic, tactical and operational plans match top, middle and first-line management."
          ]
        },
        {
          title: "Organizing, Staffing, Leading and Controlling",
          summary: "After planning comes carrying out the plan. This lesson explains how managers build a structure, fill it with the right people, lead and motivate them, and check that results match the plan.",
          sections: [
            {
              heading: "Organizing",
              body: [
                "Organizing arranges work so that people know their jobs and how the jobs fit together. An organizational chart is a diagram of positions and reporting lines. The chain of command is the line of authority from the top to the bottom. Span of control is the number of people who report directly to one manager.",
                "Authority is the right to give orders and make decisions. Delegation means a manager passes authority for a task to a subordinate while remaining accountable for the result. In a centralized organization, top managers make most decisions; in a decentralized one, lower levels are given more power to decide."
              ],
              list: [
                "Functional structure: groups jobs by type of work, such as production, marketing and finance.",
                "Divisional structure: groups by product, area or customer, such as Luzon, Visayas and Mindanao divisions.",
                "Matrix structure: employees report to both a functional head and a project head.",
                "Simple structure: the owner decides almost everything; common in small businesses."
              ]
            },
            {
              heading: "Staffing",
              body: ["Staffing puts the right person in the right job. It follows a process."],
              list: [
                "Human resource planning: knowing how many and what kind of workers are needed.",
                "Recruitment: attracting applicants from inside or outside the organization.",
                "Selection: choosing the best applicant through forms, tests and interviews.",
                "Orientation and training: introducing the new employee to the job and building skills.",
                "Performance appraisal: evaluating how well the employee works.",
                "Compensation and benefits: wages or salaries, plus benefits required by law and by company policy.",
                "Employee relations and movement: promotion, transfer, and separation such as resignation or retirement."
              ]
            },
            {
              heading: "Leading and motivation",
              body: [
                "Leading is influencing people to work willingly toward goals. An autocratic leader decides alone. A democratic (participative) leader asks for the group's ideas before deciding. A laissez-faire (free-rein) leader lets the group decide for itself. No style is best for all cases; it depends on the people and the situation.",
                "Motivation is the inner drive to act. Abraham Maslow arranged human needs in a hierarchy: physiological, safety, social (belonging), esteem and self-actualization; people generally attend to lower needs first. Frederick Herzberg's two-factor theory says hygiene factors, such as pay and working conditions, prevent dissatisfaction, while motivators, such as recognition and achievement, create real satisfaction. Douglas McGregor described Theory X managers, who assume workers dislike work and must be closely watched, and Theory Y managers, who assume workers can enjoy work and direct themselves.",
                "Leaders also depend on communication: a clear message, a suitable channel, and feedback to confirm it was understood."
              ]
            },
            {
              heading: "Controlling",
              body: [
                "Controlling makes sure plans are followed. The control process has four steps: set standards, measure actual performance, compare performance with the standards, and take corrective action.",
                "Feedforward control acts before the work begins, such as inspecting ingredients on delivery. Concurrent control acts during the work, such as a supervisor watching the line. Feedback control acts after the work, such as reviewing monthly sales. A budget is a common control tool: managers compare actual spending with the budget, and the difference is called a variance."
              ]
            }
          ],
          examples: [
            {
              title: "The control process in a bakery",
              problem: "A bakery in Malolos budgets ₱40,000 a month for flour. In August it actually spent ₱46,000. Apply the four steps of control.",
              steps: [
                "Step 1, set the standard: the flour budget is ₱40,000 a month.",
                "Step 2, measure actual performance: flour spending in August was ₱46,000.",
                "Step 3, compare: 46,000 − 40,000 = ₱6,000 over budget, which is 6,000 ÷ 40,000 = 15% above the standard.",
                "Step 4, take corrective action: find the cause (a price increase? wastage? more bread baked?) and then act, for example by training bakers to measure exactly, changing supplier, or revising the budget if sales really grew."
              ],
              answer: "There is an unfavorable variance of ₱6,000 (15%); the manager must find the cause and correct it. Because it is done after the month ends, this is feedback control."
            },
            {
              title: "Matching motivation theory to a workplace problem",
              problem: "Workers in a garment shop in Taytay are paid on time and the workplace is safe, yet they seem bored and do only the minimum. Using Herzberg's and Maslow's ideas, what should the manager do?",
              steps: [
                "Pay and safe conditions are hygiene factors. They are already in place, so workers are not dissatisfied, but hygiene factors alone do not motivate.",
                "Herzberg says satisfaction comes from motivators: recognition, achievement, responsibility and growth.",
                "In Maslow's terms, the physiological and safety needs are met; the unmet needs are higher ones such as belonging and esteem.",
                "Actions: praise good work, give a “best sewer of the month” award, let skilled workers train others, and ask for their ideas."
              ],
              answer: "Add motivators such as recognition and responsibility; more of the same hygiene factors would not solve the boredom."
            }
          ],
          terms: [
            ["span of control", "the number of subordinates who report directly to one manager"],
            ["delegation", "passing authority for a task to a subordinate while staying accountable for it"],
            ["recruitment", "the process of attracting qualified applicants for a job"],
            ["motivation", "the inner drive that makes a person act toward a goal"],
            ["hygiene factors", "in Herzberg's theory, things like pay and working conditions that prevent dissatisfaction"],
            ["variance", "the difference between a planned (standard) amount and the actual amount"]
          ],
          points: [
            "Organizing builds the structure: who does what and who reports to whom.",
            "Staffing runs from human resource planning and recruitment to appraisal and compensation.",
            "Leadership styles include autocratic, democratic and laissez-faire; the best one depends on the situation.",
            "Control: set standards, measure, compare, correct."
          ]
        }
      ],
      questions: [
        ["A manager reaches the sales target but uses far more money and time than needed. How is this manager best described?", "Effective but not efficient", "Efficient but not effective", "Both effective and efficient", "Neither effective nor efficient", 0, "Reaching the goal is effectiveness; doing so with little waste is efficiency. This manager achieved the first but not the second."],
        ["Which management function involves comparing actual results with the plan and correcting problems?", "Controlling", "Organizing", "Staffing", "Planning", 0, "Controlling checks performance against standards and takes corrective action."],
        ["According to Katz, which skill is most needed by top-level managers?", "Conceptual skills", "Technical skills", "Clerical skills", "Manual skills", 0, "Top managers must see the organization as a whole and think ahead, which requires conceptual skills."],
        ["Who is known for scientific management, which seeks the one best way to do each task?", "Frederick W. Taylor", "Henri Fayol", "Max Weber", "Elton Mayo", 0, "Taylor studied tasks scientifically. Fayol wrote on administrative principles, Weber on bureaucracy and Mayo on human relations."],
        ["A rise in the price of fuel that makes deliveries more costly belongs to which part of PEST analysis?", "Economic", "Political", "Sociocultural", "Technological", 1, "Prices, inflation, interest rates and income are economic forces."],
        ["In a SWOT analysis of a bakery, “a new competitor opened on the same street” is classified as what?", "Threat", "Weakness", "Strength", "Opportunity", 1, "A competitor comes from outside the firm and may harm it, so it is an external threat, not an internal weakness."],
        ["Which form of business is a legal person separate from its owners, who have limited liability?", "Corporation", "Sole proprietorship", "General partnership", "Informal vending", 1, "A corporation is a separate legal person; its shareholders can lose only what they invested."],
        ["Which type of plan is long-term and made by top-level managers?", "Strategic plan", "Operational plan", "Tactical plan", "Daily work plan", 1, "Strategic plans set the long-term direction of the whole organization. Tactical and operational plans are made at middle and first-line levels."],
        ["What is the number of employees reporting directly to one manager called?", "Span of control", "Chain of command", "Unity of command", "Line of delegation", 2, "Span of control is how many subordinates one manager directly supervises."],
        ["A leader asks team members for their ideas before making the final decision. Which leadership style is this?", "Democratic", "Autocratic", "Laissez-faire", "Bureaucratic", 2, "A democratic or participative leader involves the group in decision-making."],
        ["In Herzberg's two-factor theory, which of the following is a motivator?", "Recognition for good work", "Salary paid on time", "Safe working conditions", "Company rules and policies", 2, "Motivators such as recognition and achievement create satisfaction. Salary, conditions and policies are hygiene factors."],
        ["A store checks the quality of vegetables upon delivery, before they are cooked or sold. What type of control is this?", "Feedforward control", "Feedback control", "Concurrent control", "Budgetary control", 2, "Feedforward control happens before the activity begins, to prevent problems rather than fix them later."]
      ]
    },
    12: {
      course: "Principles of Marketing",
      lessons: [
        {
          title: "Marketing Principles, Goals, Approaches and Customer Relationships",
          summary: "Marketing is much more than advertising and selling. This lesson explains what marketing really is, its goals, the different philosophies firms follow, and why keeping customers matters as much as getting them.",
          sections: [
            {
              heading: "What marketing is",
              body: [
                "Marketing is the process of understanding what people need and want, creating products and services that give them value, and building lasting relationships with them so that the business earns in return. Selling is only one part of it. Marketing begins before a product exists (finding out what people need) and continues after the sale (making sure they are satisfied).",
                "Several basic ideas are used throughout marketing."
              ],
              list: [
                "Needs: basic requirements such as food, clothing, shelter, safety and belonging.",
                "Wants: the form a need takes, shaped by culture and personality. A hungry person needs food but may want pandesal or a burger.",
                "Demands: wants backed by the ability and willingness to pay.",
                "Market offering: a product, service, information or experience offered to satisfy a need or want.",
                "Value and satisfaction: value is the benefits a customer gets compared with the cost paid; satisfaction is how the actual experience compares with what was expected.",
                "Exchange: getting something desired by giving something in return, usually money.",
                "Market: the set of actual and possible buyers of a product."
              ]
            },
            {
              heading: "Goals of marketing",
              body: [
                "Marketing aims to attract new customers by promising superior value, and to keep and grow current customers by delivering satisfaction. Its goals include understanding the market, building awareness of the product, increasing sales and market share, earning a profit, and building customer loyalty. Marketing should reach these goals honestly; misleading claims may win one sale but destroy trust."
              ]
            },
            {
              heading: "Marketing approaches (philosophies)",
              body: ["Firms differ in what they believe will bring success."],
              list: [
                "Production concept: customers favor products that are available and affordable, so focus on producing more at lower cost.",
                "Product concept: customers favor the best quality and features, so focus on improving the product. The danger is marketing myopia: loving the product and forgetting the customer's real need.",
                "Selling concept: customers will not buy enough unless pushed, so focus on aggressive selling and promotion.",
                "Marketing concept: find out what the target customers need and satisfy them better than competitors do. It starts with the customer, not the factory.",
                "Societal marketing concept: satisfy customers and earn a profit while also protecting the long-term well-being of society and the environment."
              ]
            },
            {
              heading: "Customer relationships and customer service",
              body: [
                "Relationship marketing means building long-term ties with customers instead of chasing one-time sales. Keeping a present customer usually costs less than winning a new one, and satisfied customers buy again and tell others. Customer lifetime value is the total a customer is expected to spend with a business over the whole relationship.",
                "Customer service is the help given before, during and after a purchase. Good service means being polite, giving correct information, acting on complaints quickly and keeping promises. A complaint handled well can turn an unhappy buyer into a loyal one."
              ]
            }
          ],
          examples: [
            {
              title: "Need, want or demand?",
              problem: "After P.E. class, Kyle is thirsty. He wishes he could buy a ₱90 imported sports drink, but he has only ₱25, so he buys a ₱20 bottle of water from the canteen. Identify the need, the want and the demand.",
              steps: [
                "The need is the basic requirement: Kyle is thirsty and must drink.",
                "The want is the specific form he desires: the imported sports drink.",
                "A demand needs buying power. Kyle cannot pay ₱90, so the sports drink is a want but not a demand for him.",
                "He can and does pay ₱20 for water, so bottled water is his demand."
              ],
              answer: "Need: to quench thirst. Want: the sports drink. Demand: the ₱20 bottled water he is able and willing to buy."
            },
            {
              title: "Identifying the marketing approach",
              problem: "Three eateries near a university in Baguio think differently. Eatery A says, “We cook the most rice meals at the lowest cost.” Eatery B says, “We send people out with flyers and push every passer-by to come in.” Eatery C surveys students, learns they want quick, budget meals with vegetables, and builds its menu around that. Which approach does each follow?",
              steps: [
                "Eatery A focuses on volume and low cost: the production concept.",
                "Eatery B focuses on pushing people to buy what it already has: the selling concept.",
                "Eatery C starts from what customers need and designs the offer around them: the marketing concept.",
                "If Eatery C also switched to reusable containers to cut waste, it would be moving toward the societal marketing concept."
              ],
              answer: "A: production concept; B: selling concept; C: marketing concept."
            }
          ],
          terms: [
            ["marketing", "creating value for customers and building relationships with them to earn value in return"],
            ["demand", "a want that is backed by the ability and willingness to pay"],
            ["customer value", "the benefits a customer receives compared with the cost of getting them"],
            ["marketing concept", "the philosophy of knowing customers' needs and satisfying them better than competitors"],
            ["relationship marketing", "building long-term, satisfying ties with customers"],
            ["customer lifetime value", "the total amount a customer is expected to spend with a business over time"]
          ],
          points: [
            "Marketing starts with customer needs and continues after the sale; it is not only selling.",
            "Needs are basic, wants are specific forms, and demands are wants backed by buying power.",
            "The five approaches are the production, product, selling, marketing and societal marketing concepts.",
            "Keeping customers satisfied builds loyalty, repeat sales and good word of mouth."
          ]
        },
        {
          title: "Market Research, Consumer Behavior and Segmentation-Targeting-Positioning",
          summary: "A business cannot please everybody. This lesson shows how marketers gather information, understand why people buy, divide the market into groups, choose whom to serve and decide how they want to be seen.",
          sections: [
            {
              heading: "Marketing research",
              body: [
                "Marketing research is the planned gathering and study of information to help make marketing decisions. It replaces guessing with evidence.",
                "Primary data are collected first-hand for the present purpose, through surveys, interviews, observation, focus group discussions or experiments. Secondary data already exist, having been collected by someone else, such as government statistics, published reports and the firm's own sales records. Secondary data are cheaper and faster to get, so researchers usually check them first."
              ],
              list: [
                "Step 1: Define the problem and the research objectives.",
                "Step 2: Plan how to collect the information (what data, from whom, how many respondents, what tool).",
                "Step 3: Collect the data.",
                "Step 4: Analyze the data.",
                "Step 5: Present the findings and make a decision.",
                "Good research is honest: respondents take part willingly, and their personal information is kept private."
              ]
            },
            {
              heading: "Consumer behavior",
              body: [
                "Consumer behavior is the study of how people choose, buy, use and dispose of products. Four groups of factors influence buyers: cultural (culture, subculture, social class), social (family, friends, reference groups, roles), personal (age, occupation, income, lifestyle) and psychological (motivation, perception, learning, beliefs and attitudes).",
                "For important purchases, buyers usually pass through five stages. For cheap, routine items, they may skip some stages."
              ],
              list: [
                "1. Need recognition: the buyer notices a problem or need.",
                "2. Information search: asking friends, reading reviews, visiting stores.",
                "3. Evaluation of alternatives: comparing brands on price, quality and features.",
                "4. Purchase decision: choosing what, where and when to buy.",
                "5. Post-purchase behavior: feeling satisfied or dissatisfied, which affects buying again and what the buyer tells others."
              ]
            },
            {
              heading: "Segmentation, targeting and positioning (STP)",
              body: [
                "Market segmentation divides a large market into smaller groups of buyers with similar needs or traits. Targeting is choosing which segment or segments to serve. Positioning is deciding the clear place the product should hold in the minds of the target customers compared with competitors, for example “the most affordable” or “the freshest”."
              ],
              list: [
                "Geographic segmentation: by location, such as region, city or province, urban or rural area, or climate.",
                "Demographic segmentation: by age, sex, income, education, occupation or family size.",
                "Psychographic segmentation: by lifestyle, values, interests and personality.",
                "Behavioral segmentation: by how people use the product, such as occasion, benefits sought, usage rate and loyalty.",
                "A useful segment is measurable, large enough to be profitable, reachable, and different from other segments."
              ]
            }
          ],
          examples: [
            {
              title: "Planning a small market research",
              problem: "Nina wants to sell packed healthy lunches to office workers in Ortigas but is not sure they will buy. Plan her research using the five steps.",
              steps: [
                "Step 1, define the problem: Will office workers nearby buy healthy packed lunches, and at what price?",
                "Step 2, plan: look first at secondary data (number of offices nearby, prices of existing food stalls), then plan a short survey of about 50 workers from different buildings (primary data).",
                "Step 3, collect: hand out the survey at lunchtime and observe what people currently buy.",
                "Step 4, analyze: count the answers. Suppose 32 of 50 say they would buy at ₱120 or less; 32 ÷ 50 = 64%.",
                "Step 5, decide: with most respondents interested at ₱120 or less, Nina can test-sell a small batch at about that price before investing more."
              ],
              answer: "Nina uses secondary data and a 50-person survey; a 64% positive response supports a small trial at about ₱120 per meal."
            },
            {
              title: "STP for a laundry shop",
              problem: "A new laundry shop in Los Baños, Laguna is near a university and several boarding houses. Apply segmentation, targeting and positioning.",
              steps: [
                "Segment: (a) college students in dorms (young, low budget, little time); (b) families in nearby subdivisions (bulky loads, beddings); (c) small inns and restaurants (linens, regular large volume).",
                "Bases used: demographic (age, income), geographic (near campus) and behavioral (how often and how much they wash).",
                "Target: choose college students, the largest group near the shop and easy to reach through campus posters and social media.",
                "Position: “Fast and budget-friendly: wash, dry and fold within the day,” which answers the students' main needs of low price and speed."
              ],
              answer: "Target market: college students near the campus; positioning: the fast, budget-friendly, same-day laundry shop."
            }
          ],
          terms: [
            ["marketing research", "the planned gathering and analysis of information to guide marketing decisions"],
            ["primary data", "information collected first-hand for the present purpose"],
            ["secondary data", "information that already exists, collected earlier by someone else"],
            ["consumer behavior", "how people choose, buy, use and dispose of products"],
            ["market segmentation", "dividing a market into groups of buyers with similar needs or characteristics"],
            ["positioning", "the place a product holds in customers' minds compared with competing products"]
          ],
          points: [
            "Research steps: define the problem, plan, collect, analyze, and present and decide.",
            "Primary data are new and first-hand; secondary data already exist.",
            "The buying process: need recognition, information search, evaluation, purchase, post-purchase behavior.",
            "STP: divide the market, choose the segment to serve, then fix a clear image in customers' minds."
          ]
        },
        {
          title: "The Marketing Mix (4Ps and 7Ps) and a Simple Marketing Plan",
          summary: "Once the target market is chosen, the marketer designs an offer for it. This lesson explains the marketing mix for goods and services and shows how the pieces come together in a simple marketing plan.",
          sections: [
            {
              heading: "Product and price",
              body: [
                "The marketing mix is the set of tools a firm combines to get the response it wants from its target market. The classic mix has four Ps: product, price, place and promotion.",
                "Product is anything offered to satisfy a need or want: goods, services or both. Product decisions include quality, features, design, brand name, packaging and labeling. Products pass through a life cycle: introduction (sales are low, promotion is heavy), growth (sales climb quickly), maturity (sales level off and competition is strong) and decline (sales fall).",
                "Price is the amount the customer pays. It is the only P that brings in revenue; the others are costs. Common pricing methods are cost-based pricing (cost plus a markup), value-based pricing (what customers believe the product is worth) and competition-based pricing (near rivals' prices). A new product may use penetration pricing, a low price to win customers fast, or price skimming, a high price at first that is lowered later."
              ]
            },
            {
              heading: "Place and promotion",
              body: [
                "Place (distribution) is how the product reaches the customer. In a direct channel the producer sells straight to the consumer, as when a farmer sells vegetables at a weekend market. In an indirect channel the product passes through intermediaries such as wholesalers and retailers. Place also covers location, delivery, inventory and online selling.",
                "Promotion is how the firm communicates with customers. The promotion mix combines several tools."
              ],
              list: [
                "Advertising: paid messages on TV, radio, print, billboards or online.",
                "Sales promotion: short-term incentives such as discounts, free samples and buy-one-take-one offers.",
                "Personal selling: face-to-face presentation by a salesperson.",
                "Public relations: building a good image through news, events and community projects.",
                "Direct and digital marketing: messages sent straight to customers through text, e-mail and social media."
              ]
            },
            {
              heading: "The 7Ps for services",
              body: ["Services, such as a haircut or a bus ride, cannot be touched or stored, and are produced and used at the same time. Three more Ps help in marketing them."],
              list: [
                "People: the staff who deliver the service; their skill and courtesy are part of what the customer buys.",
                "Process: the steps the customer goes through, such as ordering, waiting and paying; it should be smooth and fast.",
                "Physical evidence: the things customers can see and touch that signal quality, such as a clean shop, uniforms, signage and receipts."
              ]
            },
            {
              heading: "A simple marketing plan",
              body: ["A marketing plan is a written guide that states what the business wants to achieve in the market and how. A simple plan has these parts."],
              list: [
                "Executive summary: a short overview of the whole plan.",
                "Situation analysis: the market, the competitors and a SWOT analysis.",
                "Target market and positioning.",
                "Marketing objectives: SMART targets, such as “sell 200 cups a day within three months”.",
                "Marketing strategies: the marketing mix (4Ps or 7Ps).",
                "Action plan and budget: who will do what, when, and at what cost.",
                "Monitoring and control: how results will be measured and what to do if targets are missed."
              ]
            }
          ],
          examples: [
            {
              title: "The 4Ps of a banana chips business",
              problem: "A family in Davao makes banana chips and wants to sell them to tourists as pasalubong. Describe a suitable marketing mix.",
              steps: [
                "Product: crispy banana chips in sweet and salted flavors, in a resealable pouch with a label showing the brand, ingredients, net weight and expiry date.",
                "Price: cost per pack is ₱40; using cost-based pricing with a 50% markup on cost, markup = 0.50 × 40 = ₱20, so the price is ₱60, close to competing brands.",
                "Place: pasalubong centers near the airport and bus terminal (indirect channel), plus the family's own online page (direct channel).",
                "Promotion: free taste samples at the stalls (sales promotion), photos and customer reviews on social media (digital marketing).",
                "Check for fit: all four choices aim at the same target market, tourists looking for an affordable local gift."
              ],
              answer: "A labeled, resealable product at ₱60 per pack, sold in pasalubong centers and online, promoted with free samples and social media."
            },
            {
              title: "The extra 3Ps of a barbershop",
              problem: "A barbershop in Quezon City has good haircuts at fair prices but few repeat customers. Clients complain of long, unclear waiting and a messy waiting area. Which of the 7Ps need work, and how?",
              steps: [
                "The product (haircut) and price are fine, so look at the service Ps.",
                "Process: waiting is long and unclear. Use a numbered queue or let clients book a time by text message.",
                "Physical evidence: the messy waiting area signals poor quality. Clean it, arrange seats, and display a clear price list.",
                "People: train barbers to greet clients, tell them the expected waiting time and thank them after the service."
              ],
              answer: "Improve process (queueing or booking), physical evidence (clean, orderly shop) and people (courteous staff) to bring customers back."
            }
          ],
          terms: [
            ["marketing mix", "the set of controllable tools (the Ps) a firm blends to serve its target market"],
            ["product life cycle", "the stages a product passes through: introduction, growth, maturity and decline"],
            ["penetration pricing", "setting a low starting price to attract many buyers quickly"],
            ["distribution channel", "the path a product takes from the producer to the final consumer"],
            ["sales promotion", "short-term incentives that encourage people to buy now"],
            ["physical evidence", "the visible, touchable signs of a service's quality, such as the shop, uniforms and signage"]
          ],
          points: [
            "The 4Ps are product, price, place and promotion; price is the only one that brings in revenue.",
            "Services add three Ps: people, process and physical evidence.",
            "All parts of the mix must fit the same target market and positioning.",
            "A marketing plan covers the situation, target market, objectives, strategies, budget and control."
          ]
        }
      ],
      questions: [
        ["Which statement best describes marketing?", "Creating value for customers and building relationships with them", "Recording the daily sales and expenses of a business", "Pushing customers to buy whatever the business has made", "Producing as many goods as possible at the lowest cost", 0, "Marketing is about understanding needs, creating value and building relationships; selling and production are only parts of business activity."],
        ["Mara wants a new smartphone and has saved enough money and is ready to buy it. What is this an example of?", "A demand", "A need", "An exchange", "A market", 0, "A want backed by the ability and willingness to pay is a demand."],
        ["A company believes customers will not buy enough unless it uses aggressive sales talk and heavy promotion. Which concept does it follow?", "Selling concept", "Marketing concept", "Production concept", "Societal marketing concept", 0, "The selling concept focuses on pushing existing products through hard selling and promotion."],
        ["A firm satisfies its customers and earns a profit while also reducing plastic waste for the good of the community. Which concept is this?", "Societal marketing concept", "Product concept", "Selling concept", "Production concept", 0, "The societal marketing concept balances customer wants, company profit and society's long-term well-being."],
        ["A researcher interviews 40 shoppers at the palengke about their favorite brand of cooking oil. What kind of data is collected?", "Primary data", "Secondary data", "Published data", "Historical data", 1, "Data gathered first-hand for the present study, such as through interviews, are primary data."],
        ["What is the first stage of the consumer buying decision process?", "Need recognition", "Information search", "Purchase decision", "Evaluation of alternatives", 1, "The process begins when the buyer recognizes a need or problem."],
        ["A clothing brand groups its customers into teens, young professionals and seniors. Which basis of segmentation is it using?", "Demographic", "Geographic", "Behavioral", "Psychographic", 1, "Age is a demographic variable, along with sex, income, education and occupation."],
        ["A water refilling station wants people to think of it as “the cleanest and safest water in town”. Which step of STP is this?", "Positioning", "Segmentation", "Targeting", "Researching", 1, "Positioning is fixing a clear, distinct image of the product in the minds of target customers."],
        ["Which element of the marketing mix is the only one that directly brings in revenue?", "Price", "Product", "Place", "Promotion", 2, "Price produces revenue; product, place and promotion all involve costs."],
        ["A grocery offers “buy one, take one” on shampoo this weekend only. Which promotion tool is this?", "Sales promotion", "Public relations", "Personal selling", "Advertising", 2, "Short-term incentives to encourage immediate purchase, such as buy-one-take-one, are sales promotion."],
        ["In the 7Ps of services, a clean clinic, neat staff uniforms and clear signage are examples of what?", "Physical evidence", "Process", "Promotion", "Place", 2, "Physical evidence is what customers can see and touch that signals the quality of a service."],
        ["In which stage of the product life cycle do sales level off and competition become strong?", "Maturity", "Introduction", "Growth", "Decline", 2, "Sales climb quickly in growth, level off in maturity under strong competition, and fall in decline."]
      ]
    }
  }
});
