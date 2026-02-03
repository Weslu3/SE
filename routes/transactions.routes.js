const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all transactions
router.get("/", (req, res) => {
  db.query("SELECT * FROM Transactions", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// GET transaction by ID
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM Transactions WHERE transaction_id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

// POST new transaction
router.post("/", (req, res) => {
  const { transaction_id, customer_id, transaction_date, payment_method, payment_status, security_deposit, balance, rental_status } = req.body;

  db.query(
    `INSERT INTO Transactions
     (transaction_id, customer_id, transaction_date, payment_method, payment_status, security_deposit, balance, rental_status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [transaction_id, customer_id, transaction_date, payment_method, payment_status, security_deposit, balance, rental_status],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Transaction added" });
    }
  );
});

// PUT update transaction
router.put("/:id", (req, res) => {
  const { customer_id, transaction_date, payment_method, payment_status, security_deposit, balance, rental_status } = req.body;

  db.query(
    `UPDATE Transactions SET
      customer_id = ?, transaction_date = ?, payment_method = ?, payment_status = ?, security_deposit = ?, balance = ?, rental_status = ?
      WHERE transaction_id = ?`,
    [customer_id, transaction_date, payment_method, payment_status, security_deposit, balance, rental_status, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Transaction updated" });
    }
  );
});

// DELETE transaction
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM Transactions WHERE transaction_id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Transaction deleted" });
  });
});

module.exports = router;
