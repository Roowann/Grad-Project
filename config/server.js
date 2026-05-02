const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running 🔥");
});

app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, name: "Karim" },
    { id: 2, name: "Ahmed" }
  ]);
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Server running");
});