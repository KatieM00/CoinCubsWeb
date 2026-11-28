import type { CurriculumModule } from '../../types'
import { defineLesson, FRAMEWORK, MATHS, PSHE } from './lessonHelpers'

export const weeks3to4: CurriculumModule[] = [
  // ---------------------------------------------------------------------------
  // WEEK 3: Saving and goals
  // ---------------------------------------------------------------------------
  {
    weekNumber: 3,
    moduleName: "Saving and Goals",
    weekSummary: "Why people save, how planning ahead works, and setting a class savings goal together.",
    learningObjectives: [
      "Explain why people save and what a savings goal is",
      "Work out how long it takes to save for something",
      "Weigh up spending now against saving for later",
      "Help the class agree on and track a savings goal",
    ],
    mondayLesson: defineLesson({
      title: "One Marshmallow Now or Two Later?",
      emoji: "🎯",
      bigQuestion: "Why might waiting be worth it?",
      lessonFocus:
        "Pupils explore the choice between a smaller reward now and a bigger one later, learn that planning and trust matter as much as willpower, and work out how long a saving plan takes.",
      objectives: [
        "I can explain why someone might choose to save instead of spending now.",
        "I can work out how many weeks it takes to save for something.",
        "I can describe something that makes waiting easier.",
      ],
      priorLearning:
        "Week 2: needs, wants, trade-offs and shop prices.",
      keyVocabulary: [
        { word: "save", meaning: "To keep money to use later instead of spending it now." },
        { word: "savings goal", meaning: "Something specific you are saving up to get." },
        { word: "delayed gratification", meaning: "Waiting for a bigger reward instead of taking a smaller one now." },
        { word: "plan", meaning: "Deciding the steps to reach a goal." },
        { word: "target", meaning: "The amount you need to reach your goal." },
      ],
      materials: [
        "A small treat or sticker for the starter (check for allergies before using any food)",
        "Saving plan cards with fictional characters (for example, Sam saves 5 CC a week for a 40 CC item)",
        "Squared paper or a weekly progress chart",
        "Mini whiteboards",
      ],
      teacherScript:
        "Imagine I offer you one sticker right now, or two stickers if you can wait until the end of the lesson. What would you choose, and why? There's no wrong answer, but there is a lot to think about.",
      stages: [
        {
          name: "Starter: Sticker choice",
          minutes: 5,
          teacherDoes:
            "Offer the choice: one sticker now or two at the end of the lesson. Take a show of hands. Ask a pupil from each side to explain. Make clear that both choices are reasonable.",
          pupilsDo:
            "Choose, then explain your reason to a partner.",
        },
        {
          name: "Teach: Why save, and what helps?",
          minutes: 7,
          teacherDoes:
            "Explain that saving means keeping money for later. Introduce savings goal. Discuss what makes waiting easier: knowing the reward is real and will happen (trust), having a plan, having a visible goal, and being distracted. Stress that it is not just about 'being good at waiting'.",
          pupilsDo:
            "Suggest things that would help someone wait. Add them to a class list.",
        },
        {
          name: "Main: Saving plans",
          minutes: 13,
          teacherDoes:
            "Hand out saving plan cards. Show how to calculate weeks: price ÷ weekly saving. Pupils work out each plan, record the weeks, and draw a simple progress chart. Ask: 'What could speed it up? What could slow it down?'",
          pupilsDo:
            "Calculate the number of weeks for each plan. Draw a progress bar or chart. Suggest one change that would reach the goal sooner.",
        },
        {
          name: "Plenary: What would you save for?",
          minutes: 5,
          teacherDoes:
            "Ask pupils to think of something they might save for (a book, a trip, a gift). Remind them they do not have to share personal details. Preview Friday: the class will choose a goal together.",
          pupilsDo:
            "Finish the sentence on a mini whiteboard: 'Saving helps because ...'",
        },
      ],
      keyQuestions: [
        {
          question: "Why might someone choose to wait for a bigger reward?",
          modelAnswer: "They can get more or something better later, if they trust the reward will come.",
        },
        {
          question: "Sam saves 5 CC a week for a 40 CC item. How many weeks will it take?",
          modelAnswer: "8 weeks. 40 ÷ 5 = 8.",
        },
        {
          question: "What makes waiting easier?",
          modelAnswer: "A clear goal, a plan, trusting the reward will arrive, and keeping busy.",
        },
        {
          question: "When might it be better to spend now instead of save?",
          modelAnswer: "When something is a real need, or if the price or chance will disappear.",
        },
      ],
      misconceptions: [
        "Saving means never spending.",
        "People who wait are just better at self-control. (Trust and planning matter a great deal.)",
        "Saving a little does not matter.",
      ],
      differentiation: {
        support:
          "Use plans with friendly numbers (a 20 CC item at 5 CC a week). Provide a number line to count up in fives.",
        core:
          "Calculate weeks for all plans and draw a progress chart.",
        challenge:
          "What if the saver spends some each week? Work out how that changes the time. Compare two savers with different weekly amounts.",
      },
      checks: {
        lookFors: [
          "Do pupils divide the price by the weekly saving correctly?",
          "Can they give reasons beyond 'it's good to wait'?",
          "Do they recognise that both choices in the starter were reasonable?",
        ],
        exitQuestion: "Finish the sentence: 'Saving helps because ...'",
      },
      sensitivityNote:
        "Some pupils may have little chance to save at home. Use fictional characters and class examples. Do not ask pupils how much they save or what they have. Check for allergies before using any food in the starter.",
      homeLink:
        "Ask a trusted adult: have you ever saved up for something? How did you keep going?",
      links: {
        moneyFramework: [FRAMEWORK.manage, FRAMEWORK.risks],
        pshe: [PSHE.choices, PSHE.lookAfter],
        maths: [MATHS.multDiv, MATHS.data],
      },
    }),
    fridayLesson: defineLesson({
      title: "Our Class Savings Goal",
      emoji: "🏆",
      bigQuestion: "What should our class save up for together?",
      lessonFocus:
        "Pupils use evidence from the Class Bank to choose a class savings goal, vote fairly, and track progress as a fraction and percentage.",
      objectives: [
        "I can use evidence to support a suggestion.",
        "I can take part in a fair secret vote.",
        "I can show progress towards a goal as a fraction and a percentage.",
      ],
      priorLearning:
        "Monday: saving plans and calculating weeks. Week 1 plenary list of ideas for the class fund.",
      keyVocabulary: [
        { word: "evidence", meaning: "Facts that help show something is true." },
        { word: "proposal", meaning: "A suggestion put forward for a group to decide." },
        { word: "ballot", meaning: "A secret vote." },
        { word: "progress", meaning: "How far we have come towards a goal." },
        { word: "fraction", meaning: "A part of a whole, such as 3 out of 10." },
      ],
      materials: [
        "Idea list from Week 1",
        "Pitch planning sheet: 'We should save for ... because ...'",
        "Paper ballot slips and a ballot box",
        "Fraction strips or a 100 square",
        "CoinCubs: Class Bank (this week's income), Settings > Funds and Goals, Class Display",
      ],
      teacherScript:
        "Today our class will choose something to save for together. We'll use facts from our Class Bank, make our case, and decide fairly.",
      stages: [
        {
          name: "Starter: What do we have?",
          minutes: 5,
          teacherDoes:
            "Open the Class Bank, filter to This Week, and read out how much has come in. Ask: 'How long might it take to save for something big?'",
          pupilsDo:
            "Estimate with a partner how many weeks a 100 CC goal would take at the current pace.",
          inCoinCubs:
            "Class Bank: filter 'This Week' to see income and the running balance.",
        },
        {
          name: "Teach: Making a good proposal",
          minutes: 5,
          teacherDoes:
            "Model a pitch: 'We should save for X because it benefits everyone, costs Y and would take about Z weeks.' Show that a good proposal uses evidence and considers everyone.",
          pupilsDo:
            "Listen to the model pitch and spot the three parts: what, why and how long.",
        },
        {
          name: "Main: Pitch, ballot and goal",
          minutes: 15,
          teacherDoes:
            "Groups prepare a 30-second pitch from the idea list. Each pitches. Hold a secret ballot using paper slips and count publicly. Create the winning goal in the app and talk through the progress as a fraction (for example, 20 of 100 is 1/5) and a percentage (20%).",
          pupilsDo:
            "Plan and deliver a pitch, vote by secret ballot, and calculate progress towards the goal as a fraction and percentage.",
          inCoinCubs:
            "Settings > Funds and Goals > create a goal: enter a name, a target amount and a short description. Show it on the Class Display.",
        },
        {
          name: "Plenary: Accepting the result",
          minutes: 5,
          teacherDoes:
            "Ask: 'How should we feel if our idea didn't win? How can we still be part of the goal?' Celebrate the effort in the pitches.",
          pupilsDo:
            "Finish the sentence: 'A fair way to decide is ...'",
        },
      ],
      keyQuestions: [
        {
          question: "Why is a secret ballot fair?",
          modelAnswer: "Nobody can pressure you, so you can vote for what you truly think is best.",
        },
        {
          question: "The goal is 100 CC and we have 20 CC. What fraction and percentage is saved?",
          modelAnswer: "1/5 or 20%.",
        },
        {
          question: "What makes a good proposal?",
          modelAnswer: "It says what, why, how much and how long, and benefits the whole class.",
        },
        {
          question: "What if your idea does not win?",
          modelAnswer: "You can accept the result, support the goal and bring ideas next time.",
        },
      ],
      misconceptions: [
        "The loudest or most popular pitch is always the best.",
        "If my idea loses, my vote was wasted.",
        "Percentage means the same as the number of coins.",
      ],
      differentiation: {
        support:
          "Provide a pitch frame and use a goal of 100 CC so percentages are easy to read.",
        core:
          "Write and deliver a pitch with a reason, then express progress as a fraction.",
        challenge:
          "Calculate progress as a percentage for awkward targets such as 80 or 150 CC. Predict the date the goal will be reached if income stays the same.",
      },
      checks: {
        lookFors: [
          "Do pitches include evidence and consider the whole class?",
          "Do pupils express progress correctly as a fraction and a percentage?",
          "Do pupils respond respectfully to the vote?",
        ],
        exitQuestion: "Finish the sentence: 'A fair way to decide is ...'",
      },
      sensitivityNote:
        "Pupils may feel disappointed if their idea does not win. Name this as normal. Keep ballots secret and avoid asking who voted for what.",
      homeLink:
        "Ask someone you trust how their household decides things together. Is there a vote, or a conversation?",
      links: {
        moneyFramework: [FRAMEWORK.manage, FRAMEWORK.role],
        pshe: [PSHE.community, PSHE.choices],
        maths: [MATHS.percent, MATHS.equivalence, MATHS.data],
      },
    }),
  },

  // ---------------------------------------------------------------------------
  // WEEK 4: Tax and shared responsibility
  // ---------------------------------------------------------------------------
  {
    weekNumber: 4,
    moduleName: "Tax and Shared Responsibility",
    weekSummary: "What tax is, how a percentage is calculated, and how a community shares a pot of money fairly.",
    learningObjectives: [
      "Explain what tax is and why a community collects it",
      "Calculate 20% of an amount",
      "Describe how shared money can be spent for the benefit of everyone",
      "Take part in a fair discussion about shared spending",
    ],
    mondayLesson: defineLesson({
      title: "What Is Tax, and Why Do We Pay It?",
      emoji: "🏛️",
      bigQuestion: "Why do people pay extra when they buy things?",
      lessonFocus:
        "Pupils investigate the VAT line seen in the Class Shop, learn what tax is for, and calculate 20% of an amount.",
      objectives: [
        "I can explain what tax is and give an example of what it pays for.",
        "I can calculate 20% of an amount.",
        "I can explain the difference between the price and the total I pay.",
      ],
      priorLearning:
        "Week 2: shop prices and the VAT line on the basket. Week 1: sharing and percentages.",
      keyVocabulary: [
        { word: "tax", meaning: "Money that people and businesses pay to the government to fund shared services." },
        { word: "VAT", meaning: "A tax added to the price of many things we buy. In the UK it is usually 20%." },
        { word: "public services", meaning: "Things everyone can use, such as schools, roads, libraries and hospitals." },
        { word: "subtotal", meaning: "The total before any extra charge is added." },
        { word: "total", meaning: "The final amount to pay." },
      ],
      materials: [
        "Screenshot or printout of the Class Shop basket showing the VAT line",
        "Calculation cards (items priced 10, 20, 40, 50, 100, 200 CC)",
        "Pictures of public services (school, library, park, hospital, road)",
        "Mini whiteboards",
      ],
      teacherScript:
        "Last time we bought something from the Class Shop. Did you spot something odd at the checkout? The price was higher than the label. Today we find out why.",
      stages: [
        {
          name: "Starter: The mystery charge",
          minutes: 5,
          teacherDoes:
            "Show the basket screenshot. Ask: 'The item said 20 CC. Why does the total say 24?' Take predictions without confirming.",
          pupilsDo:
            "Discuss in pairs and write a prediction.",
        },
        {
          name: "Teach: What is tax?",
          minutes: 7,
          teacherDoes:
            "Explain that tax is money paid to the government to provide things everyone shares, such as roads, schools and libraries. Show the pictures and ask pupils to match each to a service. Explain VAT: in the UK, many things carry an extra 20%. Note that not everything has VAT and that the 70/30 split is our class model, not a real tax rate.",
          pupilsDo:
            "Match pictures to public services and suggest one more.",
        },
        {
          name: "Main: Calculating 20%",
          minutes: 13,
          teacherDoes:
            "Teach three routes to 20%: find 10% then double it; divide by 5; or work backwards from the total. Pupils use the calculation cards to work out the VAT and total for each item. Check with a shop example.",
          pupilsDo:
            "Calculate VAT and total for each card using at least two methods and compare answers.",
          inCoinCubs:
            "Class Bank > Open Shop: show the basket for a 20 CC item to confirm the VAT is 4 CC and the total is 24 CC. Do not complete a purchase.",
        },
        {
          name: "Plenary: Fair or not?",
          minutes: 5,
          teacherDoes:
            "Ask: 'Is it fair that everyone pays the same percentage? What would happen if no one paid tax?'",
          pupilsDo:
            "Finish the sentence: 'Tax helps because ...'",
        },
      ],
      keyQuestions: [
        {
          question: "What is tax?",
          modelAnswer: "Money paid to the government to provide services that everyone shares.",
        },
        {
          question: "An item costs 40 CC with 20% VAT. What is the VAT and the total?",
          modelAnswer: "10% of 40 is 4, so 20% is 8. The total is 48 CC.",
        },
        {
          question: "Name two things tax helps to pay for.",
          modelAnswer: "For example schools, roads, libraries, hospitals and parks.",
        },
        {
          question: "Why does the total differ from the price on the label?",
          modelAnswer: "Because VAT is added at the checkout.",
        },
      ],
      misconceptions: [
        "Tax is a fine or a punishment.",
        "The shopkeeper keeps the tax. (It goes to the government.)",
        "All items have 20% VAT. (Some things have a lower rate or none.)",
      ],
      differentiation: {
        support:
          "Use items of 10, 20 and 50 CC, and a hundred square to shade 10% then double it.",
        core:
          "Calculate VAT and total for all cards with the 10%-and-double method.",
        challenge:
          "Work backwards: the total is 60 CC with 20% VAT. What was the original price? Explain your method.",
      },
      checks: {
        lookFors: [
          "Do pupils find 10% first and double it?",
          "Can they distinguish the price, the VAT and the total?",
          "Can they name a public service tax helps to pay for?",
        ],
        exitQuestion: "Finish the sentence: 'Tax helps because ...'",
      },
      sensitivityNote:
        "Do not ask pupils about their families' taxes or incomes. Keep to the class model and public services everyone can see.",
      homeLink:
        "Look at a receipt with an adult's permission. Can you find a line showing VAT?",
      links: {
        moneyFramework: [FRAMEWORK.role, FRAMEWORK.consumer],
        pshe: [PSHE.community, PSHE.sources],
        maths: [MATHS.percent, MATHS.equivalence, MATHS.fourOps],
      },
    }),
    fridayLesson: defineLesson({
      title: "Spending Our Shared Pot Fairly",
      emoji: "🗳️",
      bigQuestion: "How should a community decide how to use its shared money?",
      lessonFocus:
        "Pupils role-play a council meeting, weigh competing proposals against a limited budget, and learn how communities decide fairly.",
      objectives: [
        "I can explain why a community has to prioritise how it spends shared money.",
        "I can take part in a fair discussion and listen to other views.",
        "I can explain a decision using reasons.",
      ],
      priorLearning:
        "Monday: what tax is and what it pays for. Weeks 2 and 3: trade-offs and fair voting.",
      keyVocabulary: [
        { word: "council", meaning: "A group chosen to make decisions for a community." },
        { word: "budget", meaning: "The total amount available to spend." },
        { word: "priority", meaning: "Something that matters most and comes first." },
        { word: "proposal", meaning: "A suggestion for a group to decide." },
        { word: "compromise", meaning: "When each side gives up something to agree." },
      ],
      materials: [
        "Role cards: mayor (chairs), treasurer (keeps count), citizens",
        "Proposal cards for a pretend town with costs totalling more than the budget (for example park 40, library 30, bus stop 20, playground 50, bins 10)",
        "A pretend budget of 100 CC",
        "Paper ballot slips",
      ],
      teacherScript:
        "Imagine our class is a small town with 100 CubCoins in the shared pot. There are more good ideas than money. How will we decide?",
      stages: [
        {
          name: "Starter: Too many good ideas",
          minutes: 5,
          teacherDoes:
            "Show the five proposal cards with their costs. Ask: 'Can we afford them all?' Add up the costs to show they total 150 CC but the budget is 100 CC.",
          pupilsDo:
            "Add up the costs and say how much too much it is.",
        },
        {
          name: "Teach: How councils decide",
          minutes: 5,
          teacherDoes:
            "Explain that councils listen to people, compare options, and vote. Introduce the roles. Establish the rules for the discussion: one person speaks at a time, give a reason, respect the result.",
          pupilsDo:
            "Agree the discussion rules and choose or be given roles.",
        },
        {
          name: "Main: The council meeting",
          minutes: 15,
          teacherDoes:
            "Run the meeting. Each group argues for its proposal for 30 seconds. The treasurer tracks the total. Pupils discuss which to combine or drop. Hold a paper ballot on the final package. Announce the result and the total spent.",
          pupilsDo:
            "Argue for a proposal using reasons, listen to others, vote in secret and accept the outcome.",
        },
        {
          name: "Plenary: Looking back",
          minutes: 5,
          teacherDoes:
            "Ask: 'Did everyone get what they wanted? Was the process fair? What would you change?'",
          pupilsDo:
            "Finish the sentence: 'A good decision for a community ...'",
        },
      ],
      keyQuestions: [
        {
          question: "Why can't a community pay for everything?",
          modelAnswer: "The money is limited, so it has to be used for the things that matter most.",
        },
        {
          question: "The proposals cost 150 CC but the budget is 100 CC. What must happen?",
          modelAnswer: "Some proposals must be dropped, reduced or combined to fit the budget.",
        },
        {
          question: "What makes a decision fair?",
          modelAnswer: "Everyone has a say, reasons are heard and the result is respected.",
        },
        {
          question: "What is a compromise?",
          modelAnswer: "When people give up a little so that the group can agree.",
        },
      ],
      misconceptions: [
        "Whoever argues loudest should win.",
        "A decision is unfair if it is not my favourite.",
        "Governments have unlimited money.",
      ],
      differentiation: {
        support:
          "Give a script for the pitch and limit the proposals to three. Pair with a supportive partner.",
        core:
          "Take a role, give a reason and help calculate the total.",
        challenge:
          "Propose a compromise package, calculate the leftover, and justify how it helps most people.",
      },
      checks: {
        lookFors: [
          "Do pupils give reasons and listen to others?",
          "Can they add costs and compare them to the budget?",
          "Do they accept the result respectfully?",
        ],
        exitQuestion: "Finish the sentence: 'A good decision for a community ...'",
      },
      sensitivityNote:
        "Use the pretend town, not real local issues that may touch pupils' lives. Handle disappointment calmly and keep ballots secret.",
      homeLink:
        "Find one thing in your community that people share, such as a park or library. Who helps pay for it?",
      links: {
        moneyFramework: [FRAMEWORK.role, FRAMEWORK.manage],
        pshe: [PSHE.community, PSHE.needsWants],
        maths: [MATHS.addSub, MATHS.measure],
      },
    }),
  },
]
