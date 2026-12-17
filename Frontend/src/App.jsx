
import { useState } from 'react'

import Summary from './components/Summary'
import TransactionForm from './components/TransactionForm'
import TransactionFilters from './components/TransactionFilters'
import TransactionList from './components/TransactionList'

import './App.css'

function App() {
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

  return (
    <div className="app">
      <header className="app-header">
        <h1>Expense Tracker</h1>
        <p>Manage your income and expenses</p>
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

export default App
