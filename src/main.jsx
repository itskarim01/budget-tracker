import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BudgetProvider } from './context/budgetContext.jsx'
import './index.css';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <BudgetProvider>
    <App />
  </BudgetProvider>,
)
