import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CategoryType, ViewState } from '../types';
import { CATEGORIES } from '../constants';
import * as Storage from '../services/storageService';

interface CategoryDetailProps {
  categoryId: CategoryType;
  setViewState: (state: ViewState) => void;
}

const CategoryDetail: React.FC<CategoryDetailProps> = ({ categoryId, setViewState }) => {
  const category = CATEGORIES[categoryId];
  const [allAccounts, setAllAccounts] = useState(Storage.getAccounts());
  const accounts = allAccounts.filter(a => a.categoryId === categoryId);
  const total = accounts.reduce((sum, acc) => sum + acc.amount, 0);

  const handleDelete = (e: React.MouseEvent, accountId: string) => {
    e.stopPropagation();
    Storage.deleteAccount(accountId);
    setAllAccounts(prev => prev.filter(a => a.id !== accountId));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const isLiability = category.id === CategoryType.LIABILITY;
  const valueColor = isLiability ? 'text-red-500' : 'text-white';

  return (
    <motion.div 
      className="min-h-screen bg-black flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Expanded Card Header */}
      <motion.div 
        layoutId={`card-${category.id}`}
        className="bg-card pt-8 pb-6 px-6 rounded-b-[32px] border-b border-white/5 relative z-20 shadow-2xl"
      >
        {/* Back Button */}
        <motion.button 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          onClick={() => setViewState({ type: 'DASHBOARD' })}
          className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-30"
        >
          <span className="material-symbols-outlined text-lg">close</span>
        </motion.button>

        <div className="flex flex-col items-center justify-center pt-4">
           {/* Icon */}
           <motion.div 
             initial={{ scale: 0, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ delay: 0.1, type: "spring" }}
             className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
             style={{ backgroundColor: `${category.color}15`, color: category.color }}
           >
             <span className="material-symbols-outlined text-3xl">{category.icon}</span>
           </motion.div>

           <motion.h3 
             layoutId={`title-${category.id}`}
             className="text-sm font-bold uppercase tracking-widest mb-1" 
             style={{ color: category.color }}
           >
             {category.name}
           </motion.h3>
           
           <motion.h2 
             layoutId={`amount-${category.id}`}
             className={`text-4xl font-bold tracking-tight ${valueColor}`}
           >
             ${total.toLocaleString()}
           </motion.h2>

           {/* Trend Mockup */}
           <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.3 }}
             className="mt-4 px-3 py-1 bg-white/5 rounded-full border border-white/5 flex items-center gap-2"
           >
              <span className="material-symbols-outlined text-sm text-green-400">trending_up</span>
              <span className="text-xs text-green-400 font-bold">+2.4%</span>
           </motion.div>
        </div>

        {/* Background Glow */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full rounded-full blur-[80px] opacity-10 pointer-events-none z-0"
          style={{ backgroundColor: category.color }}
        />
      </motion.div>

      {/* Sub-items List */}
      <motion.div 
        className="flex-1 px-4 py-8 overflow-y-auto"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <div className="flex items-center justify-between px-2 mb-4">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">資產明細</h3>
          <button 
            onClick={() => setViewState({ type: 'EDIT_ACCOUNT', categoryId: categoryId })}
            className="text-xs font-bold text-primary flex items-center gap-1 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            新增
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <AnimatePresence mode='popLayout'>
            {accounts.length === 0 ? (
                <motion.div variants={itemVariants} className="text-center py-10 text-gray-600 text-sm">
                    尚無資產，點擊上方新增
                </motion.div>
            ) : (
                accounts.map((account) => (
                <motion.div
                    key={account.id}
                    variants={itemVariants}
                    layout
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    onClick={() => setViewState({ type: 'EDIT_ACCOUNT', accountId: account.id, categoryId })}
                    className="group relative bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl p-4 flex items-center justify-between active:scale-[0.98] transition-all cursor-pointer overflow-hidden"
                >
                    <div className="flex items-center gap-4 z-10">
                    <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-black/40"
                        style={{ color: category.color }}
                    >
                        <span className="material-symbols-outlined text-lg">
                            {/* Map common names to icons or just use generic */}
                            {account.categoryId === CategoryType.INVESTMENT ? 'show_chart' : 
                             account.categoryId === CategoryType.LIABILITY ? 'credit_card' : 
                             account.name.toLowerCase().includes('cash') ? 'payments' : 'account_balance'}
                        </span>
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-sm group-hover:text-primary transition-colors">{account.name}</h4>
                        <p className="text-[10px] text-gray-500 mt-0.5 font-medium">{account.currency}</p>
                    </div>
                    </div>
                    
                    <div className="flex items-center gap-4 z-10">
                    <span className="font-bold text-white tracking-wide">
                        ${account.amount.toLocaleString()}
                    </span>
                    
                    <button
                        onClick={(e) => handleDelete(e, account.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-full bg-black/20 text-gray-500 hover:bg-red-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100"
                        title="刪除"
                    >
                        <span className="material-symbols-outlined text-lg">delete</span>
                    </button>
                    </div>

                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.02] transition-colors" />
                </motion.div>
                ))
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CategoryDetail;