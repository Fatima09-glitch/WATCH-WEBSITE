const express = require("express");
const router = express.Router();
const db = require("../config/db");
const path = require("path");
const fs = require("fs");


router.get("/", (req, res) => {
  const q = "SELECT * FROM series";
  db.query(q, (err, data) => {
    if (err) {
      console.log(err);
      return res.json(err);
    }
    // Convert image file to base64
    for (const d of data) {
      if (d.picture) { // make sure there is a filename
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






// router.get("/", (req, res) => {
//   const q = "SELECT * FROM series";
//   db.query(q, (err, data) => {
//     if (err) return res.json(err);

//     data.forEach(movie => {
//       if (movie.picture) {
//         movie.picture = `http://localhost:5000/images/${movie.picture}`;
//       }
//     });

//     res.json(data);
//   });
// });
module.exports = router;
