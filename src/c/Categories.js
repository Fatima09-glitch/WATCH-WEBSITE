import "../styles/Categories.css";

const Categories = ({ selectedGenre, onGenreChange }) => {
  const genres = [
   "All",
    "Action",
    "Adventure",
    "Comedy",
    "Crime",
    "Drama",
    "Fantasy",
    "Horror",
    "Mystery",
    "Romance",
    "Sci-Fi",
    "Thriller",
    "Supernatural",
    "Animation",
    "Historical",
    "Medical",
    "Teen",
  ];

  return (
    <div className="Categories">
      {genres.map((genre) => (
        <button
          key={genre}
          className={selectedGenre === genre ? "active" : ""}
          onClick={() => onGenreChange(genre)}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default Categories;