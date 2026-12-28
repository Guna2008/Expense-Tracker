import formatCurrency from "../utils/formatCurrency";
import "./Summary.css";

function Summary({ transactions }) {
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const balance = totalIncome - totalExpenses;

  return (
    <section className="summary">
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
    </section>
  );
}

export default Summary;
