import { useDemo } from '../contexts/DemoContext'
import LogoNameCl from '@/assets/LogoNameCl.png'
import BearReading from '@/assets/bears/bear-reading.png'
import BearAbacus from '@/assets/bears/bear-abacus.png'
import BearCheer from '@/assets/bears/bear-cheer-confetti.png'
import BearPeek from '@/assets/bears/bear-peek-left.png'

type Role = 'teacher' | 'parent'

const roles: {
  role: Role
  emoji: string
  badge: string
  title: string
  blurb: string
  points: string[]
  cta: string
  accent: string
}[] = [
  {
    role: 'teacher',
    emoji: '🎓',
    badge: 'Classroom view',
    title: 'Teacher view',
    blurb: 'Manage your class economy in seconds during busy lessons.',
    points: [
      'Award CubCoins for positive behaviour',
      'Run the class bank, shop and 70/30 fund',
      'Launch ready-to-teach financial lessons',
    ],
    cta: 'Launch Teacher demo',
    accent: 'hover:border-[#C9831D] bg-[#C9831D]',
  },
  {
    role: 'parent',
    emoji: '👨‍👩‍👧',
    badge: 'Home view',
    title: 'Parent view',
    blurb: "Stay connected to your child's learning and progress.",
    points: [
      "Follow your child's learning progress",
      'See shared class goals they helped achieve',
      'Review school payments and sign forms',
    ],
    cta: 'Launch Parent demo',
    accent: 'hover:border-[#3B7A57] bg-[#3B7A57]',
  },
]

const problems = [
  {
    title: 'Unprepared for real-world decisions',
    text: 'Students feel unprepared for financial decisions after school.',
  },
  {
    title: 'Unequal access to financial knowledge',
    text: 'Knowledge is inaccessible for many families, particularly in lower socioeconomic groups.',
  },
  {
    title: 'Teacher overload is real',
    text: 'Teachers do not have the time to plan and deliver a whole new curriculum.',
  },
]

const solutions = [
  {
    title: 'A classroom economy with a 70/30 split',
    text: 'Pupils earn CubCoins for individual and whole-class behaviour, balancing shared goals with personal savings.',
  },
  {
    title: 'Ready-made financial lesson plans',
    text: 'Structured lessons mean teachers do not have to write their own. Just open and teach.',
  },
  {
    title: 'A digital bank and reward shop',
    text: 'Pupils see their incomings and outgoings, then save for a bigger reward or buy something smaller.',
  },
]

const steps = [
  {
    label: 'Earn together',
    title: 'Emma helps Marcus with maths',
    text: 'Her teacher awards CubCoins for kindness and teamwork, for example 10.',
    tone: 'bg-[#FDFBF7] border-[#E8DFCE]',
    num: 'bg-[#2C221E] text-[#EAB34B]',
    labelColour: 'text-[#78665D]',
  },
  {
    label: 'Automatic 70/30 split',
    title: '7 shared, 3 private',
    text: '70% boosts the shared class fund on the classroom display. 30% goes to Emma’s private balance.',
    tone: 'bg-[#FDF3DC]/70 border-[#F9E3B0]',
    num: 'bg-[#E5A93C] text-[#2C221E]',
    labelColour: 'text-[#C9831D]',
  },
  {
    label: 'Decide and thrive',
    title: 'Vote as a class, save as an individual',
    text: 'A pizza party now, or a bigger trip later? Private balances stay confidential so every child can take part equally.',
    tone: 'bg-[#E6F2EC]/60 border-[#3B7A57]/20',
    num: 'bg-[#3B7A57] text-white',
    labelColour: 'text-[#2D6044]',
  },
]

