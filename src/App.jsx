
import { useState } from 'react'
import './App.css'

function App() {

  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [type, setType] = useState("income")

  const [transactions, setTransactions] = useState([])

 
  const totalIncome = transactions
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0)

  
  const totalExpenses = transactions
    .filter(transaction => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0)

 
  const balance = totalIncome - totalExpenses

  
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR"
    }).format(value)
  }

  
  const handleAddTransaction = (event) => {
    event.preventDefault()

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid title and amount")
      return
    }

    const newTransaction = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type: type,
      date: new Date().toLocaleDateString()
    }

    setTransactions([...transactions, newTransaction])

    
    setTitle("")
    setAmount("")
    setType("income")
  }

  
  const handleDeleteTransaction = (id) => {
    const updatedTransactions = transactions.filter(
      transaction => transaction.id !== id
    )

    setTransactions(updatedTransactions)
  }

  return (
    <div className="app">

      <h1>Expense Tracker</h1>
      <p>Manage your money in one place.</p>

      

      <div className="summary">

        <div className="card">
          <h3>Total Balance</h3>
          <h2>{formatCurrency(balance)}</h2>
        </div>

        <div className="card">
          <h3>Total Income</h3>
          <h2>{formatCurrency(totalIncome)}</h2>
        </div>

        <div className="card">
          <h3>Total Expenses</h3>
          <h2>{formatCurrency(totalExpenses)}</h2>
        </div>

      </div>

      

      <form
        className="transaction-form"
        onSubmit={handleAddTransaction}
      >

        <h2>Add Transaction</h2>

        <input
          type="text"
          placeholder="Transaction title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />

        <select
          value={type}
          onChange={(event) => setType(event.target.value)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button type="submit">
          Add Transaction
        </button>

      </form>


      <div className="transactions">

        <h2>Recent Transactions</h2>

        {transactions.length === 0 ? (

          <p>No transactions yet. Add your first transaction!</p>

        ) : (

          <div className="transaction-list">

            {transactions.map((transaction) => (

              <div className="transaction-item" key={transaction.id}>

                <div>
                  <h3>{transaction.title}</h3>
                  <p>{transaction.date} • {transaction.type}</p>
                </div>

                <div className="transaction-actions">

                  <strong className={transaction.type}>
                    {transaction.type === "expense" ? "-" : "+"}
                    {formatCurrency(transaction.amount)}
                  </strong>

                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDeleteTransaction(transaction.id)}
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  )
}

export default App
