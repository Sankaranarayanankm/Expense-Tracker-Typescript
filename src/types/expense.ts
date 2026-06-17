export interface Expense {
  id: number;
  name: string;
  cost: number;
  amount: number;
}

export interface ExpenseFormProps {
  addItem: (item: Expense) => void;
}

export interface ExpenseListProps {
  list: Expense[];
  removeItem: (id: number) => void;
  editItem: (id: number) => void;
}

export interface ExpenseContextType {
  list: Expense[];
  editedItem: Expense | null;
  addItem: (item: Expense) => void;
  editItem: (item: Expense) => void;
  removeItem: (id: number) => void;
  loadItems: (items: Expense[]) => void;
}
