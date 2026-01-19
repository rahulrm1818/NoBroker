import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Footer from './Components/Footer/Footer'

import PropertyCard from './Components/PropertyCard/PropertyCard'
function App() {

  return (
    <>
    <Navbar />
    <Hero />
    <PropertyCard />
    <Footer />
    </>
  )
}

export default App
