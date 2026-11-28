import type { CurriculumModule } from '../../types'
import { defineLesson, FRAMEWORK, MATHS, PSHE } from './lessonHelpers'

export const weeks7to8: CurriculumModule[] = [
  // ---------------------------------------------------------------------------
  // WEEK 7: Smart and safe with money
  // ---------------------------------------------------------------------------
  {
    weekNumber: 7,
    moduleName: "Smart and Safe with Money",
    weekSummary: "Spotting how adverts persuade, asking smart shopper questions, and keeping money and personal information safe.",
    learningObjectives: [
      "Describe ways adverts try to persuade us",
      "Ask smart questions before buying",
      "Recognise a scam or an unsafe request and know what to do",
      "Name trusted adults who can help with money worries",
    ],
    mondayLesson: defineLesson({
      title: "Adverts and Persuasion: Be a Smart Shopper",
      emoji: "📣",
      bigQuestion: "How do adverts make us want things, and how can we choose wisely?",
      lessonFocus:
        "Pupils spot persuasion techniques, create and then crack an advert, and build a list of smart shopper questions.",
      objectives: [
        "I can name two ways an advert tries to persuade people.",
        "I can ask smart questions before deciding to buy.",
        "I can explain the difference between what an advert says and what a product really is.",
      ],
      priorLearning:
        "Week 2: needs, wants and value for money.",
      keyVocabulary: [
        { word: "advert", meaning: "A message that tries to get you to buy or do something." },
        { word: "persuade", meaning: "To try to make someone think or do something." },
        { word: "influence", meaning: "To affect what someone thinks or chooses." },
        { word: "slogan", meaning: "A short, catchy phrase used in an advert." },
        { word: "smart shopper", meaning: "Someone who thinks carefully before buying." },
      ],
      materials: [
        "Two or three example adverts for made-up products (printed or on screen, with no real brand names)",
        "Advert planning sheet",
        "Persuasion technique cards: celebrity, 'everyone has one', limited time, bright colours, catchy song",
        "Large paper and pens",
      ],
      teacherScript:
        "Adverts are everywhere: on screens, in shops, on the way to school. They are designed by clever people who want us to want things. Today you will learn their tricks, and become a smart shopper.",
      stages: [
        {
          name: "Starter: Spot the trick",
          minutes: 5,
          teacherDoes:
            "Show a made-up advert for 'Super Sparkle Shoes: Everyone has them! Only today!' Ask: 'What is this advert trying to make you feel?'",
          pupilsDo:
            "Share ideas with a partner about how the advert makes them feel.",
        },
        {
          name: "Teach: Persuasion techniques",
          minutes: 7,
          teacherDoes:
            "Introduce the technique cards with an example for each. Stress that adverts are not 'lies' but they show only the best side. Introduce smart shopper questions: Do I need it or want it? Can I afford it? What else could I do with the money? Is it good value?",
          pupilsDo:
            "Match techniques to the examples and add one of their own.",
        },
        {
          name: "Main: Create it, then crack it",
          minutes: 13,
          teacherDoes:
            "Groups invent a silly product (no brand names) and design a poster using at least two techniques. Groups then swap posters and 'crack' each other's advert by naming the techniques and asking three smart shopper questions.",
          pupilsDo:
            "Design the advert, swap, name the techniques and ask the questions.",
        },
        {
          name: "Plenary: Our smart shopper list",
          minutes: 5,
          teacherDoes:
            "Gather the best smart shopper questions on the board and agree a class top three.",
          pupilsDo:
            "Finish the sentence: 'Before I buy, I will ask ...'",
        },
      ],
      keyQuestions: [
        {
          question: "Name two ways adverts try to persuade us.",
          modelAnswer: "Using celebrities, saying 'everyone has one', time limits, bright colours or catchy songs.",
        },
        {
          question: "Why do adverts only show the best side?",
          modelAnswer: "Because the people making them want you to buy the product.",
        },
        {
          question: "What questions could a smart shopper ask?",
          modelAnswer: "Do I need it? Can I afford it? What else could I do with the money? Is it good value?",
        },
        {
          question: "Does an advert that makes you want something mean you need it?",
          modelAnswer: "No. Wanting something because of an advert is different from needing it.",
        },
      ],
      misconceptions: [
        "If it is on a big advert, it must be good.",
        "Adverts always tell the whole truth.",
        "Only children are influenced by adverts.",
      ],
      differentiation: {
        support:
          "Use pre-printed technique cards and a poster template with sentence starters.",
        core:
          "Use at least two techniques and ask three smart shopper questions.",
        challenge:
          "Identify who the advert is aimed at and why. Rewrite the advert so it is more honest and compare.",
      },
      checks: {
        lookFors: [
          "Can pupils name and explain at least two techniques?",
          "Do their questions focus on need, cost and value?",
          "Do they separate wanting from needing?",
        ],
        exitQuestion: "Finish the sentence: 'Before I buy, I will ask ...'",
      },
      sensitivityNote:
        "Avoid real brand names and avoid asking what pupils own or want. Be aware that some pupils feel pressure to have certain things. Normalise saying 'I choose not to'.",
      homeLink:
        "Spot an advert this week and tell someone at home which technique it used.",
      links: {
        moneyFramework: [FRAMEWORK.consumer, FRAMEWORK.risks],
        pshe: [PSHE.feelings, PSHE.needsWants],
        maths: [MATHS.measure],
      },
    }),
    fridayLesson: defineLesson({
      title: "Staying Safe with Money",
      emoji: "🛡️",
      bigQuestion: "How do we keep our money and personal information safe?",
      lessonFocus:
        "Pupils learn the Stop, Think, Ask routine, practise spotting scam messages (all fictional), consider in-app purchases, and identify trusted adults.",
      objectives: [
        "I can use Stop, Think, Ask when something feels unsafe.",
        "I can spot signs that a message might be a scam.",
        "I can name trusted adults I could ask for help.",
      ],
      priorLearning:
        "Monday: how adverts persuade. Week 6: risk.",
      keyVocabulary: [
        { word: "scam", meaning: "A trick to get your money or personal information." },
        { word: "personal information", meaning: "Private details such as your full name, address or passwords." },
        { word: "in-app purchase", meaning: "Spending real money inside a game or app." },
        { word: "trusted adult", meaning: "A grown-up who keeps you safe and helps you." },
        { word: "password", meaning: "A secret code that only you should know." },
      ],
      materials: [
        "Fictional message cards (for example, 'You won a prize! Send your address and password to claim it!')",
        "Stop, Think, Ask poster",
        "Feelings check cards (worried, excited, rushed, confused)",
        "Trusted adults web: pupils fill in their own",
      ],
      teacherScript:
        "Most of the time, money and the internet are safe and helpful. But some people try to trick others. Today you will learn a simple routine to protect yourself, and who to turn to.",
      stages: [
        {
          name: "Starter: Safe or not safe?",
          minutes: 5,
          teacherDoes:
            "Read statements: 'Share your password with a friend', 'Tell a stranger your address', 'Ask a trusted adult before buying in a game'. Pupils show thumbs up or down.",
          pupilsDo:
            "Decide and explain one answer to a partner.",
        },
        {
          name: "Teach: Stop, Think, Ask",
          minutes: 7,
          teacherDoes:
            "Teach the routine. Stop: do not click or reply. Think: Does this feel rushed, too good to be true, or ask for private details? Ask: tell a trusted adult. Link to feelings: scams often make people feel excited, rushed or scared. Explain that in-app purchases spend real money.",
          pupilsDo:
            "Practise the routine out loud with a partner.",
        },
        {
          name: "Main: Scam spotter",
          minutes: 13,
          teacherDoes:
            "Groups examine the fictional message cards and underline warning signs. They decide what to do using Stop, Think, Ask. Then pupils complete their trusted adults web. Remind them that if something has gone wrong, they will not be in trouble for asking.",
          pupilsDo:
            "Spot warning signs, plan what to do, and complete the trusted adults web privately.",
        },
        {
          name: "Plenary: Feelings check",
          minutes: 5,
          teacherDoes:
            "Hand out the feelings cards. Ask: 'Which feeling might be a warning sign?' Remind pupils of the school's route to share a worry.",
          pupilsDo:
            "Finish the sentence: 'If I feel unsure, I will ...'",
        },
      ],
      keyQuestions: [
        {
          question: "What does Stop, Think, Ask mean?",
          modelAnswer: "Stop before you click or reply, think about warning signs, and ask a trusted adult.",
        },
        {
          question: "Name two warning signs of a scam.",
          modelAnswer: "Being rushed, offers that seem too good to be true, or being asked for private details.",
        },
        {
          question: "Why should you ask an adult before spending in a game?",
          modelAnswer: "In-app purchases use real money, and an adult can help you decide.",
        },
        {
          question: "Will you be in trouble for telling a trusted adult?",
          modelAnswer: "No. Telling someone is the right thing to do, and they will want to help.",
        },
      ],
      misconceptions: [
        "Scams only trick silly people.",
        "If a message knows my name, it must be genuine.",
        "In-app coins are not real money.",
      ],
      differentiation: {
        support:
          "Use simple message cards with large warning words to underline. Practise the routine with a partner.",
        core:
          "Underline warning signs on all cards and decide what to do.",
        challenge:
          "Write your own fictional scam message and explain which warning signs to put in, then swap and spot them.",
      },
      checks: {
        lookFors: [
          "Can pupils recite and apply Stop, Think, Ask?",
          "Do they name genuine warning signs?",
          "Can they name at least one trusted adult?",
        ],
        exitQuestion: "Finish the sentence: 'If I feel unsure, I will ...'",
      },
      sensitivityNote:
        "Some pupils may have experienced a real scam, or may have worries about who is trustworthy. Use only fictional messages. Follow your school's safeguarding procedures if a pupil makes a disclosure, and make sure no pupil has to share names of their trusted adults aloud.",
      homeLink:
        "Share the Stop, Think, Ask routine with someone at home.",
      links: {
        moneyFramework: [FRAMEWORK.risks, FRAMEWORK.consumer],
        pshe: [PSHE.safe, PSHE.feelings],
        maths: [MATHS.measure],
      },
    }),
  },

  // ---------------------------------------------------------------------------
  // WEEK 8: Sharing and looking back
  // ---------------------------------------------------------------------------
  {
    weekNumber: 8,
    moduleName: "Sharing and Looking Back",
    weekSummary: "Spend, save and share: how money can help others, and a review of the whole money journey.",
    learningObjectives: [
      "Explain three ways to use money: spend, save and share",
      "Describe how giving can help a community",
      "Recall the key ideas from the programme",
      "Reflect on what I have learned and what I would still like to learn",
    ],
    mondayLesson: defineLesson({
      title: "Spend, Save, Share: Money That Helps Others",
      emoji: "💚",
      bigQuestion: "How can money be used to help other people?",
      lessonFocus:
        "Pupils explore the three jars of spending, saving and sharing, and plan a kindness project for the class.",
      objectives: [
        "I can explain the difference between spending, saving and sharing.",
        "I can give an example of how sharing money or time can help others.",
        "I can help plan a class kindness project.",
      ],
      priorLearning:
        "Weeks 1 to 7. In particular Week 3 saving goals and Week 4 shared responsibility.",
      keyVocabulary: [
        { word: "share", meaning: "To give some of what you have to help others." },
        { word: "donate", meaning: "To give money or things to help a cause." },
        { word: "charity", meaning: "An organisation that raises money to help people, animals or places." },
        { word: "community", meaning: "A group of people who live, work or learn together." },
        { word: "generous", meaning: "Willing to give to others." },
      ],
      materials: [
        "Three labelled jars or boxes: Spend, Save, Share",
        "Paper play tokens",
        "Kindness project ideas board",
        "Project planner sheet: what, who it helps, cost, who does what",
        "CoinCubs: Settings > Funds and Goals (optional)",
      ],
      teacherScript:
        "We have learned to earn, spend, save and budget. There is one more thing money can do: help other people. Today we think about how.",
      stages: [
        {
          name: "Starter: Three jars",
          minutes: 5,
          teacherDoes:
            "Show three jars labelled Spend, Save and Share. Ask pupils what each is for. Give each pair 10 play tokens to divide between the jars and explain their split to a partner.",
          pupilsDo:
            "Divide the tokens and explain the reasoning. Different splits are fine.",
        },
        {
          name: "Teach: Ways of sharing",
          minutes: 7,
          teacherDoes:
            "Explain that sharing can be money, time or skills: donating, volunteering, helping a neighbour. Give examples of charities that help animals, nature and people. Avoid making the discussion about 'poor people' and focus on communities helping each other.",
          pupilsDo:
            "Suggest ways to share that do not cost money.",
        },
        {
          name: "Main: Plan a kindness project",
          minutes: 13,
          teacherDoes:
            "Groups plan a kindness project for the school or community (for example, a card-making day, a litter pick, or a book swap). They complete the planner, estimate costs, and share ideas. The class votes on a project. If it needs funds, create a goal in Settings and link it to the class fund.",
          pupilsDo:
            "Plan, estimate costs, present and vote.",
          inCoinCubs:
            "Settings > Funds and Goals: create a goal for the chosen project if it needs CubCoins. This is optional.",
        },
        {
          name: "Plenary: How does it feel?",
          minutes: 5,
          teacherDoes:
            "Ask: 'How might it feel to help someone?' Note that giving is a choice and nobody should feel pressured.",
          pupilsDo:
            "Finish the sentence: 'Sharing can help by ...'",
        },
      ],
      keyQuestions: [
        {
          question: "What are the three things we can do with money?",
          modelAnswer: "Spend it, save it and share it.",
        },
        {
          question: "Can you share without money? Give an example.",
          modelAnswer: "Yes, by giving time or skills, such as helping a neighbour or volunteering.",
        },
        {
          question: "Why might a community want to help others?",
          modelAnswer: "Because everyone benefits when people support each other.",
        },
        {
          question: "Should anyone be forced to give?",
          modelAnswer: "No. Sharing is a choice, and everyone can choose how and when.",
        },
      ],
      misconceptions: [
        "Only rich people can share.",
        "Sharing means you have to give lots.",
        "Sharing is only about money.",
      ],
      differentiation: {
        support:
          "Provide a list of project ideas to choose from and a pre-filled planner.",
        core:
          "Complete the planner and estimate the cost.",
        challenge:
          "Work out how many weeks of class fund the project needs and plan how to raise extra.",
      },
      checks: {
        lookFors: [
          "Do pupils recognise sharing as time and skills as well as money?",
          "Do they treat giving as a choice?",
          "Do their plans include who is helped and how?",
        ],
        exitQuestion: "Finish the sentence: 'Sharing can help by ...'",
      },
      sensitivityNote:
        "Some pupils' families may rely on support from charities. Avoid language that frames people as 'the poor' or 'those in need' and do not ask pupils about their own experiences. Giving must never be compulsory.",
      homeLink:
        "Think of one kind thing you could do for someone this week that costs nothing.",
      links: {
        moneyFramework: [FRAMEWORK.role, FRAMEWORK.manage],
        pshe: [PSHE.giving, PSHE.community],
        maths: [MATHS.addSub, MATHS.measure],
      },
    }),
    fridayLesson: defineLesson({
      title: "Our Money Journey: Review and Celebrate",
      emoji: "🎉",
      bigQuestion: "What have we learned about money, and what will we do with it?",
      lessonFocus:
        "Pupils review the whole programme, connect the ideas in a concept map, create a My Money Journey poster, and reflect on their own learning.",
      objectives: [
        "I can explain the main ideas we have learned about money.",
        "I can show how ideas such as earning, saving and budgeting connect.",
        "I can say what I am proud of and what I want to learn next.",
      ],
      priorLearning:
        "All of Weeks 1 to 8.",
      keyVocabulary: [
        { word: "earn", meaning: "To get money for work or effort." },
        { word: "budget", meaning: "A plan for spending and saving." },
        { word: "interest", meaning: "Extra money for saving." },
        { word: "tax", meaning: "Money paid to fund shared services." },
        { word: "risk", meaning: "The chance something could go wrong." },
        { word: "share", meaning: "To give to help others." },
      ],
      materials: [
        "Word cards for the relay (earn, need, want, save, goal, tax, budget, interest, risk, scam, share)",
        "Large paper for concept maps",
        "My Money Journey poster or comic template",
        "Self-assessment sheet with smiley faces or a 1 to 3 scale",
        "CoinCubs: Class Display to show the class fund and goals",
      ],
      teacherScript:
        "Eight weeks ago we began our class economy. Look at how far we have come. Today we celebrate what we know, and think about what comes next.",
      stages: [
        {
          name: "Starter: Money words relay",
          minutes: 5,
          teacherDoes:
            "Hold up word cards one at a time. Teams race to give a definition or an example. Award points for clear answers, not for speed alone.",
          pupilsDo:
            "Work as a team to define each word.",
        },
        {
          name: "Teach: Joining the ideas up",
          minutes: 7,
          teacherDoes:
            "Model the start of a concept map with 'money' in the centre: earn leads to budget, which leads to spend, save and share, with tax, risk and safety linking around them. Show the Class Display and celebrate what the class achieved together.",
          pupilsDo:
            "Add one link and explain it to a partner.",
          inCoinCubs:
            "Class Display: show the class fund, goals and activity ticker to celebrate achievements.",
        },
        {
          name: "Main: My Money Journey",
          minutes: 13,
          teacherDoes:
            "Pupils create a poster or comic showing their own money journey: one thing they learned from each stage and one tip they would give a younger pupil. They then complete the self-assessment. Invite volunteers to share.",
          pupilsDo:
            "Complete the poster or comic and the self-assessment.",
        },
        {
          name: "Plenary: Celebrate",
          minutes: 5,
          teacherDoes:
            "Give pupils a moment to appreciate each other's work. Ask: 'What are you most proud of? What do you still want to learn?'",
          pupilsDo:
            "Finish the sentence: 'I am proud that I ... and next I want to learn ...'",
        },
      ],
      keyQuestions: [
        {
          question: "Which idea about money has been most useful to you?",
          modelAnswer: "Pupils' own answers, with a reason that links to something they learned.",
        },
        {
          question: "How do earning, budgeting and saving connect?",
          modelAnswer: "We earn money, plan a budget for it, and set some aside to save or share.",
        },
        {
          question: "What is one tip you would give a younger pupil?",
          modelAnswer: "For example: ask whether it is a need or a want, or use Stop, Think, Ask.",
        },
        {
          question: "What do you still want to find out?",
          modelAnswer: "Pupils' own answers, which can guide future learning.",
        },
      ],
      misconceptions: [
        "Financial learning is finished once the course ends.",
        "There is one right way to manage money.",
        "Only adults need to think about money.",
      ],
      differentiation: {
        support:
          "Provide a poster template with prompts and a word bank. Use the comic format with four panels.",
        core:
          "Complete the poster with one idea from each stage and a tip.",
        challenge:
          "Explain how two ideas interact (for example, how budgeting helps saving) and suggest a next step for the class economy.",
      },
      checks: {
        lookFors: [
          "Can pupils use the key vocabulary correctly?",
          "Do their concept maps show links between ideas?",
          "Does the self-assessment give an honest picture of their confidence?",
        ],
        exitQuestion: "Finish the sentence: 'I am proud that I ... and next I want to learn ...'",
      },
      sensitivityNote:
        "Keep the self-assessment private. Celebrate effort and understanding rather than who has the most CubCoins.",
      homeLink:
        "Teach one idea from this programme to someone at home.",
      links: {
        moneyFramework: [FRAMEWORK.manage, FRAMEWORK.consumer, FRAMEWORK.risks, FRAMEWORK.role],
        pshe: [PSHE.sources, PSHE.choices, PSHE.lookAfter, PSHE.giving],
        maths: [MATHS.addSub, MATHS.percent, MATHS.data],
      },
    }),
  },
]
