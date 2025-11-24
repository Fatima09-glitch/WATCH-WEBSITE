const MovieItem = ({ image, name }) => {
  return (
    <div className="movieItem">
      <img src={image} alt={name} />
      <h2>{name}</h2>
    </div>
  );
};

export default MovieItem;
