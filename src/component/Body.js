import React from 'react'
import Nav from './Nav'
import Main from './Main'
import Project from './Project'
import MinorProject from './MinorProject'
import Skills from './Skills'
import Ranking from './Ranking'

import About from './About'
import Experiences from './Expirences'
import Education from './Education'
import Contact from './Contact'

const Body = () => {
  return (
    <div>
       
        <Main />
        <About />
        <Skills />
        {/* <Expirences /> */}
        <Experiences />
        <Education />
        <Project />
        <MinorProject />
        
        <Ranking />
        <Contact />
        
        
        
    </div>
  )
}

export default Body