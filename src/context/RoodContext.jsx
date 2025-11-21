import React, { useEffect, useState } from "react";
import { MovieContext } from ".";

const RoodContext = ({ children }) => {
  const [searchText, setSearchText] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("");
  const [favorite, setFavorite] = useState([]);

  const getFromLocalStorage = () => {
    const res = JSON.parse(localStorage.getItem("todo")) || [];
    setFavorite(res);
  };
  useEffect(() => {
    getFromLocalStorage();
  }, []);

  return (
    <MovieContext.Provider
      value={{
        searchText,
        setSearchText,
        darkMode,
        setDarkMode,
        language,
        setLanguage,
        favorite,
        setFavorite,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};

export default RoodContext;
