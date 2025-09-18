import { BudgetProvider } from "./context/budgetContext";
import { useState } from "react";
import Dashboard from "./components/Dashboard";
import AddTransaction from "./components/AddTransaction";
import Transactions from "./components/Transactions";

function App() {

  const [openTranscation, setOpenTransaction] = useState(false)

  return (
    <BudgetProvider>
      <div className='m-6'>
        <header className="mb-10 flex justify-between">
          <div>
            <h1 className='text-4xl font-bold'>Nairacoin</h1>
            <p>Your friendly financial tracker</p>
          </div>

          <button onClick={() => setOpenTransaction(!openTranscation)} className="bg-green-500 hover:bg-green-700 transition font-semibold text-white rounded-2xl cursor-pointer px-4 max-md:text-sm" >
            + Add Transaction
          </button>

        </header>  
        <Dashboard/>
        <Transactions/>
        {openTranscation && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50" onClick={() => setOpenTransaction(false)}>
            <div onClick={e => e.stopPropagation()} className="z-50">
              <AddTransaction onClose={() => setOpenTransaction(false)} />
            </div>
          </div>
        )}
      </div>
    </BudgetProvider>
  )
}

export default App