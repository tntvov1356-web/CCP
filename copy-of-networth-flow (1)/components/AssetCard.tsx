import React from 'react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { motion } from 'framer-motion';
import { CategoryType, CategoryDef } from '../types';

interface AssetCardProps {
  category: CategoryDef;
  amount: number;
  currency: 'HKD' | 'USD';
  onClick: () => void;
  data: any[];
  layoutId?: string;
}

const AssetCard: React.FC<AssetCardProps> = ({ category, amount, currency, onClick, data, layoutId }) => {
  const isLiability = category.id === CategoryType.LIABILITY;
  
  const displayAmount = Math.abs(amount); 
  const displaySign = isLiability ? '-' : '';
  const valueColor = isLiability ? 'text-red-500' : 'text-white';

  return (
    <motion.div
      layoutId={layoutId || `card-${category.id}`}
      className="relative overflow-hidden bg-card rounded-3xl p-5 border border-white/5 shadow-lg mb-4 h-[140px] w-full cursor-pointer group"
      onClick={onClick}
      whileHover={{ scale: 0.98 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex flex-col justify-between h-full relative z-10 pointer-events-none">
        {/* Info */}
        <div>
          <motion.h3 
            layoutId={`title-${category.id}`}
            className="text-xs font-bold uppercase tracking-widest mb-1" 
            style={{ color: category.color }}
          >
            {category.name}
          </motion.h3>
          <motion.h2 
            layoutId={`amount-${category.id}`}
            className={`text-2xl font-bold tracking-tight ${valueColor}`}
          >
            {displaySign}{currency === 'HKD' ? '$' : 'US$'}{displayAmount.toLocaleString()}
          </motion.h2>
        </div>
        
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           className="pointer-events-auto flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-gray-400 text-sm">arrow_forward</span>
          </div>
        </motion.div>
      </div>

      {/* Sparkline Container */}
      <motion.div 
        className="absolute right-0 top-0 bottom-0 w-3/5 h-full opacity-50 mask-chart-gradient pointer-events-none z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
      >
        <div style={{ width: '100%', height: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <defs>
                <linearGradient id={`gradient-${category.id}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor={category.color} stopOpacity={0} />
                  <stop offset="100%" stopColor={category.color} stopOpacity={1} />
                </linearGradient>
              </defs>
              <Line 
                type="monotone" 
                dataKey="amount" 
                stroke={`url(#gradient-${category.id})`}
                strokeWidth={3} 
                dot={false}
                isAnimationActive={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Background Glow */}
      <div 
        className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-20 pointer-events-none z-0"
        style={{ backgroundColor: category.color }}
      />
    </motion.div>
  );
};

export default AssetCard;