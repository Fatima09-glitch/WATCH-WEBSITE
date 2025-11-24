import { FaEye, FaClock, FaListUl } from "react-icons/fa";
import { useAuth } from "../auth/AuthContext";

const MovieDetail = ({ movie, onBack }) => {
  const {
    user,
    addToWatchlist,
    addToWatched,
    addToCurrent,
  } = useAuth();

  if (!movie) return null;

  return (
    <div className="movieDetailView" onClick={onBack}>
      <div className="movieDetailContent" onClick={(e) => e.stopPropagation()}>
        {/* LEFT SIDE TEXT */}
        <div className="movieDetailLeft">
          <h2>{movie.name}</h2>
          {movie.topic && <p>{movie.topic}</p>}
          {movie.Genre && <p><strong>Genre:</strong> {movie.Genre}</p>}
          {movie.Duration && <p><strong>Duration:</strong> {movie.Duration}</p>}
          {movie.Released && <p><strong>Release Date:</strong> {movie.Released}</p>}
          {movie.cast && <p><strong>Cast:</strong> {movie.cast}</p>}
          {movie.country && <p><strong>Country:</strong> {movie.country}</p>}
          
          <button onClick={onBack}>Back</button>
        </div>

        {/* RIGHT SIDE IMAGE + ICONS */}
        <div className="movieDetailRight">
          <img src={movie.image} alt={movie.name} />

          <div className="movieIcons">
            <div
              className="iconWrapper"
              title="Currently Watching"
              onClick={() => {
                if (!user) return alert("Please login first!");
                addToCurrent(movie);
                
              }}
            >
              <FaClock className="movieIcon" />
            </div>

            <div
              className="iconWrapper"
              title="Add to Watchlist"
              onClick={() => {
                if (!user) return alert("Please login first!");
                addToWatchlist(movie);
               
              }}
            >
              <FaListUl className="movieIcon" />
            </div>

            <div
              className="iconWrapper"
              title="Mark as Watched"
              onClick={() => {
                if (!user) return alert("Please login first!");
                addToWatched(movie);
                
              }}
            >
              <FaEye className="movieIcon" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
