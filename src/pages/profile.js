import { useAuth } from "../auth/AuthContext";
import "../styles/profile.css";

const Profile = () => {
  const {
    user,
    watchlist,
    watched,
    current,
    removeFromWatchlist,
    removeFromWatched,
    removeFromCurrent,
  } = useAuth();

  const renderMovies = (movies, removeFn) =>
    movies.length === 0 ? (
      <p>No movies yet.</p>
    ) : (
      <div className="moviesGrid">
        {movies.map((m, i) => (
          <div key={i} className="movieCard">
            <img src={m.image} alt={m.name} className="movieImage" />
            <p>{m.name}</p>
            <button
              className="removeButton"
              onClick={() => removeFn(m)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    );

  return (
    <div className="profileContainer">
      <h1>{user.username}'s Profile</h1>
      <br/>
      <br/>

      <h2>Currently Watching ({current.length})</h2>
      {renderMovies(current, removeFromCurrent)}
      <br/>

      <h2>My Watchlist ({watchlist.length})</h2>
      {renderMovies(watchlist, removeFromWatchlist)}
      <br/>

      <h2>Already Watched ({watched.length})</h2>
      {renderMovies(watched, removeFromWatched)}
    </div>
  );
};

export default Profile;
