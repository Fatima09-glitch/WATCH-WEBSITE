const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get categories (movies, series, or both)
router.get("/", (req, res) => {
  const { type } = req.query; // movie | series

  let q = "SELECT * FROM categories";
  let params = [];

  if (type) {
    q += " WHERE type = ? OR type = 'both'";
    params.push(type);
  }

  db.query(q, params, (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
});

module.exports = router;
