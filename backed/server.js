const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./db");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ===== Auth Middleware =====
const auth = (req, res, next) => {
  let token = req.headers.authorization;
  if (!token) return res.status(401).json({ message: "No token" });

  if (token.startsWith("Bearer ")) token = token.slice(7, token.length).trim();

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ===== Routes =====
app.get("/", (req, res) => {
  res.send("API Running");
});

// Register
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name,email,password) VALUES (?,?,?)",
    [name, email, hashed],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "User Registered" });
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.length === 0) return res.status(404).json({ message: "User not found" });

    const user = result[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
  });
});

// Add Product (protected)
app.post("/add-product", auth, (req, res) => {
  const { name, price, description } = req.body;
  db.query(
    "INSERT INTO products (name,price,description) VALUES (?,?,?)",
    [name, price, description],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Product Added" });
    }
  );
});

// Get Products (protected)
app.get("/products", auth, (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(Array.isArray(result) ? result : []);
  });
});

// Delete Product (protected)
app.delete("/delete-product/:id", auth, (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM products WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Product Deleted" });
  });
});

// Start server
app.listen(process.env.PORT || 5000, () => {
  console.log("Server started on port", process.env.PORT || 5000);
});