import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ViewState, CategoryType, Account } from '../types';
import { CATEGORIES } from '../constants';
import * as Storage from '../services/storageService';

interface AccountEditorProps {
  accountId?: string;
  categoryId?: CategoryType;
  setViewState: (state: ViewState) => void;
}

const AccountEditor: React.FC<AccountEditorProps> = ({ accountId, categoryId, setViewState }) => {
  // Determine if editing or creating
  const existingAccount = accountId ? Storage.getAccounts().find(a => a.id === accountId) : null;
  const targetCategory = categoryId || existingAccount?.categoryId || CategoryType.LIQUID;

  const [amount, setAmount] = useState(existingAccount ? existingAccount.amount.toString() : '');
  const [name, setName] = useState(existingAccount ? existingAccount.name : '');
  const [includeInChart, setIncludeInChart] = useState(existingAccount ? existingAccount.includeInChart : true);
  
  const handleSave = () => {
    if (!name || !amount) return; // Simple validation

    Storage.saveAccount({
      id: accountId,
      name,
      amount: parseFloat(amount),
      categoryId: targetCategory,
      includeInChart
    });

    setViewState({ type: 'CATEGORY_DETAIL', categoryId: targetCategory });
  };

  const handleAutoRecordClick = () => {
    if (!name || !amount) return;

    // Save account first (this creates an ID if it's new)
    const savedId = Storage.saveAccount({
      id: accountId,
      name,
      amount: parseFloat(amount),
      categoryId: targetCategory,
      includeInChart
    });

    // Navigate to auto record editor with the valid account ID
    setViewState({ type: 'AUTO_RECORD', accountId: savedId });
  };

  const handleDelete = () => {
    if (accountId && window.confirm('確定要刪除此資產嗎？此操作無法復原。')) {
      Storage.deleteAccount(accountId);
      setViewState({ type: 'CATEGORY_DETAIL', categoryId: targetCategory });
    }
  };

  const autoRecordConfig = existingAccount?.autoRecord;
  const autoRecordStatusText = autoRecordConfig 
    ? `每月 ${autoRecordConfig.dayOfMonth} 日 • ${autoRecordConfig.type === 'increase' ? '自動存入' : '自動扣除'} $${autoRecordConfig.amount}`
    : '設定每月定期收入或支出';

  return (
    <motion.div 
      className="min-h-screen bg-black flex flex-col"
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6">
        <button 
          onClick={() => setViewState({ type: existingAccount ? 'CATEGORY_DETAIL' : 'DASHBOARD', categoryId: targetCategory })}
          className="text-gray-400 font-medium hover:text-white transition-colors"
        >
          取消
        </button>
        <h2 className="text-white font-bold text-lg">{existingAccount ? '編輯資產' : '新增資產'}</h2>
        <button 
          onClick={handleSave}
          className="text-primary font-bold hover:opacity-80 transition-opacity disabled:opacity-50"
          disabled={!amount || !name}
        >
          儲存
        </button>
      </div>

      {/* Main Input */}
      <div className="flex flex-col items-center justify-center py-12 px-6">
        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-4">金額 (HKD)</p>
        <div className="relative w-full text-center">
            <input 
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              autoFocus
              className="bg-transparent text-center text-6xl font-bold text-white placeholder-gray-800 w-full outline-none caret-primary"
            />
        </div>
      </div>

      {/* Form Fields */}
      <div className="flex-1 bg-card rounded-t-[32px] p-6 space-y-6 overflow-y-auto">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-400 ml-2">自定義名稱</label>
          <input 
            type="text" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：主要儲蓄戶口"
            className="w-full bg-secondary border border-white/10 rounded-2xl p-4 text-white placeholder-gray-600 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all"
          />
        </div>

        <div className="flex items-center justify-between p-2">
           <div className="ml-2">
             <p className="text-white font-semibold">計入圖表</p>
             <p className="text-xs text-gray-500">將此資產包含在淨資產趨勢中</p>
           </div>
           <button 
             onClick={() => setIncludeInChart(!includeInChart)}
             className={`w-12 h-7 rounded-full p-1 transition-colors duration-300 ${includeInChart ? 'bg-primary' : 'bg-gray-700'}`}
           >
             <motion.div 
               className="w-5 h-5 bg-white rounded-full shadow-md"
               animate={{ x: includeInChart ? 20 : 0 }}
               transition={{ type: "spring", stiffness: 500, damping: 30 }}
             />
           </button>
        </div>

        {/* Auto Record Button */}
        <div className="mt-8 pt-8 border-t border-white/5">
           <button 
             onClick={handleAutoRecordClick}
             disabled={!name || !amount}
             className={`w-full py-4 px-5 rounded-2xl transition-all active:scale-[0.98] flex items-center justify-between gap-3 font-bold border ${
               autoRecordConfig 
                 ? 'bg-primary/10 border-primary/40 text-primary shadow-[0_0_15px_rgba(255,122,37,0.15)]' 
                 : 'bg-white/5 border-transparent hover:bg-white/10 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed'
             }`}
           >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${autoRecordConfig ? 'bg-primary text-black' : 'bg-white/10'}`}>
                  <span className="material-symbols-outlined text-lg">
                    {autoRecordConfig ? 'check' : 'auto_fix_high'}
                  </span>
                </div>
                <div className="text-left">
                  <span className="block text-sm font-bold">{autoRecordConfig ? '已啟用自動記' : '設定自動記'}</span>
                </div>
              </div>
              <span className="material-symbols-outlined text-sm opacity-50">chevron_right</span>
           </button>
           
           <div className="mt-3 px-2 flex items-start gap-2">
             <span className={`material-symbols-outlined text-sm mt-0.5 ${autoRecordConfig ? 'text-primary' : 'text-gray-600'}`}>info</span>
             <p className={`text-xs leading-relaxed ${autoRecordConfig ? 'text-gray-300' : 'text-gray-600'}`}>
               {autoRecordStatusText}
             </p>
           </div>
        </div>

        {/* Delete Button */}
        {existingAccount && (
          <div className="pt-8 flex justify-center pb-8">
            <button
              onClick={handleDelete}
              className="text-red-500 font-medium text-sm flex items-center gap-2 hover:opacity-80 transition-opacity px-4 py-2"
            >
              <span className="material-symbols-outlined text-lg">delete</span>
              刪除此資產
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default AccountEditor;