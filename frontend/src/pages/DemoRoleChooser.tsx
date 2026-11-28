import { useDemo } from '../contexts/DemoContext'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import AboutCoinCubs from '@/components/AboutCoinCubs'
import LogoNameCl from '@/assets/LogoNameCl.png'
import BearCheer from '@/assets/bears/bear-cheer-confetti.png'

export default function DemoRoleChooser() {
  const { enterDemoMode } = useDemo()

  const options = [
    { role: 'teacher' as const, emoji: '🎓', title: 'Teacher', description: 'Award CubCoins, run the class bank and shop, and plan lessons' },
    { role: 'parent' as const, emoji: '👨‍👩‍👧', title: 'Parent', description: "Follow your child's progress and savings" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#E8C391]/20 to-[#DDB76F]/10 p-4 md:p-8">
      <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-2 lg:items-start">
        {/* Explainer: on the left on large screens, below the role buttons on mobile */}
        <aside className="order-2 lg:order-1 rounded-2xl border-2 border-[#E8C391] bg-white/80 backdrop-blur-sm p-6 md:p-8 shadow-xl">
          <AboutCoinCubs />
        </aside>

        <main className="order-1 lg:order-2 lg:sticky lg:top-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <img src={LogoNameCl} alt="CoinCubs" className="h-20 md:h-28 w-auto" />
            </div>
            <p className="text-xl text-[#8D6E63] mb-1">Growing Together, Achieving Together</p>
            <p className="text-lg text-[#8D6E63]">Choose a view to explore the demo</p>
          </div>

          <div className="grid gap-4">
            {options.map(({ role, emoji, title, description }) => (
              <button
                key={role}
                onClick={() => enterDemoMode(role)}
                className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDB76F] rounded-xl"
              >
                <Card className="bg-white/80 backdrop-blur-sm border-2 border-[#E8C391] shadow-lg hover:shadow-2xl hover:-translate-y-0.5 transition-all">
                  <CardHeader className="flex-row items-center gap-4 space-y-0">
                    <div className="w-16 h-16 flex-none bg-gradient-to-br from-[#E8C391]/30 to-[#DDB76F]/30 rounded-full flex items-center justify-center">
                      <span className="text-3xl">{emoji}</span>
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-[#3E2723]">{title}</CardTitle>
                      <CardDescription className="text-base">{description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </button>
            ))}
          </div>

          <div className="hidden lg:flex justify-center mt-6">
            <img src={BearCheer} alt="" className="h-56 w-auto" />
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Demo data is fictional and resets when you refresh the page.
          </p>
        </main>
      </div>
    </div>
  )
}
