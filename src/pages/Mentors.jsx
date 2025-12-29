import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Mentors.css'

function Mentors() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const mentors = [
    { name: 'Dr. Priya Sharma', role: 'Physics & Maths', exp: '10+ Years', init: 'PS' },
    { name: 'Prof. Rajesh Kumar', role: 'Chemistry', exp: '8+ Years', init: 'RK' },
    { name: 'Mrs. Lakshmi Nair', role: 'Biology', exp: '12+ Years', init: 'LN' },
    { name: 'Mr. Arun Patel', role: 'Mathematics', exp: '9+ Years', init: 'AP' },
    { name: 'Mrs. Sneha Reddy', role: 'Social Science', exp: '7+ Years', init: 'SR' },
    { name: 'Mr. Vikram Singh', role: 'Science', exp: '6+ Years', init: 'VS' }
  ]

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="page-tag">Our Team</span>
          <h1>Meet Our <span className="highlight">Expert Mentors</span></h1>
          <p>A team of passionate educators dedicated to your academic success.</p>
        </div>
      </section>

      <section className="section mentors-section">
        <div className="mentors-grid">
          {mentors.map((m, i) => (
            <div className="mentor-card white-card" key={i}>
              <div className="mentor-avatar">{m.init}</div>
              <span className="mentor-exp">{m.exp}</span>
              <h3>{m.name}</h3>
              <p className="mentor-role">{m.role}</p>
              <Link to="/contact" className="mentor-btn">Book Session</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Learn From Expert Mentors</h2>
          <p>Experience the difference that specialized, passionate teaching makes.</p>
          <Link to="/contact" className="btn btn-white">Get Started</Link>
        </div>
      </section>
    </div>
  )
}

export default Mentors
