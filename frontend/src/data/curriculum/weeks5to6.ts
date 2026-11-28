import type { CurriculumModule } from '../../types'
import { defineLesson, FRAMEWORK, MATHS, PSHE } from './lessonHelpers'

export const weeks5to6: CurriculumModule[] = [
  // ---------------------------------------------------------------------------
  // WEEK 5: Budgeting and the Class Bank
  // ---------------------------------------------------------------------------
  {
    weekNumber: 5,
    moduleName: "Budgeting and the Class Bank",
    weekSummary: "Reading a bank record, keeping track of income and expenses, and planning a budget that can cope with surprises.",
    learningObjectives: [
      "Tell income from expenses and read a running balance",
      "Keep a simple record of money coming in and going out",
      "Plan a budget with a cushion for surprises",
      "Explain why predictable and unpredictable income need different planning",
    ],
    mondayLesson: defineLesson({
      title: "Income and Expenses: Reading Our Class Bank",
      emoji: "📒",
      bigQuestion: "How do we keep track of money coming in and going out?",
      lessonFocus:
        "Pupils learn to read the Class Bank, tell income from expenses, and calculate a running balance, acting as bank clerks.",
      objectives: [
        "I can tell income (money in) from expenses (money out).",
        "I can work out a running balance.",
        "I can explain why keeping a record helps.",
      ],
      priorLearning:
        "Weeks 1 to 4: earning, spending, saving and the VAT charge in the shop.",
      keyVocabulary: [
        { word: "income", meaning: "Money coming in." },
        { word: "expense", meaning: "Money going out." },
        { word: "balance", meaning: "The amount of money you have right now." },
        { word: "running balance", meaning: "The balance after each change, updated as you go." },
        { word: "transaction", meaning: "One payment in or out." },
        { word: "record", meaning: "A written note of what happened." },
      ],
      materials: [
        "Class Bank on the Class Display",
        "Bank clerk sheets: a table with columns for what happened, money in, money out and balance",
        "A short list of 8 to 10 made-up transactions (for example, +15 team award, -22 free time)",
        "Green and red pencils or highlighters",
      ],
      teacherScript:
        "Our class has a bank, and a good bank keeps careful records. Today you are the bank clerks. Your job is to make sure every CubCoin is accounted for.",
      stages: [
        {
          name: "Starter: What do you notice?",
          minutes: 5,
          teacherDoes:
            "Open the Class Bank. Ask pupils what they notice: colours, plus and minus signs, the balance. Establish that green plus is income and red minus is an expense.",
          pupilsDo:
            "Share observations with a partner, then with the class.",
          inCoinCubs:
            "Class Bank: point out the green income lines, red expense lines and the running balance. Use the demo data or class activity, and avoid showing individual pupils' personal balances.",
        },
        {
          name: "Teach: Running balance",
          minutes: 7,
          teacherDoes:
            "Model three transactions on the board starting from 50 CC: +15, -22, +10. Write the running balance after each (65, 43, 53). Explain that the balance always changes by exactly the amount of the transaction.",
          pupilsDo:
            "Predict the next balance before the teacher reveals it.",
        },
        {
          name: "Main: Bank clerk challenge",
          minutes: 13,
          teacherDoes:
            "Give each pair a clerk sheet and the transaction list. They record money in and out, find each running balance, colour income green and expenses red, and spot the biggest income and biggest expense. Include one deliberate mistake for pupils to find and correct.",
          pupilsDo:
            "Complete the table, check each other's arithmetic, find and fix the error.",
          inCoinCubs:
            "Class Bank: use the filters (All Time, This Week, This Month) and sort options to compare with the pupils' own tables.",
        },
        {
          name: "Plenary: Why keep records?",
          minutes: 5,
          teacherDoes:
            "Ask: 'What would happen if the bank did not keep records?' Collect ideas such as arguments, mistakes and lost money.",
          pupilsDo:
            "Finish the sentence: 'Keeping a record helps because ...'",
        },
      ],
      keyQuestions: [
        {
          question: "What is the difference between income and an expense?",
          modelAnswer: "Income is money coming in. An expense is money going out.",
        },
        {
          question: "The balance is 50 CC. We earn 15 and spend 22. What is the balance?",
          modelAnswer: "43 CC. 50 + 15 = 65, then 65 - 22 = 43.",
        },
        {
          question: "Why do we keep a record of every transaction?",
          modelAnswer: "So we can check for mistakes, see where the money went and plan ahead.",
        },
        {
          question: "How could you check a balance is correct?",
          modelAnswer: "Add all the income, subtract all the expenses from the starting amount and compare.",
        },
      ],
      misconceptions: [
        "A negative balance just means a small number.",
        "Balance means the total ever earned.",
        "Records are only for adults.",
      ],
      differentiation: {
        support:
          "Use 5 transactions with multiples of 5 and 10. Provide a number line and a worked example.",
        core:
          "Complete the full table and find the error.",
        challenge:
          "Include transactions that cross 100 and use mental strategies. Create a transaction list for a partner to check.",
      },
      checks: {
        lookFors: [
          "Do pupils add income and subtract expenses correctly?",
          "Do they use the running balance to find errors?",
          "Can they explain why records matter?",
        ],
        exitQuestion: "Finish the sentence: 'Keeping a record helps because ...'",
      },
      sensitivityNote:
        "Never display a real pupil's personal balance on the board or compare pupils' balances. Use the class fund, demo data or the made-up list.",
      homeLink:
        "Ask a trusted adult how they keep track of money coming in and going out.",
      links: {
        moneyFramework: [FRAMEWORK.manage],
        pshe: [PSHE.lookAfter],
        maths: [MATHS.addSub, MATHS.measure, MATHS.data],
      },
    }),
    fridayLesson: defineLesson({
      title: "Balancing the Budget",
      emoji: "⚖️",
      bigQuestion: "How can we plan for money we don't expect?",
      lessonFocus:
        "Pupils plan a term budget, discover that some income is predictable and some is not, and learn why a cushion helps when surprise costs appear.",
      objectives: [
        "I can plan a simple budget so that money out does not exceed money in.",
        "I can explain the difference between predictable and unpredictable income.",
        "I can explain why a cushion of spare money helps.",
      ],
      priorLearning:
        "Monday: income, expenses and the running balance. Week 4: budgets and priorities.",
      keyVocabulary: [
        { word: "budget", meaning: "A plan for how much to spend and save." },
        { word: "salary", meaning: "A regular, predictable amount of money." },
        { word: "predictable", meaning: "Something you can be fairly sure about." },
        { word: "cushion", meaning: "Money kept spare for the unexpected." },
        { word: "surplus", meaning: "More money coming in than going out." },
        { word: "deficit", meaning: "Less money coming in than going out." },
      ],
      materials: [
        "Budget planner sheet for one half term: income rows (weekly salary, awards) and expense rows (rewards, supplies)",
        "Surprise cost cards (for example, 'We need replacement pens: 15 CC')",
        "A pretend weekly salary of 20 CC and estimated awards of 5 to 25 CC per week",
        "Calculators optional",
      ],
      teacherScript:
        "Some money arrives on the same day each week. Other money comes when we least expect it. How can a class plan well when it does not know exactly what will happen?",
      stages: [
        {
          name: "Starter: Sure or unsure?",
          minutes: 5,
          teacherDoes:
            "Read out sources of income: weekly salary, a surprise award, a birthday gift, a regular wage. Pupils stand for 'sure' and sit for 'unsure'.",
          pupilsDo:
            "Decide whether each income is predictable or unpredictable.",
        },
        {
          name: "Teach: Planning with a cushion",
          minutes: 5,
          teacherDoes:
            "Show how to plan using only the predictable income and treat unpredictable income as a bonus. Introduce the cushion: money set aside for surprises. Point out the Weekly Salary setting in the app as an example of regular income.",
          pupilsDo:
            "Calculate the predictable income over six weeks (6 × 20 = 120).",
          inCoinCubs:
            "Settings > Weekly Salary: show where a regular amount is set. Do not change it unless the class has agreed.",
        },
        {
          name: "Main: Plan, then the surprise",
          minutes: 15,
          teacherDoes:
            "Groups plan a six-week budget on the planner, allocating the predictable income to expenses and a cushion. After eight minutes, reveal a surprise cost card. Groups adjust, then share how their cushion helped or what they cut.",
          pupilsDo:
            "Complete the budget, check that money out does not exceed money in, adapt when the surprise arrives, and explain the change.",
        },
        {
          name: "Plenary: Cushion or no cushion?",
          minutes: 5,
          teacherDoes:
            "Compare a group with a cushion to one without. Ask what difference it made.",
          pupilsDo:
            "Finish the sentence: 'A cushion helps because ...'",
        },
      ],
      keyQuestions: [
        {
          question: "Why plan only with predictable income?",
          modelAnswer: "Because you can rely on it. Anything extra is a bonus.",
        },
        {
          question: "Our salary is 20 CC a week. How much predictable income over six weeks?",
          modelAnswer: "120 CC. 6 × 20 = 120.",
        },
        {
          question: "What is a cushion for?",
          modelAnswer: "To cover surprise costs without cutting important things.",
        },
        {
          question: "What does it mean if money out is more than money in?",
          modelAnswer: "A deficit: we would run out of money, so we must spend less or earn more.",
        },
      ],
      misconceptions: [
        "If we earn more than usual one week, we can spend it all.",
        "A cushion is wasted money.",
        "Surprises won't happen if we plan well.",
      ],
      differentiation: {
        support:
          "Use a three-week budget and a pre-filled planner. Provide a number line for adding in tens.",
        core:
          "Complete the six-week budget with a cushion and adapt it for the surprise.",
        challenge:
          "Calculate what percentage of income to keep as a cushion. Compare two plans and decide which copes better.",
      },
      checks: {
        lookFors: [
          "Does the budget keep money out within money in?",
          "Do pupils sort predictable and unpredictable income correctly?",
          "Can they describe how the cushion helped?",
        ],
        exitQuestion: "Finish the sentence: 'A cushion helps because ...'",
      },
      sensitivityNote:
        "Unexpected costs can be a real worry for some families. Use the class budget and say plainly that planning ahead is a skill anyone can learn.",
      homeLink:
        "Ask a trusted adult: what is something that surprised you and cost money? How did you cope?",
      links: {
        moneyFramework: [FRAMEWORK.manage, FRAMEWORK.risks],
        pshe: [PSHE.lookAfter, PSHE.needsWants],
        maths: [MATHS.addSub, MATHS.multDiv, MATHS.fourOps],
      },
    }),
  },

  // ---------------------------------------------------------------------------
  // WEEK 6: Interest, borrowing and risk
  // ---------------------------------------------------------------------------
  {
    weekNumber: 6,
    moduleName: "Interest, Borrowing and Risk",
    weekSummary: "How savings can grow with interest, what borrowing means, and why risk matters.",
    learningObjectives: [
      "Explain what interest is and calculate simple interest",
      "Compare saving and borrowing",
      "Describe the idea of risk and give an example",
      "Talk about money and debt without embarrassment",
    ],
    mondayLesson: defineLesson({
      title: "Making Money Grow: Interest",
      emoji: "🌱",
      bigQuestion: "Can money grow while it sits in a bank?",
      lessonFocus:
        "Pupils discover that banks pay interest on savings, calculate simple interest as a percentage, and glimpse how growth builds on itself.",
      objectives: [
        "I can explain what interest is.",
        "I can calculate simple interest as a percentage of an amount.",
        "I can explain why saving for longer can mean more interest.",
      ],
      priorLearning:
        "Week 3: saving. Week 4: calculating percentages.",
      keyVocabulary: [
        { word: "interest", meaning: "Extra money a bank pays you for keeping your savings with it." },
        { word: "rate", meaning: "The percentage used to work out the interest." },
        { word: "principal", meaning: "The amount of money you start with." },
        { word: "grow", meaning: "To increase over time." },
        { word: "compound", meaning: "When interest is earned on earlier interest too." },
      ],
      materials: [
        "Interest calculation cards: 5% and 10% on 50, 100 and 200 CC",
        "A year-by-year growth table (blank)",
        "Plant growth picture or a seed to introduce the idea",
        "Mini whiteboards",
      ],
      teacherScript:
        "Imagine you plant a seed, and over time it grows. Can money do the same? Today we find out how money can grow when it is kept safely in a bank.",
      stages: [
        {
          name: "Starter: The money seed",
          minutes: 5,
          teacherDoes:
            "Show the seed or plant picture. Ask: 'Why does a plant get bigger? Can money get bigger just by waiting?' Take ideas.",
          pupilsDo:
            "Talk to a partner and share predictions.",
        },
        {
          name: "Teach: What is interest?",
          minutes: 7,
          teacherDoes:
            "Explain that a bank uses savings and pays a little extra as thanks: interest. Show 10% of 100 CC is 10 CC. Note that real rates are usually much lower than the examples. Explain that this is a teacher-led simulation: CoinCubs does not add interest automatically, so use board examples.",
          pupilsDo:
            "Work out the interest on 100 CC at 10% and at 5% on mini whiteboards.",
        },
        {
          name: "Main: Interest calculations and growth",
          minutes: 13,
          teacherDoes:
            "Pupils complete the interest cards. Then show a growth table for 100 CC at 10% over two years: year 1 adds 10 to make 110; year 2 earns interest on 110, so adds 11 to make 121. Ask why year 2 earns more. This is the idea of compound interest.",
          pupilsDo:
            "Calculate simple interest for each card and complete the two-year growth table.",
        },
        {
          name: "Plenary: Why wait?",
          minutes: 5,
          teacherDoes:
            "Ask: 'What is the benefit of leaving money in the bank for longer?' Remind pupils that real interest rates are low.",
          pupilsDo:
            "Finish the sentence: 'Interest is ...'",
        },
      ],
      keyQuestions: [
        {
          question: "What is interest?",
          modelAnswer: "Extra money a bank pays you for keeping your savings there.",
        },
        {
          question: "How much interest is 10% of 200 CC?",
          modelAnswer: "20 CC. 10% of 200 is 200 ÷ 10 = 20.",
        },
        {
          question: "Why does the second year earn more?",
          modelAnswer: "Because interest is earned on the larger amount, including last year's interest.",
        },
        {
          question: "Do real banks pay 10% interest?",
          modelAnswer: "No. Real rates are usually much lower, and they change.",
        },
      ],
      misconceptions: [
        "Interest means the bank gives you free money without any reason.",
        "Interest rates are always high.",
        "More interest always means more risk-free.",
      ],
      differentiation: {
        support:
          "Use 10% of 50, 100 and 200 only, with a hundred square or a bar model.",
        core:
          "Complete all cards at 5% and 10% and the two-year growth table.",
        challenge:
          "Extend the growth table to three or four years. Compare simple and compound growth. Why do the numbers diverge?",
      },
      checks: {
        lookFors: [
          "Do pupils find 10% and 5% accurately?",
          "Can they explain why year 2 earns more?",
          "Do they understand that real rates are lower?",
        ],
        exitQuestion: "Finish the sentence: 'Interest is ...'",
      },
      sensitivityNote:
        "Some families may have no bank account or savings. Use the made-up examples and avoid asking about pupils' accounts.",
      homeLink:
        "Ask a trusted adult what a bank does with the money people put in it.",
      links: {
        moneyFramework: [FRAMEWORK.manage, FRAMEWORK.role],
        pshe: [PSHE.lookAfter, PSHE.sources],
        maths: [MATHS.percent, MATHS.equivalence, MATHS.fourOps],
      },
    }),
    fridayLesson: defineLesson({
      title: "Borrowing, Paying Back and Risk",
      emoji: "🤝",
      bigQuestion: "What happens when we borrow, and what could go wrong?",
      lessonFocus:
        "Pupils role-play borrowing with paper IOUs, see that borrowed money must be paid back with something extra, and think about risk in a calm, non-judgemental way.",
      objectives: [
        "I can explain what it means to borrow and pay back.",
        "I can explain why borrowing usually costs extra.",
        "I can give an example of a risk and a way to manage it.",
      ],
      priorLearning:
        "Monday: interest on savings. Weeks 3 and 5: saving and budgeting.",
      keyVocabulary: [
        { word: "borrow", meaning: "To take money you promise to pay back." },
        { word: "lend", meaning: "To let someone use your money for a time." },
        { word: "debt", meaning: "Money you owe." },
        { word: "IOU", meaning: "A written promise to pay back what you owe." },
        { word: "risk", meaning: "The chance that something could go wrong." },
      ],
      materials: [
        "Paper IOU slips",
        "Paper play tokens (not real CubCoins)",
        "Scenario cards: borrowing for a good reason, borrowing for something that did not go to plan",
        "Mini whiteboards",
      ],
      teacherScript:
        "Sometimes people want something now but don't have enough money. They might borrow. Borrowing is not good or bad. It is a tool, and it has to be used with care.",
      stages: [
        {
          name: "Starter: Would you lend it?",
          minutes: 5,
          teacherDoes:
            "Ask: 'A friend asks to borrow your pencil. What do you want to know before you say yes?' Draw out: will they give it back, when, and what if it breaks?",
          pupilsDo:
            "Think-pair-share what you would want to know.",
        },
        {
          name: "Teach: Lending and borrowing",
          minutes: 7,
          teacherDoes:
            "Define borrow, lend, debt and IOU. Explain that lenders usually charge extra, called interest, because they are taking a risk and could have used the money themselves. Make clear that no real CubCoins are moved in this lesson and that debt is something many people experience, so there is nothing to be embarrassed about.",
          pupilsDo:
            "Match key words to meanings.",
        },
        {
          name: "Main: The IOU role-play",
          minutes: 13,
          teacherDoes:
            "Pair pupils as lender and borrower. The borrower borrows 10 play tokens and signs an IOU promising to repay 11 next round. Run two rounds. In round two, give scenario cards where something goes wrong (for example, the item breaks) and ask how the borrower copes. Discuss risk and how to reduce it, such as borrowing less, planning, or asking a trusted adult.",
          pupilsDo:
            "Complete the role-play, write the IOU, repay with the extra and discuss how it felt.",
        },
        {
          name: "Plenary: Wise borrowing",
          minutes: 5,
          teacherDoes:
            "Ask: 'What should you think about before borrowing?' Collect pupils' advice on the board.",
          pupilsDo:
            "Finish the sentence: 'Before borrowing I should ...'",
        },
      ],
      keyQuestions: [
        {
          question: "Why does a lender usually ask for extra back?",
          modelAnswer: "They are taking a risk and could have used the money themselves.",
        },
        {
          question: "You borrow 10 and must pay back 11. How much extra is that as a percentage?",
          modelAnswer: "10%, because 1 is a tenth of 10.",
        },
        {
          question: "Name one risk of borrowing.",
          modelAnswer: "You might not be able to pay it back on time, and then the debt grows.",
        },
        {
          question: "Who can you ask for help with a money worry?",
          modelAnswer: "A trusted adult, such as a parent, carer or teacher.",
        },
      ],
      misconceptions: [
        "Borrowing is always bad.",
        "Borrowed money is free money.",
        "Having debt means you are a bad person.",
      ],
      differentiation: {
        support:
          "Use a repayment of 12 on a loan of 10 with a number line. Provide a sentence frame for the IOU.",
        core:
          "Complete the role-play and calculate the extra as an amount.",
        challenge:
          "Calculate the extra as a percentage. Compare two offers (repay 11 after one week, or 12 after two) and explain which is better.",
      },
      checks: {
        lookFors: [
          "Do pupils explain why borrowing usually costs extra?",
          "Do they treat debt without shame or jokes?",
          "Can they suggest ways to manage risk?",
        ],
        exitQuestion: "Finish the sentence: 'Before borrowing I should ...'",
      },
      sensitivityNote:
        "Some pupils live in households with debt worries. Keep the tone calm and factual, use only play tokens, and make clear that asking for help is a strength. Follow your school's safeguarding procedures if a pupil shares a concern.",
      homeLink:
        "Ask a trusted adult what they think people should think about before borrowing.",
      links: {
        moneyFramework: [FRAMEWORK.risks, FRAMEWORK.manage],
        pshe: [PSHE.safe, PSHE.feelings],
        maths: [MATHS.percent, MATHS.addSub, MATHS.fourOps],
      },
    }),
  },
]
