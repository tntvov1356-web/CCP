export enum CategoryType {
  LIQUID = 'LIQUID',
  INVESTMENT = 'INVESTMENT',
  FIXED = 'FIXED',
  LIABILITY = 'LIABILITY',
}

export interface AssetHistory {
  date: string;
  amount: number;
}

export interface AutoRecordConfig {
  type: 'increase' | 'decrease';
  amount: number;
  frequency: 'monthly'; // Currently supporting monthly based on UI "每月1日"
  dayOfMonth: number;
  label?: string;
  endDate: string | null; // ISO string or null for "forever"
}

export interface Account {
  id: string;
  name: string;
  amount: number;
  currency: 'HKD' | 'USD';
  categoryId: CategoryType;
  includeInChart: boolean;
  history: AssetHistory[];
  note?: string;
  autoRecord?: AutoRecordConfig;
}

export interface CategoryDef {
  id: CategoryType;
  name: string;
  color: string;
  icon: string;
  description: string;
}

export type ViewState = 
  | { type: 'DASHBOARD' }
  | { type: 'CATEGORY_DETAIL'; categoryId: CategoryType }
  | { type: 'EDIT_ACCOUNT'; accountId?: string; categoryId?: CategoryType }
  | { type: 'SELECT_CATEGORY' }
  | { type: 'AUTO_RECORD'; accountId: string };
