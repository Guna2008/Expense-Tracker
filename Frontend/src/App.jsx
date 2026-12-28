
import { useState, useEffect  } from 'react'
import Summary from './components/Summary'
import TransactionForm from './components/TransactionForm'
import TransactionFilters from './components/TransactionFilters'
import TransactionList from './components/TransactionList'
import Login from './pages/Login'
import Register from './pages/Register'
import ProtectedRoute from "./components/ProtectedRoute";
import { Routes, Route, useNavigate } from "react-router-dom";
import PublicRoute from './components/PublicRoute'
import { apiRequest } from "./utils/api";
import './App.css'

function Dashboard() {

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sortOrder, setSortOrder] = useState("newest")
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
  const fetchTransactions = async () => {
    try {
      const data = await apiRequest("/transactions");

      setTransactions(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  fetchTransactions();
}, []);

const handleEditTransaction = (transaction) => {
  setEditingTransaction(transaction);
};

const handleUpdateTransaction = async (id, updatedData) => {
  try {
    const updatedTransaction = await apiRequest(
      `/transactions/${id}`,
      {
        method: "PUT",
        body: JSON.stringify(updatedData),
      }
    );

    setTransactions((prevTransactions) =>
      prevTransactions.map((transaction) =>
        transaction._id === id
          ? updatedTransaction
          : transaction
      )
    );

    setEditingTransaction(null);
  } catch (error) {
    setError(error.message);
    throw error;
  }
};

 const handleAddTransaction = async (transaction) => {
  try {
    const newTransaction = await apiRequest("/transactions", {
      method: "POST",
      body: JSON.stringify(transaction),
    });

    setTransactions((prevTransactions) => [
      newTransaction,
      ...prevTransactions,
    ]);
  } catch (error) {
    setError(error.message);
  }
};

  const handleDeleteTransaction = async (id) => {
  try {
    await apiRequest(`/transactions/${id}`, {
      method: "DELETE",
    });

    setTransactions((prevTransactions) =>
      prevTransactions.filter((transaction) => transaction._id !== id)
    );
  } catch (error) {
    setError(error.message);
  }
};

  const filteredTransactions = transactions
    .filter(transaction => {
      return transaction.title
        .toLowerCase()
        .includes(search.toLowerCase())
    })
    .filter(transaction => {
      if (typeFilter === "all") {
        return true
      }

      return transaction.type === typeFilter
    })
    .filter(transaction => {
      if (categoryFilter === "all") {
        return true
      }

      return transaction.category === categoryFilter
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.date) - new Date(a.date)
      }

      return new Date(a.date) - new Date(b.date)
    })

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };  

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Expense Tracker</h1>
          <p>Manage your income and expenses</p>
        </div>
         <button onClick={handleLogout}> Logout </button>
      </header>

      <main>
        {loading && <p>Loading transactions...</p>}

        {error && <p className="error-message">{error}</p>}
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
          onEditTransaction={handleEditTransaction}
        />
      </main>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicRoute><Register/></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute>  <Dashboard /> </ProtectedRoute>} />
    </Routes>
  )
}

export default App
