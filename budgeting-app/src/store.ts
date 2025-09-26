import { create } from "zustand";

export interface Expense {
  id: string;
  amount: number;
  description: string;
  timestamp: Date;
}

interface BudgetState {
  income: number;
  expenses: Expense[];
  setIncome: (amount: number) => void;
  addExpense: (expense: Omit<Expense, "id">) => void;
}

export const useBudgetStore = create<BudgetState>((set) => ({
  income: 0,
  expenses: [],
  setIncome: (amount) => set({ income: amount }),
  addExpense: (expense) =>
    set((state) => ({
      expenses: [
        ...state.expenses,
        { id: crypto.randomUUID(), ...expense },
      ],
    })),
}));
