import { useContext, useEffect, useState } from "react";
import type { Expense } from "../types/expense";
import { ExpenseContext } from "../context/ExpenseContextProvider";

const ExpenseList = () => {
  const [search, setSearch] = useState<string>("");
  const [filteredSearch, setFilteredSearch] = useState<Expense[]>([]);
  const expenseCtx = useContext(ExpenseContext);
  const list = expenseCtx.list;
  useEffect(() => {
    setFilteredSearch(list);
  }, [list]);
  useEffect(() => {
    let updatedList;
    if (search) {
      updatedList = list.filter((item) => {
        return item.name
          .split(" ")
          .some((val) => val.toLocaleLowerCase().startsWith(search));
      });
      console.log(updatedList);
    } else {
      updatedList = list;
    }
    setFilteredSearch(updatedList);
  }, [search]);
  const totalExpenses: number = list.reduce((acc, item) => {
    return acc + item.cost * item.amount;
  }, 0);
  return (
    <div className="expense-list">
      <h2>Expenses</h2>
      <input
        type="text"
        placeholder="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Total Expenses: {totalExpenses}</p>
      {filteredSearch.length === 0 ? (
        <p>No expenses added yet.</p>
      ) : (
        <ul>
          {filteredSearch.map((item) => (
            <li key={item.id.toString()} className="expense-item">
              <div>
                <h4>{item.name}</h4>
                <p>Cost: ₹{item.cost}</p>
                <p>Amount: {item.amount}</p>
              </div>

              <button onClick={() => expenseCtx.removeItem(item.id)}>
                Delete
              </button>
              <button onClick={() => expenseCtx.editItem(item)}>Edit</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ExpenseList;
