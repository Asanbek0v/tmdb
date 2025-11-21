import axios from "axios";
import React, { useEffect, useState } from "react";
import { API } from "../../api_key";
import { Link } from "react-router-dom";

const Actor = ({ kinoId }) => {
  const [actors, setActors] = useState([]);

  async function getActors(key) {
    const res = await axios(
      `https://api.themoviedb.org/3/movie/${kinoId}/credits?api_key=${key}&language=en-US`
    );
    const { cast } = res.data;
    setActors(cast);
    console.log(cast);
  }

  useEffect(() => {
    getActors(API);
  }, []);

  return (
    <div id="actor">
      <div className="container">
        <div className="actor">
          {actors.map((el) => (
            <div key={el.id} className="actor--block">
              <Link to={`/actorsDetail/${el.id}`}>
                {el.profile_path && (
                  <img
                    src={`https://image.tmdb.org/t/p/w200${el.profile_path}`}
                    alt={el.name}
                  />
                )}
              </Link>
              <h1>{el.name}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Actor;
