import "../styles/series.css";
const SeriesItem = ({ image, name }) => {
  return (
    <div className="seriesItem">
      <img src={image} alt={name} />
      <h2>{name}</h2>
    </div>
  );
};

export default SeriesItem;
