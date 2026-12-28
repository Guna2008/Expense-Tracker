import "./TransactionFilters.css";

function TransactionFilters({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="transaction-filters">
      <input
        type="search"
        placeholder="Search transactions..."
        aria-label="Search transactions"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <select aria-label="Filter by transaction type" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
        <option value="all">All Transactions</option>
        <option value="income">Income</option>
        <option value="expense">Expenses</option>
      </select>

      <select aria-label="Filter by category" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
        <option value="all">All Categories</option>
        <option value="Salary">Salary</option>
        <option value="Freelance">Freelance</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Bills">Bills</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Health">Health</option>
        <option value="Other">Other</option>
      </select>

      <select aria-label="Sort transactions by date" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
    </div>
  );
}

export default TransactionFilters;
