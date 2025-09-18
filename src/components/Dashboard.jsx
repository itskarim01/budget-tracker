import { useContext, useEffect } from "react";
import { useState } from "react";
import { BudgetContext } from "../context/budgetContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";
import { faArrowTrendDown } from "@fortawesome/free-solid-svg-icons";
import { faWallet } from "@fortawesome/free-solid-svg-icons";
import { faEye } from "@fortawesome/free-solid-svg-icons";
import { faEyeSlash } from "@fortawesome/free-solid-svg-icons";

export default function Dashboard() {
  const { transactions } = useContext(BudgetContext);

  // data save for hiding displayed amount
  const [hideAmount, setHideAmount] = useState(() => {
    const saved = localStorage.getItem("hideAmount");
    return saved === null ? false : JSON.parse(saved);
  });

  useEffect(() => {
    localStorage.setItem("hideAmount", JSON.stringify(hideAmount));
  }, [hideAmount]);

  // Amount calculation
  const income = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;

  // Local currency
  const formatCurrency = (num) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(num);

  return (
    <section className="flex gap-5 mb-6 md:flex-row flex-col">

      {/* income displayed */}
      <div className="rounded-2xl w-full bg-gray-100 shadow shadow-gray-400 p-8">
        <p className="text-lg flex items-center gap-2.5">
          <FontAwesomeIcon icon={faArrowTrendUp} className="text-green-600"/> 
          Total Income:
          <button onClick={() => setHideAmount(!hideAmount)}>
            <FontAwesomeIcon icon={hideAmount ? faEyeSlash : faEye} className="cursor-pointer"/>
          </button>
        </p>
        <h2 className="text-4xl text-green-600 font-bold max-md:text-2xl">{hideAmount ? "****" : formatCurrency(income)}</h2> 
      </div>

      {/* Expense displayed */}
      <div className="rounded-2xl w-full bg-gray-100 shadow shadow-gray-400 p-8">
        <p className="text-lg flex items-center gap-2.5">
          <FontAwesomeIcon icon={faArrowTrendDown} className="text-red-600"/>
          Total Expenses:
        </p>
        <h2 className="text-4xl text-red-600 font-bold max-md:text-2xl">{hideAmount ? "****" : formatCurrency(expense)}</h2>
      </div>
      
      {/* Balance Displayed*/}
      <div className="rounded-2xl w-full bg-gray-100 shadow shadow-gray-400 p-8">
        <p className="text-lg">
          <FontAwesomeIcon icon={faWallet} className="mr-2.5"/>
          Balance:
        </p>
        <h2 className="text-4xl font-bold max-md:text-2xl">{hideAmount ? "****" : formatCurrency(balance)}</h2>
      </div>
    </section>
  );
}
