// controllers/productController.js

// Handle GET /product
exports.getProduct = (req, res) => {
  res.json({
    message: "Product route working fine ✅",
    product: { id: 101, name: "Laptop", price: 1500 },
  });
};
