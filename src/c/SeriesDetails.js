import { FaEye, FaClock, FaListUl } from "react-icons/fa";
import { useAuth } from "../auth/AuthContext";
import "../styles/series.css";
const SeriesDetails = ({ series, onBack }) => {
  const {
    user,
    addToWatchlist,
    addToWatched,
    addToCurrent,
  } = useAuth();

  if (!series) return null;

  return (
    <div className="seriesDetailView" onClick={onBack}>
      <div className="seriesDetailContent" onClick={(e) => e.stopPropagation()}>

        {/* LEFT SIDE TEXT */}
       <div className="seriesDetailLeft">
         <h2>{series.name}</h2>

             {series.topic && <p><strong>Plot:</strong> {series.topic}</p>}
             {series.Genre && <p><strong>Genre:</strong> {series.Genre}</p>}
             {series.Duration && <p><strong>Duration:</strong> {series.Duration}</p>}
             {series.Production && <p><strong>Production:</strong> {series.Production}</p>}
             {series.Seasons && <p><strong>Seasons:</strong> {series.Seasons}</p>}
             {series.Released && <p><strong>Release Date:</strong> {series.Released}</p>}
             {series.cast && <p><strong>Cast:</strong> {series.cast}</p>}
             {series.country && <p><strong>Country:</strong> {series.country}</p>}

             <button onClick={onBack}>Back</button>
      </div>


        {/* RIGHT SIDE IMAGE + ICONS */}
        <div className="seriesDetailRight">
          <img src={series.image} alt={series.name} />

          <div className="seriesIcons">
            <div
              className="iconWrapper"
              title="Currently Watching"
              onClick={() => {
                if (!user) return alert("Please login first!");
                addToCurrent(series);
              }}
            >
              <FaClock className="seriesIcon" />
            </div>

            <div
              className="iconWrapper"
              title="Add to Watchlist"
              onClick={() => {
                if (!user) return alert("Please login first!");
                addToWatchlist(series);
              }}
            >
              <FaListUl className="seriesIcon" />
            </div>

            <div
              className="iconWrapper"
              title="Mark as Watched"
              onClick={() => {
                if (!user) return alert("Please login first!");
                addToWatched(series);
              }}
            >
              <FaEye className="seriesIcon" />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SeriesDetails;
