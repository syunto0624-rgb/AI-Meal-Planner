import React from 'react';
import { Meal } from '../types';

interface Props {
  meal: Meal;
}

const MealCard: React.FC<Props> = ({ meal }) => {
  const getMealTypeStyle = (mealType: string) => {
    switch (mealType) {
      case '朝食':
        return 'bg-yellow-100 text-yellow-800 border border-yellow-200';
      case '昼食':
        return 'bg-green-100 text-green-800 border border-green-200';
      case '夕食':
        return 'bg-indigo-100 text-indigo-800 border border-indigo-200';
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
      <div className="p-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
          <div className="flex items-center gap-3 mb-2 sm:mb-0">
            <span className={`px-3 py-1 text-sm font-bold rounded-full ${getMealTypeStyle(meal.mealType)}`}>
              {meal.mealType}
            </span>
            <h3 className="text-2xl font-bold text-gray-800">{meal.recipeName}</h3>
          </div>
          <div className="text-lg font-bold text-blue-600">
             {meal.estimatedCalories.toLocaleString()} kcal
          </div>
        </div>

        <p className="text-gray-600 mb-6">{meal.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2 border-b border-gray-200 pb-1">材料</h4>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              {meal.ingredients.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-2 border-b border-gray-200 pb-1">作り方</h4>
            <ol className="list-decimal list-inside space-y-2 text-gray-600">
              {meal.instructions.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        {meal.nutritionalInfo && (
            <div className="mt-6 pt-4 border-t border-gray-200">
                <h4 className="font-semibold text-gray-700 mb-1">栄養メモ</h4>
                <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md border border-gray-200">{meal.nutritionalInfo}</p>
            </div>
        )}

      </div>
    </div>
  );
};

export default MealCard;