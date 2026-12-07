import React from 'react'
import Home from './Pages/Home'
import './App.css'

function App() {
  return (
    <div>
      <Navbar />

      <Home/>
      
      <Footer />
    </div>
  )
}

export default App

//A lightweight JavaScript copy of the real dom, stored in memory, Faster to upadte than real dom.
//react never update real dom directly first