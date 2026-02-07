const express = require("express");
require("dotenv").config();

const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const connectDB = require("./config/db");

const productRoutes = require("../routes/productRoutes");
const adminRoutes = require("../routes/adminRoutes");

const app = express();

// DB
connectDB();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
  })
);

// Routes
app.use("/api", productRoutes);
app.use("/api/admin", adminRoutes);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log("Server running on " + port));

module.exports = app;

