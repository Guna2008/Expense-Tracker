import { useEffect, useState } from "react";
import "./TransactionForm.css";

const getToday = () => {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return localDate.toISOString().split("T")[0];
};

function TransactionForm({ onAddTransaction, onUpdateTransaction, editingTransaction, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Other");
  const [date, setDate] = useState(getToday());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    if (!editingTransaction) {
      return;
    }

    setTitle(editingTransaction.title);
    setAmount(String(editingTransaction.amount));
    setType(editingTransaction.type);
    setCategory(editingTransaction.category || "Other");

    const transactionDate = new Date(editingTransaction.date || Date.now());
    const localDate = new Date(transactionDate.getTime() - transactionDate.getTimezoneOffset() * 60000);
    setDate(localDate.toISOString().split("T")[0]);
    setMessage("");
    setMessageType("");
  }, [editingTransaction]);

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Other");
    setDate(getToday());
  };

  const handleCancelEdit = () => {
    resetForm();
    setMessage("");
    setMessageType("");
    onCancelEdit();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setMessageType("");

    const numericAmount = Number(amount);

    if (!title.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setMessage("Enter a title and an amount greater than zero.");
      setMessageType("error");
      return;
    }

    const transactionData = {
      title: title.trim(),
      amount: numericAmount,
      type,
      category,
      date,
    };

    setIsSubmitting(true);

    try {
      if (editingTransaction) {
        await onUpdateTransaction(editingTransaction._id, transactionData);
        setMessage("Transaction updated successfully.");
      } else {
        await onAddTransaction(transactionData);
        setMessage("Transaction added successfully.");
      }

      setMessageType("success");
      resetForm();
    } catch (error) {
      setMessage(error.message || "Unable to save transaction.");
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h2>

      {message && <p className={`form-message ${messageType}`} role={messageType === "error" ? "alert" : "status"}>{message}</p>}

      <label htmlFor="transaction-title">Title</label>
      <input
        id="transaction-title"
        type="text"
        placeholder="e.g. Monthly salary"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        maxLength={100}
        required
      />

      <label htmlFor="transaction-amount">Amount (₹)</label>
      <input
        id="transaction-amount"
        type="number"
        placeholder="Enter amount"
        min="0.01"
        step="0.01"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        required
      />

      <label htmlFor="transaction-type">Type</label>
      <select id="transaction-type" value={type} onChange={(event) => setType(event.target.value)}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <label htmlFor="transaction-category">Category</label>
      <select id="transaction-category" value={category} onChange={(event) => setCategory(event.target.value)}>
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

      <label htmlFor="transaction-date">Date</label>
      <input id="transaction-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} required />

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : editingTransaction ? "Save Changes" : "Add Transaction"}
      </button>

      {editingTransaction && (
        <button type="button" className="cancel-button" onClick={handleCancelEdit} disabled={isSubmitting}>
          Cancel Edit
        </button>
      )}
    </form>
  );
}

export default TransactionForm;
