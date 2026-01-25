import React from 'react';
import { motion } from 'framer-motion';
import { ViewState, CategoryType } from '../types';
import { CATEGORIES } from '../constants';

interface CategorySelectorProps {
  setViewState: (state: ViewState) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ setViewState }) => {
  return (
    <motion.div 
      className="min-h-screen bg-black p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex items-center gap-4 mb-8 pt-4">
        <button 
          onClick={() => setViewState({ type: 'DASHBOARD' })}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10"
        >
          <span className="material-symbols-outlined text-white">close</span>
        </button>
        <h1 className="text-xl font-bold text-white">選擇帳戶類別</h1>
      </div>

      <div className="grid gap-4">
        {(Object.values(CATEGORIES) as any[]).map((category, index) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setViewState({ type: 'EDIT_ACCOUNT', categoryId: category.id })}
            className="flex items-center gap-5 p-5 rounded-3xl bg-card border border-white/5 relative overflow-hidden group text-left w-full"
          >
            {/* Color accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5" style={{ backgroundColor: category.color }} />
            
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
              style={{ backgroundColor: `${category.color}15`, color: category.color }}
            >
              <span className="material-symbols-outlined text-2xl">{category.icon}</span>
            </div>
            
            <div className="flex-1 z-10">
              <h3 className="text-lg font-bold text-white">{category.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{category.description}</p>
            </div>

            {/* Ripple effect placeholder (visual only via CSS active state usually, but simplistic here) */}
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors" />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default CategorySelector;
