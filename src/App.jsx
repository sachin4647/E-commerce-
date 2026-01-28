import { useState } from 'react'
import './App.css'
import Nav from './components/Nav.jsx'
import Card from './components/Card.jsx'
import Cards from './components/Cards.jsx'
import Home from './components/Home.jsx'
import Category from './components/Category.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './components/Login.jsx'
import Sign from './components/Signup.jsx'
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login />} />
          <Route path="/login/sign" element={<Sign />} />
          <Route path="/card" element={<Card />} />
          <Route path="/category/cards" element={<Cards/>}/>
          <Route path="/category" element={<Category />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
