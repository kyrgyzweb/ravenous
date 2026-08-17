import React from 'react';
import Business from './components/Business/Business';
import BusinessList from './components/BusinessList/BusinessList';
import SearchBar from './components/SearchBar/SearchBar';

function App() {
  return (
    <>
      <SearchBar />
      <BusinessList />
    </>
  )
  
}

export default App;