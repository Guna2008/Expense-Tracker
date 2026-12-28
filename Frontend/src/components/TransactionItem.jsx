import formatCurrency from "../utils/formatCurrency";
import "./TransactionItem.css";

function TransactionItem({ transaction, onDeleteTransaction, onEditTransaction }) {
  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(transaction.date));

  return (
    <article className="transaction-item">
      <div className="transaction-info">
        <h3>{transaction.title}</h3>
        <p>{transaction.category || "Other"} · {formattedDate}</p>
      </div>

      <div className="transaction-actions">
        <span className={transaction.type}>
          {transaction.type === "income" ? "+" : "−"}
          {formatCurrency(Number(transaction.amount))}
        </span>
        <button type="button" className="edit-button" onClick={() => onEditTransaction(transaction)}>
          Edit
        </button>
        <button type="button" className="delete-button" onClick={() => onDeleteTransaction(transaction._id)}>
          Delete
        </button>
      </div>
    </article>
  );
}

export default TransactionItem;
