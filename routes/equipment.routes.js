const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all equipment
router.get("/", (req, res) => {
  db.query("SELECT * FROM Equipment", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// GET equipment by ID
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM Equipment WHERE unit_id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

// POST new equipment
router.post("/", (req, res) => {
  const { category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_fee } = req.body;

  db.query(
    `INSERT INTO Equipment
      (category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_fee)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_fee],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Equipment added", id: result.insertId });
    }
  );
});

// PUT update equipment
router.put("/:id", (req, res) => {
  const { category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_fee } = req.body;

  db.query(
    `UPDATE Equipment SET
      category_id = ?, brand = ?, model = ?, type = ?, status = ?, date_purchased = ?, unit_cost = ?, daily_rental_fee = ?
      WHERE unit_id = ?`,
    [category_id, brand, model, type, status, date_purchased, unit_cost, daily_rental_fee, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Equipment updated" });
    }
  );
});

// DELETE equipment
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM Equipment WHERE unit_id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Equipment deleted" });
    }
  );
});

module.exports = router;
