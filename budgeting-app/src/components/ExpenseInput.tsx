import { useState } from "react";
import { useBudgetStore } from "../store";

const ExpenseInput = () => {
  const addExpense = useBudgetStore((s) => s.addExpense);
  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");

  const handleAdd = () => {
    if (!amount) return;
    addExpense({
      amount: Number(amount),
      description: desc || "Unnamed expense",
      timestamp: new Date(),
    });
    setAmount("");
    setDesc("");
  };

  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-2">Add Expense</h2>
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="text"
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <button
        onClick={handleAdd}
        className="px-4 py-2 bg-green-500 text-white rounded-lg"
      >
        Add Expense
      </button>
    </div>
  );
};

export default ExpenseInput;
