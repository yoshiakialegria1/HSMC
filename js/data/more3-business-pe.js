/* More lessons: FABM (Accounting), Organization and Management / Principles of Marketing,
   Applied Economics, Contemporary Philippine Arts from the Regions, Physical Education and Health. */

extendSubject("fabm", {
  11: {
    lessons: [
      {
        title: "Closing Entries, Reversing Entries and the Post-Closing Trial Balance",
        summary: "At the end of each period the books are closed so the next period starts fresh. This lesson shows how to close revenue, expense and drawing accounts through Income Summary, how to prepare the post-closing trial balance, and when reversing entries are used.",
        sections: [
          {
            heading: "Temporary and permanent accounts",
            body: [
              "Some accounts measure only one period. Revenue, expense and the owner's drawing account are called temporary (nominal) accounts. Their balances tell the story of this year only, so they must start next year at zero.",
              "Assets, liabilities and the owner's capital account are permanent (real) accounts. Their balances carry over from one period to the next. The cash in the drawer on December 31 is still there on January 1.",
              "Closing entries are journal entries made at the end of the period, after the financial statements are prepared, that bring every temporary account to zero and move the net result into capital."
            ]
          },
          {
            heading: "The four closing entries",
            body: ["Most service businesses use a temporary account called Income Summary. It exists only during closing and is itself closed in the third entry."],
            list: [
              "1. Close revenue: debit each revenue account for its balance and credit Income Summary.",
              "2. Close expenses: debit Income Summary for total expenses and credit each expense account.",
              "3. Close Income Summary: if there is a net income (credit balance), debit Income Summary and credit Capital. If there is a net loss (debit balance), debit Capital and credit Income Summary.",
              "4. Close drawing: debit Capital and credit Drawing. Drawing never passes through Income Summary because a withdrawal is not an expense."
            ]
          },
          {
            heading: "The post-closing trial balance and reversing entries",
            body: [
              "After the closing entries are posted, the post-closing trial balance lists the accounts that still have balances. Only permanent accounts appear, and total debits must equal total credits. The capital figure on it must match the ending capital on the statement of changes in equity.",
              "Reversing entries are an optional first step of the new period. They are made on the first day for some adjusting entries, usually accruals such as unpaid salaries. A reversing entry is the exact opposite of the adjusting entry. Example: if the December 31 adjustment was ‘debit Salaries Expense ₱3,000, credit Salaries Payable ₱3,000’, the January 1 reversing entry is ‘debit Salaries Payable ₱3,000, credit Salaries Expense ₱3,000’. When the full payroll is paid later, the bookkeeper simply debits Salaries Expense for the whole amount, and the expense for the new year comes out right."
            ]
          }
        ],
        examples: [
          {
            title: "Journalizing the closing entries",
            problem: "After adjustments on December 31, Liza's Tutoring Services shows: Tutoring Revenue ₱150,000; Rent Expense ₱36,000; Salaries Expense ₱48,000; Utilities Expense ₱12,000; Supplies Expense ₱4,000; Liza, Drawing ₱20,000; Liza, Capital (beginning) ₱200,000. Prepare the closing entries and find ending capital.",
            steps: [
              "Entry 1: debit Tutoring Revenue ₱150,000; credit Income Summary ₱150,000.",
              "Total expenses = 36,000 + 48,000 + 12,000 + 4,000 = ₱100,000.",
              "Entry 2: debit Income Summary ₱100,000; credit Rent Expense ₱36,000, Salaries Expense ₱48,000, Utilities Expense ₱12,000 and Supplies Expense ₱4,000.",
              "Income Summary now has a credit balance of 150,000 − 100,000 = ₱50,000, a net income.",
              "Entry 3: debit Income Summary ₱50,000; credit Liza, Capital ₱50,000.",
              "Entry 4: debit Liza, Capital ₱20,000; credit Liza, Drawing ₱20,000.",
              "Ending capital = 200,000 + 50,000 − 20,000 = ₱230,000."
            ],
            answer: "Four closing entries; all temporary accounts are now zero and Liza, Capital is ₱230,000."
          },
          {
            title: "Checking the post-closing trial balance",
            problem: "After closing, Liza's ledger shows: Cash ₱85,000; Accounts Receivable ₱25,000; Supplies ₱6,000; Equipment ₱150,000; Accumulated Depreciation ₱30,000; Accounts Payable ₱6,000; Liza, Capital ₱230,000. Does the post-closing trial balance balance?",
            steps: [
              "Debit-balance accounts (assets): 85,000 + 25,000 + 6,000 + 150,000 = ₱266,000.",
              "Credit-balance accounts: Accumulated Depreciation ₱30,000 (a contra-asset with a credit balance) + Accounts Payable ₱6,000 + Capital ₱230,000 = ₱266,000.",
              "Check that no revenue, expense or drawing account appears. None does."
            ],
            answer: "Yes. Debits ₱266,000 = credits ₱266,000, and only permanent accounts are listed."
          }
        ],
        terms: [
          ["temporary (nominal) account", "an account that measures one period only and is closed to zero at its end: revenue, expense and drawing"],
          ["permanent (real) account", "an account whose balance carries over to the next period: assets, liabilities and capital"],
          ["closing entries", "end-of-period entries that bring temporary accounts to zero and transfer the result to capital"],
          ["Income Summary", "a temporary account used only during closing to collect revenues and expenses"],
          ["post-closing trial balance", "a list of the permanent accounts and their balances after closing, used to prove the ledger still balances"],
          ["reversing entry", "an optional entry on the first day of a new period that is the exact opposite of an earlier adjusting entry"]
        ],
        points: [
          "Close in order: revenue, expenses, Income Summary, then drawing.",
          "Drawing is closed directly to Capital, never to Income Summary.",
          "A net loss is closed by debiting Capital and crediting Income Summary.",
          "The post-closing trial balance contains permanent accounts only.",
          "Reversing entries are optional and are made on the first day of the new period."
        ]
      },
      {
        title: "Source Documents, Books of Accounts and Special Journals",
        summary: "Every entry begins with a piece of paper or a digital record that proves a transaction happened. This lesson explains source documents, the books a business keeps, and how special journals and subsidiary ledgers save time when the same kind of transaction happens many times.",
        sections: [
          {
            heading: "Business transactions and source documents",
            body: [
              "A business transaction is an event that changes the financial position of the business and can be measured in pesos. Before a bookkeeper writes an entry, there must be a source document: the written or electronic proof of the transaction. It shows the date, the parties, the description and the amount.",
              "Source documents protect the business. If an owner or auditor asks ‘why was ₱8,000 paid?’, the document answers."
            ],
            list: [
              "Sales invoice or receipt: given to a customer for a sale of goods or services.",
              "Purchase order: the buyer's written request to a supplier for goods.",
              "Delivery receipt: signed when goods are received.",
              "Check voucher or cash voucher: approves and records a payment.",
              "Deposit slip: shows cash or checks deposited in the bank.",
              "Bank statement: the bank's monthly record of the account."
            ]
          },
          {
            heading: "Books of accounts",
            body: [
              "A journal is the book of original entry: transactions are recorded in it first, in order of date. A ledger is the book of final entry: it groups the amounts by account. The general journal can record any kind of transaction. The general ledger holds every account in the chart of accounts.",
              "In the Philippines, businesses register their books of accounts with the Bureau of Internal Revenue (BIR) and must keep them, with their source documents, for the period the law requires."
            ]
          },
          {
            heading: "Special journals and subsidiary ledgers",
            body: [
              "A busy store may make hundreds of credit sales a month. Writing each one in the general journal and posting each line is slow. Special journals group similar transactions, and only their column totals are posted to the general ledger at month-end.",
              "When many customers owe the business, one Accounts Receivable account cannot show who owes what. A subsidiary ledger keeps a separate page for each customer (or each supplier). The general ledger account, now called the control account, must equal the total of its subsidiary ledger."
            ],
            list: [
              "Sales journal: sales of merchandise on account.",
              "Purchases journal: purchases of merchandise on account.",
              "Cash receipts journal: every receipt of cash, including cash sales and collections from customers.",
              "Cash disbursements (payments) journal: every payment of cash.",
              "General journal: anything that fits none of the above, such as adjusting, closing and correcting entries, or a sales return."
            ]
          }
        ],
        examples: [
          {
            title: "Choosing the right journal",
            problem: "A hardware store using special journals has these transactions: (a) sold paint on account to Mang Tonyo; (b) paid the electric bill by check; (c) bought nails on account from a supplier; (d) collected ₱5,000 from a customer; (e) recorded depreciation at month-end. Which journal gets each?",
            steps: [
              "(a) A sale of merchandise on account goes to the sales journal.",
              "(b) Any payment of cash goes to the cash disbursements journal.",
              "(c) A purchase of merchandise on account goes to the purchases journal.",
              "(d) Any receipt of cash goes to the cash receipts journal.",
              "(e) Depreciation is an adjusting entry with no cash and no sale or purchase, so it goes to the general journal."
            ],
            answer: "(a) sales, (b) cash disbursements, (c) purchases, (d) cash receipts, (e) general journal."
          },
          {
            title: "Posting a sales journal and proving the subsidiary ledger",
            problem: "In June the sales journal shows credit sales to Customer A ₱8,500, Customer B ₱12,000, Customer A ₱4,300 and Customer C ₱6,200. No customer had a beginning balance. Show the month-end posting and prove the subsidiary ledger.",
            steps: [
              "Column total = 8,500 + 12,000 + 4,300 + 6,200 = ₱31,000.",
              "Post the total once: debit Accounts Receivable ₱31,000; credit Sales ₱31,000.",
              "Each line was posted daily to the customer's page: A = 8,500 + 4,300 = ₱12,800; B = ₱12,000; C = ₱6,200.",
              "Schedule of accounts receivable: 12,800 + 12,000 + 6,200 = ₱31,000.",
              "The schedule equals the control account balance of ₱31,000."
            ],
            answer: "One posting of ₱31,000 to each general ledger account; the subsidiary ledger total of ₱31,000 agrees with the control account."
          }
        ],
        terms: [
          ["source document", "written or electronic proof of a transaction, used as the basis of a journal entry"],
          ["book of original entry", "the journal, where transactions are first recorded by date"],
          ["special journal", "a journal for one kind of frequent transaction, such as credit sales or cash payments"],
          ["subsidiary ledger", "a group of accounts giving the details behind one general ledger account, such as one page per customer"],
          ["control account", "a general ledger account whose balance equals the total of its subsidiary ledger"]
        ],
        points: [
          "No source document, no entry.",
          "The journal is the book of original entry; the ledger is the book of final entry.",
          "Sales and purchases journals are for merchandise on account; all cash goes to the cash journals.",
          "Adjusting and closing entries always go to the general journal.",
          "A control account must equal the total of its subsidiary ledger."
        ]
      }
    ],
    questions: [
      ["Which group lists only temporary (nominal) accounts?", "Service Revenue, Rent Expense, Owner's Drawing", "Cash, Accounts Payable, Owner's Capital", "Supplies, Equipment, Rent Expense", "Owner's Capital, Service Revenue, Cash", 0, "Revenue, expense and drawing accounts measure one period and are closed to zero at its end."],
      ["Revenue is ₱90,000 and expenses are ₱110,000. What is the third closing entry?", "Debit Capital ₱20,000; credit Income Summary ₱20,000", "Debit Income Summary ₱20,000; credit Capital ₱20,000", "Debit Drawing ₱20,000; credit Income Summary ₱20,000", "Debit Income Summary ₱20,000; credit Drawing ₱20,000", 0, "Income Summary has a ₱20,000 debit balance (a net loss), so Capital is debited to reduce it and Income Summary is credited to close it."],
      ["Beginning capital is ₱150,000, net income is ₱40,000 and withdrawals are ₱15,000. What is the capital balance on the post-closing trial balance?", "₱175,000", "₱190,000", "₱165,000", "₱205,000", 0, "Ending capital = 150,000 + 40,000 − 15,000 = ₱175,000."],
      ["On December 31 a business accrued ₱3,000 of unpaid salaries. What reversing entry may be made on January 1?", "Debit Salaries Payable; credit Salaries Expense", "Debit Salaries Expense; credit Salaries Payable", "Debit Salaries Expense; credit Cash", "Debit Income Summary; credit Salaries Payable", 0, "A reversing entry is the exact opposite of the adjusting entry, which was debit Salaries Expense and credit Salaries Payable."],
      ["Which book is called the book of original entry?", "The journal", "The general ledger", "The subsidiary ledger", "The trial balance", 1, "Transactions are first recorded in the journal, by date, before being posted to the ledger."],
      ["A store using special journals sells goods to a customer on account. Where is the sale recorded?", "Sales journal", "Cash receipts journal", "Purchases journal", "General journal", 1, "The sales journal is used for sales of merchandise on account."],
      ["The Accounts Receivable control account shows ₱45,000. Customer pages show ₱18,000, ₱15,500 and ₱9,500. What should the bookkeeper conclude?", "There is a ₱2,000 error to find, because the pages total only ₱43,000", "The records agree, because both totals are ₱45,000", "The control account should be changed to ₱18,000", "The difference is normal and needs no checking", 1, "18,000 + 15,500 + 9,500 = ₱43,000, which is ₱2,000 less than the control account; the two must agree."],
      ["Which document approves and records a payment made by the business?", "Check voucher", "Purchase order", "Deposit slip", "Sales invoice", 1, "A check or cash voucher authorizes and documents a payment; a purchase order only requests goods."]
    ],
    spot: [
      ["The problem says ‘close the books’, mentions Income Summary, or asks for the post-closing trial balance", 0, "Use the four closing entries in order: revenue, expenses, Income Summary, drawing. Closing comes after the statements, unlike the adjusting entries of the earlier lesson."],
      ["An entry on January 1 that is the exact opposite of a December 31 adjustment", 0, "That is a reversing entry. Flip the debit and credit of the accrual adjustment."],
      ["The question asks which journal, voucher, invoice or ledger page to use, or mentions a control account or subsidiary ledger", 1, "Sort the transaction: sale or purchase of merchandise on account, cash in, cash out, or other (general journal). For subsidiary ledgers, add the pages and compare with the control account."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Business Taxes: Value-Added Tax and Percentage Tax",
        summary: "Besides income tax, a Philippine business pays a tax on its sales. This lesson explains who pays value-added tax (VAT) and who pays percentage tax, and how to compute output tax, input tax and the VAT payable.",
        sections: [
          {
            heading: "Income tax and business tax",
            body: [
              "Income tax is based on profit: what is left after expenses. Business taxes are based on sales or gross receipts, so they are due even in a month when the business earns no profit. The two main business taxes collected by the BIR are value-added tax and percentage tax.",
              "Under the TRAIN law (Republic Act 10963, effective 2018), a business must register for VAT if its gross sales or receipts are more than ₱3,000,000 in 12 months. A business at or below that amount is non-VAT and generally pays percentage tax instead. Rates and thresholds are set by law and can change, so always check the current BIR rules before computing a real tax."
            ]
          },
          {
            heading: "Value-added tax",
            body: [
              "VAT is a tax on the value added at each stage of selling. The rate is 12%. A VAT-registered seller adds 12% to its selling price; this is output tax, which it owes the government. When it buys goods and services from VAT-registered suppliers, it also pays 12%; this is input tax, which it may deduct.",
              "VAT payable = Output tax − Input tax. If input tax is bigger, the excess is carried over to the next period.",
              "Many prices are VAT-inclusive (the tax is already inside). To find the price without VAT, divide by 1.12. The VAT is the inclusive price minus that amount, or 12% of the VAT-exclusive price.",
              "In the books, output tax is a liability (Output VAT or VAT Payable) and input tax is an asset (Input VAT), not part of sales or cost. The final consumer carries the tax because it cannot deduct it."
            ]
          },
          {
            heading: "Percentage tax and the 8% option",
            body: [
              "A non-VAT business pays percentage tax on its gross sales or receipts, generally at 3%, filed quarterly. There is no input tax to deduct.",
              "TRAIN also lets a non-VAT self-employed individual or professional choose an 8% income tax on gross sales or receipts in excess of ₱250,000. This option takes the place of both the graduated income tax and the percentage tax."
            ]
          }
        ],
        examples: [
          {
            title: "Computing VAT payable",
            problem: "A VAT-registered hardware store in Cavite had sales of ₱500,000 (VAT not yet included) for the month and bought goods worth ₱320,000 (VAT not included) from VAT-registered suppliers. How much VAT does it pay?",
            steps: [
              "Output tax = 12% × 500,000 = ₱60,000.",
              "Input tax = 12% × 320,000 = ₱38,400.",
              "VAT payable = 60,000 − 38,400 = ₱21,600."
            ],
            answer: "The store pays ₱21,600 of VAT for the month."
          },
          {
            title: "Splitting a VAT-inclusive sale and computing percentage tax",
            problem: "(a) A VAT-registered shop sells a rice cooker for ₱1,120, VAT included. Split the price and journalize a cash sale of 50 units. (b) A non-VAT sari-sari store has quarterly gross sales of ₱450,000. Compute its percentage tax at 3%.",
            steps: [
              "(a) Price without VAT = 1,120 ÷ 1.12 = ₱1,000; VAT = 1,120 − 1,000 = ₱120.",
              "50 units: cash 50 × 1,120 = ₱56,000; sales 50 × 1,000 = ₱50,000; output VAT 50 × 120 = ₱6,000.",
              "Entry: debit Cash ₱56,000; credit Sales ₱50,000; credit Output VAT ₱6,000. Debits ₱56,000 = credits ₱56,000.",
              "(b) Percentage tax = 3% × 450,000 = ₱13,500."
            ],
            answer: "(a) ₱1,000 sale plus ₱120 VAT per unit; (b) percentage tax of ₱13,500 for the quarter."
          }
        ],
        terms: [
          ["value-added tax (VAT)", "a 12% tax on the sale of goods and services, collected at each stage of selling"],
          ["output tax", "the VAT a registered seller adds to its sales and owes the government"],
          ["input tax", "the VAT a registered buyer pays on its purchases, which it may deduct from output tax"],
          ["percentage tax", "a business tax on the gross sales or receipts of non-VAT businesses"],
          ["VAT-inclusive price", "a price that already contains the 12% VAT"],
          ["gross sales or receipts", "total sales before deducting any expense"]
        ],
        points: [
          "VAT payable = output tax − input tax.",
          "To remove VAT from an inclusive price, divide by 1.12, not by 0.88.",
          "Above ₱3,000,000 of sales in 12 months a business must register for VAT; below, it usually pays percentage tax.",
          "Output VAT is a liability and input VAT is an asset in the books.",
          "Tax rules change by law; check the current BIR rules for real computations."
        ]
      },
      {
        title: "Owner's Equity in Sole Proprietorships, Partnerships and Corporations",
        summary: "The owner's part of the accounting equation looks different in each form of business. This lesson shows the equity accounts of each form, how partners divide profit, and how a corporation records shares, retained earnings and dividends.",
        sections: [
          {
            heading: "Sole proprietorship",
            body: [
              "One owner means one capital account (for example, Ana, Capital) and one drawing account (Ana, Drawing). Investments and net income increase capital; withdrawals and net loss decrease it. Ending capital = Beginning capital + Investments + Net income − Withdrawals."
            ]
          },
          {
            heading: "Partnership",
            body: [
              "Each partner has a separate capital account and drawing account. How profit and loss are divided is written in the partnership agreement. Under the Civil Code of the Philippines, if the partners did not agree on a sharing rule, profits are divided according to what each partner contributed."
            ],
            list: [
              "Equally.",
              "In a fixed ratio, such as 3:2.",
              "In the ratio of capital balances.",
              "By salary allowances and interest on capital first, with the remainder in an agreed ratio. These ‘salaries’ and ‘interest’ are only a way of sharing profit, not expenses of the business."
            ]
          },
          {
            heading: "Corporation",
            body: [
              "A corporation is owned by shareholders (stockholders), so it has no personal capital accounts. Its equity has two main parts. Contributed capital is what shareholders paid in: share capital, recorded at the par value of the shares (ordinary or preference shares), and share premium, the amount received above par. Retained earnings are the accumulated profits kept in the business.",
              "Dividends are the share of profits a corporation distributes to its shareholders. When the board of directors declares a cash dividend, Retained Earnings decreases and a liability, Dividends Payable, is recorded until the dividend is paid.",
              "Ending retained earnings = Beginning retained earnings + Net income − Dividends declared."
            ]
          }
        ],
        examples: [
          {
            title: "Dividing partnership profit with salaries and interest",
            problem: "Ana and Ben run a catering partnership. Capital: Ana ₱300,000, Ben ₱200,000. Net income is ₱180,000. Agreement: salary allowances of ₱30,000 to Ana and ₱24,000 to Ben, 10% interest on capital, and the remainder shared equally. How much does each partner get?",
            steps: [
              "Salaries: Ana ₱30,000, Ben ₱24,000; total ₱54,000.",
              "Interest: Ana 10% × 300,000 = ₱30,000; Ben 10% × 200,000 = ₱20,000; total ₱50,000.",
              "Total allowances = 54,000 + 50,000 = ₱104,000. Remainder = 180,000 − 104,000 = ₱76,000.",
              "Remainder shared equally: ₱38,000 each.",
              "Ana = 30,000 + 30,000 + 38,000 = ₱98,000. Ben = 24,000 + 20,000 + 38,000 = ₱82,000.",
              "Check: 98,000 + 82,000 = ₱180,000."
            ],
            answer: "Ana receives ₱98,000 and Ben ₱82,000 of the net income."
          },
          {
            title: "Corporate equity",
            problem: "A new corporation issues 10,000 ordinary shares with a par value of ₱10 at ₱15 per share. During the year it earns net income of ₱120,000 and declares cash dividends of ₱40,000. Beginning retained earnings were ₱80,000. Record the issue and compute total equity.",
            steps: [
              "Cash received = 10,000 × 15 = ₱150,000. Share capital at par = 10,000 × 10 = ₱100,000. Share premium = 150,000 − 100,000 = ₱50,000.",
              "Entry: debit Cash ₱150,000; credit Ordinary Share Capital ₱100,000; credit Share Premium ₱50,000.",
              "Ending retained earnings = 80,000 + 120,000 − 40,000 = ₱160,000.",
              "Total equity = 100,000 + 50,000 + 160,000 = ₱310,000."
            ],
            answer: "Total shareholders' equity is ₱310,000: share capital ₱100,000, share premium ₱50,000, retained earnings ₱160,000."
          }
        ],
        terms: [
          ["partnership agreement", "the contract that sets each partner's contribution and how profits and losses are shared"],
          ["share capital", "the par value of the shares a corporation has issued"],
          ["share premium", "the amount received from issuing shares above their par value"],
          ["retained earnings", "accumulated profits of a corporation that have not been distributed as dividends"],
          ["dividend", "a distribution of a corporation's profit to its shareholders"],
          ["par value", "the fixed value per share stated in the articles of incorporation"]
        ],
        points: [
          "A sole proprietor has one capital account; each partner has his or her own.",
          "Partners share profit as agreed; with no agreement, according to their contributions.",
          "Salary and interest allowances in a partnership are ways of dividing profit, not expenses.",
          "Corporate equity = share capital + share premium + retained earnings.",
          "Dividends reduce retained earnings; they are not an expense."
        ]
      }
    ],
    questions: [
      ["A VAT-registered seller's output tax is ₱45,000 and its input tax is ₱28,000. How much VAT is payable?", "₱17,000", "₱73,000", "₱45,000", "₱28,000", 0, "VAT payable = output tax − input tax = 45,000 − 28,000 = ₱17,000."],
      ["A VAT-inclusive price is ₱2,240. How much of it is VAT?", "₱240", "₱268.80", "₱224", "₱2,000", 0, "Price without VAT = 2,240 ÷ 1.12 = ₱2,000, so VAT = 2,240 − 2,000 = ₱240."],
      ["A non-VAT bakery has quarterly gross sales of ₱300,000. At 3%, what is its percentage tax?", "₱9,000", "₱36,000", "₱3,000", "₱900", 0, "Percentage tax = 3% × 300,000 = ₱9,000."],
      ["Under TRAIN, above what amount of gross sales in 12 months must a business register for VAT?", "₱3,000,000", "₱250,000", "₱1,919,500", "₱10,000,000", 0, "TRAIN raised the VAT registration threshold to ₱3,000,000 of gross sales or receipts."],
      ["Partners Carlo and Dina have no agreement on how to share profits. Under the Civil Code, how are profits divided?", "According to what each partner contributed", "Always equally between the partners", "Entirely to the managing partner", "In the ratio of hours each partner worked", 1, "When there is no agreement, profits are shared in proportion to each partner's contribution."],
      ["A corporation issues 5,000 shares with ₱20 par value at ₱25 per share. How much is credited to Share Premium?", "₱25,000", "₱100,000", "₱125,000", "₱5,000", 1, "Premium = (25 − 20) × 5,000 = ₱25,000; ₱100,000 goes to share capital."],
      ["Beginning retained earnings are ₱60,000, net income is ₱90,000 and dividends declared are ₱30,000. What are ending retained earnings?", "₱120,000", "₱180,000", "₱150,000", "₱90,000", 1, "Ending retained earnings = 60,000 + 90,000 − 30,000 = ₱120,000."],
      ["In a partnership agreement, ‘salary allowances’ to partners are best described as:", "a way of dividing net income among partners", "an operating expense of the business", "a liability owed to the partners", "a deduction from the partners' capital before profit", 1, "Partner salaries are part of the profit-sharing formula; they are not expenses on the income statement."]
    ],
    spot: [
      ["The words VAT, output tax, input tax, VAT-inclusive, percentage tax or ‘divide by 1.12’", 0, "This is business tax, not income tax. Income tax (the earlier lesson) is on taxable income; VAT and percentage tax are on sales or receipts."],
      ["Partners' salaries, interest on capital and a remaining ratio, or dividing partnership profit", 1, "Give the salaries and interest first, subtract them from net income, then split the remainder by the agreed ratio. Check that the shares add up to net income."],
      ["Par value, share premium, retained earnings or dividends", 1, "This is corporate equity. Capital at par goes to share capital, any excess to share premium; dividends come out of retained earnings."]
    ]
  }
});

