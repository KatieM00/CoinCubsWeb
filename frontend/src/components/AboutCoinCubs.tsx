import BearReading from '@/assets/bears/bear-reading.png'
import BearAbacus from '@/assets/bears/bear-abacus.png'

interface AboutCoinCubsProps {
  /** Tighter spacing and type for use inside the in-app side panel */
  compact?: boolean
}

const problems = [
  'Students feel unprepared for financial decisions after school.',
  'Financial knowledge is inaccessible for many families, particularly in lower socioeconomic groups.',
  'Teacher overload is real: teachers do not have the time to plan and deliver a whole new curriculum.',
]

const solutions = [
  {
    title: 'A classroom economy',
    text: 'Pupils earn CubCoins for individual and whole-class behaviour, using a 70/30 split.',
  },
  {
    title: 'Real financial tools',
    text: 'Structured lesson plans mean teachers do not have to write their own. They use the CoinCubs platform to discuss real financial concepts.',
  },
  {
    title: 'A bank and a shop',
    text: 'Pupils see their incomings and outgoings, then choose whether to save for a bigger reward or buy something smaller.',
  },
]

export default function AboutCoinCubs({ compact = false }: AboutCoinCubsProps) {
  const heading = compact ? 'text-lg' : 'text-xl'
  const gap = compact ? 'space-y-5' : 'space-y-6'

  return (
    <div className={`${gap} text-[#3E2723]`}>
      <div>
        <h2 className={`${compact ? 'text-2xl' : 'text-3xl'} font-bold`}>What is CoinCubs?</h2>
        <p className="mt-2 text-base text-[#5D4037]">
          A classroom economy that teaches real financial concepts through hands-on experience, so
          every pupil learns to earn, save and spend wisely.
        </p>
        <p className="mt-3 rounded-xl bg-[#FFF1CC] border border-[#E8C391] px-4 py-3 text-sm">
          <span className="font-semibold">Our vision:</span> CoinCubs builds the foundational
          knowledge and critical thinking required for lifelong financial success.
        </p>
      </div>

      <section>
        <div className="flex items-end justify-between gap-3">
          <h3 className={`${heading} font-bold`}>The problem</h3>
          <img src={BearReading} alt="" className={`${compact ? 'h-24' : 'h-32'} w-auto -mb-1`} />
        </div>
        <ol className="mt-2 space-y-2">
          {problems.map((text, i) => (
            <li key={i} className="flex gap-3 text-sm">
              <span className="flex-none w-6 h-6 rounded-full bg-[#FFF1CC] border-2 border-[#C8923E] text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <div className="flex items-end justify-between gap-3">
          <h3 className={`${heading} font-bold`}>The solution</h3>
          <img src={BearAbacus} alt="" className={`${compact ? 'h-24' : 'h-32'} w-auto -mb-1`} />
        </div>
        <ol className="mt-2 space-y-3">
          {solutions.map((item, i) => (
            <li key={item.title} className="flex gap-3 text-sm">
              <span className="flex-none w-6 h-6 rounded-full bg-[#FFF1CC] border-2 border-[#C8923E] text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span>
                <span className="font-semibold">{item.title}.</span> {item.text}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h3 className={`${heading} font-bold`}>How it works</h3>
        <p className="mt-2 text-sm">
          When Emma helps Marcus with maths, she earns CubCoins. But there is a twist:{' '}
          <span className="font-semibold">70% goes to a shared class fund</span> that benefits
          everyone, and only <span className="font-semibold">30% goes to her private balance</span>.
          It mirrors real life, where we balance shared resources like taxes and public services
          with personal savings.
        </p>
        <p className="mt-2 text-sm">
          The class fund is shown on the classroom display, and pupils make shared decisions about
          it: a pizza party now, or save for a bigger trip later? Personal balances stay private, so
          every child can take part equally.
        </p>
      </section>
    </div>
  )
}
