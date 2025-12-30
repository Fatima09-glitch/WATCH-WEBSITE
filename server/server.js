const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/authRoutes");
const movieRoutes = require("./routes/moviesRoutes");
const seriesRoutes = require("./routes/seriesRoutes");
const watchlistRoutes = require("./routes/watchlistRoutes");
const editRoutes = require("./routes/editRoutes");
const categoriesRoutes = require("./routes/categoriesRoutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/movies", movieRoutes);
app.use("/series", seriesRoutes);
app.use("/api/user_watchlist", watchlistRoutes);
app.use("/edit", editRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/images", express.static("images"));
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
