import type { AlcoholEntry, BeverageEntry, Meal } from '../types/nutrition'
export const meals: Meal[] = [
  { id: 'breakfast', name: 'Breakfast', time: '8:15 AM', icon: 'sunny-outline', foods: [
    { id: 'oats', name: 'Overnight oats with berries', amount: 220, calories: 310, protein: 12, carbs: 48, fat: 8, fibre: 8 },
    { id: 'yogurt', name: 'Greek yoghurt', amount: 100, calories: 96, protein: 10, carbs: 4, fat: 5, fibre: 0 }
  ] },
  { id: 'lunch', name: 'Lunch', time: '12:40 PM', icon: 'partly-sunny-outline', foods: [
    { id: 'salad', name: 'Salmon & quinoa bowl', amount: 350, calories: 485, protein: 32, carbs: 46, fat: 18, fibre: 6 },
    { id: 'avocado', name: 'Sliced avocado', amount: 45, calories: 72, protein: 1, carbs: 4, fat: 7, fibre: 3 }
  ] }
]
const initialTotals = meals.reduce((total, meal) => {
  meal.foods.forEach(food => {
    total.calories += food.calories
    total.protein += food.protein
    total.carbs += food.carbs
    total.fat += food.fat
  })
  return total
}, { calories: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 })

const mockWeight = {
  starting: 72,
  current: 68.4,
  goal: 65,
  history: [
    { label: 'Nov 24', value: 72 },
    { label: 'Dec 1', value: 71.2 },
    { label: 'Dec 8', value: 70.5 },
    { label: 'Dec 15', value: 69.3 }
  ]
}

export const today = { ...initialTotals, target: 1850, proteinTarget: 110, carbsTarget: 210, fatTarget: 65, water: 5, waterTarget: 8, steps: 6842, stepTarget: 10000, sleep: '7h 42m', weight: mockWeight.current.toFixed(1), weightDelta: `${(mockWeight.current - mockWeight.history.at(-1)!.value).toFixed(1)} kg`, fast: '12h 24m', fastGoal: '16h' }
export const developmentMockData = {
  label: 'Development mock data',
  weight: mockWeight,
  nutritionHistory: {
    daily: [
      { label: 'Dec 15', calories: 1760, protein: 92, carbs: 196, fat: 62, fibre: 24 },
      { label: 'Dec 16', calories: 1680, protein: 88, carbs: 184, fat: 60, fibre: 21 },
      { label: 'Dec 17', calories: 1810, protein: 104, carbs: 205, fat: 59, fibre: 28 },
      { label: 'Dec 18', calories: 1590, protein: 83, carbs: 175, fat: 57, fibre: 20 },
      { label: 'Dec 19', calories: 1900, protein: 110, carbs: 218, fat: 64, fibre: 30 },
      { label: 'Dec 20', calories: 1725, protein: 96, carbs: 189, fat: 61, fibre: 25 },
      { label: 'Dec 21', calories: 1650, protein: 90, carbs: 182, fat: 58, fibre: 22 }
    ],
    weekly: [
      { label: 'Nov 10', calories: 1740, protein: 94, carbs: 191, fat: 61, fibre: 24 },
      { label: 'Nov 17', calories: 1695, protein: 91, carbs: 187, fat: 60, fibre: 22 },
      { label: 'Nov 24', calories: 1780, protein: 98, carbs: 198, fat: 62, fibre: 25 },
      { label: 'Dec 1', calories: 1710, protein: 95, carbs: 189, fat: 59, fibre: 23 },
      { label: 'Dec 8', calories: 1765, protein: 101, carbs: 194, fat: 61, fibre: 26 },
      { label: 'Dec 15', calories: 1730, protein: 96, carbs: 191, fat: 60, fibre: 24 }
    ],
    monthly: [
      { label: 'Jun', calories: 1860, protein: 88, carbs: 218, fat: 67, fibre: 21 },
      { label: 'Jul', calories: 1815, protein: 91, carbs: 208, fat: 65, fibre: 22 },
      { label: 'Aug', calories: 1780, protein: 93, carbs: 202, fat: 63, fibre: 23 },
      { label: 'Sep', calories: 1765, protein: 96, carbs: 198, fat: 62, fibre: 24 },
      { label: 'Oct', calories: 1735, protein: 98, carbs: 194, fat: 61, fibre: 25 },
      { label: 'Nov', calories: 1725, protein: 100, carbs: 191, fat: 60, fibre: 26 }
    ]
  }
}

