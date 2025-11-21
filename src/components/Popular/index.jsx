import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { API } from "../../api_key";
import Card from "../card";
import { MovieContext } from "../../context";

const Popular = () => {
  const [popular, setPopular] = useState([]);
  const { language } = useContext(MovieContext);
  async function getPopular(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/movie/popular?api_key=${key}&language=${language}&page=1`
    );
    let { results } = res.data;
    setPopular(results);
  }

  useEffect(() => {
    getPopular(API);
  }, [language]);

  return (
    <section id="popular">
      <div className="container">
        <h1>POPULAR MOVIES</h1>
        <div className="popular">
          {popular.map((el) => (
            <Card key={el.id} el={el} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Popular;
