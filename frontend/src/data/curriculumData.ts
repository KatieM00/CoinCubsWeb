import type { CurriculumModule } from '../types'
import { weeks1to2 } from './curriculum/weeks1to2'
import { weeks3to4 } from './curriculum/weeks3to4'
import { weeks5to6 } from './curriculum/weeks5to6'
import { weeks7to8 } from './curriculum/weeks7to8'

/**
 * The CoinCubs 8-week financial education programme.
 * Each week has a Monday lesson (learn the idea) and a Friday lesson (apply it),
 * each planned for 30 minutes.
 */
export const curriculumModules: CurriculumModule[] = [
  ...weeks1to2,
  ...weeks3to4,
  ...weeks5to6,
  ...weeks7to8,
]

export function getCurriculumModuleByWeek(weekNumber: number): CurriculumModule | undefined {
  return curriculumModules.find((module) => Number(module.weekNumber) === weekNumber)
}

export function getAllCurriculumModules(): CurriculumModule[] {
  return curriculumModules
}
