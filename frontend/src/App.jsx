import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/auth/User/Register'
import Login from './pages/auth/User/Login'
import FoodPartnerRegister from './pages/auth/FoodPartner/Register'
import FoodPartnerLogin from './pages/auth/FoodPartner/Login'
import CreateFood from './pages/food-partner/create_food'
import Profile from './pages/food-partner/Profile'
import BottomNav from './components/BottomNav';
import Saved from './pages/Saved';
function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/user/register' element={<Register/>}/>
        <Route path='/user/login' element={<Login/>}/>
        <Route path='/food-partner/register' element={<FoodPartnerRegister/>}/>
        <Route path='/food-partner/login' element={<FoodPartnerLogin/>}/>
        <Route path='/create-food' element={<create_food/>}/>
        <Route path="/" element={<><Home /><BottomNav /></>} />
        <Route path="/saved" element={<><Saved /><BottomNav /></>} />
        <Route path="/create-food" element={<CreateFood />} />
        <Route path="/food-partner/:id" element={<Profile />} />
      </Routes>
     
    </>
  )
}

export default App
