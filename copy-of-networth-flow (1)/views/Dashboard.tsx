import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CategoryType, ViewState } from '../types';
import { CATEGORIES, MOCK_HISTORY } from '../constants';
import * as Storage from '../services/storageService';
import AssetCard from '../components/AssetCard';
import NumberTicker from '../components/NumberTicker';

interface DashboardProps {
  setViewState: (state: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setViewState }) => {
  const [currency, setCurrency] = useState<'HKD' | 'USD'>('HKD');
  const [privacyMode, setPrivacyMode] = useState(false);
  const [accounts, setAccounts] = useState(Storage.getAccounts());
  const [totalNetWorth, setTotalNetWorth] = useState(0);

  useEffect(() => {
    setTotalNetWorth(Storage.calculateTotal(accounts, currency));
  }, [accounts, currency]);

  return (
    <motion.div 
      className="flex flex-col min-h-screen pb-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
    >
      {/* Header / Net Worth Section */}
      <div className="sticky top-0 z-20 bg-black/80 backdrop-blur-xl pt-8 pb-6 px-6 flex flex-col items-center border-b border-white/5">
        
        <div className="flex items-center gap-3 relative">
          <NumberTicker value={totalNetWorth} currency={currency} privacyMode={privacyMode} />
          <button 
            onClick={() => setPrivacyMode(!privacyMode)}
            className="absolute -right-12 p-2 text-gray-500 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-xl">
              {privacyMode ? 'visibility_off' : 'visibility'}
            </span>
          </button>
        </div>

        <div className="flex mt-6 bg-card rounded-full p-1">
          <button 
            onClick={() => setCurrency('HKD')}
            className={`px-4 py-1 rounded-full text-xs font-bold transition-all ${currency === 'HKD' ? 'bg-primary text-black' : 'text-gray-500 hover:text-white'}`}
          >
            港幣
          </button>
          <button 
            onClick={() => setCurrency('USD')}
            className={`px-4 py-1 rounded-full text-xs font-bold transition-all ${currency === 'USD' ? 'bg-primary text-black' : 'text-gray-500 hover:text-white'}`}
          >
            美金
          </button>
        </div>
      </div>

      {/* Asset Allocation Cards */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">資產配置</h3>
          <span className="material-symbols-outlined text-gray-500 text-lg">tune</span>
        </div>

        <div className="space-y-4">
          {(Object.keys(CATEGORIES) as CategoryType[]).map((catId) => (
            <AssetCard 
              key={catId}
              category={CATEGORIES[catId]}
              amount={Storage.calculateCategoryTotal(accounts, catId, currency)}
              currency={currency}
              data={MOCK_HISTORY} 
              onClick={() => setViewState({ type: 'CATEGORY_DETAIL', categoryId: catId })}
            />
          ))}
        </div>
      </div>

      {/* FAB */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setViewState({ type: 'SELECT_CATEGORY' })}
        className="fixed bottom-8 right-6 w-16 h-16 bg-primary rounded-full shadow-[0_0_20px_rgba(255,122,37,0.4)] flex items-center justify-center text-black z-50"
      >
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </motion.button>
    </motion.div>
  );
};

export default Dashboard;