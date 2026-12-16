import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import './App.css'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import Product from './Pages/Product'


function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Product />} />
      </Routes>



      <Footer />
    </div>
  )
}

export default App

// BrowserRouter --> Routes --> (mutiple)Rout

//A lightweight JavaScript copy of the real dom, stored in memory, Faster to upadte than real dom.
//react never update real dom directly first 