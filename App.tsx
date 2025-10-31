import React, { useState, useCallback } from 'react';
import { Meal, UserPreferences } from './types';
import { generateMealPlan } from './services/geminiService';
import MealInputForm from './components/MealInputForm';
import MealSuggestionDisplay from './components/MealSuggestionDisplay';
import Header from './components/Header';

const App: React.FC = () => {
  const [preferences, setPreferences] = useState<UserPreferences>({
    genre: '和食',
    allergies: 'エビ、カニ',
    calories: '1800',
    nutrients: '高タンパク質、低脂質',
    mealSelection: 'single',
    desiredIngredients: '鶏むね肉',
  });
  const [mealPlan, setMealPlan] = useState<Meal[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGeneratePlan = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setMealPlan(null);
    try {
      const plan = await generateMealPlan(preferences);
      setMealPlan(plan);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [preferences]);

  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <MealInputForm 
              preferences={preferences}
              setPreferences={setPreferences}
              onSubmit={handleGeneratePlan}
              isLoading={isLoading}
            />
          </div>
          <div className="lg:col-span-8">
            <MealSuggestionDisplay 
              mealPlan={mealPlan}
              isLoading={isLoading}
              error={error}
              mealSelection={preferences.mealSelection}
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;