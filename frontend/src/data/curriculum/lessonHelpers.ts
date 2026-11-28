import type {
  CurriculumLinks,
  Differentiation,
  KeyQuestion,
  Lesson,
  LessonChecks,
  LessonStage,
  VocabularyItem,
} from '../../types'

/**
 * Everything a teacher needs for one 30-minute lesson. `defineLesson` turns this
 * into the `Lesson` shape the rest of the app uses, filling in the older
 * fields (teacher script, activities, structure text) so nothing else breaks.
 */
export type LessonInput = {
  title: string
  emoji: string
  bigQuestion: string
  lessonFocus: string
  objectives: string[]
  priorLearning: string
  keyVocabulary: VocabularyItem[]
  materials: string[]
  teacherScript: string
  stages: LessonStage[]
  keyQuestions: KeyQuestion[]
  misconceptions: string[]
  differentiation: Differentiation
  checks: LessonChecks
  sensitivityNote: string
  homeLink: string
  links: CurriculumLinks
}

export const LESSON_MINUTES = 30

export function defineLesson(input: LessonInput): Lesson {
  const total = input.stages.reduce((sum, s) => sum + s.minutes, 0)
  if (total !== LESSON_MINUTES) {
    // Fails loudly in development if a plan's timings do not add up
    console.warn(`Lesson "${input.title}" stages add up to ${total} minutes, not ${LESSON_MINUTES}`)
  }

  return {
    title: input.title,
    subject: 'Financial education (PSHE / Maths)',
    durationMinutes: LESSON_MINUTES,
    emoji: input.emoji,
    bigQuestion: input.bigQuestion,
    lessonFocus: input.lessonFocus,
    objectives: input.objectives,
    priorLearning: input.priorLearning,
    keyVocabulary: input.keyVocabulary,
    materials: input.materials,
    teacherScript: input.teacherScript,
    stages: input.stages,
    keyQuestions: input.keyQuestions,
    misconceptions: input.misconceptions,
    differentiation: input.differentiation,
    checks: input.checks,
    sensitivityNote: input.sensitivityNote,
    homeLink: input.homeLink,
    links: input.links,

    // Older fields, derived from the full plan
    discussionQuestions: input.keyQuestions.map((q) => q.question),
    activities: input.stages.map((s) => ({ name: s.name, description: s.pupilsDo })),
    structure: input.stages
      .map((s, i) => `${i + 1}. ${s.name} (${s.minutes} mins): ${s.teacherDoes}`)
      .join('\n'),
    assessment: `${input.checks.lookFors.join(' ')} Exit question: ${input.checks.exitQuestion}`,
  }
}

// ---------------------------------------------------------------------------
// Curriculum link wording, shared across lessons. These are indicative and are
// written without year groups so teachers can match them to their own plans.
// ---------------------------------------------------------------------------

// Young Money (Young Enterprise) Financial Education Planning Framework, ages 3-11
export const FRAMEWORK = {
  manage: 'How to manage money',
  consumer: 'Becoming a critical consumer',
  risks: 'Managing risks and emotions associated with money',
  role: 'Understanding the important role money plays in our lives',
}

// PSHE education: economic wellbeing (Living in the Wider World)
export const PSHE = {
  sources: 'What money is, the forms it takes and where it comes from',
  choices: 'People make different choices about how to spend and save money',
  needsWants: 'Spending decisions are based on priorities, needs and wants',
  lookAfter: 'Money needs to be looked after, and there are different ways to keep track of it',
  community: 'Money and shared responsibility: how communities use shared resources',
  safe: 'Keeping money and personal information safe, including online, and knowing who to ask for help',
  feelings: 'How money decisions can make us feel, and recognising influences on our choices',
  giving: 'Choosing to give: how people and communities use money to help others',
}

// National Curriculum for mathematics (England), key stages 1 and 2
export const MATHS = {
  coins: 'Recognise the value of different coins and notes',
  symbols: 'Use the symbols £ and p, and combine amounts to make a given value',
  addSub: 'Add and subtract amounts of money, including giving change',
  measure: 'Estimate, compare and calculate with money in pounds and pence',
  fourOps: 'Use all four operations to solve problems involving money',
  percent: 'Understand per cent as "parts per hundred" and solve problems involving percentages',
  equivalence: 'Recall equivalences between simple fractions, decimals and percentages',
  data: 'Interpret and present data in tables, bar charts and line graphs',
  multDiv: 'Solve problems involving multiplication and division',
}
