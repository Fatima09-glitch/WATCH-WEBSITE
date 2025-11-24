import MovieItem from "../c/MovieItem";

const MovieGrid = ({ movies, onSelect }) => {
  return (
    <div className="menuList">
      {movies.map((movie, index) => (
        <div
          key={index}
          className="movieClickable"
          onClick={() => onSelect(movie)}
        >
          <MovieItem image={movie.image} name={movie.name} />
        </div>
      ))}
    </div>
  );
};

export default MovieGrid;
