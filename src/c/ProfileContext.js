import { createContext, useContext, useState, useEffect } from "react";

const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);
  const [watched, setWatched] = useState([]);
  const [current, setCurrent] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const savedWatchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    const savedWatched = JSON.parse(localStorage.getItem("watched")) || [];
    const savedCurrent = JSON.parse(localStorage.getItem("current")) || [];

    setWatchlist(savedWatchlist);
    setWatched(savedWatched);
    setCurrent(savedCurrent);
  }, []);

  // Save every change
  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem("watched", JSON.stringify(watched));
  }, [watched]);

  useEffect(() => {
    localStorage.setItem("current", JSON.stringify(current));
  }, [current]);

  const addToWatchlist = (movie) => {
    if (!watchlist.some(m => m.name === movie.name)) {
      setWatchlist([...watchlist, movie]);
    }
  };

  const addToWatched = (movie) => {
    if (!watched.some(m => m.name === movie.name)) {
      setWatched([...watched, movie]);
    }
  };

  const addToCurrent = (movie) => {
    if (!current.some(m => m.name === movie.name)) {
      setCurrent([...current, movie]);
    }
  };

  return (
    <ProfileContext.Provider value={{
      watchlist,
      watched,
      current,
      addToWatchlist,
      addToWatched,
      addToCurrent
    }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);
