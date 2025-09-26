import { useBudgetStore } from "../store";
import { PieChart, Pie, Cell, Legend, Tooltip } from "recharts";

const COLORS = ["#0088FE", "#FF8042"];

const Report = () => {
  const { income, expenses } = useBudgetStore();

  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const remaining = income - totalExpenses;

  const data = [
    { name: "Expenses", value: totalExpenses },
    { name: "Remaining", value: remaining > 0 ? remaining : 0 },
  ];

  return (
    <div className="p-4 bg-white rounded-2xl shadow-md">
      <h2 className="text-lg font-semibold mb-4">Report</h2>
      <p>Total Income: ${income}</p>
      <p>Total Expenses: ${totalExpenses}</p>
      <p className={remaining < 0 ? "text-red-500" : ""}>
        Remaining: ${remaining}
      </p>

      <PieChart width={300} height={200}>
        <Pie data={data} dataKey="value" cx="50%" cy="50%" outerRadius={70}>
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>

      <ul className="mt-4">
        {expenses.map((e) => (
          <li key={e.id} className="text-sm border-b py-1">
            {e.description} - ${e.amount} ({e.timestamp.toLocaleString()})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Report;
