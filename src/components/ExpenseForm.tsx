import React, { useContext, useEffect, useState } from "react";
import type { Expense, ExpenseFormProps } from "../types/expense";
import { ExpenseContext } from "../context/ExpenseContextProvider";

const ExpenseForm = () => {
  const [name, setName] = useState<string>("");
  const [cost, setCost] = useState<number>(0);
  const [amount, setAmount] = useState<number>(0);
  const expenseCtx = useContext(ExpenseContext);
  const addItem = expenseCtx.addItem;
  const editedItem = expenseCtx.editedItem;
  useEffect(() => {
    if (editedItem) {
      setName(editedItem?.name);
      setCost(editedItem?.cost);
      setAmount(editedItem?.amount);
    }
  }, [editedItem]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const expenseObj: Expense = {
      id: Date.now(),
      name,
      cost,
      amount,
    };
    addItem(expenseObj);
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <h2>Add Expense</h2>

      <div className="form-group">
        <label>Expense Name</label>
        <input
          type="text"
          placeholder="Enter expense name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Cost</label>
          <input
            type="number"
            placeholder="0"
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
          />
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            placeholder="0"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </div>
      </div>

      <button type="submit">Add Expense</button>
    </form>
  );
};

export default ExpenseForm;
