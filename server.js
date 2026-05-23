
const express = require("express");
const cors = require("cors");

const app = express();

// Allow frontend to call backend
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.json({ ok: true, service: "league-backend", time: new Date().toISOString() });
});

// Example endpoint
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend 👋" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
