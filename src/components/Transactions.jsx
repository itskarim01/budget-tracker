import { useContext } from "react";
import { useState } from "react";
import { BudgetContext } from "../context/budgetContext.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowTrendDown } from "@fortawesome/free-solid-svg-icons";
import { faArrowTrendUp } from "@fortawesome/free-solid-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons"
import { faEllipsisVertical } from "@fortawesome/free-solid-svg-icons";
import AddTransaction from "./AddTransaction.jsx";

export default function Transactions() {

    const { transactions, setTransactions } = useContext(BudgetContext);
    const [openTranscation, setOpenTransaction] = useState(false)

    function deleteTransaction(id) {
        setTransactions(t => t.filter(tx => tx.id !== id));
    }
    
    return (
        <div className="bg-gray-100 shadow shadow-gray-400 p-4 rounded-2xl">
            <h2 className="text-3xl font-bold mb-2.5">Recent Transactions</h2>

            <ul className="flex flex-col gap-2.5" >
            {transactions.length > 0 ? (
                transactions.map(tx => (
                    <li key={tx.id} className="flex justify-between items-center p-4 bg-gray-200 rounded-2xl">

                        <div className="flex items-center gap-4">
                            {/* icon for type of transaction */} 
                            <div>
                                {tx.type === 'income' ? <FontAwesomeIcon icon={faArrowTrendUp} className="bg-green-200 text-green-500 p-3 text-2xl rounded-lg" /> : <FontAwesomeIcon icon={faArrowTrendDown} className="bg-red-200 text-red-500 p-3 text-2xl rounded-lg" />}
                            </div>

                            {/* transaction details */}
                            <div>
                                <h2 className="font-bold text-lg max-md:text-sm">{tx.category}</h2>
                                <p className="text-gray-700 max-md:text-sm">{tx.date}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5 ">
                            {/* Amount */}
                            <span className={`font-bold text-lg max-md:text-sm ${tx.type === 'income' ? "text-green-500" : "text-red-500"}`}>
                                {tx.type === 'income' ? `+ ₦${tx.amount.toLocaleString()}` : `- ₦${tx.amount.toLocaleString()}`}
                            </span>

                            {/* Delete button */}
                            <button onClick={() => deleteTransaction(tx.id)} className="cursor-pointer text-black hover:text-red-700 transition max-md:text-sm ">
                                <FontAwesomeIcon icon={faTrash}/>
                            </button>
                        </div>
                    </li>
                ))
            ) : (
                <div className="flex flex-col items-center gap-4">
                    <p className="text-gray-500 text-lg">No Transactions Yet</p>
                    <button onClick={() => setOpenTransaction(!openTranscation)} className="border rounded-2xl p-2.5 cursor-pointer">
                        Add a Transaction
                    </button>
                    {openTranscation && (
                    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50" onClick={() => setOpenTransaction(false)}>
                        <div onClick={e => e.stopPropagation()} className="z-50">
                        <AddTransaction onClose={() => setOpenTransaction(false)} />
                        </div>
                    </div>
                    )}
                </div>
            )}
            </ul>
        </div>
    )
}