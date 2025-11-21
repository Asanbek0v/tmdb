import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../../api_key";
import Card from "../card";
import TopRaded from "../TopRaded";

const Home = () => {
  const [toFile, setToFile] = useState(false);
  const [popular, setPopular] = useState([]);
  const [toprated, setToprated] = useState([]);
  const [randombg, setrandombg] = useState([]);
  const navigate = useNavigate();

  async function getHomebg(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=en-US&page=3`
    );
    let { results } = res.data;
    setrandombg(results.map((el) => el.backdrop_path));
  }

  async function getPopular(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=en-US&page=1`
    );
    let { results } = res.data;
    setPopular(results);
  }

  async function gettopRated(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=en-US&page=2`
    );
    let { results } = res.data;
    console.log(results);
    
    setToprated(results);
  }

  useEffect(() => {
    getPopular(API);
    gettopRated(API);
    getHomebg(API);
  }, []);

  const randomIndex = Math.floor(Math.random() * randombg.length);

  return (
    <>
      <div
        id="home"
        style={{
          backgroundImage: randombg[randomIndex]
            ? `url(https://image.tmdb.org/t/p/original${randombg[randomIndex]})`
            : "none",
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "80vh",
        }}
      >
        <div className="input-wrapper">
          <h1>Welcome.</h1>
          <h2>
            Millions of movies, TV shows and people to discover. Explore now.
          </h2>
          <input
            type="text"
            placeholder="Search for a movie, tv show, person..."
            className="inputname"
          />
          <button className="search1">search</button>
        </div>
      </div>

      <div className="container">
        <div className="home">
          <button
            onClick={() => setToFile(false)}
            style={{
              background: toFile ? "transparent" : "#032541",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "10px",
              marginRight: "10px",
              cursor: "pointer",
            }}
          >
            Популярные
          </button>
          <button
            onClick={() => setToFile(true)}
            style={{
              background: toFile ? "#032541" : "transparent",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            ТОП
          </button>

          <div className="allfilms">
            {toFile
              ? toprated.map((el) => <Card key={el.id} el={el} />)
              : popular.map((el) => <Card key={el.id} el={el} />)}

            <button
              onClick={() => {
                toFile ? navigate("/topRaded") : navigate("/popular");
              }}
              className="more-button"
            >
              More...
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