extendSubject("orgman", {
  11: {
    lessons: [
      {
        title: "Functional Areas of Management: Operations, Finance, Marketing, Human Resources and Information Systems",
        summary: "Every business, from a carinderia to a bank, has the same basic jobs to do: make the product, handle the money, sell, take care of people, and manage information. This lesson explains each functional area, how they depend on one another, and how operations managers measure productivity.",
        sections: [
          {
            heading: "What a functional area is",
            body: [
              "The five management functions (planning, organizing, staffing, leading and controlling) are done by managers at every level. A functional area is different: it is a part of the business grouped by the kind of work it does. A large company makes each area a department with its own manager. In a small sari-sari store, the owner does all of them alone.",
              "The areas are linked. Marketing's sales forecast tells operations how much to produce, operations tells finance how much money it needs for materials, and human resources hires the people each area needs."
            ]
          },
          {
            heading: "The five main areas",
            list: [
              "Operations (production) management: turns inputs such as materials, labor and machines into goods or services. It plans capacity, schedules work, controls inventory and checks quality.",
              "Financial management: plans, raises and uses money. It prepares budgets, watches cash flow and decides how to fund growth.",
              "Marketing management: finds out what customers want and gets the product to them through product, price, place and promotion.",
              "Human resource management: recruits, selects, trains, pays, evaluates and keeps employees, and makes sure labor laws are followed.",
              "Management information systems (MIS): collects, stores and reports data, such as point-of-sale records and inventory files, so managers can decide with facts."
            ]
          },
          {
            heading: "Operations in focus: quality and productivity",
            body: [
              "Quality control checks products against standards, for example weighing every tenth bag of pandesal mix. Total quality management (TQM) goes further: everyone in the firm works to prevent mistakes and to keep improving.",
              "Productivity measures how well inputs become outputs. Productivity = Output ÷ Input. Labor productivity uses labor-hours as the input. A rise in productivity means more output from the same resources, which lowers cost per unit.",
              "Inventory management keeps enough stock to meet demand without tying up too much cash or letting goods spoil."
            ]
          }
        ],
        examples: [
          {
            title: "Measuring labor productivity",
            problem: "A bakery in Tarlac produces 2,400 pandesal a day with 4 bakers working 8 hours each. After buying a bigger oven, the same 4 bakers working 8 hours produce 2,880 pandesal. Find the labor productivity before and after, and the percent change.",
            steps: [
              "Labor-hours = 4 × 8 = 32 labor-hours in both cases.",
              "Before: 2,400 ÷ 32 = 75 pandesal per labor-hour.",
              "After: 2,880 ÷ 32 = 90 pandesal per labor-hour.",
              "Percent change = (90 − 75) ÷ 75 × 100 = 20%."
            ],
            answer: "Productivity rose from 75 to 90 pandesal per labor-hour, an increase of 20%."
          },
          {
            title: "Matching problems to functional areas",
            problem: "A milk tea chain has these problems: (a) branches run out of pearls on weekends; (b) a new branch cannot pay suppliers on time; (c) many crew members resign after a month; (d) the owner does not know which flavor sells best. Which area should handle each?",
            steps: [
              "(a) Running out of a material is an inventory issue, so operations management.",
              "(b) Paying bills on time depends on cash flow, so financial management.",
              "(c) Keeping employees involves pay, training and work conditions, so human resource management.",
              "(d) Knowing what sells needs sales data from the point-of-sale system, so MIS, whose report then helps marketing."
            ],
            answer: "(a) operations, (b) finance, (c) human resources, (d) information systems working with marketing."
          }
        ],
        terms: [
          ["functional area", "a part of a business grouped by the kind of work it does, such as finance or marketing"],
          ["operations management", "managing the process that turns inputs into goods or services"],
          ["productivity", "output divided by input; a measure of how efficiently resources are used"],
          ["quality control", "checking products or services against set standards"],
          ["total quality management (TQM)", "a company-wide effort to prevent defects and keep improving"],
          ["management information system (MIS)", "a system that collects and reports data to help managers decide"]
        ],
        points: [
          "Management functions describe what managers do; functional areas describe what departments do.",
          "The areas depend on each other, starting with marketing's forecast.",
          "Productivity = Output ÷ Input; higher productivity lowers cost per unit.",
          "In a small business, one owner handles every functional area."
        ]
      },
      {
        title: "Business Ethics, Social Responsibility and Entrepreneurship",
        summary: "A business must earn a profit, but how it earns it matters. This lesson explains business ethics, the four levels of corporate social responsibility, and the role of entrepreneurs and micro, small and medium enterprises (MSMEs) in the Philippine economy.",
        sections: [
          {
            heading: "Business ethics",
            body: [
              "Ethics is the study of right and wrong conduct. Business ethics applies it to decisions at work, such as honest pricing, fair treatment of workers, truthful advertising and keeping promises to suppliers. Something can be legal and still be unethical, such as exaggerating a product's benefits in a way that misleads without breaking a specific rule.",
              "A code of ethics is a written set of rules that tells employees what the company expects. Managers set the example; workers follow what they see more than what they read."
            ],
            list: [
              "Steps for an ethical decision: 1) state the problem and the facts; 2) list the people affected (stakeholders); 3) list the options; 4) test each option: Is it legal? Is it fair to everyone affected? Would I be comfortable if it appeared in the news? 5) choose and act, then review the result."
            ]
          },
          {
            heading: "Corporate social responsibility",
            body: [
              "Corporate social responsibility (CSR) is a business's duty to act for the good of society, not only its owners. Management scholar Archie Carroll described four levels, often drawn as a pyramid."
            ],
            list: [
              "Economic: be profitable, the base that keeps jobs and the business alive.",
              "Legal: obey the law, such as paying the minimum wage and taxes.",
              "Ethical: do what is right and fair even when no law requires it.",
              "Philanthropic: give back to the community, such as scholarships or a coastal clean-up."
            ]
          },
          {
            heading: "Entrepreneurship and MSMEs",
            body: [
              "An entrepreneur is a person who spots an opportunity, organizes resources and takes the risk of starting a business. Entrepreneurs create jobs, introduce new products and spread economic activity to towns outside big cities.",
              "Under the Magna Carta for MSMEs (Republic Act 9501), enterprises are classified by total assets, not counting the land: micro, up to ₱3,000,000; small, ₱3,000,001 to ₱15,000,000; medium, ₱15,000,001 to ₱100,000,000. Most Philippine businesses are micro enterprises, like sari-sari stores, carinderias and tricycle repair shops.",
              "A social enterprise is a business whose main purpose is to solve a social or environmental problem, using profit to keep that mission going."
            ]
          }
        ],
        examples: [
          {
            title: "An ethical dilemma at a meat shop",
            problem: "A meat shop in a palengke has pork that is two days past its best-quality date but still looks fine. An employee suggests mixing it with fresh pork and selling it at the full price. What should the owner do?",
            steps: [
              "Facts: the meat may be unsafe or of lower quality; customers cannot tell.",
              "Stakeholders: customers (health and money), the owner (reputation), employees.",
              "Options: sell it mixed; sell it separately at a lower price with clear disclosure, if still safe; dispose of it.",
              "Test: mixing it is deceptive and could harm health. It would fail the ‘in the news’ test and could break food safety and consumer protection rules.",
              "Choose: do not mix it. If it is unsafe, dispose of it. Then fix the cause, such as ordering smaller amounts."
            ],
            answer: "Refuse to mix the meat; honesty and customer safety come first, and better inventory planning prevents a repeat."
          },
          {
            title: "Classifying enterprises and CSR levels",
            problem: "(a) A furniture maker in Pampanga has total assets of ₱9,500,000, including land worth ₱2,000,000. What is its MSME class? (b) It pays all its taxes and also donates school chairs to a public school. Which CSR levels do these show?",
            steps: [
              "(a) Remove the land: 9,500,000 − 2,000,000 = ₱7,500,000.",
              "₱7,500,000 is between ₱3,000,001 and ₱15,000,000, so it is a small enterprise.",
              "(b) Paying taxes is required by law: the legal level.",
              "Donating chairs is voluntary giving: the philanthropic level."
            ],
            answer: "(a) Small enterprise; (b) legal responsibility (taxes) and philanthropic responsibility (donation)."
          }
        ],
        terms: [
          ["business ethics", "applying standards of right and wrong to business decisions"],
          ["code of ethics", "a written statement of the conduct a company expects from its people"],
          ["corporate social responsibility (CSR)", "a business's duty to act for the good of society"],
          ["entrepreneur", "a person who starts and runs a business and takes its risks"],
          ["MSME", "micro, small and medium enterprise, classified in the Philippines by total assets excluding land"],
          ["social enterprise", "a business whose main purpose is solving a social or environmental problem"]
        ],
        points: [
          "Legal is not always the same as ethical.",
          "Carroll's CSR levels: economic, legal, ethical, philanthropic.",
          "MSMEs are classified by total assets, excluding land: micro up to ₱3 million, small up to ₱15 million, medium up to ₱100 million.",
          "Entrepreneurs create jobs and new products by taking risks."
        ]
      }
    ],
    questions: [
      ["Which functional area plans capacity, schedules production and checks quality?", "Operations management", "Financial management", "Human resource management", "Marketing management", 0, "Operations turns inputs into outputs, so it handles capacity, scheduling, inventory and quality."],
      ["A shop makes 600 bags of chips with 3 workers working 5 hours each. What is its labor productivity?", "40 bags per labor-hour", "120 bags per labor-hour", "200 bags per labor-hour", "15 bags per labor-hour", 0, "Labor-hours = 3 × 5 = 15; productivity = 600 ÷ 15 = 40 bags per labor-hour."],
      ["Recruiting, training and evaluating employees belong to which functional area?", "Human resource management", "Operations management", "Management information systems", "Financial management", 0, "Human resource management handles the employee from hiring to separation."],
      ["How does total quality management differ from simple quality control?", "Everyone in the firm works to prevent defects and keep improving", "Only inspectors check finished goods at the end", "It focuses only on lowering the price of products", "It removes the need for any standards", 0, "Quality control checks against standards; TQM involves all employees in prevention and continuous improvement."],
      ["Which level of Carroll's CSR pyramid is the base?", "Economic responsibility", "Legal responsibility", "Ethical responsibility", "Philanthropic responsibility", 1, "A business must first be profitable to survive; the other levels rest on it."],
      ["A company pays fair wages above the legal minimum because it believes it is right. Which CSR level is this?", "Ethical", "Legal", "Economic", "Philanthropic", 1, "Going beyond what the law requires because it is fair is ethical responsibility."],
      ["A bakery has total assets of ₱2,800,000 excluding land. Under RA 9501 it is a:", "micro enterprise", "small enterprise", "medium enterprise", "large enterprise", 1, "Micro enterprises have total assets, excluding land, of up to ₱3,000,000."],
      ["Which test is part of the ethical decision steps in the lesson?", "Would I be comfortable if the decision appeared in the news?", "Will this give the highest profit this week?", "Can I keep the decision secret from customers?", "Did a competitor do the same thing?", 1, "The steps test each option for legality, fairness to stakeholders and how it would look if made public."]
    ],
    spot: [
      ["The question names a department or job (production, budgets, hiring, sales data) or asks for output per labor-hour", 0, "Think functional areas, not the five management functions. Ask what kind of work it is; for productivity, divide output by input."],
      ["Words like ethics, code of conduct, CSR, philanthropy, entrepreneur, MSME or social enterprise", 1, "Use Carroll's four levels for CSR questions and the asset ranges (excluding land) for MSME classes."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Product Decisions: Product Levels, Branding, Packaging and the Product Life Cycle",
        summary: "A product is more than the thing in the pack. This lesson explains the three levels of a product, the kinds of consumer products, how branding, packaging and labeling add value, and how marketing changes as a product moves through its life cycle.",
        sections: [
          {
            heading: "Three levels of a product",
            body: ["Marketers think of a product in layers, from what the buyer really needs to the extras that make one offer stand out."],
            list: [
              "Core benefit: the basic need the buyer wants met. A buyer of a cellphone load really wants to stay in touch.",
              "Actual product: the features, design, quality, brand name and packaging that deliver the benefit.",
              "Augmented product: added services and benefits, such as a warranty, free delivery, installation or after-sales support."
            ]
          },
          {
            heading: "Kinds of consumer products",
            list: [
              "Convenience products: bought often with little effort, such as bread, shampoo sachets and softdrinks. Sold everywhere at low prices.",
              "Shopping products: compared on price, quality and style before buying, such as shoes and appliances.",
              "Specialty products: unique items buyers make a special effort to get, such as a famous brand of hand-made guitars from Cebu.",
              "Unsought products: things buyers do not think of buying until a need arises or someone sells them, such as life insurance or memorial plans."
            ]
          },
          {
            heading: "Branding, packaging and labeling",
            body: [
              "A brand is a name, term, sign, symbol or design that identifies a seller's product. A strong brand builds trust and lets a firm charge a fair premium. Good brand names are short, easy to say and remember, and suggest a benefit.",
              "Packaging protects the product, makes it easy to use and carry, and attracts attention on a crowded shelf. Labeling gives information: product name, net content, ingredients, manufacturer, expiry date and directions. Philippine law (the Consumer Act, Republic Act 7394) requires correct labeling so that buyers are not misled."
            ]
          },
          {
            heading: "The product life cycle (PLC)",
            list: [
              "Introduction: sales are low and costs high; the goal is awareness, through launch promotions and free samples.",
              "Growth: sales rise quickly and competitors enter; add features and expand distribution.",
              "Maturity: sales level off and competition is strongest; defend market share with lower prices, new flavors or sizes and loyalty programs.",
              "Decline: sales fall as tastes change or a better product appears; cut costs, harvest the remaining profit, or drop or reposition the product."
            ]
          }
        ],
        examples: [
          {
            title: "Identifying the product levels of a rice cooker",
            problem: "An appliance store sells a rice cooker with a non-stick pot, a keep-warm feature, a well-known brand, a two-year warranty and free delivery within the city. Identify the three levels.",
            steps: [
              "Core benefit: what the buyer really needs, which is cooked rice with little effort.",
              "Actual product: the non-stick pot, keep-warm feature and brand.",
              "Augmented product: the two-year warranty and free delivery."
            ],
            answer: "Core: easy, well-cooked rice. Actual: features and brand. Augmented: warranty and delivery."
          },
          {
            title: "Reading the life-cycle stage",
            problem: "A local brand of flavored peanuts was launched five years ago. Sales grew fast for three years, but in the last two years they have stayed about the same while many similar brands have appeared. Which PLC stage is it in, and what should the firm do?",
            steps: [
              "Fast growth in the past shows it has passed the growth stage.",
              "Flat sales with many competitors is the sign of maturity.",
              "Maturity strategies: defend share with new flavors or a smaller sachet size, promotions to keep loyal buyers, and cost control."
            ],
            answer: "Maturity; the firm should modify the product (new flavors or sizes) and work to keep loyal customers."
          }
        ],
        terms: [
          ["core benefit", "the basic need a buyer wants a product to satisfy"],
          ["augmented product", "extra services and benefits added to the actual product, such as a warranty"],
          ["convenience product", "a low-priced item bought often and with little effort"],
          ["brand", "a name, sign, symbol or design that identifies a seller's product"],
          ["labeling", "the printed information on a package, such as contents, net weight and expiry date"],
          ["product life cycle", "the stages of a product's sales over time: introduction, growth, maturity, decline"]
        ],
        points: [
          "A product has three levels: core benefit, actual product, augmented product.",
          "Convenience, shopping, specialty and unsought products need different marketing.",
          "Packaging protects and promotes; labeling informs and must be truthful.",
          "Maturity is usually the longest and most competitive stage of the PLC."
        ]
      },
      {
        title: "Promotion and Selling: Integrated Marketing Communications and the Selling Process",
        summary: "Customers cannot buy a product they have never heard of. This lesson explains the promotion tools, how to combine them into one clear message, the steps of personal selling, and how to check with numbers whether a sales promotion pays.",
        sections: [
          {
            heading: "The promotion mix",
            body: [
              "Promotion is the P of the marketing mix that communicates with customers. Integrated marketing communications (IMC) means using the promotion tools together so they send one consistent message.",
              "Many marketers use the AIDA model: a good promotion gets Attention, holds Interest, creates Desire and leads to Action (buying)."
            ],
            list: [
              "Advertising: paid, non-personal messages in media such as TV, radio, posters and social media ads.",
              "Sales promotion: short-term incentives such as discounts, buy-one-take-one, free samples and raffles.",
              "Public relations: building goodwill through news stories, events and community projects.",
              "Personal selling: face-to-face (or live online) presentation by a salesperson.",
              "Direct and digital marketing: messages sent straight to chosen customers, such as text blasts, e-mail and posts to followers."
            ]
          },
          {
            heading: "The personal selling process",
            list: [
              "1. Prospecting: find likely buyers.",
              "2. Pre-approach: learn about the prospect's needs before meeting.",
              "3. Approach: greet, make a good first impression and open the conversation.",
              "4. Presentation: show how the product's features give benefits the buyer cares about.",
              "5. Handling objections: listen, then answer worries about price, quality or need honestly.",
              "6. Closing: ask for the order.",
              "7. Follow-up: check satisfaction after the sale and build a long relationship."
            ]
          },
          {
            heading: "Honest promotion",
            body: [
              "The Consumer Act of the Philippines (RA 7394) protects buyers against deceptive, unfair and unconscionable sales acts. Claims in ads and sales talks must be true and provable. A promo must be honored as announced. Truthful promotion builds the repeat buyers every business needs."
            ]
          }
        ],
        examples: [
          {
            title: "A sales pitch using the selling steps",
            problem: "A student entrepreneur sells reusable bamboo straws at school. Outline her pitch to a canteen owner who says, ‘Plastic straws are cheaper.’",
            steps: [
              "Pre-approach: she learns the canteen uses about 300 plastic straws a day and the school is promoting less plastic.",
              "Approach: she greets the owner and thanks her for her time.",
              "Presentation: a bamboo straw can be washed and reused many times, it fits the school's anti-plastic campaign, and it can be sold to students at a small profit.",
              "Handling the objection: she agrees plastic is cheaper per piece, then shows that reusable straws cut repeat buying and improve the canteen's image.",
              "Closing: she offers a trial order of 50 straws; follow-up: she returns after a week to ask how they sold."
            ],
            answer: "A pitch that follows the steps: know the buyer, link features to benefits, answer the price objection honestly, ask for a small trial order, then follow up."
          },
          {
            title: "Does a discount promo pay?",
            problem: "A siomai stall sells 200 packs a day at ₱50; each pack costs ₱30 to make. A 10% discount is expected to raise sales to 260 packs a day. Compare daily gross profit. How many packs must it sell at the discounted price to match the old profit?",
            steps: [
              "Old profit per pack = 50 − 30 = ₱20. Old daily profit = 200 × 20 = ₱4,000.",
              "New price = 50 − 10% × 50 = ₱45. New profit per pack = 45 − 30 = ₱15.",
              "New daily profit = 260 × 15 = ₱3,900, which is ₱100 less.",
              "Packs needed to match ₱4,000: 4,000 ÷ 15 = 266.7, so at least 267 packs."
            ],
            answer: "At 260 packs the promo earns ₱3,900, less than ₱4,000; it must sell at least 267 packs a day to do as well."
          }
        ],
        terms: [
          ["promotion mix", "the combination of advertising, sales promotion, public relations, personal selling and direct marketing a firm uses"],
          ["integrated marketing communications (IMC)", "coordinating all promotion tools so they deliver one consistent message"],
          ["AIDA", "attention, interest, desire, action: the steps a promotion leads a buyer through"],
          ["sales promotion", "a short-term incentive, such as a discount or free sample, to encourage buying now"],
          ["prospecting", "the selling step of finding likely buyers"],
          ["objection", "a buyer's reason or worry for not buying yet"]
        ],
        points: [
          "Use the promotion tools together with one consistent message.",
          "AIDA: attention, interest, desire, action.",
          "Selling steps: prospecting, pre-approach, approach, presentation, objections, closing, follow-up.",
          "A discount raises sales but lowers profit per unit; compute before running a promo.",
          "Promotional claims must be truthful under the Consumer Act."
        ]
      }
    ],
    questions: [
      ["A warranty and free installation belong to which level of a product?", "Augmented product", "Core benefit", "Actual product", "Specialty product", 0, "Added services and benefits beyond the product itself make up the augmented product."],
      ["Shampoo in sachets, bought often and with little effort, is an example of a:", "convenience product", "shopping product", "specialty product", "unsought product", 0, "Convenience products are low-priced items bought frequently with little comparison."],
      ["Sales of a product have leveled off and competition is strongest. Which stage of the product life cycle is it in?", "Maturity", "Introduction", "Growth", "Decline", 0, "Flat sales with many competitors are the mark of the maturity stage."],
      ["Which product information does labeling, rather than branding, provide?", "Net content, ingredients and expiry date", "A memorable name that identifies the seller", "A symbol that builds customer trust", "A slogan used in TV commercials", 0, "Labeling informs buyers about contents and use; branding identifies the seller."],
      ["A food brand sponsors a barangay clean-up and gets featured in the local news. Which promotion tool is this?", "Public relations", "Advertising", "Sales promotion", "Personal selling", 1, "Building goodwill through events and news coverage is public relations."],
      ["In the selling process, what comes right after the presentation?", "Handling objections", "Prospecting", "Pre-approach", "Follow-up", 1, "After presenting, the salesperson answers the buyer's worries before closing."],
      ["A stall sells 100 items a day at ₱40 each; each costs ₱25. During a promo the price is ₱35 and sales rise to 140. What is the new daily gross profit?", "₱1,400", "₱1,500", "₱4,900", "₱2,100", 1, "New profit per item = 35 − 25 = ₱10; 140 × 10 = ₱1,400, less than the old 100 × 15 = ₱1,500."],
      ["What does the ‘A’ at the end of AIDA stand for?", "Action", "Attention", "Advertising", "Approach", 1, "AIDA is attention, interest, desire and action, the step where the buyer purchases."]
    ],
    spot: [
      ["Words like core benefit, warranty, brand name, packaging, label, or introduction, growth, maturity and decline", 0, "This is the product P in depth. Find the product level or the life-cycle stage; the earlier marketing mix lesson only gives the overview."],
      ["Advertising, public relations, sales pitch, objection, closing, AIDA, or ‘does the promo pay?’", 1, "Name the promotion tool or the selling step. For a promo, compare total profit (units × profit per unit) before and after."]
    ]
  }
});

