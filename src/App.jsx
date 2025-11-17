import { useReducer, useRef, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'

function App() {
  const aboutRef = useRef(null);
  const skillRef = useRef(null);
  const contactref = useRef(null);
  const projectref = useRef(null);
  const educationref = useRef(null);

  const scrolltoSection=(section)=>{
    if(section==="about"){
      aboutRef.current.scrollIntoView({ behavior: "smooth" });
    }
    else if(section === "skill"){
      skillRef.current.scrollIntoView({ behavior: "smooth" });
    }
    else if(section === "contact"){
      contactref.current.scrollIntoView({ behavior: "smooth" });
    }
    else if(section === "project"){
      projectref.current.scrollIntoView({ behavior: "smooth" });
    }
    else if(section === "edu"){
      educationref.current.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      <div className='bg-[#050414] text-white' >
        <Navbar scrolltoSection={scrolltoSection} />
        <Home ref={aboutRef} />
        <Skills ref={skillRef} />
        <Projects ref={projectref} />
        <Education ref={educationref} />
        <Contact ref={contactref} />
      </div>
    </>
  )
}

export default App
