import TransactionItem from "./TransactionItem";
import "./TransactionList.css";

function TransactionList({ transactions, onDeleteTransaction, onEditTransaction }) {
  return (
    <section className="transaction-list">
      <h2>Transactions</h2>

      {transactions.length === 0 ? (
        <p className="empty-message">
          No transactions found. Add a transaction or adjust your filters.
        </p>
      ) : (
        transactions.map((transaction) => (
          <TransactionItem
            key={transaction._id}
            transaction={transaction}
            onDeleteTransaction={onDeleteTransaction}
            onEditTransaction={onEditTransaction}
          />
        ))
      )}
    </section>
  );
}

export default TransactionList;