extendSubject("appecon", {
  11: {
    lessons: [
      {
        title: "Inflation, Prices of Basic Commodities and the Consumer Price Index",
        summary: "When the price of rice, fuel and fare goes up, every household feels it. This lesson explains how the Consumer Price Index measures prices, how to compute the inflation rate, the purchasing power of the peso and real income, and what causes inflation.",
        sections: [
          {
            heading: "Measuring prices with the CPI",
            body: [
              "Inflation is a continuing rise in the general level of prices of goods and services. One item getting more expensive is not inflation; inflation is when prices in general go up over time.",
              "The Philippine Statistics Authority (PSA) measures prices with the Consumer Price Index (CPI). It tracks the cost of a fixed ‘market basket’ of goods and services that households usually buy: food, rent, fuel, transportation, school fees and more. The cost is compared with a base year, whose CPI is set at 100. The PSA moves the base year forward every few years (from 2012 to 2018, with 2023 planned next), so check which one a report uses: “2018 = 100” means that 2018 is the base year.",
              "CPI = (Cost of the basket in the current year ÷ Cost of the same basket in the base year) × 100."
            ]
          },
          {
            heading: "Inflation rate, purchasing power and real income",
            list: [
              "Inflation rate = (CPI this year − CPI last year) ÷ CPI last year × 100.",
              "Purchasing power of the peso = 100 ÷ CPI. It shows what one peso today can buy compared with one peso in the base year.",
              "Real income = Nominal (money) income ÷ CPI × 100. It shows income in base-year pesos, so it tells whether a person can really buy more.",
              "If a worker's wage rises 3% while prices rise 5%, the real wage falls."
            ]
          },
          {
            heading: "Causes, effects and responses",
            body: [
              "Demand-pull inflation happens when total spending grows faster than the goods available: too much money chasing too few goods. Cost-push inflation happens when production costs rise, such as higher oil prices, wages or a poor harvest after a typhoon, and sellers pass the cost on to buyers.",
              "Inflation hurts people on fixed incomes, such as pensioners and minimum-wage earners whose pay has not been adjusted, and savers whose interest is lower than inflation. Borrowers with fixed interest may gain because they repay with pesos that buy less.",
              "The Bangko Sentral ng Pilipinas (BSP) fights high inflation mainly by raising its policy interest rate, which makes borrowing costlier and slows spending. The government may also import more supply, such as rice, and under the Price Act (Republic Act 7581) it can freeze prices of basic necessities in areas declared under a state of calamity. The Department of Trade and Industry issues suggested retail prices (SRP) for many basic goods."
            ]
          }
        ],
        examples: [
          {
            title: "Computing the CPI from a market basket",
            problem: "A simple basket has 10 kg of rice, 30 eggs and 2 liters of cooking oil. Base-year prices: rice ₱44/kg, eggs ₱6 each, oil ₱90/L. Current prices: rice ₱50/kg, eggs ₱7 each, oil ₱105/L. Compute the CPI.",
            steps: [
              "Base-year cost = 10 × 44 + 30 × 6 + 2 × 90 = 440 + 180 + 180 = ₱800.",
              "Current cost = 10 × 50 + 30 × 7 + 2 × 105 = 500 + 210 + 210 = ₱920.",
              "CPI = 920 ÷ 800 × 100 = 115.",
              "Meaning: the same basket costs 15% more than in the base year."
            ],
            answer: "CPI = 115."
          },
          {
            title: "Inflation rate, purchasing power and real wage",
            problem: "Using CPI = 115 this year and CPI = 110 last year, find the inflation rate and the purchasing power of the peso. A worker earns ₱690 a day this year; what is the real daily wage in base-year pesos?",
            steps: [
              "Inflation rate = (115 − 110) ÷ 110 × 100 = 5 ÷ 110 × 100 ≈ 4.5%.",
              "Purchasing power = 100 ÷ 115 ≈ 0.87, so one peso today buys what about ₱0.87 bought in the base year.",
              "Real wage = 690 ÷ 115 × 100 = ₱600."
            ],
            answer: "Inflation ≈ 4.5%; purchasing power ≈ ₱0.87; real wage = ₱600 in base-year pesos."
          }
        ],
        terms: [
          ["inflation", "a continuing rise in the general price level"],
          ["Consumer Price Index (CPI)", "an index of the cost of a fixed basket of consumer goods compared with a base year"],
          ["base year", "the reference year whose CPI is set at 100"],
          ["purchasing power of the peso", "how much a peso can buy compared with the base year; 100 ÷ CPI"],
          ["real income", "income adjusted for prices, showing what it can actually buy"],
          ["cost-push inflation", "inflation caused by rising production costs passed on to buyers"]
        ],
        points: [
          "CPI = current basket cost ÷ base-year basket cost × 100.",
          "Inflation rate compares this year's CPI with last year's, not with 100.",
          "Purchasing power = 100 ÷ CPI; real income = nominal income ÷ CPI × 100.",
          "Demand-pull: too much spending; cost-push: higher costs.",
          "The BSP raises interest rates to slow inflation."
        ]
      },
      {
        title: "Labor Market Issues: Wages, Minimum Wage, Unemployment and OFW Migration",
        summary: "Work is bought and sold in a market too. This lesson applies supply and demand to labor, explains how minimum wages are set in the Philippines and what they do, how unemployment is measured, and how labor migration and OFW remittances affect families and the economy.",
        sections: [
          {
            heading: "Demand and supply of labor",
            body: [
              "In the labor market, firms are the buyers (they demand labor) and workers are the sellers (they supply labor). The price of labor is the wage. Firms hire fewer workers when wages are high, so labor demand slopes down. More people want to work when wages are high, so labor supply slopes up. Where they meet is the equilibrium wage.",
              "Demand for workers rises when the product they make sells well; supply of workers rises when more people finish school or move into an area."
            ]
          },
          {
            heading: "Minimum wage",
            body: [
              "A minimum wage is the lowest daily pay the law allows employers to give. It is a price floor on labor. Under the Wage Rationalization Act (Republic Act 6727, 1989), Regional Tripartite Wages and Productivity Boards (RTWPBs) set minimum wages for each region, because living costs differ between, for example, Metro Manila and a rural province. ‘Tripartite’ means the boards include representatives of government, employers and workers. The National Wages and Productivity Commission (NWPC) reviews their wage orders.",
              "A minimum wage above the equilibrium wage raises pay for workers who keep their jobs, but at that wage firms may want fewer workers than are willing to work. The difference is a surplus of labor, which shows up as unemployment. Economists debate how large this effect is; boards weigh workers' needs against employers' capacity to pay."
            ]
          },
          {
            heading: "Measuring unemployment",
            list: [
              "Labor force: people 15 years old and over who are employed or unemployed (looking for work and available).",
              "Not in the labor force: people who are not working and not looking, such as full-time students, retirees and homemakers.",
              "Unemployment rate = Unemployed ÷ Labor force × 100.",
              "Labor force participation rate = Labor force ÷ Population 15 and over × 100.",
              "Underemployment: people who have work but want more hours or a better job. The PSA measures all of these in its Labor Force Survey."
            ]
          },
          {
            heading: "Labor migration and remittances",
            body: [
              "Push factors (low pay, few jobs at home) and pull factors (higher wages abroad) lead many Filipinos to work overseas. Their remittances, money sent home, pay for food, schooling, houses and small businesses, and they add a large supply of dollars that supports the peso. The costs include families living apart and the loss of skilled workers such as nurses (brain drain)."
            ]
          }
        ],
        examples: [
          {
            title: "Computing labor force figures",
            problem: "A municipality has 8,000 residents aged 15 and over. Of these, 4,600 are employed, 400 are jobless but looking for work, and 3,000 are students, retirees or homemakers not looking for work. Find the labor force, the unemployment rate and the participation rate.",
            steps: [
              "Labor force = employed + unemployed = 4,600 + 400 = 5,000.",
              "Unemployment rate = 400 ÷ 5,000 × 100 = 8%.",
              "Participation rate = 5,000 ÷ 8,000 × 100 = 62.5%.",
              "The 3,000 are not counted as unemployed because they are not looking for work."
            ],
            answer: "Labor force 5,000; unemployment rate 8%; participation rate 62.5%."
          },
          {
            title: "A minimum wage above equilibrium",
            problem: "In a town's labor market: at ₱500 a day firms want 1,200 workers and 1,000 people offer to work; at ₱550, firms want 1,100 and 1,100 offer; at ₱600, firms want 1,000 and 1,200 offer. What is the equilibrium wage, and what happens if a minimum wage of ₱600 is set?",
            steps: [
              "Equilibrium is where quantity demanded equals quantity supplied: ₱550, with 1,100 workers.",
              "At ₱600, firms want 1,000 workers but 1,200 offer to work.",
              "Surplus of labor = 1,200 − 1,000 = 200 people.",
              "The 1,000 who are hired earn more than before, but 100 fewer people are employed than at equilibrium (1,100 − 1,000)."
            ],
            answer: "Equilibrium wage ₱550; at ₱600 there is a labor surplus of 200 and employment falls from 1,100 to 1,000."
          }
        ],
        terms: [
          ["labor force", "people 15 and over who are employed or are unemployed but looking for work"],
          ["unemployment rate", "the percentage of the labor force without work and looking for it"],
          ["minimum wage", "the lowest wage employers may legally pay; a price floor on labor"],
          ["RTWPB", "Regional Tripartite Wages and Productivity Board, which sets regional minimum wages"],
          ["underemployment", "having work but wanting more hours or a job that uses one's skills"],
          ["remittance", "money sent home by a worker employed in another place or country"]
        ],
        points: [
          "Wages are the price of labor, set by labor demand and supply.",
          "A minimum wage above equilibrium can cause a surplus of labor.",
          "In the Philippines, regional boards set minimum wages under RA 6727.",
          "Unemployment rate = unemployed ÷ labor force × 100; students not seeking work are outside the labor force.",
          "Remittances support families and the peso, but migration has social costs."
        ]
      }
    ],
    questions: [
      ["A basket costs ₱1,200 in the base year and ₱1,380 now. What is the CPI?", "115", "118", "87", "180", 0, "CPI = 1,380 ÷ 1,200 × 100 = 115."],
      ["Last year's CPI was 120 and this year's is 126. What is the inflation rate?", "5%", "6%", "26%", "4.8%", 0, "Inflation rate = (126 − 120) ÷ 120 × 100 = 6 ÷ 120 × 100 = 5%."],
      ["If the CPI is 125, what is the purchasing power of the peso?", "₱0.80", "₱1.25", "₱0.75", "₱1.80", 0, "Purchasing power = 100 ÷ 125 = 0.80."],
      ["Fuel prices rise sharply, and bakeries and jeepney operators raise their prices. What kind of inflation is this?", "Cost-push inflation", "Demand-pull inflation", "Deflation", "Hyperinflation", 0, "Rising production costs passed on to buyers cause cost-push inflation."],
      ["Who sets the minimum wage for each region in the Philippines?", "The Regional Tripartite Wages and Productivity Boards", "The Bangko Sentral ng Pilipinas", "The Philippine Statistics Authority", "Each city mayor", 1, "Under RA 6727, regional tripartite boards issue wage orders for their regions."],
      ["A town has 300 unemployed people and a labor force of 6,000. What is its unemployment rate?", "5%", "2%", "20%", "0.5%", 1, "Unemployment rate = 300 ÷ 6,000 × 100 = 5%."],
      ["A full-time college student who is not looking for a job is counted as:", "not in the labor force", "unemployed", "underemployed", "employed", 1, "People who are not working and not seeking work are outside the labor force."],
      ["When a minimum wage is set above the equilibrium wage, the model predicts:", "more people offering to work than firms want to hire", "a shortage of workers", "no change in employment", "lower pay for all workers", 1, "A price floor above equilibrium creates a surplus: quantity of labor supplied exceeds quantity demanded."]
    ],
    spot: [
      ["CPI, market basket, base year, inflation rate, purchasing power of the peso or real wage", 0, "Use the index formulas. Inflation compares this year's CPI with last year's; purchasing power is 100 ÷ CPI. The earlier supply-demand lesson covers price of one good only."],
      ["Wage boards, minimum wage, labor force, unemployment rate, OFWs or remittances", 1, "Treat labor as a market. For rates, first find the labor force (employed + unemployed); a minimum wage is a price floor, like the price controls lesson but for workers."]
    ]
  },
  12: {
    lessons: [
      {
        title: "Spotting Business Opportunities and Doing a Simple Feasibility Study",
        summary: "A good business starts with a real need and a careful check of whether it can work. This lesson shows where business ideas come from, the parts of a feasibility study, and how to estimate market demand, monthly profit, payback period and return on investment.",
        sections: [
          {
            heading: "Where opportunities come from",
            body: [
              "A business opportunity is an unmet need that people are willing to pay for. Ideas come from everyday problems (no laundry shop near a boarding house area), changes and trends (more people ordering food online), local resources (abundant coconuts or abaca), and gaps left by existing businesses (a store that is always out of stock).",
              "Screen ideas before spending money: Is there enough demand? Can I make or get the product? Can I compete on price or quality? Is it legal and safe? Does it fit my skills and capital?"
            ]
          },
          {
            heading: "Parts of a feasibility study",
            list: [
              "Market study: who the customers are, how many, how much they buy, and who the competitors are.",
              "Technical study: location, equipment, materials, process and permits needed (such as the barangay clearance and mayor's permit).",
              "Management study: who will run the business, the form of ownership and the staff needed.",
              "Financial study: start-up cost, projected sales, costs, profit, payback and return.",
              "Socioeconomic study: effects on the community, such as jobs created and environmental impact."
            ]
          },
          {
            heading: "Key financial measures",
            body: [
              "Monthly profit = Sales − Variable costs − Fixed costs. Variable costs change with the number of units sold (cups, ingredients); fixed costs stay the same each month (rent, salaries).",
              "Payback period = Initial investment ÷ Profit (net cash inflow) per period. It tells how long it takes to earn back the money put in. Shorter is safer.",
              "Return on investment (ROI) = Annual net profit ÷ Initial investment × 100. It lets you compare the project with other uses of the money, such as a bank deposit.",
              "These are estimates. A careful study also tests a worse case, such as 20% fewer sales, to see if the business still survives."
            ]
          }
        ],
        examples: [
          {
            title: "Payback and ROI of a milk tea kiosk",
            problem: "A kiosk near a school in Iloilo needs an initial investment of ₱120,000. It expects to sell 30 cups a day for 26 days a month at ₱70 a cup. Ingredients and cups cost ₱30 per cup. Fixed costs (rent, one helper, electricity) are ₱24,000 a month. Find the monthly profit, payback period and annual ROI.",
            steps: [
              "Cups per month = 30 × 26 = 780.",
              "Sales = 780 × 70 = ₱54,600. Variable costs = 780 × 30 = ₱23,400.",
              "Monthly profit = 54,600 − 23,400 − 24,000 = ₱7,200.",
              "Payback = 120,000 ÷ 7,200 ≈ 16.7 months.",
              "Annual profit = 7,200 × 12 = ₱86,400. ROI = 86,400 ÷ 120,000 × 100 = 72%."
            ],
            answer: "Profit ₱7,200 a month; payback about 16.7 months; ROI 72% a year, if the sales estimate holds."
          },
          {
            title: "Checking the sales estimate with a market study",
            problem: "The barangay around the school has 1,500 households. A survey finds 40% would buy milk tea from the kiosk, about 2 times a month per household. Is the target of 780 cups a month realistic? What if sales are 20% lower than planned?",
            steps: [
              "Interested households = 1,500 × 40% = 600.",
              "Potential cups = 600 × 2 = 1,200 a month.",
              "Target share = 780 ÷ 1,200 × 100 = 65% of all potential buying, which is high if there are competitors.",
              "If sales are 20% lower: 780 × 0.8 = 624 cups. Profit = 624 × (70 − 30) − 24,000 = 24,960 − 24,000 = ₱960 a month.",
              "Profit almost disappears, so the plan is risky."
            ],
            answer: "The target needs 65% of the market; with 20% lower sales profit drops to ₱960 a month, so the owner should lower costs or find more customers before investing."
          }
        ],
        terms: [
          ["business opportunity", "an unmet need that customers are willing to pay for"],
          ["feasibility study", "an analysis of whether a business idea can succeed, covering market, technical, management, financial and social aspects"],
          ["variable cost", "a cost that changes with the number of units produced or sold"],
          ["fixed cost", "a cost that stays the same each period regardless of sales"],
          ["payback period", "the time needed to earn back the initial investment"],
          ["return on investment (ROI)", "annual net profit as a percent of the amount invested"]
        ],
        points: [
          "Good opportunities start from real needs, trends and local resources.",
          "A feasibility study covers market, technical, management, financial and socioeconomic aspects.",
          "Payback = investment ÷ profit per period; ROI = annual profit ÷ investment × 100.",
          "Always test a worse case before investing."
        ]
      },
      {
        title: "Marginal Analysis: Marginal Cost, Marginal Revenue and the Best Output",
        summary: "Good business decisions look at the extra benefit and the extra cost of doing a little more. This lesson explains marginal cost and marginal revenue, the rule for the most profitable output, why sunk costs should be ignored, and how to decide on a special order.",
        sections: [
          {
            heading: "Thinking at the margin",
            body: [
              "‘Marginal’ means additional. Marginal cost (MC) is the extra cost of producing one more unit (or one more batch). Marginal revenue (MR) is the extra revenue from selling it. MC = change in total cost ÷ change in quantity. MR = change in total revenue ÷ change in quantity.",
              "For a small seller in a competitive market, such as a kakanin vendor among many, the price is the same for every unit, so MR equals the price."
            ]
          },
          {
            heading: "The profit-maximizing rule",
            body: [
              "Keep producing as long as the next unit adds more to revenue than to cost (MR > MC), because each such unit raises profit. Stop when the next unit would cost more than it brings in (MC > MR). Profit is highest where MR = MC, or at the last unit before MC rises above MR.",
              "Marginal cost usually falls at first as workers and equipment are used more fully, then rises as the shop becomes crowded and equipment is pushed past its best capacity. This is the law of diminishing marginal returns."
            ]
          },
          {
            heading: "Sunk costs and special orders",
            body: [
              "A sunk cost is money already spent that cannot be recovered, such as a non-refundable stall deposit. It should not affect a decision about the future, because it stays spent whatever you choose.",
              "Marginal thinking also helps with a special order: a one-time order at a lower price. If the business has unused capacity and fixed costs are already covered, accept the order when the extra revenue is greater than the extra cost, as long as it does not hurt regular sales or prices."
            ]
          }
        ],
        examples: [
          {
            title: "Finding the best output",
            problem: "A bibingka maker sells at ₱20 each (MR = ₱20). Total cost per day: 0 pieces ₱500; 50 pieces ₱1,100; 100 pieces ₱1,600; 150 pieces ₱2,200; 200 pieces ₱3,000; 250 pieces ₱4,100. How many should she make each day?",
            steps: [
              "MC per piece for each batch of 50: (1,100 − 500) ÷ 50 = ₱12; (1,600 − 1,100) ÷ 50 = ₱10; (2,200 − 1,600) ÷ 50 = ₱12; (3,000 − 2,200) ÷ 50 = ₱16; (4,100 − 3,000) ÷ 50 = ₱22.",
              "MR = ₱20 is higher than MC up to 200 pieces; the batch from 200 to 250 has MC ₱22, more than ₱20.",
              "Check with profit: at 200, revenue 200 × 20 = ₱4,000 − cost ₱3,000 = ₱1,000. At 250, revenue ₱5,000 − cost ₱4,100 = ₱900. At 150, ₱3,000 − ₱2,200 = ₱800.",
              "The highest profit, ₱1,000, is at 200 pieces."
            ],
            answer: "Make 200 pieces a day; the next 50 would cost ₱22 each but bring only ₱20 each."
          },
          {
            title: "Deciding on a special order",
            problem: "A printing shop charges ₱5 per page; ink and paper cost ₱2 per page. Its monthly fixed costs of ₱10,000 are already covered by regular customers, and it has spare capacity. A school offers to print 2,000 pages at ₱3 per page. The owner also paid ₱1,500 last month for a printer repair. Should the shop accept?",
            steps: [
              "Extra revenue = 2,000 × 3 = ₱6,000.",
              "Extra cost = 2,000 × 2 = ₱4,000. Fixed costs do not change, so they are not counted.",
              "Extra profit = 6,000 − 4,000 = ₱2,000.",
              "The ₱1,500 repair is a sunk cost and does not affect the decision."
            ],
            answer: "Accept: the order adds ₱2,000 of profit, provided regular customers will not demand the same lower price."
          }
        ],
        terms: [
          ["marginal cost (MC)", "the extra cost of producing one more unit"],
          ["marginal revenue (MR)", "the extra revenue from selling one more unit"],
          ["profit-maximizing output", "the quantity at which MR = MC, or the last unit for which MR is at least MC"],
          ["diminishing marginal returns", "the point where adding more of one input to fixed resources gives smaller and smaller extra output, so MC rises"],
          ["sunk cost", "a cost already spent that cannot be recovered and should not affect future decisions"],
          ["special order", "a one-time order, often at a lower price, judged by its extra revenue and extra cost"]
        ],
        points: [
          "Produce more while MR > MC; stop before MC > MR.",
          "In a competitive market, MR equals the price.",
          "Ignore sunk costs when deciding.",
          "Accept a special order if extra revenue exceeds extra cost and regular sales are not hurt."
        ]
      }
    ],
    questions: [
      ["A business needs ₱90,000 to start and earns ₱6,000 profit a month. What is its payback period?", "15 months", "6 months", "54 months", "1.5 months", 0, "Payback = 90,000 ÷ 6,000 = 15 months."],
      ["A ₱200,000 investment earns an annual net profit of ₱50,000. What is the ROI?", "25%", "40%", "4%", "250%", 0, "ROI = 50,000 ÷ 200,000 × 100 = 25%."],
      ["Which part of a feasibility study checks equipment, location, process and permits?", "Technical study", "Market study", "Financial study", "Management study", 0, "The technical study looks at how the product will be made or delivered."],
      ["A stall sells 500 units a month at ₱40 each. Variable cost is ₱15 per unit and fixed costs are ₱8,000 a month. What is the monthly profit?", "₱4,500", "₱12,500", "₱12,000", "₱20,000", 0, "Profit = 500 × (40 − 15) − 8,000 = 12,500 − 8,000 = ₱4,500."],
      ["Total cost rises from ₱2,000 to ₱2,600 when output rises from 100 to 150 units. What is the marginal cost per unit?", "₱12", "₱17.33", "₱6", "₱600", 1, "MC = (2,600 − 2,000) ÷ (150 − 100) = 600 ÷ 50 = ₱12."],
      ["A small seller in a competitive market sells every piece at ₱15. When should she stop producing more?", "When the next unit's marginal cost would be more than ₱15", "When total cost reaches ₱15", "When marginal cost first starts to fall", "When she has sold her first ₱15", 1, "MR equals the ₱15 price; producing a unit whose MC is above ₱15 lowers profit."],
      ["An owner already paid a non-refundable ₱3,000 deposit for a bazaar stall. In deciding whether to join the bazaar, the deposit should be:", "ignored, because it is a sunk cost", "added to the cost of joining", "subtracted from expected sales", "used as the selling price", 1, "Money already spent and unrecoverable is a sunk cost and does not change with the decision."],
      ["A bakery with spare capacity gets a special order for 300 cakes at ₱180 each. Each cake's extra cost is ₱140, and fixed costs are already covered. What is the extra profit?", "₱12,000", "₱54,000", "₱42,000", "₱6,000", 1, "Extra profit = 300 × (180 − 140) = 300 × 40 = ₱12,000."]
    ],
    spot: [
      ["A new business idea with start-up capital, survey results, payback period or ROI", 0, "This is a feasibility study. Compute monthly profit first (sales − variable − fixed costs), then payback = investment ÷ profit and ROI = annual profit ÷ investment × 100."],
      ["Marginal cost, marginal revenue, ‘how many to produce’, sunk cost or a one-time special order", 1, "Compare the extra revenue with the extra cost. The break-even lesson finds where profit is zero; this lesson finds where profit is largest."]
    ]
  }
});

