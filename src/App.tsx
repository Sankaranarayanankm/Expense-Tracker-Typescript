import { useContext, useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import type { Expense } from "./types/expense";
import ExpenseList from "./components/ExpenseList";
import "./App.css";
import { ExpenseContext } from "./context/ExpenseContextProvider";

const App = () => {
  const expenseCtx = useContext(ExpenseContext);
  useEffect(() => {
    const localStorageExpenses: string | null =
      localStorage.getItem("expenses");
    const paresed: Expense[] =
      localStorageExpenses !== null ? JSON.parse(localStorageExpenses) : [];
    expenseCtx.loadItems(paresed);
  }, []);

  // console.log(list);

  const editItem = (id: number): void => {};
  return (
    <div>
      <ExpenseForm />
      <ExpenseList />
    </div>
  );
};

export default App;
