import React, { useEffect, useState } from 'react';
import './TitleCards.css';
import { Link } from 'react-router-dom';

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1Mjc2YjIzMzJiNWRhOTczMjU2YTAzODI4NmYxNjczYiIsIm5iZiI6MTc1NDg1MjEwNC4yOTYsInN1YiI6IjY4OThlYjA4YjZlZGVmMTEzMDhkYTk3YyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.u5ZO6ak__YSn89eiPUNFw4kRoM9_rmsjpAM_bYkp1ZI'
  }
};

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`,
      options
    )
      .then(res => res.json())
      .then(res => {
        if (res.results) {
          setApiData(res.results);
        }
      })
      .catch(err => console.error(err));
  }, [category]);

  return (
    <div className="titlecards">
      <h2>{title ? title : 'Popular on Netflix'}</h2>
      <div className="card-list">
        {apiData.map((card, index) => (
          <Link to={`/player/${card.id}`}className="card" key={index}>
            <img
              src={'https://image.tmdb.org/t/p/w500' + card.backdrop_path}
              alt={card.original_title}
            />
            <p>{card.original_title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TitleCards;
