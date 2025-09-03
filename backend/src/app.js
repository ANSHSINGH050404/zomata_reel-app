// Create server
const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRouter = require("./routes/auth.routes");
const foodRouter = require("./routes/food.routes");
const foodPartnerRoutes = require('./routes/food-partner.routes');
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// ✅ Enable CORS before routes
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,               // allow cookies to be sent
  })
);

// Routes
app.use("/api/auth", authRouter);
app.use("/api/food", foodRouter);
app.use('/api/food-partner', foodPartnerRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

module.exports = app;
