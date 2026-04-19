import React from 'react'
import './MyList.css'
import Navbar from '../../components/Navbar/Navbar'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const MyList = () => {
  return (
    <div className="my-list">
      <Navbar />
      <div className="page-hero">
        <h1>My List</h1>
        <p>Your saved picks, ready to watch.</p>
      </div>
      <div className="more-cards">
        <TitleCards title={'Saved Vibes'} category={'popular'} />
        <TitleCards title={'Keep Watching'} category={'top_rated'} />
      </div>
      <Footer />
    </div>
  )
}

export default MyList
