import React from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()

  return (
    <div className='navbar'>
    <div className="navbar-left">
      <Link to="/">
        <img src={logo} alt="Netflix" />
      </Link>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/tv-shows">Tv Shows</Link></li>
        <li><Link to="/movies">Movies</Link></li>
        <li><Link to="/new-popular">New & Popular</Link></li>
        <li><Link to="/my-list">My List</Link></li>
        <li><Link to="/browse-language">Browse by Language</Link></li>
      </ul>
    </div>
    <div className="navbar-right">
      <img src={search_icon} alt="" className='icons' />
      <p>Children</p>
      <img src={bell_icon} alt="" className='icons' />
      <div className="navbar-profile">
        <img src={profile_img} alt="" className='profile'/>
        <img src={caret_icon} alt="" />
        <div className="dropdown">
          <p onClick={() => navigate('/login')}>Sign Out of Netflix</p>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Navbar