export default function DemoRoleChooser() {
  const { enterDemoMode } = useDemo()

  const scrollToHow = () =>
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#2C221E] px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mx-auto max-w-6xl space-y-12 md:space-y-16">
        {/* 1. Hero + role selector */}
        <section className="rounded-3xl border border-[#E8DFCE] bg-white/95 p-6 sm:p-10 lg:p-12 shadow-[0_10px_30px_-5px_rgba(44,34,30,0.08)]">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <img src={LogoNameCl} alt="CoinCubs" className="h-20 md:h-24 w-auto" />
            <p className="mt-1 text-sm font-semibold tracking-wide text-[#C9831D]">
              Growing Together, Achieving Together
            </p>
            <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              A classroom economy that teaches{' '}
              <span className="text-[#C9831D] underline decoration-[#F9E3B0] decoration-4 underline-offset-4">
                real financial habits
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#4E3F38]">
              Pupils earn CubCoins, balance shared class goals with personal savings, and practise
              smart money decisions, with no extra planning for teachers.
            </p>
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-2 sm:flex-row">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#4E3F38]">
              <span className="h-2 w-2 rounded-full bg-[#3B7A57] animate-pulse" />
              Choose a view to explore the demo
            </h2>
            <span className="rounded-full border border-[#E8DFCE] bg-[#FAF6EE] px-3 py-1 text-xs font-medium text-[#4E3F38]">
              Sample data · resets on refresh
            </span>
          </div>

          <div className="mx-auto mt-4 grid max-w-4xl gap-5 md:grid-cols-2">
            {roles.map((r) => {
              const [hoverBorder, btnBg] = r.accent.split(' ')
              return (
                <button
                  key={r.role}
                  onClick={() => enterDemoMode(r.role)}
                  className={`group flex flex-col justify-between rounded-2xl border-2 border-[#E8DFCE] bg-[#FDFBF7] p-6 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#EAB34B]/50 ${hoverBorder}`}
                >
                  <div>
                    <div className="mb-4 flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F9E3B0] bg-[#FDF3DC] text-3xl">
                        {r.emoji}
                      </div>
                      <span className="rounded-full bg-[#FDF3DC] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#C9831D]">
                        {r.badge}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold">{r.title}</h3>
                    <p className="mt-1.5 text-sm text-[#4E3F38]">{r.blurb}</p>
                    <ul className="mt-4 space-y-2 text-sm text-[#4E3F38]">
                      {r.points.map((p) => (
                        <li key={p} className="flex items-start gap-2">
                          <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-[#E6F2EC] text-[10px] font-bold text-[#2D6044]">
                            ✓
                          </span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span
                    className={`mt-6 inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors ${btnBg}`}
                  >
                    {r.cta} <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </button>
              )
            })}
          </div>

          <p className="mt-6 text-center text-sm text-[#78665D]">
            New here?{' '}
            <button onClick={scrollToHow} className="font-semibold text-[#C9831D] underline underline-offset-2">
              See how CoinCubs works ↓
            </button>
          </p>
        </section>

        {/* 2. Vision banner */}
        <section
          aria-label="Our vision"
          className="rounded-2xl border border-[#F9E3B0] bg-gradient-to-r from-[#FDF3DC] to-[#FAF6EE] px-6 py-6 sm:px-8 shadow-sm"
        >
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#C9831D]">
            Our vision
          </span>
          <p className="text-lg sm:text-xl font-semibold leading-snug">
            Building the foundational knowledge and critical thinking required for lifelong
            financial success, for every pupil, whatever their background.
          </p>
        </section>

        {/* 3. Problem vs solution */}
        <section aria-labelledby="why-heading">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C9831D]">Why CoinCubs exists</span>
            <h2 id="why-heading" className="mt-1 text-3xl sm:text-4xl font-bold">
              Closing the financial literacy gap without adding to teacher workload
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#E8DFCE] bg-white p-6 sm:p-8 shadow-[0_10px_30px_-5px_rgba(44,34,30,0.06)]">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#F3EAD8] pb-4">
                <div>
                  <span className="mb-2 inline-block rounded-full bg-[#F3EAD8] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#4E3F38]">
                    The challenge
                  </span>
                  <h3 className="text-2xl font-bold">The problem</h3>
                </div>
                <img src={BearReading} alt="" className="h-28 w-auto flex-none" />
              </div>
              <div className="space-y-3">
                {problems.map((p, i) => (
                  <div key={p.title} className="flex items-start gap-4 rounded-2xl border border-[#F3EAD8] bg-[#FDFBF7] p-4">
                    <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#F9E3B0] text-sm font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <h4 className="font-bold">{p.title}</h4>
                      <p className="mt-1 text-sm text-[#4E3F38]">{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border-2 border-[#EAB34B]/70 bg-white p-6 sm:p-8 shadow-[0_10px_30px_-5px_rgba(44,34,30,0.06)]">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#F3EAD8] pb-4">
                <div>
                  <span className="mb-2 inline-block rounded-full bg-[#E6F2EC] px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2D6044]">
                    The CoinCubs way
                  </span>
                  <h3 className="text-2xl font-bold">The solution</h3>
                </div>
                <img src={BearAbacus} alt="" className="h-28 w-auto flex-none" />
              </div>
              <div className="space-y-3">
                {solutions.map((s) => (
                  <div key={s.title} className="flex items-start gap-4 rounded-2xl border border-[#3B7A57]/20 bg-[#E6F2EC]/50 p-4">
                    <span className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#3B7A57] text-sm font-bold text-white">
                      ✓
                    </span>
                    <div>
                      <h4 className="font-bold">{s.title}</h4>
                      <p className="mt-1 text-sm text-[#4E3F38]">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. How it works */}
        <section
          id="how-it-works"
          aria-labelledby="how-heading"
          className="rounded-3xl border border-[#E8DFCE] bg-white p-6 sm:p-10 shadow-[0_10px_30px_-5px_rgba(44,34,30,0.06)]"
        >
          <div className="mb-8 flex flex-col items-center justify-between gap-6 border-b border-[#F3EAD8] pb-8 lg:flex-row">
            <div className="max-w-2xl">
              <span className="mb-2 inline-block rounded-full bg-[#FDF3DC] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#C9831D]">
                How it works in practice
              </span>
              <h2 id="how-heading" className="mb-3 text-3xl sm:text-4xl font-bold">
                The 70 / 30 classroom economy
              </h2>
              <p className="text-base text-[#4E3F38]">
                Every CubCoin earned teaches both <strong>community contribution</strong> and{' '}
                <strong>personal budgeting</strong>, mirroring how taxes, public services and
                personal savings work in real life.
              </p>
            </div>
            <img src={BearCheer} alt="" className="h-44 w-auto flex-none" />
          </div>

          <div className="mb-8 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.label} className={`rounded-2xl border p-5 ${s.tone}`}>
                <div className="mb-3 flex items-center gap-2.5">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold ${s.num}`}>
                    {i + 1}
                  </span>
                  <span className={`text-xs font-bold uppercase tracking-wider ${s.labelColour}`}>{s.label}</span>
                </div>
                <h3 className="mb-1.5 text-lg font-bold">{s.title}</h3>
                <p className="text-sm text-[#4E3F38]">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E8DFCE] bg-[#FAF6EE] p-5 sm:p-6">
            <div className="mb-3 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4E3F38]">Where every CubCoin goes</span>
              <span className="text-xs text-[#78665D]">Shared goals and personal savings, side by side</span>
            </div>
            <div className="flex h-10 overflow-hidden rounded-xl border border-[#E8DFCE] text-xs font-bold sm:text-sm">
              <div className="flex w-[70%] items-center justify-center bg-[#E5A93C] px-3">70% shared class fund</div>
              <div className="flex w-[30%] items-center justify-center bg-[#3B7A57] px-3 text-white">30% private</div>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#F3EAD8] pt-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <img src={BearPeek} alt="" className="hidden h-16 w-auto sm:block" />
              <p className="text-sm font-medium text-[#4E3F38]">Ready to try CoinCubs with sample classroom data?</p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => enterDemoMode('teacher')}
                className="rounded-xl bg-[#2C221E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#C9831D]"
              >
                Explore Teacher view →
              </button>
              <button
                onClick={() => enterDemoMode('parent')}
                className="rounded-xl border border-[#2C221E] bg-white px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[#3B7A57] hover:bg-[#3B7A57] hover:text-white"
              >
                Explore Parent view →
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
