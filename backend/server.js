import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Dummy table data
let tables = [
  { id: 1, capacity: 2, available: true },
  { id: 2, capacity: 4, available: true },
  { id: 3, capacity: 4, available: true },
  { id: 4, capacity: 6, available: true },
  { id: 5, capacity: 2, available: true },
];

let bookings = [];

// Return all tables
app.get("/tables", (req, res) => res.json(tables));

// Make a booking
app.post("/book", (req, res) => {
  const { name, people, time, table_id } = req.body;

  const table = tables.find((t) => t.id === table_id);
  if (!table) return res.status(404).json({ message: "Table not found" });
  if (!table.available)
    return res.status(400).json({ message: "Table already booked" });

  table.available = false;
  bookings.push({ name, people, time, table_id });
  res.json({ message: `✅ Booking confirmed for table ${table_id}` });
});

// View all bookings
app.get("/bookings", (req, res) => res.json(bookings));

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
});
