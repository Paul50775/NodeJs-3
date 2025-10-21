const express = require("express");
const app = express();

// Import controllers
const userController = require("./controllers/userController");
const productController = require("./controllers/productController");

// Middleware to parse JSON
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the API 🚀" });
});

// User route
app.get("/user", userController.getUser);

// Product route
app.get("/product", productController.getProduct);

// Handle invalid routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found ❌" });
});

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
