import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { meals as initialMeals, today as initialToday, weekCalories as initialWeekCalories, developmentBeverages, developmentBeverageHistory, developmentAlcohol, developmentAlcoholHistory, developmentAlcoholMonthlyHistory } from '../data/mockData'
import type { AlcoholEntry, BeverageEntry, FoodItem, Meal } from '../types/nutrition'
import { calculateAlcoholNutrition, round } from '../utils/alcohol'

export const useNutritionStore = defineStore('nutrition', () => {
  const meals = ref<Meal[]>(initialMeals.map(meal => ({
    ...meal,
    foods: meal.foods.map(food => ({ ...food }))
  })))
  const beverages = ref<BeverageEntry[]>(developmentBeverages.map(entry => ({ ...entry, ingredients: entry.ingredients.map(ingredient => ({ ...ingredient })) })))
  const alcoholEntries = ref<AlcoholEntry[]>(developmentAlcohol.map(entry => ({ ...entry })))
  const targets = ref({
    calories: initialToday.target,
    protein: initialToday.proteinTarget,
    carbs: initialToday.carbsTarget,
    fat: initialToday.fatTarget,
    water: initialToday.waterTarget
  })
  const lifestyle = ref({
    steps: initialToday.steps,
    stepTarget: initialToday.stepTarget,
    sleep: initialToday.sleep,
    weight: initialToday.weight,
    weightDelta: initialToday.weightDelta,
    fast: initialToday.fast,
    fastGoal: initialToday.fastGoal
  })

  const foodTotals = computed(() => meals.value.reduce((total, meal) => {
    meal.foods.forEach(food => {
      total.calories += food.calories
      total.protein += food.protein
      total.carbs += food.carbs
      total.fat += food.fat
      total.fibre += food.fibre
    })
    return total
  }, { calories: 0, protein: 0, carbs: 0, fat: 0, fibre: 0 }))

  const todayKey = '2026-12-22'
  const todayBeverages = computed(() => beverages.value.filter(entry => entry.consumedAt.slice(0, 10) === todayKey))
  const todayAlcoholEntries = computed(() => alcoholEntries.value.filter(entry => entry.consumedAt.slice(0, 10) === todayKey))
  const beverageCalories = computed(() => todayBeverages.value.reduce((sum, entry) => sum + entry.calories, 0))
  const alcoholNutrition = computed(() => todayAlcoholEntries.value.map(entry => ({ entry, nutrition: calculateAlcoholNutrition(entry) })))
  const alcoholCalories = computed(() => alcoholNutrition.value.reduce((sum, item) => sum + item.nutrition.totalCalories, 0))
  const alcoholUnits = computed(() => alcoholNutrition.value.reduce((sum, item) => sum + item.nutrition.units, 0))
  const waterMl = computed(() => todayBeverages.value.filter(entry => entry.category === 'Water').reduce((sum, entry) => sum + entry.volumeMl, 0))
  const waterCount = computed(() => Math.floor(waterMl.value / 250))
  const totals = computed(() => ({
    ...foodTotals.value,
    foodCalories: foodTotals.value.calories,
    beverageCalories: beverageCalories.value,
    alcoholCalories: alcoholCalories.value,
    calories: foodTotals.value.calories + beverageCalories.value + alcoholCalories.value
  }))

  const macroPercentages = computed(() => {
    const caloriesByMacro = {
      protein: totals.value.protein * 4,
      carbs: totals.value.carbs * 4,
      fat: totals.value.fat * 9
    }
    const total = caloriesByMacro.protein + caloriesByMacro.carbs + caloriesByMacro.fat
    if (!total) return { protein: 0, carbs: 0, fat: 0 }

    const protein = Math.round(caloriesByMacro.protein / total * 100)
    const carbs = Math.round(caloriesByMacro.carbs / total * 100)
    return { protein, carbs, fat: 100 - protein - carbs }
  })

  const weekCalories = computed(() => {
    const values = [...initialWeekCalories]
    values[1] = totals.value.calories
    return values
  })

  const weeklyBeverageHistory = computed(() => [...developmentBeverageHistory, { label: 'Tue', waterMl: 0, caffeineMg: 0, totalMl: 0 }].map((sample, index) => {
    const dateKey = dateAtOffset(index - 6)
    const hasLoggedEntries = index === 6 || beverages.value.some(entry => entry.consumedAt.slice(0, 10) === dateKey)
    if (!hasLoggedEntries) return sample
    const entries = beverages.value.filter(entry => entry.consumedAt.slice(0, 10) === dateKey)
    return { label: sample.label, waterMl: entries.filter(entry => entry.category === 'Water').reduce((sum, entry) => sum + entry.volumeMl, 0), caffeineMg: entries.reduce((sum, entry) => sum + entry.caffeineMg, 0), totalMl: entries.reduce((sum, entry) => sum + entry.volumeMl, 0) }
  }))
  const weeklyAlcoholHistory = computed(() => [...developmentAlcoholHistory, { label: 'Tue', units: 0, drinks: 0, calories: 0 }].map((sample, index) => {
    const dateKey = dateAtOffset(index - 6)
    const hasLoggedEntries = index === 6 || alcoholEntries.value.some(entry => entry.consumedAt.slice(0, 10) === dateKey)
    if (!hasLoggedEntries) return sample
    const entries = alcoholEntries.value.filter(entry => entry.consumedAt.slice(0, 10) === dateKey)
    const nutrition = entries.map(calculateAlcoholNutrition)
    return { label: sample.label, units: round(nutrition.reduce((sum, item) => sum + item.units, 0), 2), drinks: entries.length, calories: nutrition.reduce((sum, item) => sum + item.totalCalories, 0) }
  }))
  const monthlyAlcoholHistory = computed(() => [...developmentAlcoholMonthlyHistory, { label: 'Dec', units: 0, drinks: 0, calories: 0 }].map((sample, index) => {
    const monthKey = `2026-${String(index + 7).padStart(2, '0')}`
    const hasLoggedEntries = index === 5 || alcoholEntries.value.some(entry => entry.consumedAt.slice(0, 7) === monthKey)
    if (!hasLoggedEntries) return sample
    const entries = alcoholEntries.value.filter(entry => entry.consumedAt.slice(0, 7) === monthKey)
    const nutrition = entries.map(calculateAlcoholNutrition)
    return { label: sample.label, units: round(nutrition.reduce((sum, item) => sum + item.units, 0), 2), drinks: entries.length, calories: nutrition.reduce((sum, item) => sum + item.totalCalories, 0) }
  }))

  function addFood(mealId: string, food: FoodItem) {
    const meal = meals.value.find(item => item.id === mealId)
    if (meal) {
      meal.foods.push({ ...food })
    }
  }

  function addMeal(type: 'Breakfast' | 'Brunch' | 'Lunch' | 'Dinner' | 'Snack') {
    const sameType = meals.value.filter(meal => meal.name === type || meal.name.startsWith(`${type} `)).length
    const name = sameType ? `${type} ${sameType + 1}` : type
    const icon = type === 'Breakfast' ? 'sunny-outline' : type === 'Brunch' || type === 'Lunch' ? 'partly-sunny-outline' : type === 'Dinner' ? 'moon-outline' : 'nutrition-outline'
    const meal: Meal = { id: `meal-${crypto.randomUUID()}`, name, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), icon, foods: [] }
    meals.value.push(meal)
    return meal
  }

  function addWater() {
    beverages.value.push({ id: crypto.randomUUID(), name: 'Still water', category: 'Water', volumeMl: 250, consumedAt: `${todayKey}T${new Date().toTimeString().slice(0, 5)}`, calories: 0, sugarGrams: 0, caffeineMg: 0, notes: '', ingredients: [] })
  }
  function dateAtOffset(offset: number) {
    const date = new Date(`${todayKey}T12:00:00Z`)
    date.setUTCDate(date.getUTCDate() + offset)
    return date.toISOString().slice(0, 10)
  }

  function addBeverage(entry: BeverageEntry) { beverages.value.push({ ...entry, ingredients: entry.ingredients.map(ingredient => ({ ...ingredient })) }) }
  function updateBeverage(entry: BeverageEntry) {
    const index = beverages.value.findIndex(item => item.id === entry.id)
    if (index >= 0) beverages.value[index] = { ...entry, ingredients: entry.ingredients.map(ingredient => ({ ...ingredient })) }
  }
  function removeBeverage(id: string) { beverages.value = beverages.value.filter(entry => entry.id !== id) }
  function addAlcohol(entry: AlcoholEntry) { alcoholEntries.value.push({ ...entry }) }
  function updateAlcohol(entry: AlcoholEntry) {
    const index = alcoholEntries.value.findIndex(item => item.id === entry.id)
    if (index >= 0) alcoholEntries.value[index] = { ...entry }
  }
  function removeAlcohol(id: string) { alcoholEntries.value = alcoholEntries.value.filter(entry => entry.id !== id) }

  return { meals, beverages, alcoholEntries, targets, lifestyle, totals, foodTotals, beverageCalories, alcoholCalories, alcoholUnits, alcoholNutrition, todayBeverages, todayAlcoholEntries, waterMl, waterCount, weeklyBeverageHistory, weeklyAlcoholHistory, monthlyAlcoholHistory, macroPercentages, weekCalories, addFood, addMeal, addWater, addBeverage, updateBeverage, removeBeverage, addAlcohol, updateAlcohol, removeAlcohol }
})
