import React from 'react'
import Login from './pages/Login'
import { Routes, Route} from 'react-router-dom'
import Register from './pages/Register'
import Home from './pages/Home'
import AiPlant from './pages/components/Aiplant'
import Auction from './pages/components/Auction'
const App = () => {
  return (
    <>
    <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Register' element={<Register />} />
        <Route path='/home' element={<Home />} />
        <Route path='/aiplant' element={<AiPlant />} />
        <Route path='/auction' element={<Auction />}/>
        <Route path="*" element={<h2 style={{ padding: 16 }}>404 - Not Found</h2>} />
    </Routes>
    </>
  )
}

export default App