
import { useState, useEffect } from 'react'
import './TransactionForm.css'

function TransactionForm({
  onAddTransaction,
  onUpdateTransaction,
  editingTransaction,
  onCancelEdit,
}) {
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [type, setType] = useState("income")
  const [category, setCategory] = useState("Other")
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])

  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title)
      setAmount(String(editingTransaction.amount))
      setType(editingTransaction.type)
      setCategory(editingTransaction.category || "Other")
      setDate(
        editingTransaction.date
          ? editingTransaction.date.split("T")[0]
          : new Date().toISOString().split("T")[0]
      )
    }
  }, [editingTransaction])

  const resetForm = () => {
    setTitle("")
    setAmount("")
    setType("income")
    setCategory("Other")
    setDate(new Date().toISOString().split("T")[0])
  }

 const handleSubmit = async (e) => {
  e.preventDefault();

  setMessage("");
  setMessageType("");

  if (!title.trim() || Number(amount) <= 0) {
    setMessage("Please enter a valid title and amount.");
    setMessageType("error");
    return;
  }

  const transaction = {
    title: title.trim(),
    amount: Number(amount),
    type,
    category,
    date,
  };

  setIsSubmitting(true);

  try {
    if (editingTransaction) {
      await onUpdateTransaction(editingTransaction._id, transaction);
      setMessage("Transaction updated successfully!");
    } else {
      await onAddTransaction(transaction);
      setMessage("Transaction added successfully!");
    }

    setMessageType("success");

    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Other");
    setDate(new Date().toISOString().split("T")[0]);
  } catch (error) {
    setMessage(error.message || "Something went wrong.");
    setMessageType("error");
  } finally {
    setIsSubmitting(false);
  }
 };

  return (
    <form
      className="transaction-form"
      onSubmit={handleSubmit}
    >
      {message && (
         <p className={`form-message ${messageType}`}>
           {message}
         </p>
      )} 

      <h2>
        {editingTransaction
          ? "Edit Transaction"
          : "Add Transaction"}
      </h2>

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

      <button type="submit" disabled={isSubmitting}>
         {isSubmitting
            ? "Saving..."
            : editingTransaction
              ? "Save Changes"
              : "Add Transaction"}
      </button>

      {editingTransaction && (
        <button
          type="button"
          onClick={() => {
            resetForm()
            onCancelEdit()
          }}
        >
          Cancel Edit
        </button>
      )}
    </form>
    
  )
}

export default TransactionForm
