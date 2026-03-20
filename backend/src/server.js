const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => res.send("Lab 06: Backend running"));

app.get("/about", (req, res) => {
  res.send("Name: Vibhu | Enrollment: CS-2341721 | Section: 3CSE15");
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));