import React from 'react'
import Home from './Pages/Home'
import { Routes, Route } from 'react-router'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Collections from './Pages/Collections'
import Shop from './Pages/Shop'

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Collections" element={<Collections />} />
        <Route path="/Shop" element={<Shop />} />
      </Routes>

    </>
  )
}

export default App