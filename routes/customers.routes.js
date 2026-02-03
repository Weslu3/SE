const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all customers
router.get("/", (req, res) => {
  db.query("SELECT * FROM Customers", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// GET customer by ID
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM Customers WHERE customer_id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

// POST new customer
router.post("/", (req, res) => {
  const { full_name, contact_number, email } = req.body;
  db.query(
    "INSERT INTO Customers (full_name, contact_number, email) VALUES (?, ?, ?)",
    [full_name, contact_number, email],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Customer added", id: result.insertId });
    }
  );
});

// PUT update customer
router.put("/:id", (req, res) => {
  const { full_name, contact_number, email } = req.body;
  db.query(
    "UPDATE Customers SET full_name = ?, contact_number = ?, email = ? WHERE customer_id = ?",
    [full_name, contact_number, email, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Customer updated" });
    }
  );
});

// DELETE customer
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM Customers WHERE customer_id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Customer deleted" });
  });
});

module.exports = router;
