import { useContext, useState } from "react";
import "./App.scss";
import Header from "./components/Header";
import Home from "./components/Home";
import Popular from "./components/Popular";
import TopRaded from "./components/TopRaded";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import MovieDeatalist from "./components/MovieDetalist";
import ActorsDetaills from "./components/ActorsDetails";
import Search from "./components/Search";
import { MovieContext } from "./context";
import Fovarite from "./components/Fovarite";

function App() {
  const { darkMode } = useContext(MovieContext);
  const routes = [
    { id: 1, link: "/", element: <Home /> },

    { id: 2, link: "/popular", element: <Popular /> },

    { id: 3, link: "/topRaded", element: <TopRaded /> },

    { id: 4, link: "/movieDetalist/:movieId", element: <MovieDeatalist /> },
    { id: 5, link: "/actorsDetail/:actorId", element: <ActorsDetaills /> },
    { id: 6, link: "/search/:searchName", element: <Search /> },
    { id: 6, link: "/fovarite", element: <Fovarite /> },
  ];

  return (
    <div
      className="app"
      style={{
        background: darkMode ? "black" : "white",
        color: darkMode ? "white" : "black",
      }}
    >
      <Header />
      <Routes>
        {routes.map((el) => (
          <Route key={el.id} path={el.link} element={el.element} />
        ))}
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
