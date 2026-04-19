import React from 'react'
import './Movies.css'
import Navbar from '../../components/Navbar/Navbar'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const Movies = () => {
  return (
    <div className="movies">
      <Navbar />
      <div className="movies-hero">
        <h1>Movies</h1>
        <p>Explore popular and trending films.</p>
      </div>
      <div className="more-cards">
        <TitleCards title={'Popular Movies'} category={'popular'} />
        <TitleCards title={'Top Rated'} category={'top_rated'} />
        <TitleCards title={'Now Playing'} category={'now_playing'} />
        <TitleCards title={'Upcoming'} category={'upcoming'} />
      </div>
      <Footer />
    </div>
  )
}

export default Movies
