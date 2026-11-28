// Local type definitions to replace blockchain types
export type AwardSplit =
  | 'defaultSplit'    // 70% class, 30% student
  | 'allToClassFund'  // 100% class
  | 'allToStudent'    // 100% student

export type VoteOption = {
  name: string
  voteCount: number
}

export type LessonActivity = {
  name: string
  description: string
}

// One timed step of a lesson (all stages in a lesson add up to its duration)
export type LessonStage = {
  name: string
  minutes: number
  teacherDoes: string   // what the teacher says and does
  pupilsDo: string      // what pupils do (also shown to the class when presenting)
  inCoinCubs?: string   // which part of CoinCubs to use, and how
}

export type VocabularyItem = {
  word: string
  meaning: string       // child-friendly definition
}

export type KeyQuestion = {
  question: string
  modelAnswer: string   // what a secure answer sounds like
}

export type Differentiation = {
  support: string
  core: string
  challenge: string
}

export type LessonChecks = {
  lookFors: string[]    // what to listen and look for during the lesson
  exitQuestion: string  // one question to check understanding at the end
}

export type CurriculumLinks = {
  moneyFramework: string[]  // Young Money financial education planning framework themes
  pshe: string[]            // PSHE economic wellbeing links
  maths: string[]           // National Curriculum maths links
}

export type Lesson = {
  title: string
  teacherScript: string
  discussionQuestions: string[]
  activities: LessonActivity[]
  // Extended fields for printable lesson plans
  subject?: string
  lessonFocus?: string
  materials?: string[]
  objectives?: string[]
  structure?: string
  assessment?: string
  // Full lesson plan fields (present on every lesson in the 8-week programme)
  durationMinutes?: number
  emoji?: string
  bigQuestion?: string
  priorLearning?: string
  keyVocabulary?: VocabularyItem[]
  stages?: LessonStage[]
  keyQuestions?: KeyQuestion[]
  misconceptions?: string[]
  differentiation?: Differentiation
  checks?: LessonChecks
  sensitivityNote?: string
  homeLink?: string
  links?: CurriculumLinks
}

export type CurriculumModule = {
  weekNumber: number
  moduleName: string
  weekSummary?: string
  learningObjectives: string[]
  mondayLesson: Lesson
  fridayLesson: Lesson
  isCompleted?: boolean
}

export type LessonCompletion = {
  weekNumber: number
  dayType: 'monday' | 'friday'
  completedAt: string // ISO date string
  notes: string
  teacherId: string
}

// Class Bank Transaction types
export type ClassTransactionType = 'award' | 'interest' | 'expense' | 'shopPurchase' | 'adjustment' | 'salary'

export type ClassTransaction = {
  id: string
  transactionType: ClassTransactionType
  amount: number // Positive for income, negative for expenses
  reference: string
  category?: string
  balanceAfter: number
  timestamp: string // ISO date string
  relatedItemId?: string
}
