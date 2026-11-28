import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import AboutCoinCubs from './AboutCoinCubs'
import BearPeek from '@/assets/bears/bear-peek-left.png'

export default function AboutSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 h-11 md:h-10 lg:h-9 border-orange-500 text-orange-600 hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-500 hover:text-white hover:border-transparent"
        >
          🐻
          <span className="hidden sm:inline">About</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[92vw] sm:max-w-md overflow-y-auto bg-[#FFF8E7]">
        <SheetHeader className="sr-only">
          <SheetTitle>About CoinCubs</SheetTitle>
        </SheetHeader>
        <div className="pt-2">
          <AboutCoinCubs compact />
          <img src={BearPeek} alt="" className="mt-4 -ml-6 h-36 w-auto pointer-events-none" />
        </div>
      </SheetContent>
    </Sheet>
  )
}
