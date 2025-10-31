import React from 'react';
import { UserPreferences } from '../types';
import Spinner from './Spinner';

interface Props {
  preferences: UserPreferences;
  setPreferences: React.Dispatch<React.SetStateAction<UserPreferences>>;
  onSubmit: () => void;
  isLoading: boolean;
}

const MealInputForm: React.FC<Props> = ({ preferences, setPreferences, onSubmit, isLoading }) => {
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPreferences(prev => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPreferences(prev => ({ ...prev, [name]: value as 'single' | 'all' }));
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const inputStyles = "w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 placeholder-gray-400";

  return (
    <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm sticky top-24">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">希望の条件</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">提案タイプ</label>
          <div className="flex gap-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="mealSelection"
                value="single"
                checked={preferences.mealSelection === 'single'}
                onChange={handleRadioChange}
                className="form-radio border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">1食だけ提案</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="mealSelection"
                value="all"
                checked={preferences.mealSelection === 'all'}
                onChange={handleRadioChange}
                className="form-radio border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700">1日分(3食)提案</span>
            </label>
          </div>
        </div>
        <div>
          <label htmlFor="desiredIngredients" className="block text-sm font-medium text-gray-700 mb-1">
            使いたい食材 (任意)
          </label>
          <input
            type="text"
            id="desiredIngredients"
            name="desiredIngredients"
            value={preferences.desiredIngredients}
            onChange={handleChange}
            placeholder="例: 鶏むね肉、アボカド"
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor="genre" className="block text-sm font-medium text-gray-700 mb-1">
            料理のジャンル
          </label>
          <input
            type="text"
            id="genre"
            name="genre"
            value={preferences.genre}
            onChange={handleChange}
            placeholder="例: 和食、イタリアン、中華"
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor="allergies" className="block text-sm font-medium text-gray-700 mb-1">
            アレルギー・苦手な食材
          </label>
          <input
            type="text"
            id="allergies"
            name="allergies"
            value={preferences.allergies}
            onChange={handleChange}
            placeholder="例: えび、乳製品、パクチー"
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor="calories" className="block text-sm font-medium text-gray-700 mb-1">
            目標摂取カロリー (kcal)
          </label>
          <input
            type="number"
            id="calories"
            name="calories"
            value={preferences.calories}
            onChange={handleChange}
            placeholder="例: 2000"
            className={inputStyles}
          />
        </div>
        <div>
          <label htmlFor="nutrients" className="block text-sm font-medium text-gray-700 mb-1">
            栄養に関する希望
          </label>
          <textarea
            id="nutrients"
            name="nutrients"
            value={preferences.nutrients}
            onChange={handleChange}
            rows={3}
            placeholder="例: 高タンパク質、低糖質、野菜多め"
            className={inputStyles}
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white font-bold py-3 px-4 rounded-md shadow-sm hover:bg-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? (
            <>
              <Spinner />
              <span>生成中...</span>
            </>
          ) : (
            '献立を生成する'
          )}
        </button>
      </form>
    </div>
  );
};

export default MealInputForm;