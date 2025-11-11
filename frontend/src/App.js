import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tables, setTables] = useState([]);
  const [selectedTable, setSelectedTable] = useState(null);
  const [name, setName] = useState("");
  const [people, setPeople] = useState(1);
  const [time, setTime] = useState("");

  // ✅ 使用線上後端網址
  const API_URL = "https://restaurant-backend-6ru7.onrender.com";

  useEffect(() => {
    fetch(`${API_URL}/tables`)
      .then((res) => res.json())
      .then((data) => setTables(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  const handleBooking = async () => {
    if (!selectedTable || !name || !time) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          people,
          time,
          table_id: selectedTable.id,
        }),
      });

      const data = await res.json();
      alert(data.message);

      // ✅ 再次抓取線上桌位資料
      fetch(`${API_URL}/tables`)
        .then((res) => res.json())
        .then((data) => setTables(data));
    } catch (err) {
      console.error("Booking Error:", err);
      alert("Booking failed, please try again!");
    }
  };

  return (
    <div className="app-container">
      <h1>🍽️ Restaurant Booking</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          min="1"
          placeholder="Number of people"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
        />

        <input
          type="datetime-local"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>

      <h2>Select a Table</h2>
      <div className="table-grid">
        {tables.map((table) => (
          <div
            key={table.id}
            className={`table-card ${
              selectedTable?.id === table.id ? "selected" : ""
            } ${!table.available ? "unavailable" : ""}`}
            onClick={() => table.available && setSelectedTable(table)}
          >
            Table {table.id} <br />
            Seats: {table.capacity}
          </div>
        ))}
      </div>

      <button onClick={handleBooking}>Confirm Booking</button>
    </div>
  );
}

export default App;
