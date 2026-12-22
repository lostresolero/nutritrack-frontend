import type { Meal } from '../types/nutrition'
export const meals: Meal[] = [
  { id: 'breakfast', name: 'Breakfast', time: '8:15 AM', icon: 'sunny-outline', foods: [
    { id: 'oats', name: 'Overnight oats with berries', amount: 220, calories: 310, protein: 12, carbs: 48, fat: 8 },
    { id: 'yogurt', name: 'Greek yoghurt', amount: 100, calories: 96, protein: 10, carbs: 4, fat: 5 }
  ] },
  { id: 'lunch', name: 'Lunch', time: '12:40 PM', icon: 'partly-sunny-outline', foods: [
    { id: 'salad', name: 'Salmon & quinoa bowl', amount: 350, calories: 485, protein: 32, carbs: 46, fat: 18 },
    { id: 'avocado', name: 'Sliced avocado', amount: 45, calories: 72, protein: 1, carbs: 4, fat: 7 }
  ] },
  { id: 'dinner', name: 'Dinner', time: 'Not logged yet', icon: 'moon-outline', foods: [] },
  { id: 'snacks', name: 'Snacks', time: '1 item', icon: 'nutrition-outline', foods: [
    { id: 'apple', name: 'Apple with almond butter', amount: 160, calories: 185, protein: 4, carbs: 25, fat: 9 }
  ] }
]
export const today = { calories: 1148, target: 1850, protein: 59, proteinTarget: 110, carbs: 127, carbsTarget: 210, fat: 47, fatTarget: 65, water: 5, waterTarget: 8, steps: 6842, stepTarget: 10000, sleep: '7h 42m', weight: '68.4', weightDelta: '−0.3 kg', fast: '12h 24m', fastGoal: '16h' }
export const weekCalories = [1420, 1760, 1585, 1940, 1680, 1148, 0]
