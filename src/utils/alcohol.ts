import type { AlcoholEntry, AlcoholNutrition } from '../types/nutrition'

/** UK units are millilitres × ABV% ÷ 1000. Ethanol energy uses 7 kcal/g and 8 g per UK unit. */
export function calculateAlcoholNutrition(entry: Pick<AlcoholEntry, 'volumeMl' | 'abv' | 'sugarGrams' | 'mixerCalories'>): AlcoholNutrition {
  const units = entry.volumeMl * entry.abv / 1000
  const alcoholCalories = units * 8 * 7
  const sugarCalories = entry.sugarGrams * 4
  const mixerCalories = entry.mixerCalories
  return {
    units: round(units, 2),
    alcoholCalories: Math.round(alcoholCalories),
    sugarCalories: Math.round(sugarCalories),
    mixerCalories: Math.round(mixerCalories),
    totalCalories: Math.round(alcoholCalories + sugarCalories + mixerCalories)
  }
}

export function round(value: number, decimals = 1) {
  const factor = 10 ** decimals
  return Math.round((value + Number.EPSILON) * factor) / factor
}
