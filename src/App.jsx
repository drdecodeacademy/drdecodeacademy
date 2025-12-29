import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

import Home from './pages/Home'
import About from './pages/About'
import Director from './pages/Director'
import Mentors from './pages/Mentors'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'
import Notes from './pages/Notes'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/director" element={<Director />} />
        <Route path="/mentors" element={<Mentors />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:courseId" element={<CourseDetail />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App
