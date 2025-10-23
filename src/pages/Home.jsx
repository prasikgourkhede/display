import React from 'react'
import './Home.css'
import Navbar from './components/Navbar'
import Merchants from './components/Merchats'
const Home = () => {
  return (
    <div className="home-section">
      <Navbar />
      <Merchants />
    </div>
  )
}

export default Home