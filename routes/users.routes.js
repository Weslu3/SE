const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all users
router.get("/", (req, res) => {
  db.query("SELECT user_id, username FROM Users", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// GET user by ID
router.get("/:id", (req, res) => {
  db.query(
    "SELECT user_id, username FROM Users WHERE user_id = ?",
    [req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

// POST new user
router.post("/", (req, res) => {
  const { username, password } = req.body;
  db.query(
    "INSERT INTO Users (username, password) VALUES (?, ?)",
    [username, password],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User added", id: result.insertId });
    }
  );
});

// PUT update user
router.put("/:id", (req, res) => {
  const { username, password } = req.body;
  db.query(
    "UPDATE Users SET username = ?, password = ? WHERE user_id = ?",
    [username, password, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User updated" });
    }
  );
});

// DELETE user
router.delete("/:id", (req, res) => {
  db.query("DELETE FROM Users WHERE user_id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User deleted" });
  });
});

module.exports = router;
