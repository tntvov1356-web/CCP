import { CategoryDef, CategoryType } from './types';

export const CATEGORIES: Record<CategoryType, CategoryDef> = {
  [CategoryType.LIQUID]: {
    id: CategoryType.LIQUID,
    name: '流動資產',
    color: '#4ade80', // Green
    icon: 'account_balance_wallet',
    description: '現金、錢包、活期儲蓄',
  },
  [CategoryType.INVESTMENT]: {
    id: CategoryType.INVESTMENT,
    name: '投資項目',
    color: '#818cf8', // Indigo
    icon: 'monitoring',
    description: '股票、債券、虛擬貨幣',
  },
  [CategoryType.FIXED]: {
    id: CategoryType.FIXED,
    name: '固定資產',
    color: '#60a5fa', // Blue
    icon: 'apartment',
    description: '不動產、車輛、收藏品',
  },
  [CategoryType.LIABILITY]: {
    id: CategoryType.LIABILITY,
    name: '負債',
    color: '#ef4444', // Red
    icon: 'credit_card',
    description: '信用卡、貸款、按揭',
  },
};

export const MOCK_HISTORY = [
  { date: '2023-01', amount: 40 },
  { date: '2023-02', amount: 45 },
  { date: '2023-03', amount: 55 },
  { date: '2023-04', amount: 52 },
  { date: '2023-05', amount: 60 },
  { date: '2023-06', amount: 75 },
  { date: '2023-07', amount: 80 },
];
