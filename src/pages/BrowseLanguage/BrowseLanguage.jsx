import React from 'react'
import './BrowseLanguage.css'
import Navbar from '../../components/Navbar/Navbar'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const BrowseLanguage = () => {
  return (
    <div className="browse-language">
      <Navbar />
      <div className="page-hero">
        <h1>Browse by Language</h1>
        <p>Find titles by language and region style.</p>
      </div>
      <div className="more-cards">
        <TitleCards title={'International Hits'} category={'popular'} />
        <TitleCards title={'Critically Loved'} category={'top_rated'} />
      </div>
      <Footer />
    </div>
  )
}

export default BrowseLanguage
