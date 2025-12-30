const express = require("express");
const router = express.Router();
const db = require("../config/db");
const path = require("path");
const fs = require("fs");

router.get("/", (req, res) => {
  const q = "SELECT * FROM movies";
  db.query(q, (err, data) => {
    if (err) {
      console.log(err);
      return res.json(err);
    }
    // Convert image file to base64
    for (const d of data) {
      if (d.picture) { 
        const imagePath = path.join(__dirname, "..", "images", d.picture);
        if (fs.existsSync(imagePath)) {
          d.picture = fs.readFileSync(imagePath).toString('base64');
        } else {
          d.picture = null;
        }
      }
    }
    return res.json(data);
  });
});


module.exports = router;
