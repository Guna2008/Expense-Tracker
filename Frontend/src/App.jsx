import { useEffect, useMemo, useState } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionFilters from "./components/TransactionFilters";
import TransactionList from "./components/TransactionList";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import { apiRequest } from "./utils/api";
import "./App.css";

function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [editingTransaction, setEditingTransaction] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.message) {
      setNotice(location.state.message);
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate]);

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      setError("");

      try {
        const data = await apiRequest("/transactions");
        setTransactions(Array.isArray(data.transactions) ? data.transactions : []);
      } catch (requestError) {
        if (requestError.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login", {
            replace: true,
            state: { message: "Your session expired. Please log in again." },
          });
          return;
        }

        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [navigate]);

  const handleAddTransaction = async (transactionData) => {
    setError("");

    try {
      const data = await apiRequest("/transactions", {
        method: "POST",
        body: JSON.stringify(transactionData),
      });

      if (!data.transaction) {
        throw new Error("The server returned an unexpected transaction response.");
      }

      setTransactions((current) => [data.transaction, ...current]);
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    }
  };

  const handleUpdateTransaction = async (id, updatedData) => {
    setError("");

    try {
      const data = await apiRequest(`/transactions/${id}`, {
        method: "PUT",
        body: JSON.stringify(updatedData),
      });

      if (!data.transaction) {
        throw new Error("The server returned an unexpected transaction response.");
      }

      setTransactions((current) =>
        current.map((transaction) =>
          transaction._id === id ? data.transaction : transaction
        )
      );
      setEditingTransaction(null);
    } catch (requestError) {
      setError(requestError.message);
      throw requestError;
    }
  };

  const handleDeleteTransaction = async (id) => {
    setError("");

    try {
      await apiRequest(`/transactions/${id}`, { method: "DELETE" });
      setTransactions((current) =>
        current.filter((transaction) => transaction._id !== id)
      );

      if (editingTransaction?._id === id) {
        setEditingTransaction(null);
      }
    } catch (requestError) {
      setError(requestError.message);
    }
  };

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((transaction) =>
        transaction.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter((transaction) =>
        typeFilter === "all" || transaction.type === typeFilter
      )
      .filter((transaction) =>
        categoryFilter === "all" || transaction.category === categoryFilter
      )
      .sort((first, second) => {
        const firstDate = new Date(first.date).getTime();
        const secondDate = new Date(second.date).getTime();

        return sortOrder === "newest"
          ? secondDate - firstDate
          : firstDate - secondDate;
      });
  }, [transactions, search, typeFilter, categoryFilter, sortOrder]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", {
      replace: true,
      state: { message: "You have been logged out." },
    });
  };

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Manage your income and expenses</p>
        </div>
        <button type="button" onClick={handleLogout}>Log out</button>
      </header>

      <main>
        {notice && (
          <div className="success-message" role="status">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice("")} aria-label="Dismiss message">×</button>
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            <span>{error}</span>
            <button type="button" onClick={() => setError("")} aria-label="Dismiss error">×</button>
          </div>
        )}

        {loading ? (
          <div className="page-state">Loading your transactions...</div>
        ) : (
          <>
            <Summary transactions={transactions} />

            <TransactionForm
              onAddTransaction={handleAddTransaction}
              onUpdateTransaction={handleUpdateTransaction}
              editingTransaction={editingTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />

            <TransactionFilters
              search={search}
              setSearch={setSearch}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
            />

            <TransactionList
              transactions={filteredTransactions}
              onDeleteTransaction={handleDeleteTransaction}
              onEditTransaction={setEditingTransaction}
            />
          </>
        )}
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