extendSubject("cpar", {
  12: {
    lessons: [
      {
        title: "Theater, Dance and Film: Contemporary Performing Arts from the Regions",
        summary: "Contemporary art is not only paintings and songs; it is also performed on stages, streets and screens. This lesson introduces contemporary Philippine theater, dance and film, some National Artists in these fields, and how to watch a performance with understanding.",
        sections: [
          {
            heading: "Contemporary theater",
            body: [
              "Theater is a live art: actors perform a story for an audience in a shared space. Contemporary Philippine theater uses many forms: realistic plays, musicals, street theater during festivals and rallies, and plays in regional languages such as Cebuano, Hiligaynon and Ilocano. Many plays tell local stories and social issues, and some mix traditional forms like the sarswela or the komedya with modern staging, projections and sound.",
              "The Philippine Educational Theater Association (PETA), founded in 1967 by Cecile Guidote-Alvarez, trains young artists and stages original Filipino plays. Tanghalang Pilipino is the resident drama company of the Cultural Center of the Philippines (CCP). University and community theater groups across the regions keep local theater alive."
            ]
          },
          {
            heading: "Dance: from folk research to contemporary choreography",
            body: [
              "Philippine dance today stands on two foundations. Folk dance research recorded the dances of the regions so they would not be lost; contemporary dance creates new works that may borrow movements from those traditions.",
              "Choreography is the art of designing a dance: its steps, patterns, formations and timing."
            ],
            list: [
              "Francisca Reyes-Aquino, National Artist for Dance (1973): researched and documented folk dances from many provinces.",
              "Leonor Orosa-Goquingco, National Artist for Dance (1976): a pioneer of Philippine theater dance and ballet based on Filipino themes.",
              "Ramon Obusan, National Artist for Dance (2006): founded a folkloric dance group that researched and staged dances of many ethnic communities.",
              "Alice Reyes, National Artist for Dance (2014): founded the company that became Ballet Philippines and helped shape Philippine contemporary dance."
            ]
          },
          {
            heading: "Film and regional cinema",
            body: [
              "Film tells stories with moving images and sound. Independent (indie) films are made outside big studios, often with small budgets and personal or local stories. Film festivals such as Cinemalaya have helped indie filmmakers show their works, and more films are now made in regional languages by filmmakers from Visayas and Mindanao.",
              "National Artists for Film include Lino Brocka (1997) and Ishmael Bernal (2001), known for realistic films about ordinary Filipinos, and Kidlat Tahimik (2018), a Baguio-based pioneer of Philippine independent film."
            ]
          },
          {
            heading: "Watching a performance with understanding",
            list: [
              "Before: read about the work, the artists and the region or issue it comes from.",
              "During: notice the elements. Theater: story, characters, acting, set, costume, lighting and sound. Dance: movement, space, formations, timing and music. Film: story, camera shots, editing, sound and acting.",
              "After: ask what the work says about life today and how it uses local traditions in a new way.",
              "Be a respectful audience: arrive on time, silence your phone, and do not record when it is not allowed."
            ]
          }
        ],
        examples: [
          {
            title: "Analyzing a contemporary dance piece",
            problem: "A school group from Leyte performs a dance in which bamboo poles are clapped as in the Tinikling, but the dancers wear plain modern clothes, move to electronic music, and tell the story of a family rebuilding after a typhoon. Why is this contemporary, and what tradition does it draw on?",
            steps: [
              "Identify the tradition: the bamboo clapping comes from the Tinikling, a folk dance associated with Leyte.",
              "Identify what is new: modern costumes, electronic music and a present-day story.",
              "Connect to meaning: the old form is used to talk about a current experience of the community.",
              "Conclude: it is contemporary because it is made now and speaks to today's life while borrowing from a regional tradition."
            ],
            answer: "It is a contemporary work that reinterprets a regional folk tradition to tell a present-day story."
          },
          {
            title: "Planning a short regional theater piece",
            problem: "Your group must stage a 10-minute play based on a story from your province. What steps should you follow?",
            steps: [
              "Choose and research the story: ask elders, read local sources, and respect its meaning.",
              "Write a short script with clear characters, a problem and an ending; use the local language where it fits.",
              "Assign roles: director, actors, set and costume, lights and sound, stage manager.",
              "Plan simple design using local materials, such as banig or bamboo for the set.",
              "Rehearse, then perform and gather audience feedback."
            ],
            answer: "Research the story respectfully, write a script, assign roles, design with local materials, rehearse and perform."
          }
        ],
        terms: [
          ["theater", "a live art in which performers act out a story for an audience"],
          ["choreography", "the design of the steps, patterns and timing of a dance"],
          ["contemporary dance", "new dance works that explore present-day ideas and may borrow from traditional movement"],
          ["independent (indie) film", "a film made outside major studios, often with a small budget"],
          ["regional cinema", "films made in and about regions, often in regional languages"]
        ],
        points: [
          "PETA, founded in 1967 by Cecile Guidote-Alvarez, develops original Filipino theater.",
          "National Artists for Dance include Francisca Reyes-Aquino, Leonor Orosa-Goquingco, Ramon Obusan and Alice Reyes.",
          "Contemporary works often reinterpret regional traditions to speak about today.",
          "Watch performances by noticing their elements and asking what they mean now."
        ]
      },
      {
        title: "Art Criticism and Mounting an Exhibit: The Feldman Method, Curating and Promotion",
        summary: "Making art is half of the work; the other half is sharing it. This lesson teaches the four steps of art criticism using the Feldman method, then the steps of curating, labeling, budgeting and promoting a small class exhibit.",
        sections: [
          {
            heading: "Art criticism with the Feldman method",
            body: [
              "Art criticism is the careful study and judgment of an artwork. It is not simply saying ‘I like it’. Art educator Edmund Burke Feldman proposed four steps that move from facts to opinion, so that a judgment is backed by evidence."
            ],
            list: [
              "1. Description: list what you see without judging: subject, materials, size, colors, shapes.",
              "2. Analysis: explain how the elements (line, shape, color, texture, space) and principles (balance, contrast, emphasis, rhythm, unity) are organized.",
              "3. Interpretation: say what the work means or expresses, using clues from steps 1 and 2.",
              "4. Judgment: decide on its value or success and give reasons, such as originality, skill and how well it expresses its idea."
            ]
          },
          {
            heading: "Curating an exhibit",
            body: [
              "A curator chooses and arranges artworks so that together they tell a story. An exhibit needs a theme, such as ‘Our Barangay's Waters’, which guides which works are chosen.",
              "Plan the layout: group works by sub-theme, leave space between pieces, hang two-dimensional works with their centers at about eye level, and keep paths clear for visitors. Each work needs a label with the title, the artist, the year, the medium and the size. A short wall text at the entrance introduces the theme."
            ]
          },
          {
            heading: "Budget, promotion and conduct",
            body: [
              "List all costs (printing, materials, snacks for the opening) and divide fairly among members, or find a sponsor. Promote through posters, a school announcement and social media posts with the date, time, venue and theme.",
              "Treat the artworks with care, ask permission before using anyone's image or cultural designs, and credit every artist. Collect visitor feedback through a guest book or short form."
            ]
          }
        ],
        examples: [
          {
            title: "Applying the Feldman method",
            problem: "A student painting shows a fisherman pulling a net at dawn on a beach in Pangasinan. It uses acrylic on canvas, warm orange and gold for the sky and deep blue for the sea; the fisherman is placed at the left, bent forward, with long diagonal lines from the net. Critique it using the four steps.",
            steps: [
              "Description: acrylic on canvas; a fisherman with a net on a beach at dawn; orange and gold sky, deep blue sea.",
              "Analysis: the warm sky contrasts with the cool sea; the diagonal lines of the net lead the eye toward the fisherman, the point of emphasis; placing him at the left creates asymmetrical balance.",
              "Interpretation: the bent body and the early hour suggest hard work and the dignity of a daily livelihood.",
              "Judgment: the work succeeds because its color contrast and lines clearly express its message; the background could use more detail."
            ],
            answer: "A strong work that expresses the dignity of labor through contrast and line, supported by evidence at each step."
          },
          {
            title: "Budgeting a class exhibit",
            problem: "A class of 25 plans an exhibit. Costs: 20 artwork labels at ₱15 each, 5 posters at ₱80 each, one tarpaulin at ₱450, and mounting tape and pins for ₱250. What is the total, and how much should each student contribute if it is shared equally?",
            steps: [
              "Labels: 20 × 15 = ₱300. Posters: 5 × 80 = ₱400.",
              "Total = 300 + 400 + 450 + 250 = ₱1,400.",
              "Share per student = 1,400 ÷ 25 = ₱56."
            ],
            answer: "Total ₱1,400; ₱56 per student."
          }
        ],
        terms: [
          ["art criticism", "the careful study, interpretation and judgment of an artwork"],
          ["Feldman method", "a four-step approach to art criticism: description, analysis, interpretation, judgment"],
          ["curator", "a person who selects and arranges works for an exhibit"],
          ["exhibit theme", "the main idea that ties the works in an exhibit together"],
          ["artwork label", "a small card giving a work's title, artist, year, medium and size"]
        ],
        points: [
          "Feldman's steps go from facts to opinion: describe, analyze, interpret, judge.",
          "Description lists what is seen without judging.",
          "A curator chooses works that fit a theme and arranges them for visitors.",
          "Label every work and credit every artist; get permission for cultural designs."
        ]
      }
    ],
    questions: [
      ["Who founded the Philippine Educational Theater Association (PETA) in 1967?", "Cecile Guidote-Alvarez", "Francisca Reyes-Aquino", "Lino Brocka", "Alice Reyes", 0, "PETA was founded in 1967 by Cecile Guidote-Alvarez."],
      ["Which National Artist for Dance is known for researching and documenting folk dances from many provinces?", "Francisca Reyes-Aquino", "Ishmael Bernal", "Kidlat Tahimik", "Cecile Guidote-Alvarez", 0, "Francisca Reyes-Aquino (1973) researched and recorded Philippine folk dances."],
      ["A dance uses Tinikling bamboo poles with electronic music to tell a story about a typhoon. What makes it contemporary?", "It reinterprets a tradition to speak about present-day life", "It copies the original folk dance exactly", "It uses no movement from any tradition", "It is performed only in a museum", 0, "Contemporary works are made now and often borrow from tradition while addressing current experience."],
      ["What does choreography refer to?", "The design of a dance's steps, patterns and timing", "The lighting plan of a play", "The editing of a film", "The script of a sarswela", 0, "Choreography is the art of designing a dance."],
      ["In the Feldman method, which step comes right after description?", "Analysis", "Judgment", "Interpretation", "Promotion", 1, "The order is description, analysis, interpretation, then judgment."],
      ["‘The warm sky contrasts with the cool sea, and the lines lead the eye to the fisherman.’ Which Feldman step is this?", "Analysis", "Description", "Interpretation", "Judgment", 1, "Explaining how elements and principles like contrast and emphasis are organized is analysis."],
      ["Which information belongs on an artwork label?", "Title, artist, year, medium and size", "The price of every material used", "The visitors' names and comments", "The curator's personal opinion of the work", 1, "A label identifies the work: title, artist, year, medium and size."],
      ["An exhibit costs ₱1,800 and is shared equally by 30 students. How much does each pay?", "₱60", "₱54", "₱72", "₱600", 1, "1,800 ÷ 30 = ₱60."]
    ],
    spot: [
      ["Theater companies, playwrights, choreographers, dance companies, indie films or National Artists for Dance or Film", 0, "This is the performing arts lesson. National Artists for Music and visual arts are in the earlier music and arts lessons."],
      ["Describe, analyze, interpret and judge; or curator, exhibit theme, labels and promotion", 1, "Use the Feldman steps in order (facts first, opinion last). For exhibits, think theme, layout, labels, budget and promotion."]
    ]
  }
});

