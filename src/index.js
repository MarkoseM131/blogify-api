require("dotenv").config();
const express = require("express");
const apiRouter = require("./routes/index");

const app = express();
const PORT = process.env.PORT || 3000;

// Global Middleware
app.use(express.json());

// Main API Router Mounting (all routes prefixed with /api/v1)
app.use("/api/v1", apiRouter);

// Basic health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Blogify API is running",
    version: "1.0.0"
  });
});

// Error handling middleware (standardized)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong on the server",
    error: process.env.NODE_ENV === "development" ? err.message : undefined
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API documentation available at http://localhost:${PORT}/api/v1`);
});
