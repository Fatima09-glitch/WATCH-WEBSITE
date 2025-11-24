import { useState } from "react";
import SeriesList from "../data/SeriesList";
import Categories from "../c/Categories";
import SeriesGrid from "../c/SeriesGrid";
import SeriesDetails from "../c/SeriesDetails";
import "../styles/series.css";

const Series = () => {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedSeries, setSelectedSeries] = useState(null);

  // Filter series by selected genre
  const displayedSeries = SeriesList.filter((series) =>
    selectedGenre === "All"
      ? true
      : series.Genre?.toLowerCase().includes(selectedGenre.toLowerCase())
  );

  return (
    <div className="series">
      <h1 className="seriesTitle">Our Series</h1>

      <Categories
        selectedGenre={selectedGenre}
        onGenreChange={(genre) => {
          setSelectedGenre(genre);
          setSelectedSeries(null);
        }}
      />

      {selectedSeries ? (
        <SeriesDetails
          series={selectedSeries}
          onBack={() => setSelectedSeries(null)}
        />
      ) : (
        <SeriesGrid
          series={displayedSeries}
          onSelect={setSelectedSeries}
        />
      )}
    </div>
  );
};

export default Series;
