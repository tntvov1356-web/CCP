import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ViewState, Account, AutoRecordConfig } from '../types';
import * as Storage from '../services/storageService';

interface AutoRecordEditorProps {
  accountId: string;
  setViewState: (state: ViewState) => void;
}

const AutoRecordEditor: React.FC<AutoRecordEditorProps> = ({ accountId, setViewState }) => {
  const account = Storage.getAccounts().find(a => a.id === accountId);
  const existingConfig = account?.autoRecord;

  // State
  const [recordType, setRecordType] = useState<'increase' | 'decrease'>(existingConfig?.type || 'decrease');
  const [amount, setAmount] = useState<string>(existingConfig?.amount?.toString() || '');
  const [dayOfMonth, setDayOfMonth] = useState<number>(existingConfig?.dayOfMonth || 1);
  const [label, setLabel] = useState<string>(existingConfig?.label || '');
  const [endDateMode, setEndDateMode] = useState<'forever' | 'custom'>(existingConfig?.endDate ? 'custom' : 'forever');
  const [customEndDate, setCustomEndDate] = useState<string>(existingConfig?.endDate || '');
  
  // UI State
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const handleSave = () => {
    if (!account) return;

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      return; 
    }

    const newConfig: AutoRecordConfig = {
      type: recordType,
      amount: numAmount,
      frequency: 'monthly',
      dayOfMonth: dayOfMonth,
      label: label,
      endDate: endDateMode === 'forever' ? null : customEndDate || new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString()
    };

    Storage.saveAccount({
      ...account,
      autoRecord: newConfig
    });

    // Go back to Edit Account
    setViewState({ type: 'EDIT_ACCOUNT', accountId: account.id, categoryId: account.categoryId });
  };

  // UI Helpers
  const nextRecordDate = (() => {
    const today = new Date();
    let targetMonth = today.getMonth();
    let targetYear = today.getFullYear();
    
    // If today is past the record day, next one is next month
    if (today.getDate() >= dayOfMonth) {
      targetMonth++;
      if (targetMonth > 11) {
        targetMonth = 0;
        targetYear++;
      }
    }
    return `${targetMonth + 1}月${dayOfMonth}日`;
  })();

  return (
    <motion.div 
      className="min-h-screen bg-black flex flex-col relative"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6 relative z-10">
        <button 
          onClick={() => setViewState({ type: 'EDIT_ACCOUNT', accountId: accountId, categoryId: account?.categoryId })}
          className="w-10 h-10 flex items-center justify-center rounded-full bg-card hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-white">chevron_left</span>
        </button>
        
        <h2 className="text-white font-bold text-lg">自動記</h2>
        
        <button 
          onClick={handleSave}
          disabled={!amount}
          className={`w-10 h-10 flex items-center justify-center rounded-full transition-all active:scale-95 ${!amount ? 'bg-gray-800 text-gray-500' : 'bg-primary text-black'}`}
        >
          <span className="material-symbols-outlined font-bold">check</span>
        </button>
      </div>

      <div className="flex-1 px-4 pt-6 flex flex-col gap-6 overflow-y-auto pb-10">
        
        {/* Toggle Switch */}
        <div className="flex bg-card rounded-2xl p-1 relative h-14 border border-white/5">
            <motion.div 
                className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] bg-white rounded-xl z-0"
                initial={false}
                animate={{ x: recordType === 'increase' ? 0 : '100%' }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
            <button 
                onClick={() => setRecordType('increase')}
                className={`flex-1 relative z-10 font-bold text-sm transition-colors duration-200 ${recordType === 'increase' ? 'text-black' : 'text-gray-500 hover:text-white'}`}
            >
                固定增加
            </button>
            <button 
                onClick={() => setRecordType('decrease')}
                className={`flex-1 relative z-10 font-bold text-sm transition-colors duration-200 ${recordType === 'decrease' ? 'text-black' : 'text-gray-500 hover:text-white'}`}
            >
                固定減少
            </button>
        </div>

        {/* Amount Input Card */}
        <div className="bg-card rounded-2xl p-5 border border-white/5 shadow-xl">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-300 font-bold text-base">金額</p>
                    <p className="text-[10px] text-gray-500 font-bold mt-0.5">HKD</p>
                </div>
                <div className="flex items-center gap-2">
                    <input 
                        type="number" 
                        value={amount}
                        autoFocus
                        onChange={(e) => setAmount(e.target.value)}
                        className="bg-transparent text-right text-3xl font-bold text-white outline-none w-40 placeholder-gray-700 caret-primary"
                        placeholder="0"
                    />
                </div>
            </div>
            
            <div className="h-[1px] bg-white/5 my-4" />
            
            {/* Date Picker Row */}
            <div>
              <button 
                onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                className="w-full flex items-center justify-between group py-2"
              >
                  <span className="text-gray-200 font-medium">記錄日期</span>
                  <div className="flex items-center gap-1 text-gray-400 group-hover:text-white transition-colors">
                      <span className="text-sm font-medium">每月{dayOfMonth}日</span>
                      <motion.span 
                        animate={{ rotate: isDatePickerOpen ? 90 : 0 }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="material-symbols-outlined text-lg"
                      >
                        chevron_right
                      </motion.span>
                  </div>
              </button>
              
              <AnimatePresence initial={false}>
                {isDatePickerOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 pb-2">
                      <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-3 text-center font-bold">選擇日期</p>
                      <div className="grid grid-cols-7 gap-2">
                        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                          <motion.button
                            key={day}
                            layout
                            whileTap={{ scale: 0.9 }}
                            onClick={() => { setDayOfMonth(day); setIsDatePickerOpen(false); }}
                            className={`aspect-square rounded-full text-xs font-bold flex items-center justify-center relative transition-colors ${
                              day === dayOfMonth 
                                ? 'bg-primary text-black shadow-[0_0_15px_rgba(255,122,37,0.4)] scale-110 z-10' 
                                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {day === dayOfMonth && (
                                <motion.div 
                                    layoutId="ring"
                                    className="absolute inset-0 border-2 border-white/30 rounded-full"
                                    initial={false}
                                    transition={{ duration: 0.2 }}
                                />
                            )}
                            {day}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-[1px] bg-white/5 my-4" />
            
            <div className="flex items-center justify-between">
                <span className="text-gray-200 font-medium">標籤</span>
                <input 
                    type="text" 
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    placeholder="#輸入標籤" 
                    className="bg-transparent text-right text-sm text-primary placeholder-primary/40 outline-none font-medium w-40"
                />
            </div>
        </div>

        <p className="text-right text-xs text-gray-500 pr-2">下次記錄時間：{nextRecordDate}</p>

        {/* Validity Period */}
        <div className="bg-card rounded-2xl p-5 border border-white/5 flex flex-col gap-4">
            <div className="flex items-center justify-between h-10">
                <span className="text-gray-200 font-medium">有效期限</span>
                <div className="flex bg-[#2a2a2a] rounded-xl p-1">
                    <button 
                        onClick={() => setEndDateMode('forever')}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${endDateMode === 'forever' ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
                    >
                        永遠
                    </button>
                    <button 
                        onClick={() => setEndDateMode('custom')}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${endDateMode === 'custom' ? 'bg-white text-black shadow-md' : 'text-gray-400 hover:text-white'}`}
                    >
                        自訂
                    </button>
                </div>
            </div>

            <AnimatePresence>
              {endDateMode === 'custom' && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="overflow-hidden"
                >
                   <div className="pt-2 border-t border-white/10">
                      <label className="text-xs text-gray-500 mb-2 block font-bold uppercase tracking-widest">結束日期</label>
                      <input 
                        type="date"
                        value={customEndDate ? customEndDate.split('T')[0] : ''}
                        onChange={(e) => setCustomEndDate(e.target.value)}
                        className="w-full bg-secondary rounded-xl p-4 text-white outline-none border border-white/10 focus:border-primary/50 transition-colors"
                      />
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
        </div>

      </div>
    </motion.div>
  );
};

export default AutoRecordEditor;
