import Slider from "react-slick";
import { useAuth } from "../auth/AuthContext";
import TopMovies from "../c/TopMovies";
import SeriesList from "../data/SeriesList";
import SeriesGrid from "../c/SeriesGrid";
import "../styles/home.css";

const Home = () => {
  
  const { user, current } = useAuth();

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
  };

  return (
    <div className="home">
      {/* ===== Top Movies Carousel ===== */}
      
        <>
          <h1 className="carouselTitle">Top Movies of 2025</h1>
          <div className="carouselContainer">
            <Slider {...settings}>
              {TopMovies.map((movie, index) => (
                <div key={index} className="carouselItem" style={{ cursor: "pointer" }}>
                  <img src={movie.image} alt={movie.name} className="carouselImage" />
                  <div className="carouselInfo">
                    <h2>{movie.name}</h2>
                    <p>⭐ {movie.rating}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </>

      {/* ===== Trending Series Section ===== */}
      <section className="homeSection">
        <h1 className="carouselTitle">Trending TV Shows</h1>
        <SeriesGrid
          series={SeriesList.slice(0, 5)}
          onSelect={null}
        />
      </section>

      {/* ===== User Watchlist Preview ===== */}
      {user && current.length > 0 && (
        <section className="homeSection">
          <h2 >Your Currently Watching</h2>
          <div className="watchlistPreview">
            {current.map((item, i) => (
              <img
                key={i}
                src={item.image}
                alt={item.name}
                className="watchlistImage"
              />
            ))}
          </div>
        </section>
      )}

      
    </div>
  );
};

export default Home;
