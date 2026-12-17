
import { useState } from 'react'
import './TransactionForm.css'

function TransactionForm({ onAddTransaction }) {

  
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [type, setType] = useState("income")
  const [category, setCategory] = useState("Other")
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  )

  
  const handleSubmit = (event) => {
    event.preventDefault()

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert("Please enter a valid title and amount")
      return
    }

    const transaction = {
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date
    }

    
    onAddTransaction(transaction)

    
    setTitle("")
    setAmount("")
    setType("income")
    setCategory("Other")
    setDate(new Date().toISOString().split("T")[0])
  }

  return (
    <form
      className="transaction-form"
      onSubmit={handleSubmit}
    >

      <h2>Add Transaction</h2>

      <input
        type="text"
        placeholder="Transaction title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Amount"
        min="0.01"
        step="0.01"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        required
      />

      <select
        value={type}
        onChange={(event) => setType(event.target.value)}
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <select
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        <option value="Other">Other</option>
        <option value="Salary">Salary</option>
        <option value="Freelance">Freelance</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Health">Health</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
        required
      />

      <button type="submit">
        Add Transaction
      </button>

    </form>
  )
}

export default TransactionForm
