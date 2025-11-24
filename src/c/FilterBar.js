import "../styles/FilterBar.css";

const FilterBar = ({ selectedGenre, onGenreChange }) => {
  const genres = [
    "All",
    "Action",
    "Comedy",
    "Romance",
    "Drama",
    "Sci-Fi",
    "Fantasy",
    "Adventure",
    "Animation",
    "Family",
    "Thriller",
    "Crime",
  ];

  return (
    <div className="filterBar">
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

export default FilterBar;