extendSubject("peh", {
  11: {
    lessons: [
      {
        title: "PE: Muscle- and Bone-Strengthening Exercise with Body Weight",
        summary: "Strong muscles and bones help you carry a heavy bag, play sports and avoid injury, and they protect your health for life. This lesson shows how to warm up, do basic body-weight exercises with good form, plan sets and repetitions, progress safely, and cool down.",
        sections: [
          {
            heading: "Why strength and bone health matter",
            body: [
              "Muscular strength is the most force a muscle can produce once; muscular endurance is how many times it can repeat a movement before tiring. Bones also grow stronger when they carry weight or receive impact, as in jumping, skipping and running. The teenage years are when the body builds most of its bone mass.",
              "The World Health Organization advises young people aged 5 to 17 to get an average of at least 60 minutes a day of moderate-to-vigorous activity, and to include muscle- and bone-strengthening activities at least 3 days a week. Body-weight exercises need no equipment, so you can do them at home, in a covered court or in a barangay park."
            ]
          },
          {
            heading: "Warm-up first, every time",
            body: [
              "A warm-up of 5 to 10 minutes raises your heart rate and body temperature, makes muscles more flexible and prepares the joints. Skipping it raises the risk of pulls and strains."
            ],
            list: [
              "2–3 minutes of light cardio: marching in place, easy jogging or jumping jacks.",
              "Dynamic stretches (moving, not held): arm circles, leg swings, hip circles, walking lunges, trunk twists, 8–10 each.",
              "A few easy practice repetitions of the first exercise."
            ]
          },
          {
            heading: "Basic exercises and how to plan them",
            list: [
              "Squat (legs, hips): feet shoulder-width apart, push hips back, knees follow the direction of the toes, back straight, chest up.",
              "Push-up (chest, arms): body in a straight line from head to heels; beginners start on the knees or with hands on a sturdy bench.",
              "Lunge (legs): step forward and lower until both knees are about 90°; the front knee stays over the ankle.",
              "Plank (core): hold a straight line on forearms and toes; do not let the hips sag.",
              "Glute bridge (hips, lower back) and calf raise (calves).",
              "Bone-loading: skipping rope, jumping jacks and hopping, on a flat, non-slippery surface."
            ],
            body: [
              "A repetition (rep) is one complete movement; a set is a group of reps. Beginners can do 1–3 sets of 8–12 reps, resting 30–90 seconds between sets, on 2–3 non-consecutive days a week so muscles can recover. Progress slowly: add reps first, then a set, then a harder version. Increase only one thing at a time."
            ]
          },
          {
            heading: "Safety and cool-down",
            list: [
              "Breathe out as you push or stand up and in as you lower; never hold your breath.",
              "Good form comes before more reps. Stop a set when your form breaks down.",
              "Muscle tiredness is normal; sharp pain, joint pain, dizziness, chest pain or trouble breathing are not. Stop at once and tell a teacher or parent.",
              "Drink water before, during and after exercise, and train in shade or a ventilated room on hot days.",
              "Cool down for 5–10 minutes: slow walking, then static stretches held 15–30 seconds for the muscles you used."
            ]
          }
        ],
        examples: [
          {
            title: "Designing a beginner's weekly plan",
            problem: "Mika, Grade 11, wants to start strength training at home three times a week without equipment. Build one session for her.",
            steps: [
              "Choose non-consecutive days: Monday, Wednesday and Friday, so muscles rest in between.",
              "Warm-up (8 minutes): 3 minutes marching and jumping jacks, then arm circles, leg swings and walking lunges.",
              "Main part: 2 sets of 10 squats, 8 knee push-ups, 8 lunges per leg, 10 glute bridges and a 20-second plank, resting 60 seconds between sets.",
              "Bone-loading: 3 rounds of 30 seconds of skipping on a flat floor.",
              "Cool-down (6 minutes): slow walking and static stretches for thighs, calves, chest and shoulders."
            ],
            answer: "A 3-day plan of warm-up, 2 sets of 8–10 reps of five body-weight exercises, skipping, and cool-down."
          },
          {
            title: "Progressing safely",
            problem: "In week 1 Mika does 2 sets of 8 squats. By week 4 she does 3 sets of 10. How many total squats per session is that in each week, and was the increase made safely?",
            steps: [
              "Week 1: 2 × 8 = 16 squats per session.",
              "Week 4: 3 × 10 = 30 squats per session.",
              "A safe path changes one thing at a time: week 2, 2 × 10 = 20; week 3, 3 × 8 = 24; week 4, 3 × 10 = 30.",
              "The load grew gradually over 3 weeks with good form, which follows the principle of progression."
            ],
            answer: "16 squats in week 1 and 30 in week 4; safe because the increase was gradual and one variable changed at a time."
          }
        ],
        terms: [
          ["muscular strength", "the greatest force a muscle can produce in one effort"],
          ["muscular endurance", "the ability of a muscle to repeat a movement many times without tiring"],
          ["repetition (rep)", "one complete movement of an exercise"],
          ["set", "a group of repetitions done without resting"],
          ["dynamic stretch", "a stretch done with controlled movement, used in a warm-up"],
          ["static stretch", "a stretch held still for 15–30 seconds, used in a cool-down"]
        ],
        points: [
          "Do muscle- and bone-strengthening activity at least 3 days a week.",
          "Warm up with light cardio and dynamic stretches; cool down with static stretches.",
          "Beginners: 1–3 sets of 8–12 reps, with rest days in between.",
          "Form before reps; progress one variable at a time.",
          "Stop for sharp pain, dizziness or chest pain."
        ]
      },
      {
        title: "PE: Fitness Through Sports – Volleyball Skills, Rules and Fair Play",
        summary: "Volleyball is one of the most played sports in Philippine schools and barangays. This lesson teaches the basic skills, the main rules and scoring, how to warm up and play safely, and why fair play matters.",
        sections: [
          {
            heading: "Basic skills",
            list: [
              "Forearm pass (bump or dig): arms straight and together, hands joined, contact the ball on the forearms, and lift with the legs, not the arms. Used to receive serves and hard hits.",
              "Overhead pass (set): hands above the forehead forming a triangle with thumbs and index fingers; push the ball up with the fingers. Used to set up an attack.",
              "Underhand serve: hold the ball low, swing the hitting arm forward like a pendulum and hit the ball with the heel of the hand. Beginners use it before learning the overhand serve.",
              "Attack (spike): an approach of steps, a jump, and a downward hit over the net.",
              "Block: jumping at the net with hands up to stop or slow an attack."
            ]
          },
          {
            heading: "Main rules and scoring",
            list: [
              "Six players on each side; players rotate one position clockwise each time their team wins back the serve.",
              "A team may touch the ball up to three times before sending it over; a block touch does not count as one of the three.",
              "The same player may not touch the ball twice in a row (a block is the exception).",
              "Rally scoring: a point is scored on every rally, whichever team served.",
              "A set is won by the first team to reach 25 points with at least a 2-point lead; a deciding fifth set goes to 15, also with a 2-point lead.",
              "Common faults: touching the net while playing the ball, stepping on the line while serving, catching or throwing the ball, and the ball landing outside the court."
            ]
          },
          {
            heading: "Warm-up and safety",
            body: [
              "Volleyball needs quick jumps and sudden stops, so warm up for at least 10 minutes: light jogging around the court, dynamic stretches for shoulders, wrists, hips and ankles, then easy passing in pairs before full hits."
            ],
            list: [
              "Call ‘mine!’ loudly to avoid collisions with teammates.",
              "Land on both feet with bent knees after a jump to protect the ankles and knees; ankle sprains are the most common volleyball injury.",
              "Check the court for wet spots and loose objects; wear rubber-soled shoes.",
              "Do not hang on the net or post.",
              "If a finger is jammed or an ankle is twisted, stop playing and apply RICE (rest, ice, compression, elevation); see the first aid lesson."
            ]
          },
          {
            heading: "Fair play",
            body: [
              "Fair play means respecting the rules, the referee, teammates and opponents. Admit a touch when you know you touched the ball, shake hands after the game, and encourage teammates who make mistakes. Playing a sport regularly also builds fitness: agility, power, coordination and cardiovascular endurance."
            ]
          }
        ],
        examples: [
          {
            title: "Reading the score",
            problem: "In the third set the score is 24–23 in favor of Team A. Team B wins the next rally. Then Team A wins two rallies in a row. Who wins the set, and at what score?",
            steps: [
              "Team B wins the rally: 24–24. Neither team can win at 25–24 yet without a 2-point lead.",
              "Team A wins the next rally: 25–24. A has 25 but leads by only 1, so play continues.",
              "Team A wins again: 26–24. A has reached at least 25 with a 2-point lead."
            ],
            answer: "Team A wins the set 26–24."
          },
          {
            title: "Planning a safe 40-minute practice",
            problem: "Plan a 40-minute volleyball practice for a PE class that builds skills and fitness safely.",
            steps: [
              "Warm-up (10 minutes): jog two laps, dynamic stretches, then easy forearm passes in pairs.",
              "Skill drills (15 minutes): partner forearm passing to a target, overhead setting against a wall, underhand serves from the service line.",
              "Modified game (10 minutes): rally scoring to 15 with the rule that each side must use three touches, to practice teamwork.",
              "Cool-down (5 minutes): slow walking, static stretches for shoulders, thighs and calves, and water break.",
              "Throughout: check the floor, remind players to call ‘mine!’ and land on both feet."
            ],
            answer: "Warm-up 10 min, drills 15 min, modified game 10 min, cool-down 5 min, with safety reminders throughout."
          }
        ],
        terms: [
          ["forearm pass (bump)", "a pass made with straight, joined forearms, used to receive serves and hard hits"],
          ["set", "an overhead pass with the fingers that sets up an attack"],
          ["rally scoring", "a system in which a point is scored on every rally regardless of who served"],
          ["rotation", "the clockwise shift of players' positions when a team wins the right to serve"],
          ["fair play", "playing by the rules with respect for others"]
        ],
        points: [
          "Use the forearm pass for receiving and the overhead pass for setting.",
          "Three touches per side; no player may touch the ball twice in a row (block excepted).",
          "Sets go to 25 (fifth set to 15) with a 2-point lead, using rally scoring.",
          "Warm up at least 10 minutes, call for the ball and land on both feet.",
          "Fair play is part of the game."
        ]
      }
    ],
    questions: [
      ["How often does WHO advise young people to do muscle- and bone-strengthening activities?", "At least 3 days a week", "Once a month", "Only on school days with PE class", "Every day for at least 3 hours", 0, "WHO advises including these activities at least 3 days a week, within an average of 60 minutes of daily activity."],
      ["Which belongs in a warm-up rather than a cool-down?", "Arm circles and leg swings", "Static stretches held for 30 seconds", "Slow walking after the workout", "Lying down to rest the muscles", 0, "Dynamic, moving stretches prepare the body; static stretches are for the cool-down."],
      ["During a set of push-ups, a student feels a sharp pain in the shoulder. What should he do?", "Stop at once and tell the teacher", "Finish the set quickly", "Hold his breath and push harder", "Switch to a harder version", 0, "Sharp or joint pain is a warning sign, unlike normal muscle tiredness; stop and report it."],
      ["A student does 3 sets of 12 lunges per leg. How many lunges does she do on each leg?", "36", "15", "24", "48", 0, "3 sets × 12 reps = 36 lunges per leg."],
      ["Which skill is used to set up a teammate's attack?", "Overhead pass", "Forearm pass", "Underhand serve", "Block", 1, "The overhead pass (set) uses the fingers to place the ball for an attack."],
      ["The score in the fifth set is 15–14. What happens next?", "Play continues until one team leads by 2", "The team with 15 wins the match", "The set restarts from 0–0", "The referee tosses a coin", 1, "A set needs at least a 2-point lead, so 15–14 is not yet a win."],
      ["Player 5 bumps the ball, then hits it again right away before anyone else touches it. This is:", "a fault, because the same player touched the ball twice in a row", "legal, because the team used only two touches", "legal, because it was a forearm pass", "a point for her team", 1, "A player may not make two consecutive contacts (except after a block)."],
      ["What is the most important way to protect the ankles when landing from a jump?", "Land on both feet with knees bent", "Land on one straight leg", "Land on the toes with locked knees", "Keep jumping without landing fully", 1, "Landing on both feet with bent knees absorbs force and lowers the risk of ankle sprains."]
    ],
    spot: [
      ["Squats, push-ups, planks, sets and reps, or ‘muscle- and bone-strengthening’", 0, "This is strength training. The earlier training-principles lesson gives FITT and progression in general; here, count sets × reps and check warm-up, form and rest days."],
      ["Bump, set, spike, rotation, rally scoring, 25 points or ‘three touches’", 1, "This is the volleyball lesson. For scoring, remember 25 (or 15 in the fifth set) with a 2-point lead."]
    ]
  },
  12: {
    lessons: [
      {
        title: "PE: Philippine Folk Dance – Basic Steps, Counts and Safe Practice",
        summary: "Folk dance is both a cultural treasure and a good workout. This lesson explains time signatures and counts, teaches common basic steps, introduces some well-known folk dances and their regions, and shows how to practice safely.",
        sections: [
          {
            heading: "Music, measures and counts",
            body: [
              "Folk dance steps follow the music. A time signature tells how many counts are in each measure. Most Philippine folk dances are in 2/4 time (2 counts per measure) or 3/4 time (3 counts per measure, the feel of a waltz). Dance notes write ‘ct.’ for count and ‘M’ for measure.",
              "Before learning a step, clap the counts with the music, ‘1, 2; 1, 2’ for 2/4 or ‘1, 2, 3’ for 3/4. Steps are usually taught with the right foot first and then repeated on the left."
            ]
          },
          {
            heading: "Common basic steps",
            list: [
              "Close step (2/4): step R to the side (ct. 1), close L to R (ct. 2). One measure.",
              "Touch step (2/4): point R foot in front (ct. 1), close R to L (ct. 2). One measure.",
              "Bleking step (2/4): place R heel forward (ct. 1), close R to L (ct. 2). One measure.",
              "Change step (2/4): step R forward (ct. 1), close L to R (ct. and), step R forward (ct. 2). Counted ‘1, and, 2’; one measure.",
              "Heel-and-toe change step (2/4): place R heel forward (ct. 1), point R toe behind (ct. 2), then one change step forward (cts. 1, and, 2). Two measures.",
              "Waltz step (3/4): step R forward (ct. 1), close L to R (ct. 2), step R in place (ct. 3). One measure."
            ]
          },
          {
            heading: "Some well-known folk dances",
            list: [
              "Tinikling (Leyte): dancers hop between two bamboo poles that are clapped together, imitating the tikling bird.",
              "Maglalatik (Biñan, Laguna): male dancers strike coconut-shell halves worn on the body in rhythm.",
              "Itik-itik (Surigao): short, quick steps and arm movements that imitate a duck.",
              "Pandanggo sa Ilaw (Mindoro): a graceful dance in 3/4 time in which dancers balance oil lamps on the head and hands."
            ]
          },
          {
            heading: "Safe practice",
            list: [
              "Warm up for 8–10 minutes: light jogging or marching, ankle circles, calf raises, hip circles and arm swings, then the basic steps slowly without music.",
              "Practice on a dry, flat floor and wear comfortable, flexible shoes or practice barefoot only if the floor is clean and smooth.",
              "For Tinikling, start with poles on the floor and no clapping; clappers keep the poles low and the rhythm slow until everyone is confident. Keep fingers on top of the poles, not under them.",
              "Use unbreakable or battery lights instead of real oil lamps when practicing Pandanggo sa Ilaw.",
              "Rest and drink water between run-throughs; cool down with slow walking and static stretches for calves, thighs and hips."
            ]
          }
        ],
        examples: [
          {
            title: "Counting a dance sequence",
            problem: "A figure in 2/4 time has 4 touch steps, 4 change steps and 2 heel-and-toe change steps. How many measures and counts is it?",
            steps: [
              "Touch step = 1 measure each: 4 × 1 = 4 measures.",
              "Change step = 1 measure each: 4 × 1 = 4 measures.",
              "Heel-and-toe change step = 2 measures each: 2 × 2 = 4 measures.",
              "Total = 4 + 4 + 4 = 12 measures. In 2/4 time, 12 × 2 = 24 counts."
            ],
            answer: "12 measures, or 24 counts."
          },
          {
            title: "Planning a safe Tinikling practice",
            problem: "A Grade 12 group of 8 will learn Tinikling in 45 minutes. Plan the session.",
            steps: [
              "Warm-up (10 minutes): marching, ankle circles, calf raises, light hops in place.",
              "Footwork without poles (10 minutes): learn the hop pattern on lines drawn on the floor, counting aloud.",
              "Poles on the floor, not moving (10 minutes): dancers hop in and out while clappers only tap the beat.",
              "Slow clapping (10 minutes): clappers keep poles low and slow; dancers take turns, and pairs switch roles.",
              "Cool-down (5 minutes): slow walk, calf and thigh stretches, water."
            ],
            answer: "Warm up, learn footwork first, add still poles, then slow clapping, then cool down."
          }
        ],
        terms: [
          ["time signature", "the sign showing how many counts are in each measure of music, such as 2/4 or 3/4"],
          ["measure", "a group of counts in music, marked off by bar lines"],
          ["folk dance", "a traditional dance of a community that is handed down through generations"],
          ["change step", "a step-close-step pattern counted 1, and, 2 in one measure of 2/4 time"],
          ["waltz step", "a step-close-step pattern in one measure of 3/4 time"]
        ],
        points: [
          "2/4 has two counts per measure; 3/4 has three.",
          "Touch, bleking, close and change steps take one measure in 2/4; heel-and-toe change step takes two.",
          "Learn footwork without music or poles first, then add speed.",
          "Warm up the ankles and calves well, because folk dances use many hops and quick steps."
        ]
      },
      {
        title: "PE: Aerobic Dance Fitness – Building a Safe Dance Workout",
        summary: "Dancing to upbeat music can be as good for the heart as jogging, and it is more fun for many people. This lesson explains how an aerobic dance class is structured, how to count music in 8-counts, how to check intensity, and how to build a safe routine.",
        sections: [
          {
            heading: "What aerobic dance is",
            body: [
              "Aerobic dance is continuous rhythmic movement to music that keeps the heart rate in the moderate-to-vigorous zone for a long period. Common forms include dance aerobics, Zumba-style Latin dance, hip-hop fitness and the ‘dance exercise’ groups seen in barangay plazas in the morning.",
              "Low-impact moves keep one foot on the floor (marching, step-touch, grapevine); they are kinder to the knees and good for beginners. High-impact moves have both feet leaving the floor (jumping jacks, jogging, hops) and raise intensity."
            ]
          },
          {
            heading: "Structure of a session",
            list: [
              "Warm-up (5–10 minutes): slower music and low-impact moves, plus dynamic stretches, to raise the heart rate gradually.",
              "Main workout (15–40 minutes): combinations of steps at moderate to vigorous intensity.",
              "Cool-down (5–10 minutes): slower music and moves to bring the heart rate down, then static stretches.",
              "Never stop suddenly after hard dancing; slow down first so blood does not pool in the legs, which can cause dizziness."
            ]
          },
          {
            heading: "Counting music and building a routine",
            body: [
              "Dance music is counted in groups of 8 beats called 8-counts. Most routines repeat a move for 8, 16 or 32 counts before changing. Music speed is measured in beats per minute (BPM). Warm-up music is slower; workout music is faster. Time for one 8-count = 8 × 60 ÷ BPM seconds.",
              "Build a routine in blocks: choose 4 simple moves, practice each for 32 counts, link them into a combination, then repeat it, mirroring on the left side for balance."
            ]
          },
          {
            heading: "Checking intensity and staying safe",
            list: [
              "Talk test: at moderate intensity you can talk but not sing; at vigorous intensity you can say only a few words before pausing for breath.",
              "Rating of perceived exertion (RPE) from 0 (rest) to 10 (hardest): aim for about 5–6 for moderate and 7–8 for vigorous. Heart-rate zones from the earlier lesson can also be used.",
              "Wear supportive rubber shoes and comfortable clothes; dance on a non-slippery floor with enough space to move arms without hitting anyone.",
              "Drink water before, during and after; avoid the hottest hours if dancing outdoors.",
              "Stop and rest if you feel dizzy, faint, have chest pain or cannot catch your breath, and tell an adult."
            ]
          }
        ],
        examples: [
          {
            title: "Timing a routine with BPM",
            problem: "A workout song is 128 BPM. How long is one 8-count? A combination has 4 moves of 32 counts each. How long does it last, and how many times does it repeat in a 3-minute song?",
            steps: [
              "One 8-count = 8 × 60 ÷ 128 = 480 ÷ 128 = 3.75 seconds.",
              "One move of 32 counts = 32 × 60 ÷ 128 = 15 seconds.",
              "Combination = 4 moves × 32 counts = 128 counts = 4 × 15 = 60 seconds.",
              "A 3-minute song = 180 seconds; 180 ÷ 60 = 3 repetitions."
            ],
            answer: "One 8-count lasts 3.75 seconds; the combination lasts 60 seconds and repeats 3 times in the song."
          },
          {
            title: "Planning a 30-minute class",
            problem: "Plan a 30-minute aerobic dance session for a Grade 12 class with mixed fitness levels.",
            steps: [
              "Warm-up (6 minutes): marching, step-touch and arm circles to slower music, plus dynamic stretches.",
              "Main workout (18 minutes): three combinations of 4 moves each; show a low-impact option (step-touch instead of jumping jacks) and a high-impact option for each.",
              "Check intensity halfway with the talk test; aim for RPE 5–7.",
              "Cool-down (6 minutes): slower moves, then static stretches for calves, thighs, hips and shoulders.",
              "Water breaks between combinations."
            ],
            answer: "6-minute warm-up, 18-minute main workout with low- and high-impact options, 6-minute cool-down, with intensity checks and water breaks."
          }
        ],
        terms: [
          ["aerobic dance", "continuous rhythmic dancing to music that works the heart and lungs"],
          ["low-impact move", "a move in which one foot stays on the floor"],
          ["high-impact move", "a move in which both feet leave the floor"],
          ["8-count", "a group of 8 beats used to count dance music"],
          ["beats per minute (BPM)", "the speed of music"],
          ["talk test", "a simple intensity check based on how easily you can talk while exercising"]
        ],
        points: [
          "Every session has a warm-up, main workout and cool-down; never stop suddenly.",
          "Count music in 8-counts; one 8-count lasts 8 × 60 ÷ BPM seconds.",
          "Offer low-impact options for beginners.",
          "Moderate: can talk but not sing; vigorous: only a few words.",
          "Stop for dizziness, chest pain or severe breathlessness."
        ]
      }
    ],
    questions: [
      ["How many counts are in one measure of 3/4 time?", "3", "2", "4", "8", 0, "The top number of the time signature gives the counts per measure."],
      ["Which step is counted ‘1, and, 2’ in one measure of 2/4 time?", "Change step", "Touch step", "Waltz step", "Bleking step", 0, "The change step is step, close, step on counts 1, and, 2."],
      ["Placing the right heel forward on count 1 and closing on count 2 describes the:", "bleking step", "touch step", "waltz step", "close step", 0, "The bleking step uses a heel placement; the touch step points the toe."],
      ["What is the safest first stage when a group learns Tinikling?", "Learning the footwork without moving poles", "Clapping the poles at full speed", "Dancing barefoot on a wet floor", "Skipping the warm-up to save time", 0, "Footwork is learned first, then still poles, then slow clapping, to avoid ankle and foot injuries."],
      ["Which of these is a low-impact move?", "Step-touch", "Jumping jacks", "Jogging in place", "Tuck jumps", 1, "In low-impact moves one foot stays on the floor."],
      ["A song is 120 BPM. How long does one 8-count last?", "4 seconds", "8 seconds", "2 seconds", "15 seconds", 1, "8 × 60 ÷ 120 = 480 ÷ 120 = 4 seconds."],
      ["During aerobic dance you can talk but cannot sing. Your intensity is most likely:", "moderate", "very light", "vigorous", "maximal", 1, "The talk test: moderate intensity allows talking but not singing."],
      ["Why should you slow down instead of stopping suddenly after hard dancing?", "Stopping suddenly can let blood pool in the legs and cause dizziness", "Stopping suddenly makes the music end sooner", "Slowing down burns no more energy", "Muscles grow only while slowing down", 1, "A gradual cool-down helps the heart rate and blood flow return to normal safely."]
    ],
    spot: [
      ["2/4 or 3/4 time, measures, touch step, bleking, change step, waltz step, Tinikling or Maglalatik", 0, "This is the folk dance lesson. Count measures first, then multiply by the counts per measure from the time signature."],
      ["8-counts, BPM, low-impact or high-impact, talk test or a dance workout plan", 1, "This is aerobic dance. Use 8 × 60 ÷ BPM for timing; the heart-rate zone lesson is in Grade 11."]
    ]
  }
});
