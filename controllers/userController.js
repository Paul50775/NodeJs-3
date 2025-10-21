// controllers/userController.js

// Handle GET /user
exports.getUser = (req, res) => {
  res.json({
    message: "User route working fine ✅",
    user: { id: 1, name: "Paul Nana Owusu", role: "Admin" },
  });
};
