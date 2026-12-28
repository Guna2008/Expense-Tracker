
import TransactionItem from './TransactionItem'
import './TransactionList.css'

function TransactionList({ transactions, onDeleteTransaction, onEditTransaction, }) {
  return (
    <div className="transaction-list">
      <h2>Transactions</h2>

      {transactions.length === 0 ? (
        <p className="empty-message">No transactions yet.</p>
      ) : (
        transactions.map(transaction => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            onDeleteTransaction={onDeleteTransaction}
            onEditTransaction={onEditTransaction}
          />
        ))
      )}
    </div>
  )
}

export default TransactionList
