export interface Transaction {
  id: string;
  name: string;
  code?: string;
  amount: number;
  date: string;
}

const STORAGE_KEY = 'fund_transactions';

export const getTransactions = (): Transaction[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const addTransaction = (transaction: Transaction) => {
  const current = getTransactions();
  const updated = [transaction, ...current];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

export const calculateTotal = (transactions: Transaction[]): number => {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
};

export const clearTransactions = () => {
    localStorage.removeItem(STORAGE_KEY);
};
