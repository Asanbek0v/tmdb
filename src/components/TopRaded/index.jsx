import React, { useContext, useEffect, useState } from "react";
import Card from "../card";
import axios from "axios";
import { API } from "../../api_key";
import { MovieContext } from "../../context";

const TopRaded = () => {
  const [toprated, settoprated] = useState([]);
  const { language } = useContext(MovieContext);
  async function gettopRated(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${key}&language=${language}-US&page=1`
    );
    let { results } = res.data;
    settoprated(results);
  }

  useEffect(() => {
    gettopRated(API);
  }, [language]);
  return (
    <section id="topRated">
      <div className="container">
        <div className="topRated">
          {toprated.map((el) => (
            <Card el={el} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopRaded;
