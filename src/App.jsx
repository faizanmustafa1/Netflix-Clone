import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home/Home';
import Login from './pages/Login/Login';
import Player from './pages/Player/Player';
import Movies from './pages/Movies/Movies';
import TvShows from './pages/TvShows/TvShows';
import NewPopular from './pages/NewPopular/NewPopular';
import MyList from './pages/MyList/MyList';
import BrowseLanguage from './pages/BrowseLanguage/BrowseLanguage';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/Movies" element={<Navigate to="/movies" replace />} />
      <Route path="/tv-shows" element={<TvShows />} />
      <Route path="/TvShows" element={<Navigate to="/tv-shows" replace />} />
      <Route path="/new-popular" element={<NewPopular />} />
      <Route path="/NewPopular" element={<Navigate to="/new-popular" replace />} />
      <Route path="/my-list" element={<MyList />} />
      <Route path="/MyList" element={<Navigate to="/my-list" replace />} />
      <Route path="/browse-language" element={<BrowseLanguage />} />
      <Route path="/BrowseByLanguage" element={<Navigate to="/browse-language" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path='/player/:id' element={<Player/>}/>
    </Routes>
  );
};

export default App;
