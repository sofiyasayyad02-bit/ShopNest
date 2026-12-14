import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import './App.css'
import Home from './Pages/Home'

function App() {
  return (
    <div>
      <Navbar />

      <Home />
      
      <Footer />
    </div>
  )
}

export default App

//A lightweight JavaScript copy of the real dom, stored in memory, Faster to upadte than real dom.
//react never update real dom directly first 