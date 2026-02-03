const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all categories
router.get("/", (req, res) => {
  db.query("SELECT * FROM Equipment_Categories", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// GET category by ID
router.get("/:id", (req, res) => {
  db.query(
    "SELECT * FROM Equipment_Categories WHERE category_id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

// POST new category
router.post("/", (req, res) => {
  const { category_name, description } = req.body;
  db.query(
    "INSERT INTO Equipment_Categories (category_name, description) VALUES (?, ?)",
    [category_name, description],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Category added", id: result.insertId });
    }
  );
});

// PUT update category
router.put("/:id", (req, res) => {
  const { category_name, description } = req.body;
  db.query(
    "UPDATE Equipment_Categories SET category_name = ?, description = ? WHERE category_id = ?",
    [category_name, description, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Category updated" });
    }
  );
});

// DELETE category
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM Equipment_Categories WHERE category_id = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Category deleted" });
    }
  );
});

module.exports = router;
