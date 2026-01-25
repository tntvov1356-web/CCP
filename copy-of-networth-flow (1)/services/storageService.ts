import { Account, CategoryType } from '../types';
import { MOCK_HISTORY } from '../constants';

const STORAGE_KEY = 'networth_app_data_reset';

const generateId = () => Math.random().toString(36).substr(2, 9);

const INITIAL_DATA: Account[] = [
  { id: '1', name: '現金 (Wallet)', amount: 0, currency: 'HKD', categoryId: CategoryType.LIQUID, includeInChart: true, history: MOCK_HISTORY },
  { id: '2', name: 'HSBC Savings', amount: 0, currency: 'HKD', categoryId: CategoryType.LIQUID, includeInChart: true, history: MOCK_HISTORY },
  { id: '3', name: 'Tesla Stock', amount: 0, currency: 'HKD', categoryId: CategoryType.INVESTMENT, includeInChart: true, history: MOCK_HISTORY },
  { id: '4', name: 'Home Mortgage', amount: 0, currency: 'HKD', categoryId: CategoryType.LIABILITY, includeInChart: true, history: MOCK_HISTORY },
];

export const getAccounts = (): Account[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    return INITIAL_DATA;
  }
  return JSON.parse(data);
};

export const saveAccount = (account: Partial<Account>): string => {
  const accounts = getAccounts();
  let finalId = account.id;
  
  if (finalId) {
    const index = accounts.findIndex(a => a.id === finalId);
    if (index !== -1) {
      accounts[index] = { ...accounts[index], ...account } as Account;
    }
  } else {
    // New Account creation
    if (!account.categoryId) throw new Error("Category ID required for new account");
    
    finalId = generateId();
    const newAccount: Account = {
      id: finalId,
      name: account.name || 'New Account',
      amount: account.amount || 0,
      currency: account.currency || 'HKD',
      categoryId: account.categoryId,
      includeInChart: account.includeInChart ?? true,
      history: [],
      note: account.note || '',
      autoRecord: account.autoRecord
    };
    accounts.push(newAccount);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  return finalId!;
};

export const deleteAccount = (id: string): void => {
  const accounts = getAccounts();
  const newAccounts = accounts.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newAccounts));
};

export const calculateTotal = (accounts: Account[], type: 'HKD' | 'USD' = 'HKD'): number => {
  return accounts.reduce((acc, item) => {
    // Simple mock conversion for demo
    const amount = item.currency === type ? item.amount : (type === 'HKD' ? item.amount * 7.8 : item.amount / 7.8);
    
    if (item.categoryId === CategoryType.LIABILITY) {
      return acc - amount;
    }
    return acc + amount;
  }, 0);
};

export const calculateCategoryTotal = (accounts: Account[], categoryId: CategoryType, type: 'HKD' | 'USD' = 'HKD'): number => {
  return accounts
    .filter(a => a.categoryId === categoryId)
    .reduce((acc, item) => {
       const amount = item.currency === type ? item.amount : (type === 'HKD' ? item.amount * 7.8 : item.amount / 7.8);
       return acc + amount;
    }, 0);
};