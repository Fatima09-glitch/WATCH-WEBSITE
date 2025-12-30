const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");
const path = require("path");
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'images/');
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname + "_" + Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });


//GET OR SREACH MOVIE BY ID
router.get("/searchMovie/:id",(req, res)=>{
  const id = req.params.id;

  const q= `SELECT * FROM movies WHERE id=? `;
  db.query(q, [id], (err, data) => {
    if (err) {
      console.log(err);
      return res.json(err);
    }
    return res.json(data);
  });
})

//GET OR SREACH SERIES BY ID

router.get('/searchSeries/:id', (req, res) => {
  const id = req.params.id;
  
  const q= `SELECT * FROM series WHERE id=? `;
  db.query(q, [id], (err, data) => {
    if (err) {
      console.log(err);
      return res.json(err);
    }
    return res.json(data);
  });
})

// UPDATE OR EDIT MOVIE
// UPDATE movie
router.put("/updateMovie/:id", upload.single("image"), (req,res)=>{
  const id= req.params.id;

  const { name, genre, production, release_date, cast, country, duration, topic} = req.body;

  const imagePath = req.file ? req.file.filename : null;

  let q, values;

  if(imagePath){
     q = `
      UPDATE movies
      SET name=? , genre=? , production=?, release_date=?, cast=?, country=?, duration=?, topic=?, picture=?
      WHERE id=?
    `;
    values = [name, genre, production, release_date, cast, country, duration, topic,imagePath, id];
  }else{
    q = `
      UPDATE movies
      SET name=? , genre=? , production=?, release_date=?, cast=?, country=?, duration=?, topic=?
      WHERE id=?
    `;
    values = [name, genre, production, release_date, cast, country, duration, topic, id];
  }
  db.query(q, values, (err) => {
    if (err) return res.status(500).json(err);
    res.json("Updated successfully");
  });
})


// UPDATE OR EDIT SERIES
router.put("/updateSeries/:id", upload.single("image"), (req,res)=>{
  const id= req.params.id;

  const { name, genre, production, release_date, cast, country, duration, topic, season} = req.body;

  const imagePath = req.file ? req.file.filename : null;

  let q, values;

  if(imagePath){
     q = `
      UPDATE series
      SET name=? , genre=? , production=?, release_date=?, cast=?, country=?, duration=?, topic=?, season=?, picture=?
      WHERE id=?
    `;
    values = [name, genre, production, release_date, cast, country, duration, topic, season, imagePath, id];
  }else{
    q = `
      UPDATE series
      SET name=? , genre=? , production=?, release_date=?, cast=?, country=?, duration=?, season=?, topic=?
      WHERE id=?
    `;
    values = [name, genre, production, release_date, cast, country, duration, topic, season, id];
  }
  db.query(q, values, (err) => {
    if (err) return res.status(500).json(err);
    res.json("Updated successfully");
  });
})


//INSERT A MOVIE IN A TABLE
router.post("/addMovie", upload.single("image"),(req, res) => {

  const { name, genre, production, release_date, cast, country, duration, topic} = req.b
ody;
  const image = req.file ? req.file.filename : null;

  console.log("Form data received:", req.body, "Image:", image);

  const q = `
    INSERT INTO movies (name, genre, production, release_date, cast, country, duration, topic, picture)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(q, [name, genre, production, release_date, cast, country, duration, topic, image], (err, data) => {
    if (err) {
      console.log(err);
      return res.send(err);
    }
    return res.json("Movie added successfully!");
  });
});

//INSERT A SERIES IN A TABLE
router.post("/addSeries", upload.single("image"),(req, res) => {

  const { name, genre, production, release_date, cast, country, duration, topic, season} = req.body;

  const image = req.file ? req.file.filename : null;

  console.log("Form data received:", req.body, "Image:", image);

  const q = `
    INSERT INTO series (name, genre, production, release_date, cast, country, duration, topic, season, picture)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(q, [name, genre, production, release_date, cast, country, duration, topic, season, image], (err, data) => {
    if (err) {
      console.log(err);
      return res.send(err);
    }
    return res.json("TV-SHOW added successfully!");
  });
});


//DELETE MOVIE BY ID:
router.delete("/deleteMovie/:id", (req, res) => {
  const id = req.params.id;
  console.log("Deleting movie by ID:", id);
  // Get image filename
  const getFileQuery = "SELECT picture FROM movies WHERE id = ?";
  db.query(getFileQuery, [id], (err1, result) => {
    if (err1) {
      console.error(err1);
      return res.json(err1);
    }
    // Define filePath outside the if block
    let filePath = null;
    if (result.length > 0 && result[0].picture) {
      filePath = path.join(__dirname, "images", result[0].picture);
    }
    //  Delete movie from DB
    const deleteQuery = "DELETE FROM movies WHERE id = ?";
    db.query(deleteQuery, [id], (err2, data) => {
      if (err2) {
        console.error(err2);
        return res.status(500).json(err2);
      }
      //  Delete image file if it exists
      if (filePath) {
        fs.unlink(filePath, (err3) => {
          if (err3) console.error("Error deleting file:", err3);
        });
      }

      return res.json({ message: "Movie deleted successfully!" });
    });
  });
  });

//DELETE SERIES BY ID:
router.delete("/deleteSeries/:id", (req, res) => {
  const id = req.params.id;
  console.log("Deleting series by ID:", id);
  // Get image filename
  const getFileQuery = "SELECT picture FROM series WHERE id = ?";
  db.query(getFileQuery, [id], (err1, result) => {
    if (err1) {
      console.error(err1);
      return res.json(err1);
    }
    // Define filePath outside the if block
    let filePath = null;
    if (result.length > 0 && result[0].image) {
      filePath = path.join(__dirname, "images", result[0].image);
    }
    //  Delete movie from DB
    const deleteQuery = "DELETE FROM series WHERE id = ?";
    db.query(deleteQuery, [id], (err2, data) => {
      if (err2) {
        console.error(err2);
        return res.status(500).json(err2);
      }
      //  Delete image file if it exists
      if (filePath) {
        fs.unlink(filePath, (err3) => {
          if (err3) console.error("Error deleting file:", err3);
        });
      }
      return res.json({ message: "TV-SHOW deleted successfully!" });
    });
  });
  });  

module.exports = router;  