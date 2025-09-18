import { createContext, useState, useEffect } from "react";

export const BudgetContext = createContext();

export function BudgetProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <BudgetContext.Provider value={{ transactions, setTransactions }}>
      {children}
    </BudgetContext.Provider>
  );
}
