import { createContext, useState, useContext } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [watched, setWatched] = useState([]);
  const [current, setCurrent] = useState([]);

  // LOGIN
  const login = (username, password) => {
    if (username === "fatima" && password === "leia") {
      setUser({ username, role: "admin" });
      return true;
    }

    if (username && password) {
      setUser({ username, role: "user" });
      return true;
    }

    return false;
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    setWatchlist([]);
    setWatched([]);
    setCurrent([]);
  };
  const register = (username, password) => {
  setUser({ username, role: "user" });
  return true;
};


  
 const addToWatchlist = (item) => {
  const exists = watchlist.some((m) => m.name === item.name);
  if (exists) {
    alert("Already in your watchlist!");
    return;
  }
  setWatchlist((prev) => [...prev, item]);
  alert("Added to your watchlist!");
};

const addToWatched = (item) => {
  const exists = watched.some((m) => m.name === item.name);
  if (exists) {
    alert("You already watched this!");
    return;
  }
  setWatched((prev) => [...prev, item]);
  alert("Marked as watched!");
};

const addToCurrent = (item) => {
  const exists = current.some((m) => m.name === item.name);
  if (exists) {
    alert("Already in your currently watching list!");
    return;
  }
  setCurrent((prev) => [...prev, item]);
  alert("Added to your currently watching list!");
};


// Remove functions
const removeFromWatchlist = (item) => {
  setWatchlist((prev) => prev.filter((m) => m.name !== item.name));
};

const removeFromWatched = (item) => {
  setWatched((prev) => prev.filter((m) => m.name !== item.name));
};

const removeFromCurrent = (item) => {
  setCurrent((prev) => prev.filter((m) => m.name !== item.name));
};




  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,

        watchlist,
        watched,
        current,

        addToWatchlist,
        addToWatched,
        addToCurrent,

        removeFromWatchlist,
        removeFromWatched,
        removeFromCurrent
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
