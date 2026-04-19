import React from 'react'
import './NewPopular.css'
import Navbar from '../../components/Navbar/Navbar'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const NewPopular = () => {
  return (
    <div className="new-popular">
      <Navbar />
      <div className="page-hero">
        <h1>New & Popular</h1>
        <p>Fresh arrivals and titles everyone is watching.</p>
      </div>
      <div className="more-cards">
        <TitleCards title={'Upcoming'} category={'upcoming'} />
        <TitleCards title={'Now Playing'} category={'now_playing'} />
        <TitleCards title={'Popular Right Now'} category={'popular'} />
      </div>
      <Footer />
    </div>
  )
}

export default NewPopular
