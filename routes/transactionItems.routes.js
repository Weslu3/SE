const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all items
router.get("/", (req, res) => {
  db.query("SELECT * FROM Transaction_Items", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// POST new rental item (with availability check)
router.post("/", (req, res) => {
  const { transaction_id, equipment_id, start_date, end_date, daily_rental_fee, add_ons } = req.body;

  // Calculate total_cost
  const start = new Date(start_date);
  const end = new Date(end_date);
  const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
  const total_cost = daily_rental_fee * diffDays;

  // Optional: check if equipment is available
  db.query(
    "SELECT status FROM Equipment WHERE unit_id = ?",
    [equipment_id],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (!result[0] || result[0].status !== "Available") {
        return res.status(400).json({ message: "Equipment not available" });
      }

      // Insert rental item
      db.query(
        `INSERT INTO Transaction_Items
          (transaction_id, equipment_id, start_date, end_date, daily_rental_fee, total_cost, add_ons)
          VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [transaction_id, equipment_id, start_date, end_date, daily_rental_fee, total_cost, add_ons],
        (err, result2) => {
          if (err) return res.status(500).json(err);

          // Update equipment status to "Rented"
          db.query(
            "UPDATE Equipment SET status = 'Rented' WHERE unit_id = ?",
            [equipment_id],
            (err) => {
              if (err) return res.status(500).json(err);
              res.json({ message: "Rental item added", id: result2.insertId, total_cost });
            }
          );
        }
      );
    }
  );
});

module.exports = router;
