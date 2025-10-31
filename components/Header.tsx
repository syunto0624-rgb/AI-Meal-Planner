import React from 'react';

const MealIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 21h10"/>
        <path d="M3 3v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V3"/>
        <path d="M7 3v7"/>
        <path d="M12 3v7"/>
        <path d="M17 3v7"/>
    </svg>
);


const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-center">
        <div className="flex items-center gap-3 text-blue-600">
           <MealIcon className="w-8 h-8"/>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            AI Meal Planner
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;