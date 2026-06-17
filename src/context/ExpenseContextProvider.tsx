import { createContext, useState } from "react";
import type { Expense, ExpenseContextType } from "../types/expense";

export const ExpenseContext = createContext<ExpenseContextType>({
  list: [],
  editedItem: {
    id: 0,
    amount: 0,
    name: "",
    cost: 0,
  },
  addItem: (item: Expense) => {},
  removeItem: (id: number) => {},
  editItem: (item: Expense) => {},
  loadItems: (items: Expense[]) => {},
});
const ExpenseContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [list, setList] = useState<Expense[]>([]);
  const [editedItem, setEditedItem] = useState<Expense | null>(null);

  const addItem = (item: Expense): void => {
    const updated: Expense[] = [...list, item];
    setList(updated);
    localStorage.setItem("expenses", JSON.stringify(updated));
  };
  const removeItem = (id: number): void => {
    const updated = list.filter((item) => item.id !== id);
    localStorage.setItem("expenses", JSON.stringify(updated));
    setList(updated);
  };
  const editItem = (item: Expense): void => {
    setEditedItem(item);
    const updatedList = list.filter((itm) => itm.id !== item.id);
    setList(updatedList);
    localStorage.setItem("expenses", JSON.stringify(updatedList));
  };
  const loadItems = (items: Expense[]) => {
    setList(items);
  };
  const defaultValue = {
    list,
    editedItem,
    addItem,
    removeItem,
    editItem,
    loadItems,
  };
  return (
    <ExpenseContext.Provider value={defaultValue}>
      {children}
    </ExpenseContext.Provider>
  );
};

export default ExpenseContextProvider;
