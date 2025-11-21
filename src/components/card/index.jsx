import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { Link } from "react-router-dom";

const Card = ({ el }) => {
  const getColor = (percentage) => {
    if (percentage >= 70) return "#21d07a";
    if (percentage >= 40) return "#d2d531";
    return "#db2360";
  };

  return (
    <div className="block">
      <Link to={`/movieDetalist/${el.id}`}>
        <img
          src={`https://media.themoviedb.org/t/p/w440_and_h660_face${el.poster_path}`}
          alt={el.title}
          width={120}
        />
      </Link>
      <h1>Name: {el.title}</h1>
      <h2>{el.release_date}</h2>
      <div className="BTN1" style={{ width: 50, height: 50 }}>
        <CircularProgressbar
          value={Math.round(el.vote_average * 10)}
          text={`${Math.round(el.vote_average * 10)}%`}
          styles={buildStyles({
            textColor: "white",
            pathColor: getColor(Math.round(el.vote_average * 10)),
            trailColor: "#204529",
            textSize: "30px",
          })}
        />
      </div>
    </div>
  );
};

export default Card;
