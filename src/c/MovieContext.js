// import { createContext, useContext, useState, useEffect } from "react";

// const MovieContext = createContext();
// export const useMovies = () => useContext(MovieContext);

// export const MovieProvider = ({ children }) => {
//   const [movies, setMovies] = useState(() => {
//     const saved = localStorage.getItem("movies");
//     return saved ? JSON.parse(saved) : [];
//   });

//   // Save to localStorage when movies change
//   useEffect(() => {
//     localStorage.setItem("movies", JSON.stringify(movies));
//   }, [movies]);

//   const addMovie = (movie) => {
//     setMovies((prev) => [...prev, movie]);
//   };

//   return (
//     <MovieContext.Provider value={{ movies, addMovie }}>
//       {children}
//     </MovieContext.Provider>
//   );
// };
