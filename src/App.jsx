import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Carousel from './components/Carousel'
import OurService from './components/OurService'
import Reservation from './components/Reservation'
import Fleet from './components/Fleet'
import ContactUs from './pages/ContactUs'
import AllCars from './pages/AllCars'   // ✅ import AllCars
import Footer from './components/Footer'
import AboutUs from './pages/AboutUs'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Carousel />
            <OurService />
            <Reservation />
            <Fleet />
            <ContactUs />
          </>
        }
        />

        <Route path="/cars" element={<AllCars />} />
        <Route path="/aboutus" element={<AboutUs />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
