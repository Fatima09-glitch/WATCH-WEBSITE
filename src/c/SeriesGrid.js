import SeriesItem from "../c/SeriesItem";
import "../styles/series.css";
const SeriesGrid = ({ series, onSelect }) => {

  return (
    <div className="seriesList">
      {series.map((item, index) => (
        <div
          key={index}
          className="seriesClickable"   
          onClick={() =>onSelect && onSelect(item)}
        >
          <SeriesItem image={item.image} name={item.name} />
        </div>
      ))}
    </div>
  );
};

export default SeriesGrid;
