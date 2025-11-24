// import "../styles/series.css";
// import { createContext, useContext, useState, useEffect } from "react";

// const SeriesContext = createContext();
// export const useSeries = () => useContext(SeriesContext);

// export const SeriesProvider = ({ children }) => {
//   const [series, setSeries] = useState(() => {
//     const saved = localStorage.getItem("series");
//     return saved ? JSON.parse(saved) : [];
//   });

//   // Save to localStorage when movies change
//   useEffect(() => {
//     localStorage.setItem("series", JSON.stringify(series));
//   }, [series]);

//   const addSeries = (series) => {
//     setSeries((prev) => [...prev, series]);
//   };

//   return (
//     <SeriesContext.Provider value={{ series, addSeries }}>
//       {children}
//     </SeriesContext.Provider>
//   );
// };
