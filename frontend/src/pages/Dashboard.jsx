import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // 🔹 Fetch Expenses
  const fetchExpenses = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:5000/api/expenses/getexpenses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setExpenses(Array.isArray(data?.expenses) ? data.expenses : []);
    } catch (error) {
      console.log(error);
    }
  }, [token]);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  // 🔹 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // 🔹 Add Expense
  const handleAddExpense = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/expenses/addexpense", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ amount, category, date }),
      });

      await res.json();

      fetchExpenses(); // refresh list

      setAmount("");
      setCategory("");
      setDate("");
    } catch (error) {
      console.log(error);
    }
  };

  // 🔹 Delete Expense
  const deleteExpense = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/expenses/expense/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      {/* 🔥 Logout Button */}
      <button onClick={handleLogout}>Logout</button>

      {/* 🔹 Add Expense Form */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          width: "200px",
          marginTop: "20px",
        }}
      >
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={handleAddExpense}>Add Expense</button>
      </div>

      {/* 🔹 Expense List */}
      <ul style={{ marginTop: "20px" }}>
        {expenses.map((exp) => (
          <li key={exp._id}>
            ₹{exp.amount} - {exp.category} -{" "}
            {new Date(exp.date).toLocaleDateString()}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => deleteExpense(exp._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;