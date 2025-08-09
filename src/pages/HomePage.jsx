import React from 'react'
import AboutPage from './AboutPage'
import Home from '../components/Home'
import About from '../components/About'
import Contact from '../components/Contact'
import Gallary from '../components/Gallary'
import HomeSlide from '../components/HomeSlide'

function HomePage() {
  return (
    <>
     <Home />
     {/* <HomeSlide /> */}
     <About />
     <Gallary />
     <Contact />
     
    </>
  )
}

export default HomePage