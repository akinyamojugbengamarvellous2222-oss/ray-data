
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to RAY DATA! Your data vending platform is coming soon.");
});

app.get("/api/networks", (req, res) => {
  res.json([
    "MTN",
    "Airtel",
    "Glo",
    "9mobile"
  ]);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`RAY DATA is running on port ${PORT}`);
});
