require("dotenv").config();
const express = require("express");
const userRoutes = require("./user");
const auth = require("./authMiddleware");
const authorize = require("./roleMiddleware");


const app = express();
app.use(express.json());

app.use("/user", userRoutes);

app.get("/admin", auth, authorize("admin"), (req, res) => {
  res.json({ message: "Welcome Admin 👑" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
