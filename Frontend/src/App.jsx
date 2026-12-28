
import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Summary from './components/Summary'
import TransactionForm from './components/TransactionForm'
import TransactionFilters from './components/TransactionFilters'
import TransactionList from './components/TransactionList'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from "./components/ProtectedRoute";
import { Routes, Route, useNavigate } from "react-router-dom";
import PublicRoute from './components/PublicRoute'
import './App.css'

function Dashboard() {

  const [transactions, setTransactions] = useState([])
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sortOrder, setSortOrder] = useState("newest")

  const handleAddTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: crypto.randomUUID()
    }

    setTransactions(prevTransactions => [
      newTransaction,
      ...prevTransactions
    ])
  }

  const handleDeleteTransaction = (id) => {
    setTransactions(prevTransactions =>
      prevTransactions.filter(transaction => transaction.id !== id)
    )
  }

  const filteredTransactions = transactions
    .filter(transaction => {
      return transaction.title
        .toLowerCase()
        .includes(search.toLowerCase())
    })
    .filter(transaction => {
      if (typeFilter === "all") {
        return true
      }

      return transaction.type === typeFilter
    })
    .filter(transaction => {
      if (categoryFilter === "all") {
        return true
      }

      return transaction.category === categoryFilter
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.date) - new Date(a.date)
      }

      return new Date(a.date) - new Date(b.date)
    })

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };  

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Manage your income and expenses</p>
        </div>
         <button onClick={handleLogout}> Logout </button>
      </header>

      <main>
        <Summary transactions={transactions} />

        <TransactionForm
          onAddTransaction={handleAddTransaction}
        />

        <TransactionFilters
          search={search}
          setSearch={setSearch}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
        />

        <TransactionList
          transactions={filteredTransactions}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </main>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><Register/></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute>  <Dashboard /> </ProtectedRoute>} />
    </Routes>
  )
}

export default App
