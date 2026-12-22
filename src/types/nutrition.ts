export interface FoodItem { id: string; name: string; amount: number; calories: number; protein: number; carbs: number; fat: number }
export interface Meal { id: string; name: string; time: string; icon: string; foods: FoodItem[] }
export interface NutritionTotals { calories: number; protein: number; carbs: number; fat: number }
