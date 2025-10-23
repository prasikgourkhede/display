import React from 'react'
import Login from '../pages/Login'
import { Routes, Route} from 'react-router-dom'
import Register from '../pages/Register'
const AppRoutes = () => {
  return (
    <>
    <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Register' element={<Register />} />
    </Routes>
    </>
  )
}

export default AppRoutes