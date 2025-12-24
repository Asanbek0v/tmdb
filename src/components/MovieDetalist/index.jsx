import axios from "axios";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { API } from "../../api_key";
import Actor from "../Actors";
import Treiler from "../Treiler";
import { TfiMenuAlt } from "react-icons/tfi";
import { FcLike } from "react-icons/fc";
import { CiBookmark, CiVideoOn } from "react-icons/ci";
import { SlLike } from "react-icons/sl";
import { MovieContext } from "../../context";

const MovieDetail = () => {
  const { movieId } = useParams();
  const [movieDetail, setMovieDetail] = useState({});
  const { favorite, setFavorite } = useContext(MovieContext);
  const [heart] = useState(false);

  const getColor = (percentage) => {
    if (percentage >= 70) return "#21d07a";
    if (percentage >= 40) return "#d2d531";
    return "#db2360";
  };
  const getlocal = () => {
    let res = JSON.parse(localStorage.getItem("todo")) || [];
    let result = [...res, movieDetail];
    localStorage.setItem("todo", JSON.stringify(result));
    setFavorite(res);
  };
  const deleateFavorite = (index) => {
    let res = favorite.filter((el, idx) => idx !== index);
    setFavorite(res);
    localStorage.setItem("todo", JSON.stringify(res));
  };
  function addToFavorite(data) {
    let res = JSON.parse(localStorage.getItem("todo")) || [];
    res.push(data);
    localStorage.setItem("todo", JSON.stringify(res));
    setFavorite(res);
  }

  async function getMovie(key) {
    const res = await axios(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${key}&language=en-US`
    );
    setMovieDetail(res.data);
    console.log(res.data);
  }

  useEffect(() => {
    getMovie(API);
  }, [movieId]);

  return (
    <>
      <div id="detail">
        <div className="container">
          <div className="detail">
            <img
              src={`https://image.tmdb.org/t/p/w500${movieDetail.poster_path}`}
              alt={movieDetail.title}
              width={420}
            />
            <div className="detail--content">
              <h1>
                {movieDetail.title}{" "}
                <span>({movieDetail.release_date?.slice(0, 4)})</span>
              </h1>
              <div className="detail--content__genres">
                <h3>{movieDetail.release_date}</h3>
                <h3>.</h3>
                <div className="detail--content__genres--item">
                  {movieDetail.genres?.map((el) => (
                    <h3 key={el.id}>{el.name}</h3>
                  ))}
                </div>
              </div>

              <div
                className="detail--content__rating"
                style={{ marginTop: "20px" }}
              >
                <h1
                  style={{
                    fontSize: "20px",
                  }}
                >
                  {Math.round(movieDetail.vote_average * 10)}{" "}
                </h1>
                <h2>{movieDetail.status}</h2>
              </div>
              <div className="icons">
                <a href="#">
                  <TfiMenuAlt />
                </a>
                <a
                  style={{
                    color: heart && "red",
                  }}
                  onClick={() =>
                    heart
                      ? deleateFavorite(movieDetail.id)
                      : addToFavorite(movieDetail)
                  }
                >
                  <SlLike />
                </a>
                <a href="#">
                  <CiBookmark />
                </a>
                <h2>
                  <CiVideoOn />
                </h2>
                <h1>Speel lokprent af</h1>
              </div>
              <div
                className="detail--content__overview"
                style={{ marginTop: "20px" }}
              >
                <h2>Overview</h2>
                <p>{movieDetail.overview}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Actor kinoId={movieId} />
      <Treiler treilerId={movieId} />
    </>
  );
};
export default MovieDetail;
