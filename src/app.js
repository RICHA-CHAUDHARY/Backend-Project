const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/records", require("./routes/recordRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

if (require.main == module && process.env.NODE_ENV !== "test") {
  app.listen(5000, () => console.log("Server running on port 5000"));
  console.log("ENV:", process.env.MONGO_URI);
}