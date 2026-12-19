import React from 'react'
import Home from './Pages/Home'
import { Routes, Route } from 'react-router'
import About from './Pages/About'
import Contact from './Pages/Contact'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>

    </>
  )
}

export default App