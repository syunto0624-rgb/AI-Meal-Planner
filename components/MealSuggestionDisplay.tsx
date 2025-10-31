import React from 'react';
import { Meal } from '../types';
import MealCard from './MealCard';
import Spinner from './Spinner';

interface Props {
  mealPlan: Meal[] | null;
  isLoading: boolean;
  error: string | null;
  mealSelection: 'single' | 'all';
}

const WelcomePlaceholder: React.FC = () => (
    <div className="text-center p-8 bg-white border border-gray-200 rounded-lg shadow-sm">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">準備完了</h2>
        <p className="text-gray-600 max-w-md mx-auto">
            左のフォームに希望の条件を入力して、「献立を生成する」ボタンを押してください。
        </p>
    </div>
);

const MealSuggestionDisplay: React.FC<Props> = ({ mealPlan, isLoading, error, mealSelection }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 bg-white border border-gray-200 rounded-lg">
        <Spinner size="lg" />
        <p className="mt-4 text-blue-600 font-semibold">メニューを生成中...</p>
        <p className="mt-2 text-sm text-gray-500">あなたにぴったりの献立を考えています</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-lg text-center">
        <h3 className="font-bold text-red-700 mb-2">エラーが発生しました</h3>
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (!mealPlan) {
    return <WelcomePlaceholder />;
  }

  const totalCalories = mealPlan.reduce((sum, meal) => sum + meal.estimatedCalories, 0);

  return (
    <div className="space-y-8">
      {mealSelection === 'all' && (
        <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm text-center">
            <h3 className="text-lg font-semibold text-gray-700">合計の推定カロリー</h3>
            <p className="text-3xl font-bold text-blue-600">{totalCalories.toLocaleString()} kcal</p>
        </div>
      )}
      <div className="space-y-6">
        {mealPlan.map((meal, index) => (
          <MealCard key={index} meal={meal} />
        ))}
      </div>
    </div>
  );
};

export default MealSuggestionDisplay;