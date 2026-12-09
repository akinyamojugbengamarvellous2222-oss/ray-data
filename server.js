const express = require("express");
const app = express();

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "https://ray-data.onrender.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});
app.get("/", (req, res) => {
  res.send("Welcome to RAY DATA! Your data vending platform is coming soon.");
});

app.get("/api/networks", (req, res) => {
  res.json(["MTN", "Airtel", "Glo", "9mobile"]);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`RAY DATA is running on port ${PORT}`);
});
