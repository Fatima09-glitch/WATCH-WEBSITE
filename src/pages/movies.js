import { useState } from "react";
import MovieList from "../data/MovieList";
import FilterBar from "../c/FilterBar";
import MovieGrid from "../c/MovieGrid";
import MovieDetail from "../c/MovieDetail";
import "../styles/movies.css";

const Movies = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);

  
  const displayedMovies = MovieList.filter((movie) =>
    selectedGenre === "All" ? true : movie.Genre?.toLowerCase().includes(selectedGenre.toLowerCase())
  );

  return (
    <div className="menu">
      <h1 className="menuTitle">Our Movies</h1>

      <FilterBar
        selectedGenre={selectedGenre}
        onGenreChange={(genre) => {
          setSelectedGenre(genre);
          setSelectedMovie(null); 
        }}
      />

      {selectedMovie ? (
        <MovieDetail movie={selectedMovie} onBack={() => setSelectedMovie(null)} />
      ) : (
        <MovieGrid movies={displayedMovies} onSelect={setSelectedMovie} />
      )}
    </div>
  );
};

export default Movies;