export const weekCalories = [1420, 0, 0, 0, 0, 0, 0]

// Development examples only. Dates are intentionally fixed to the dashboard's sample day.
export const developmentBeverages: BeverageEntry[] = [
  { id: 'bev-water-am', name: 'Still water', category: 'Water', volumeMl: 250, consumedAt: '2026-12-22T07:45', calories: 0, sugarGrams: 0, caffeineMg: 0, notes: '', ingredients: [] },
  { id: 'bev-water-mid', name: 'Still water', category: 'Water', volumeMl: 500, consumedAt: '2026-12-22T10:30', calories: 0, sugarGrams: 0, caffeineMg: 0, notes: '', ingredients: [] },
  { id: 'bev-coffee', name: 'Flat white', category: 'Coffee', volumeMl: 240, consumedAt: '2026-12-22T08:30', calories: 118, sugarGrams: 9, caffeineMg: 85, notes: 'Oat milk', ingredients: [
    { id: 'ing-coffee', name: 'Espresso', amount: 40, calories: 2, sugarGrams: 0, caffeineMg: 75 },
    { id: 'ing-oat', name: 'Oat milk', amount: 190, calories: 116, sugarGrams: 9, caffeineMg: 10 }
  ] },
  { id: 'bev-water-lunch', name: 'Still water', category: 'Water', volumeMl: 500, consumedAt: '2026-12-22T12:45', calories: 0, sugarGrams: 0, caffeineMg: 0, notes: '', ingredients: [] },
  { id: 'bev-tea', name: 'English breakfast tea', category: 'Tea', volumeMl: 250, consumedAt: '2026-12-22T14:10', calories: 16, sugarGrams: 4, caffeineMg: 45, notes: 'Splash of milk', ingredients: [
    { id: 'ing-tea', name: 'Black tea', amount: 230, calories: 2, sugarGrams: 0, caffeineMg: 45 },
    { id: 'ing-milk', name: 'Semi-skimmed milk', amount: 20, calories: 14, sugarGrams: 4, caffeineMg: 0 }
  ] }
]
export const developmentBeverageHistory = [
  { label: 'Wed', waterMl: 1450, caffeineMg: 185, totalMl: 1950 },
  { label: 'Thu', waterMl: 1600, caffeineMg: 220, totalMl: 2250 },
  { label: 'Fri', waterMl: 1250, caffeineMg: 165, totalMl: 1850 },
  { label: 'Sat', waterMl: 1800, caffeineMg: 95, totalMl: 2300 },
  { label: 'Sun', waterMl: 1350, caffeineMg: 140, totalMl: 1900 },
  { label: 'Mon', waterMl: 1500, caffeineMg: 210, totalMl: 2150 }
]
export const developmentAlcohol: AlcoholEntry[] = [
  { id: 'alc-wine', name: 'Pinot grigio', category: 'Wine', volumeMl: 175, abv: 12, consumedAt: '2026-12-22T19:00', sugarGrams: 1.5, mixerCalories: 0, notes: '' },
  { id: 'alc-beer', name: 'Pale ale', category: 'Beer', volumeMl: 330, abv: 4.5, consumedAt: '2026-12-22T20:15', sugarGrams: 0.7, mixerCalories: 0, notes: '330 ml bottle', }
]
export const developmentAlcoholHistory = [
  { label: 'Wed', units: 0, drinks: 0, calories: 0 },
  { label: 'Thu', units: 1.8, drinks: 1, calories: 105 },
  { label: 'Fri', units: 0, drinks: 0, calories: 0 },
  { label: 'Sat', units: 3.4, drinks: 2, calories: 198 },
  { label: 'Sun', units: 0, drinks: 0, calories: 0 },
  { label: 'Mon', units: 0, drinks: 0, calories: 0 }
]
export const developmentAlcoholMonthlyHistory = [
  { label: 'Jul', units: 8.2, drinks: 5, calories: 452 },
  { label: 'Aug', units: 6.4, drinks: 4, calories: 351 },
  { label: 'Sep', units: 9.1, drinks: 6, calories: 503 },
  { label: 'Oct', units: 5.6, drinks: 3, calories: 309 },
  { label: 'Nov', units: 7.8, drinks: 5, calories: 430 }
]
