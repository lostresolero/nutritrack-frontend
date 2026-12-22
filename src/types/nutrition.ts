export interface FoodItem { id: string; name: string; amount: number; calories: number; protein: number; carbs: number; fat: number; fibre: number }
export interface Meal { id: string; name: string; time: string; icon: string; thumbnail?: string; foods: FoodItem[] }
export interface NutritionTotals { calories: number; protein: number; carbs: number; fat: number; fibre: number }
export interface HistoryPoint { label: string; value: number }

export type BeverageCategory = 'Water' | 'Coffee' | 'Tea' | 'Milk' | 'Juice' | 'Soft drinks' | 'Smoothies' | 'Energy drinks' | 'Other'
export interface BeverageIngredient {
  id: string
  name: string
  amount: number
  calories: number
  sugarGrams: number
  caffeineMg: number
}
export interface BeverageEntry {
  id: string
  name: string
  category: BeverageCategory
  volumeMl: number
  consumedAt: string
  calories: number
  sugarGrams: number
  caffeineMg: number
  notes: string
  ingredients: BeverageIngredient[]
}

export type AlcoholCategory = 'Beer' | 'Wine' | 'Spirits' | 'Cocktails' | 'Cider' | 'Other'
export interface AlcoholEntry {
  id: string
  name: string
  category: AlcoholCategory
  volumeMl: number
  abv: number
  consumedAt: string
  sugarGrams: number
  mixerCalories: number
  notes: string
}
export interface AlcoholNutrition {
  units: number
  alcoholCalories: number
  sugarCalories: number
  mixerCalories: number
  totalCalories: number
}
