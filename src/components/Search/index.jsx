import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API } from "../../api_key";
import Card from "../card";

const Search = () => {
  const { searchName } = useParams();
  const [movie, setMovie] = useState([]);

  async function getSearchName(key) {
    let res = await axios(
      `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${searchName}`
    );
    let { results } = res.data;
    setMovie(results);
    console.log(results);
  }

  useEffect(() => {
    getSearchName(API);
  }, []);

  return (
    <div id="search">
      <div className="container">
        <div className="search">
          {movie.map((el) => (
            <Card key={el.id} el={el} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Search;
