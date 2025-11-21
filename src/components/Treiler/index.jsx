import axios from "axios";
import React, { useEffect, useState } from "react";
import { API } from "../../api_key";

const Treiler = ({ treilerId }) => {
  const [video, setVideo] = useState([]);
  const [count, setCount] = useState(4);

  async function treilerVideo(key) {
    const res = await axios(
      `https://api.themoviedb.org/3/movie/${treilerId}/videos?api_key=${key}&language=en-US`
    );
    setVideo(res.data.results);
  }

  useEffect(() => {
    treilerVideo(API);
  }, []);

  return (
    <div id="treiler">
      <div className="container">
        <div className="treiler">
          {video.slice(0, count).map((el) => (
            <iframe
              key={el.id}
              src={`https://www.youtube.com/embed/${el.key}`}
              frameBorder="0"
              allowFullScreen
              title={el.name}
            />
          ))}
        </div>
        {count < video.length ? (
          <button onClick={() => setCount(count + 4)}>Еще</button>
        ) : (
          video.length > 4 && (
            <button onClick={() => setCount(4)}>Скрыть</button>
          )
        )}
      </div>
    </div>
  );
};

export default Treiler;
