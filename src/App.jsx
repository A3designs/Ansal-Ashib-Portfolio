import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skill from './components/Skill'
import Projects from './components/Projects'
import Education from './components/Education'
import ContactFooter from './components/ContactFooter'


function App() {
  return (
    <>
      <Header/>
      <Hero/>
      <About/>
      <Skill/>
      <Projects/>
      <Education/>
      <ContactFooter/>
      <Routes>
        <Route/>
      </Routes>
    </>
  )
}

export default App
