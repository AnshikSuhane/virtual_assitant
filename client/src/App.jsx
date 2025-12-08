/* eslint-disable no-unused-vars */
import React, { useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import SignIn from './pages/SignIn'
import Customize from './pages/Customize'
import {  UsersContext } from './context/UserContext'
import Home from './pages/Home'
import Customize2 from './pages/customize2'
import Signup from './pages/Signup'

function App() {
  const {userData,setUserData}=useContext(UsersContext)
  return (
   <Routes>
     <Route path='/' element={(userData?.assistantImage && userData?.assistantName)? <Home/> :<Navigate to={"/customize"}/>}/>
    <Route path='/signup' element={!userData?<Signup/>:<Navigate to={"/"}/>}/>
     <Route path='/signin' element={!userData?<SignIn/>:<Navigate to={"/"}/>}/>
      <Route path='/customize' element={userData?<Customize/>:<Navigate to={"/signup"}/>}/>
       <Route path='/customize2' element={userData?<Customize2/>:<Navigate to={"/signup"}/>}/>
   </Routes>
  )
}

export default App
