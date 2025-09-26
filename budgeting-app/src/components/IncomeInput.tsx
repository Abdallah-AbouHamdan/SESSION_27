import { useState } from "react";
import { useBudgetStore } from "../store";

const IncomeInput = () => {
  const { income, setIncome } = useBudgetStore();
  const [value, setValue] = useState(income.toString());

  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-2">Monthly Income</h2>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="border p-2 rounded w-full"
      />
      <button
        onClick={() => setIncome(Number(value))}
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        Save Income
      </button>
    </div>
  );
};

export default IncomeInput;
