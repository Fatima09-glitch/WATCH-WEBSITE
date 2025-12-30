const express = require("express");
const router = express.Router();
const db = require("../config/db");



// ADD to list
router.post("/add", (req, res) => {
  const { user_id, item_id, item_type, status_id } = req.body;
  console.log("ADD request body:", req.body);

  const q = `
    INSERT INTO user_watchlist (user_id, item_id, item_type, status_id)
    VALUES (?, ?, ?, ?)
  `;
  db.query(q, [user_id, item_id, item_type, status_id], (err) => {
    if (err) {
      // 👇 HANDLE DUPLICATE GRACEFULLY
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          message: "Already added",
        });
      }
      console.error(err);
      return res.status(500).json({
        message: "Server error",
      });
    }
    res.json({
      message: `Added to ${item_type}`,
    });
  });
});


// REMOVE from list
router.post("/remove", (req, res) => {
  const { user_id, item_id, item_type, status_id } = req.body;

  const q =
    "DELETE FROM user_watchlist WHERE user_id=? AND item_id=? AND item_type=? AND status_id=?";

  db.query(q, [user_id, item_id, item_type, status_id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: `Removed Successfully` });
  });
});

// Helper to load image as base64
const addImageBase64 = (data, folder) => {
  return data.map(d => {
    if (d.picture) {
      const imagePath = path.join(__dirname, "..", folder, d.picture);
      if (fs.existsSync(imagePath)) {
        d.picture = fs.readFileSync(imagePath).toString("base64");
      } else {
        d.picture = null;
      }
    }
    return d;
  });
};

const getList = (status_id) => (req, res) => {
  const userId = req.params.user_id;

  const qMovies = `
    SELECT m.id, m.name, m.picture, 'movie' AS item_type
    FROM user_watchlist uw
    JOIN movies m ON uw.item_id = m.id
    WHERE uw.user_id = ? AND uw.status_id = ? AND uw.item_type = 'movie'
  `;

  const qSeries = `
    SELECT s.id, s.name, s.picture, 'series' AS item_type
    FROM user_watchlist uw
    JOIN series s ON uw.item_id = s.id
    WHERE uw.user_id = ? AND uw.status_id = ? AND uw.item_type = 'series'
  `;

  db.query(qMovies, [userId, status_id], (err, movies) => {
    if (err) 
      return res.status(500).json({ message: "Server error" });

    db.query(qSeries, [userId, status_id], (err, series) => {
      if (err) 
        return res.status(500).json({ message: "Server error" });

      const data = [...movies, ...series];
      res.json(addImageBase64(data, "images"));
    });
  });
};

// GET Watchlist → status_id = 1
router.get("/watchlist/:user_id", getList(1));

// GET Currently Watching → status_id = 2
router.get("/current/:user_id", getList(2));

// GET Watched → status_id = 3
router.get("/watched/:user_id", getList(3));

module.exports = router;
