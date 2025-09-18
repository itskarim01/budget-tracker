import { useContext, useState } from "react";
import { BudgetContext } from "../context/budgetContext.jsx";

export default function AddTransaction({ onClose }) {

  const { setTransactions } = useContext(BudgetContext);
  const [type, setType] = useState('income');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState();

  const incomeCategory = [
    "Salary",
    "Allowance", 
    "Business",
    "Investments",
    "Gifts",
    "Trading",
  ];
  
  const expenseCategory = [
    "Rent",
    "Bills and Utilities",
    "Food", 
    "Shopping", 
    "Entertainment",
    "Airtime/Data",
    "Trading",
  ];

  function handleTransaction(e) {
    e.preventDefault();
    setTransactions(t => [
      ...t,
      {
        id: Date.now(),
        type,
        category: type === "income" ? category || incomeCategory[0] : category || expenseCategory[0],
        amount: parseFloat(amount),
        date: new Date().toISOString().split("T")[0],
      }
    ]);
    setAmount();
  }

  return (
    <form onSubmit={e => {handleTransaction(e); onClose()}} className="bg-gray-200 border flex flex-col gap-6 rounded-2xl p-5 w-80 shadow-lg max-w-full">
      <h1 className="font-bold text-center text-lg" >Add Transaction</h1>

      {/* Transaction Type */}
      <div className="flex justify-evenly bg-gray-300 p-1 rounded">
        <button 
        type="button" 
        onClick={() => setType('income')}
        className={`font-semibold p-1.5 rounded w-full ${type === "income" ? "bg-green-600 text-white" : "text-black"}`}>
          Income
        </button>
        
        <button 
        type="button" 
        onClick={() => setType('expense')} 
        className={`font-semibold p-1.5 rounded w-full
         ${type === "expense" ? "bg-red-600 text-white" : "text-black"}`}>
          Expense
        </button>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-1">
        <label htmlFor="">Category</label>
        <select className="bg-gray-300 rounded border p-1.5" value={category} onChange={e => setCategory(e.target.value)}>
          {type === "income" ? (
            incomeCategory.map(inc => (
              <option key={inc} value={inc}>{inc}</option>
            ))
          ) : (
            expenseCategory.map(exp => (
              <option key={exp} value={exp}>{exp}</option> 
            ))
          )}
        </select>
      </div>

      {/* Amount */}
      <div className="flex flex-col gap-1">
        <label htmlFor="">Amount (₦) </label>
        <input className="bg-gray-300 p-2 rounded border" type="number" placeholder="Enter Amount" value={amount} onChange={e => setAmount(e.target.value)} required />
      </div>


      {/* Cancel or Add */}
      <div className="flex gap-2" >
        <button type="button" onClick={onClose} className="bg-white font-semibold cursor-pointer text-red-600 p-2 rounded w-full">Cancel</button>
        <button type="submit" className="font-semibold bg-green-600 hover:bg-green-700 transition cursor-pointer text-white p-2 rounded w-full">Add</button>
      </div>
    </form>
  );
}
