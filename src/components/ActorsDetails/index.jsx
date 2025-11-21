import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { API } from "../../api_key";
import { FaFacebook, FaTwitter } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoTiktok } from "react-icons/io5";

const ActorsDetails = () => {
  const { actorId } = useParams();
  const [actor, setActor] = useState({});
  const [movies, setMovies] = useState([]);
  const [showFullBio, setShowFullBio] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const [actorRes, moviesRes] = await Promise.all([
        axios(`https://api.themoviedb.org/3/person/${actorId}?api_key=${API}&language=en-US`),
        axios(`https://api.themoviedb.org/3/person/${actorId}/movie_credits?api_key=${API}&language=en-US`)
      ]);
      setActor(actorRes.data);
      setMovies(moviesRes.data.cast);
    }
    fetchData();
  }, []);
  const biography = actor.biography || "";
  return (
    <div id="actors">
      <div className="container">
        <div className="actor">
          <img
            src={`https://image.tmdb.org/t/p/w300${actor.profile_path}`}
            alt="img"
            width={300}
          />
          <div className="actor--content">
            <h1>{actor.name}</h1>
            <h2>Biography</h2>
            <p>
              {showFullBio ? biography : biography.slice(0, 400)}
              {biography.length > 400 && (
                <button onClick={() => setShowFullBio(!showFullBio)}>
                  {showFullBio ? "закрыть" : "еще"}
                </button>
              )}
            </p>

            <div className="actor-movie">
              <h2>Movies</h2>
              <div className="movie-list">
                {movies.map((movie) => (
                  <div key={movie.id} className="movie-card">
                    {movie.poster_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                        alt={movie.title}
                      />
                    ) : (
                      <div>No Image</div>
                    )}
                    <p>{movie.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="actor--detail">
          <div className="actor--detail__icon">
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><IoLogoInstagram /></a>
            <a href="#"><IoLogoTiktok /></a>
          </div>
          <div className="actor--detail__name">
            <h1>
            Persoonlike inligting</h1>
          <h2>Stage Name</h2>
          <h2>{actor.name}</h2>
          </div><div className="actor--detail__name">
            <h1>
            Persoonlike inligting</h1>
          <h2>Stage Name</h2>
          <h2>{actor.name}</h2>
          </div><div className="actor--detail__name">
            <h1>
            Persoonlike inligting</h1>
          <h2>Stage Name</h2>
          <h2>{actor.name}</h2>
          </div>
          </div>
      </div>
    </div>
  );
};

export default ActorsDetails;
