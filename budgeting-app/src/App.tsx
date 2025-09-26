import IncomeInput from "./components/IncomeInput";
import ExpenseInput from "./components/ExpenseInput";
import Report from "./components/Report";
import "./App.css"

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-center">💰 Budgeting App</h1>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <IncomeInput />
        <ExpenseInput />
        <Report />
      </div>
    </div>
  );
}
