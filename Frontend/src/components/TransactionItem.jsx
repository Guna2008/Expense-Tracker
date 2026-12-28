
import formatCurrency from '../utils/formatCurrency'
import './TransactionItem.css'

function TransactionItem({
  transaction,
  onDeleteTransaction,
  onEditTransaction,
}) {
  return (
    <div className="transaction-item">
      <div className="transaction-info">
        <h3>{transaction.title}</h3>

        <p>
          {transaction.category} • {transaction.date}
        </p>
      </div>

      <div className="transaction-actions">
        <span className={transaction.type}>
          {transaction.type === "income" ? "+" : "-"}
          {formatCurrency(transaction.amount)}
        </span>

        <button
          onClick={() => onEditTransaction(transaction)}
        >
          Edit
        </button>

        <button
          onClick={() => onDeleteTransaction(transaction._id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default TransactionItem
