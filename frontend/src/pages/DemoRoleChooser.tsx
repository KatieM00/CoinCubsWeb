import { useDemo } from '../contexts/DemoContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import LogoNameCl from '@/assets/LogoNameCl.png'

export default function DemoRoleChooser() {
  const { enterDemoMode } = useDemo()

  const options = [
    { role: 'teacher' as const, emoji: '🎓', title: 'Teacher', description: 'Award CubCoins, run the class bank and shop, and plan lessons' },
    { role: 'parent' as const, emoji: '👨‍👩‍👧', title: 'Parent', description: "Follow your child's progress and savings" },
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF8E7] via-[#E8C391]/20 to-[#DDB76F]/10 p-4">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <img src={LogoNameCl} alt="CoinCubs" className="h-24 md:h-32 w-auto" />
          </div>
          <p className="text-xl text-[#8D6E63] mb-2">Growing Together, Achieving Together</p>
          <p className="text-lg text-[#8D6E63]">Choose a view to explore</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {options.map(({ role, emoji, title, description }) => (
            <button
              key={role}
              onClick={() => enterDemoMode(role)}
              className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DDB76F] rounded-xl"
            >
              <Card className="h-full bg-white/80 backdrop-blur-sm border-2 border-[#E8C391] shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all">
                <CardHeader className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#E8C391]/30 to-[#DDB76F]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-4xl">{emoji}</span>
                  </div>
                  <CardTitle className="text-2xl text-[#3E2723]">{title}</CardTitle>
                  <CardDescription className="text-base">{description}</CardDescription>
                </CardHeader>
                <CardContent />
              </Card>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
