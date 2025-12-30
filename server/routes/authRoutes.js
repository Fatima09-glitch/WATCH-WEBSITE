const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcrypt");

// REGISTER
router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password)
    return res.status(400).json({ error: "Username and password required" });

  const hashedPassword = await bcrypt.hash(password, 10);

  const q = "INSERT INTO users (username, password) VALUES (?, ?)";

  db.query(q, [username, hashedPassword], (err, result) => {
    if (err) return res.status(500).json({ error: "Username exists" });

    res.json({
      success: true,
      user: {
         id: result.insertId,
         username,
         role: "user",
       },
    });
  });
});

// LOGIN
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const q = "SELECT * FROM users WHERE username = ?";

  db.query(q, [username], async (err, result) => {
    if (err) return res.status(500).json({ success: false, error: "DB error" });
    if (result.length === 0)
      return res.status(401).json({ success: false, error: "Invalid credentials" });

    const user = result[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(401).json({ success: false, error: "Invalid credentials" });

    res.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    });
  });
});


module.exports = router;
