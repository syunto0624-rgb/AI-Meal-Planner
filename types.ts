export interface Meal {
  mealType: '朝食' | '昼食' | '夕食' | '食事';
  recipeName: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  estimatedCalories: number;
  nutritionalInfo: string;
}

export interface UserPreferences {
    genre: string;
    allergies: string;
    calories: string;
    nutrients: string;
    mealSelection: 'single' | 'all';
    desiredIngredients: string;
}