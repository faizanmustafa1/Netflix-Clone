import React from 'react'
import './TvShows.css'
import Navbar from '../../components/Navbar/Navbar'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const TvShows = () => {
  return (
    <div className="tv-shows">
      <Navbar />
      <div className="page-hero">
        <h1>TV Shows</h1>
        <p>Binge trending and fan-favorite series.</p>
      </div>
      <div className="more-cards">
        <TitleCards title={'Popular Picks'} category={'popular'} />
        <TitleCards title={'Top Rated'} category={'top_rated'} />
        <TitleCards title={'Currently Airing Style'} category={'now_playing'} />
      </div>
      <Footer />
    </div>
  )
}

export default TvShows
