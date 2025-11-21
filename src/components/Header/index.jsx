import React, { useContext } from "react";
import header from "../../assets/Images/header-logo.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { MovieContext } from "../../context";
import { MdDarkMode, MdOutlineWbSunny } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";

const Header = () => {
  const {
    favorite,
    searchText,
    setSearchText,
    darkMode,
    setDarkMode,
    language,
    setLanguage,
  } = useContext(MovieContext);

  const nav = useNavigate();

  const handleSearch = () => {
    if (!searchText.trim()) return; // пустой поиск не отправляем
    nav(`/search/${searchText}`);
  };

  return (
    <header id="header">
      <div className="container">
        <div className="header">
          {/* NAVIGATION */}
          <div className="header--nav">
            <img src={header} alt="logo" width={200} />

            <NavLink to="/">Home</NavLink>
            <NavLink to="/popular">Popular</NavLink>
            <NavLink to="/topRated">Top Rated</NavLink>
            <NavLink to="/favorite">Favorite</NavLink>

            {/* FAVORITE BADGE */}
            {favorite.length > 0 && <h1 className="exs">{favorite.length}</h1>}

            {/* DARK MODE SWITCH */}
            <button className="themeBtn" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? <MdOutlineWbSunny /> : <MdDarkMode />}
            </button>
          </div>

          {/* SEARCH BLOCK */}
          <div className="header--search">
            <select
              onChange={(e) => setLanguage(e.target.value)}
              value={language}
            >
              <option value="">Language</option>
              <option value="en-US">English</option>
              <option value="ru-RU">Русский</option>
            </select>

            <div className="header--search__form">
              <input
                type="text"
                placeholder="Search..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />

              <button onClick={handleSearch}>
                <IoIosSearch />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
