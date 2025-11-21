import React, { useContext, useEffect } from 'react';
import { MovieContext } from '../../context';
import { MdDeleteOutline } from 'react-icons/md';

const Favorite = () => {
  const { favorite, setFavorite } = useContext(MovieContext);

  const getFavoritesFromLocalStorage = () => {
    const res = JSON.parse(localStorage.getItem("todo")) || [];
    setFavorite(res);
    console.log(res);
    
  };
  const deleateFavorite = (index) => {
let res = favorite.filter((el,idx)=> idx!== index)
setFavorite(res)
localStorage.setItem('todo',JSON.stringify(res))
  }
  useEffect(() => {
    getFavoritesFromLocalStorage();
  }, []);
  return (
    <div id='favorite'>
      <div className="container">
        <div className="favorite">
          {favorite.map((el,idx) => (
            <div className="favorite--block">
            <img
            src={`https://media.themoviedb.org/t/p/w600_and_h900_bestv2/${el.poster_path}`}
            alt='img'
width={220}
            />
            <h1>{el.title}</h1>
            <h2>{Math.floor(el.runtime / 60)}h {el.runtime % 60}min</h2>
            <h3 className='deleat' onClick={() => deleateFavorite(idx)}><MdDeleteOutline /></h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorite;
