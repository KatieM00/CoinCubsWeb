import type { CurriculumModule } from '../../types'
import { defineLesson, FRAMEWORK, MATHS, PSHE } from './lessonHelpers'

export const weeks1to2: CurriculumModule[] = [
  // ---------------------------------------------------------------------------
  // WEEK 1: Earning and our class economy
  // ---------------------------------------------------------------------------
  {
    weekNumber: 1,
    moduleName: "Earning and Our Class Economy",
    weekSummary: "Where money comes from, how CubCoins are earned, and why we share some of what we earn.",
    learningObjectives: [
      "Explain where money comes from and why people earn it",
      "Describe how CubCoins are earned and where they go",
      "Work out 70% and 30% of an amount",
      "Give a reason why a community might share some of what it earns",
    ],
    mondayLesson: defineLesson({
      title: "Where Does Money Come From?",
      emoji: "💰",
      bigQuestion: "How do people get money, and what is it for?",
      lessonFocus:
        "Pupils discover why we use money instead of swapping, learn that most money is earned by doing something useful for others, and earn their first CubCoins in the class economy.",
      objectives: [
        "I can explain why money is easier to use than swapping things.",
        "I can name different ways people get money, and say which of them are earned.",
        "I can explain what a CubCoin is and describe how I can earn one.",
      ],
      priorLearning:
        "None needed. Pupils should be able to name some coins and notes. Pupils who are less confident can use the job cards for support.",
      keyVocabulary: [
        { word: "money", meaning: "Something everyone agrees has value, so we can swap work and goods fairly." },
        { word: "earn", meaning: "To get money in return for work or effort." },
        { word: "income", meaning: "All the money that comes in." },
        { word: "wage", meaning: "Money paid to someone for doing a job." },
        { word: "balance", meaning: "How much money you have at a particular moment." },
        { word: "class fund", meaning: "Money the whole class owns together." },
      ],
      materials: [
        "A pencil (or any small classroom object) for the starter",
        "Job cards: for example baker, bus driver, nurse, farmer, builder, vet, teacher, shopkeeper",
        "Sorting headings: 'earned from a job', 'earned by selling something', 'given as a gift'",
        "Mini whiteboards or sticky notes",
        "CoinCubs: Award page and Class Display",
        "A 'Money diary' page for each pupil (date, how I earned, how much)",
      ],
      teacherScript:
        "Today we are starting our very own class economy. Before we do, let's think about something we all use every day without thinking: money. Where does it come from, and why do we use it at all?",
      stages: [
        {
          name: "Starter: The swap problem",
          minutes: 5,
          teacherDoes:
            "Hold up a pencil. Say: 'I want a loaf of bread. Could I swap this pencil for one?' Take two or three answers. Then point out the problem: what if the baker doesn't want a pencil?",
          pupilsDo:
            "Talk to a partner for one minute: what is tricky about swapping things, and what could make it easier? Share ideas with the class.",
        },
        {
          name: "Teach: What is money for?",
          minutes: 7,
          teacherDoes:
            "Explain that money solves the swapping problem: everyone agrees it has value, so you can exchange it for anything. Hand out job cards and ask how each person earns money and what useful thing they do for others. Introduce 'earn': money you get in return for work or effort.",
          pupilsDo:
            "In pairs, sort the cards under the headings 'earned from a job', 'earned by selling something' and 'given as a gift'. Be ready to explain one choice.",
        },
        {
          name: "Main: Earning our first CubCoins",
          minutes: 13,
          teacherDoes:
            "Introduce CubCoins as our class money. Open the Award page and award CubCoins live for something genuinely positive you have seen this lesson, saying out loud why. Point out the Class Display and the activity ticker. Explain that when someone earns CubCoins they go to two places, a personal balance and the class fund, and that we will explore the rule on Friday.",
          pupilsDo:
            "In pairs, list five behaviours that deserve CubCoins (for example helping, effort, kindness, teamwork). Each pair shares one. As a class, agree the top five. Pupils start their Money diary with today's date and how they earned.",
          inCoinCubs:
            "Award page: choose a pupil, pick a reason (or type your own), choose an amount, then Submit. Watch the Class Display update.",
        },
        {
          name: "Plenary: Is it fair?",
          minutes: 5,
          teacherDoes:
            "Ask: 'Should everyone in the class have an equal chance to earn CubCoins?' Take a thumbs up, sideways or down. Ask one pupil from each view to explain.",
          pupilsDo:
            "Complete the sentence on a mini whiteboard: 'Money is earned when ...'. Hold it up.",
        },
      ],
      keyQuestions: [
        {
          question: "Why do we use money instead of swapping things?",
          modelAnswer:
            "Money lets people trade without finding someone who wants exactly what they have. Everyone agrees it has value.",
        },
        {
          question: "Name two ways people get money. Which of them are earned?",
          modelAnswer:
            "Wages from a job and money from selling something are earned. A gift is given without work.",
        },
        {
          question: "How can you earn CubCoins in our class?",
          modelAnswer: "By doing the positive things we agreed on, such as helping, trying hard and being kind.",
        },
        {
          question: "Is earning money the same as being given it?",
          modelAnswer:
            "No. Earning means you did something useful in return. A gift is given freely. Both are ways of getting money.",
        },
      ],
      misconceptions: [
        "Money just comes out of cash machines or off a card. (It has to come from somewhere first, usually earned.)",
        "Having a lot of money is the same as being happy or successful.",
        "CubCoins are a prize rather than a real way to practise how money works.",
      ],
      differentiation: {
        support:
          "Use picture job cards and sentence starters ('People earn money by ...'). Work with a partner. Sort only three cards.",
        core:
          "Sort the cards and explain at least one choice using the word 'earn'.",
        challenge:
          "Ask: why do different jobs earn different amounts? What about useful work that isn't paid, such as volunteering or caring for someone? Is it still valuable?",
      },
      checks: {
        lookFors: [
          "Do pupils use 'earn' correctly rather than just 'get'?",
          "Can they explain why money is easier than swapping?",
          "Do they suggest fair, realistic ways to earn CubCoins?",
        ],
        exitQuestion: "Complete the sentence: 'Money is earned when ...'",
      },
      sensitivityNote:
        "Do not ask pupils what their families do for work or how much they earn. Use the job cards. Say 'people earn money in many different ways' so no pupil feels singled out.",
      homeLink:
        "Talk to a trusted adult about a job that helps people in your community. What useful thing does the person do?",
      links: {
        moneyFramework: [FRAMEWORK.role, FRAMEWORK.manage],
        pshe: [PSHE.sources],
        maths: [MATHS.coins],
      },
    }),
    fridayLesson: defineLesson({
      title: "Our 70/30 Rule: Is It Fair?",
      emoji: "⚖️",
      bigQuestion: "Why does our class share some of what each person earns?",
      lessonFocus:
        "Pupils see the 70/30 split in action, calculate shares of an amount, and debate whether sharing is fair. This is the first step towards understanding tax and shared services.",
      objectives: [
        "I can work out 70% and 30% of an amount.",
        "I can explain what happens to a CubCoin I earn.",
        "I can give a reason why a community shares some of what its members earn.",
      ],
      priorLearning:
        "Monday: what money is, how it is earned, and that CubCoins go to a personal balance and a class fund.",
      keyVocabulary: [
        { word: "percentage", meaning: "A number out of 100. 70% means 70 out of every 100." },
        { word: "split", meaning: "To divide something into parts." },
        { word: "personal balance", meaning: "The CubCoins that belong to just you." },
        { word: "class fund", meaning: "The CubCoins we own together." },
        { word: "goal", meaning: "Something we are saving up to achieve." },
        { word: "fair", meaning: "Treating people in a way that is right and balanced." },
      ],
      materials: [
        "Ratio table on the board: earned / class fund / personal",
        "Split cards: amounts such as 10, 20, 30, 50 and 100 CC",
        "Mini whiteboards, three corner signs: '70/30', '50/50', 'keep it all'",
        "CoinCubs: Award page, Class Display, and Settings > Student Management to view a pupil's balance",
      ],
      teacherScript:
        "On Monday we earned CubCoins. Today we are going to find out exactly where they go, and then decide whether the rule is fair. Is it fair? That is for you to decide.",
      stages: [
        {
          name: "Starter: Recap",
          minutes: 5,
          teacherDoes:
            "Ask pupils to tell a partner two things they remember about earning money. Take two answers. Show the Class Display and ask: 'Where do you think the CubCoins go?'",
          pupilsDo: "Share a memory from Monday and predict where earned CubCoins go.",
        },
        {
          name: "Teach: How the split works",
          minutes: 8,
          teacherDoes:
            "Award 10 CubCoins to a volunteer and show that 7 go to the class fund and 3 to their personal balance. Build a ratio table: 10 → 7 and 3; 20 → 14 and 6; 50 → 35 and 15; 100 → 70 and 30. Show the shortcut: find 10% (divide by 10), then multiply by 7 for 70% and by 3 for 30%. Explain that a whole-class award goes 100% to the class fund.",
          pupilsDo:
            "Copy the ratio table. Predict the next row before the teacher reveals it.",
          inCoinCubs:
            "Award page to award 10 CC to a volunteer; then Settings > Student Management to show their balance, and the Class Display for the class fund.",
        },
        {
          name: "Main: Split calculator, then the fairness debate",
          minutes: 12,
          teacherDoes:
            "Give each pair split cards. They work out the class fund and personal share for each amount. Check two answers with the Award page. Then call the debate: move to the corner for '70/30', '50/50' or 'keep it all'. Ask each corner for one reason.",
          pupilsDo:
            "Calculate the splits and check with a partner. Then choose a corner in the debate and give a reason using 'because'.",
          inCoinCubs:
            "Challenge cards of 5, 15 and 25 CC show that CoinCubs rounds the class share down to whole coins (5 CC becomes 3 for the class and 2 for the pupil).",
        },
        {
          name: "Plenary: What could we use the class fund for?",
          minutes: 5,
          teacherDoes:
            "Ask pupils to suggest things the class fund could pay for. List them on the board. Keep the list: it feeds into setting a class goal in Week 3.",
          pupilsDo:
            "Write one idea on a sticky note and add it to the board. Finish the sentence: 'Sharing 70% helps because ...'",
        },
      ],
      keyQuestions: [
        {
          question: "If you earn 20 CubCoins, how many go to the class fund and how many are yours?",
          modelAnswer: "14 go to the class fund and 6 are mine. 10% of 20 is 2; 7 × 2 = 14 and 3 × 2 = 6.",
        },
        {
          question: "Why might a class share some of what each person earns?",
          modelAnswer:
            "Together we can afford bigger things that benefit everyone, which none of us could afford alone.",
        },
        {
          question: "Why does a whole-class award go 100% to the class fund?",
          modelAnswer: "Because the whole class earned it together, so it belongs to everyone.",
        },
        {
          question: "What would be unfair about keeping it all?",
          modelAnswer:
            "Some things, like class rewards, would never be affordable, and pupils who have fewer chances to earn would miss out.",
        },
      ],
      misconceptions: [
        "70% of 10 is 70. (Percentages are parts of an amount, not the amount.)",
        "Sharing means losing. (A shared pot can buy things no one could afford alone.)",
        "The CoinCubs split is a real tax rate. (Real taxes are much smaller. This is a model to explore sharing.)",
      ],
      differentiation: {
        support:
          "Use amounts of 10 and 20 only, with a number line or a 10-part bar model split into 7 and 3.",
        core:
          "Complete all split cards using the 10% method and explain the method.",
        challenge:
          "Try 5, 15 and 25 CC. Why does the app round down? Compare to rounding in real shops. Design a different split and justify it.",
      },
      checks: {
        lookFors: [
          "Do pupils find 10% first and scale up?",
          "Can they say what happens to a CubCoin they earn?",
          "Do their debate reasons mention community benefit as well as personal benefit?",
        ],
        exitQuestion: "Finish the sentence: 'I think sharing 70% with the class fund is ... because ...'",
      },
      sensitivityNote:
        "Use fictional pupils or the demo student when showing balances. Never project real pupils' personal balances on the Class Display or compare them.",
      homeLink:
        "Ask someone you trust: can you think of something people share the cost of, such as a park, a library or a bus service?",
      links: {
        moneyFramework: [FRAMEWORK.manage, FRAMEWORK.role],
        pshe: [PSHE.community, PSHE.sources],
        maths: [MATHS.percent, MATHS.equivalence, MATHS.multDiv],
      },
    }),
  },

  // ---------------------------------------------------------------------------
  // WEEK 2: Needs, wants and spending choices
  // ---------------------------------------------------------------------------
  {
    weekNumber: 2,
    moduleName: "Needs, Wants and Spending Choices",
    weekSummary: "Telling needs from wants, trade-offs, and judging what is good value.",
    learningObjectives: [
      "Sort needs and wants, and explain why people may decide differently",
      "Explain what is given up when we make a choice (opportunity cost)",
      "Compare prices and judge value for money",
      "Make a group spending decision and reflect on it",
    ],
    mondayLesson: defineLesson({
      title: "Needs, Wants and Trade-offs",
      emoji: "🛒",
      bigQuestion: "How do we decide what is worth spending money on?",
      lessonFocus:
        "Pupils separate needs from wants, discover that the answer can depend on the situation, and learn that every choice means giving something else up.",
      objectives: [
        "I can sort things into needs and wants and explain my thinking.",
        "I can explain that a want can sometimes be a need, depending on the situation.",
        "I can describe what I give up when I choose one thing over another.",
      ],
      priorLearning:
        "Week 1: how money is earned and that CubCoins go to a personal balance and a class fund.",
      keyVocabulary: [
        { word: "need", meaning: "Something you must have to live safely and healthily, such as food, water, warmth and shelter." },
        { word: "want", meaning: "Something nice to have but not essential." },
        { word: "choice", meaning: "Deciding between two or more options." },
        { word: "trade-off", meaning: "Giving up one thing to get another." },
        { word: "budget", meaning: "A plan for how much money to spend." },
      ],
      materials: [
        "Read-aloud list for the starter (water, trainers, a bed, a games console, a winter coat, a birthday cake)",
        "Class shop price cards: Line leader 10, Show & tell 15, Extra playtime 20, Free time 22, Homework pass 25, Movie afternoon 100",
        "Group recording sheet: 'I chose ... so I gave up ...'",
        "CoinCubs: Class Bank > Open Shop (browse only, do not buy)",
      ],
      teacherScript:
        "Every day we make choices about what to do with our money, our time and our energy. Today we are going to become expert choosers. We'll start with a question: how do you know whether you need something or just want it?",
      stages: [
        {
          name: "Starter: Stand up, sit down",
          minutes: 5,
          teacherDoes:
            "Read out the list one item at a time. Pupils stand if it is a need and stay seated if it is a want. When pupils disagree (the winter coat, the birthday cake), ask each side for a reason.",
          pupilsDo:
            "Stand or sit for each item. Give a reason when asked.",
        },
        {
          name: "Teach: Needs, wants and trade-offs",
          minutes: 7,
          teacherDoes:
            "Define need and want. Show that a coat is a need in a snowstorm but a want in summer, so the situation matters. Introduce trade-off: when you choose one thing you give up another. Show the Class Shop on screen and compare two items with similar prices: you can have one, not both.",
          pupilsDo:
            "Tell a partner one trade-off from their day (for example, choosing a book over a game at break).",
          inCoinCubs:
            "Class Bank > Open Shop: browse the catalogue and read out some prices. Do not buy anything.",
        },
        {
          name: "Main: The 40 CubCoin dilemma",
          minutes: 13,
          teacherDoes:
            "Each group has 40 CubCoins to 'spend' from the shop price cards. They choose items, rank them by importance, and write what they gave up. After eight minutes, hand out a surprise card: 'The class has run out of whiteboard pens and needs 15 CC for new ones.' Groups adjust their plan.",
          pupilsDo:
            "Choose and rank items within the 40 CC budget. Record 'I chose ... so I gave up ...'. Adapt the plan when the surprise card arrives.",
        },
        {
          name: "Plenary: Share a trade-off",
          minutes: 5,
          teacherDoes:
            "Ask three groups to share their hardest choice and what they gave up. Highlight that different groups made different choices and that is fine.",
          pupilsDo:
            "Share one trade-off. Complete the exit sentence on a mini whiteboard.",
        },
      ],
      keyQuestions: [
        {
          question: "What is the difference between a need and a want?",
          modelAnswer:
            "A need is something you must have to live safely and healthily. A want is something nice to have.",
        },
        {
          question: "Can the same thing be a need for one person and a want for another?",
          modelAnswer:
            "Yes. It depends on the situation. A coat is a need in the cold and a want on a hot day.",
        },
        {
          question: "What is a trade-off?",
          modelAnswer: "Giving up one thing in order to get another.",
        },
        {
          question: "Why is it fine for two groups to choose differently?",
          modelAnswer:
            "People have different priorities and situations, so a good choice for one person may not be the best for another.",
        },
      ],
      misconceptions: [
        "Anything I like a lot is a need.",
        "There is one right answer for what to buy. (Choices depend on priorities and situations.)",
        "If you can afford two things you never have to choose. (Money, time and space are always limited.)",
      ],
      differentiation: {
        support:
          "Use picture cards and sort into two piles first. Work with a smaller budget of 20 CC and fewer items.",
        core:
          "Complete the 40 CC activity and record at least one trade-off using 'so I gave up'.",
        challenge:
          "Rank items on a scale from 'need' to 'want'. Explain how a person's age, location or health might change the ranking.",
      },
      checks: {
        lookFors: [
          "Do pupils explain their sorting with reasons?",
          "Do they recognise that situations change whether something is a need?",
          "Do they name what they gave up when they chose something?",
        ],
        exitQuestion: "Finish the sentence: 'When I chose ___ I gave up ___.'",
      },
      sensitivityNote:
        "Pupils' homes differ. Do not ask what pupils own or what their families buy. Use the cards and shop items. Avoid language that suggests wants are 'bad' or needs are 'only for some people'.",
      homeLink:
        "Notice a choice someone at home makes today between two things. What did they give up?",
      links: {
        moneyFramework: [FRAMEWORK.manage, FRAMEWORK.consumer],
        pshe: [PSHE.needsWants, PSHE.choices],
        maths: [MATHS.addSub, MATHS.measure],
      },
    }),
    fridayLesson: defineLesson({
      title: "Spending Wisely: Prices and Value for Money",
      emoji: "🏷️",
      bigQuestion: "How do we know if something is good value?",
      lessonFocus:
        "Pupils compare prices, discover that the cheapest is not always the best value, and make a real class spending decision using the shop.",
      objectives: [
        "I can compare prices and work out the cost of one item or one person.",
        "I can explain what 'value for money' means.",
        "I can help a group make and explain a spending decision.",
      ],
      priorLearning:
        "Monday: needs, wants, trade-offs. Pupils will have seen the Class Shop and its prices.",
      keyVocabulary: [
        { word: "price", meaning: "How much something costs." },
        { word: "value for money", meaning: "Getting a good amount of benefit for the money you spend." },
        { word: "compare", meaning: "To look at things side by side to see how they are the same or different." },
        { word: "benefit", meaning: "A good thing that comes from a choice." },
        { word: "demand", meaning: "How many people want something." },
      ],
      materials: [
        "Starter cards: pack A (10 pencils for 50 CC) and pack B (4 pencils for 24 CC)",
        "Advice sheet: 'Our recommendation is ... because ...'",
        "Paper slips for the class vote",
        "CoinCubs: Class Bank > Open Shop; Class Display to show the class fund",
      ],
      teacherScript:
        "The cheapest option isn't always the best. Today we'll learn how to find out what is truly good value, and then make a real decision for the whole class.",
      stages: [
        {
          name: "Starter: Which is the better deal?",
          minutes: 5,
          teacherDoes:
            "Show the two pencil packs. Ask which is cheaper (pack B) and which is better value. Work out the cost per pencil: 5 CC and 6 CC.",
          pupilsDo:
            "Work out the cost of one pencil in each pack with a partner and decide which is better value.",
        },
        {
          name: "Teach: What makes something good value?",
          minutes: 7,
          teacherDoes:
            "Explain value for money: not just the lowest price, but quality, how long it lasts and how many people benefit. Compare 'Free time' (one pupil) with 'Movie afternoon' (the whole class): work out the cost per pupil. Explain that prices can change when many people want something (high demand).",
          pupilsDo:
            "Calculate the cost per pupil for a class reward. Suggest another reason a price might change.",
        },
        {
          name: "Main: Our class spending decision",
          minutes: 13,
          teacherDoes:
            "Groups of four act as advisers. Each group looks at two options from the shop, compares cost per pupil and who benefits, then writes a recommendation. Each group presents in 30 seconds. Hold a secret paper vote and count it. Complete the purchase in the shop. Point out the VAT line on the basket and tell pupils we will find out about it in Week 4. If the fund cannot cover the winner, record it as a class goal for Week 3.",
          pupilsDo:
            "Research two options, write a recommendation, present, then vote. Watch the purchase and notice the extra charge.",
          inCoinCubs:
            "Class Bank > Open Shop: choose 'Whole Class', add the winning item, review the basket (note the VAT line), then confirm.",
        },
        {
          name: "Plenary: How do we feel about our decision?",
          minutes: 5,
          teacherDoes:
            "Ask: 'Are you happy with the choice? Did anyone have a different favourite? What did we learn about choosing together?'",
          pupilsDo:
            "Finish the sentence on a mini whiteboard: 'Good value means ...'",
        },
      ],
      keyQuestions: [
        {
          question: "Is the cheapest option always the best value?",
          modelAnswer:
            "No. Value depends on quality, how long it lasts and how many people benefit, not only on the price.",
        },
        {
          question: "A reward costs 100 CC and 25 pupils will enjoy it. What is the cost per pupil?",
          modelAnswer: "4 CC per pupil. 100 ÷ 25 = 4.",
        },
        {
          question: "Why might the price of something change?",
          modelAnswer:
            "If lots of people want it (high demand) or there isn't much of it, the price can go up. If nobody wants it, the price may go down.",
        },
        {
          question: "How can a class make a fair decision about spending?",
          modelAnswer:
            "Listen to reasons, compare options, vote, and accept the result even if it wasn't your first choice.",
        },
      ],
      misconceptions: [
        "More expensive always means better.",
        "Cheapest always means best value.",
        "Prices stay the same forever.",
      ],
      differentiation: {
        support:
          "Use friendly numbers (cost per pupil with 20 pupils and 100 CC). Provide a recommendation sentence frame.",
        core:
          "Work out cost per item or per pupil and write a recommendation using 'because'.",
        challenge:
          "Why do prices rise when demand is high? Give a real example, such as holiday travel or seasonal fruit. What happens when prices of many things rise over time (inflation)?",
      },
      checks: {
        lookFors: [
          "Do pupils divide cost by quantity correctly?",
          "Do recommendations consider who benefits, not only the price?",
          "Do pupils accept the vote respectfully?",
        ],
        exitQuestion: "Finish the sentence: 'Good value means ...'",
      },
      sensitivityNote:
        "Avoid asking pupils about prices of things at home or what their families can afford. If a pupil's favourite is not chosen, acknowledge the disappointment and name it as a normal part of group decisions.",
      homeLink:
        "Next time you are somewhere with prices, find two similar things and see which gives the better value. Why?",
      links: {
        moneyFramework: [FRAMEWORK.consumer, FRAMEWORK.manage],
        pshe: [PSHE.needsWants, PSHE.choices],
        maths: [MATHS.measure, MATHS.multDiv, MATHS.addSub],
      },
    }),
  },
]
