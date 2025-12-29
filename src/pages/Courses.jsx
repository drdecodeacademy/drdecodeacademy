import React, { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import './Courses.css'

function Courses() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  const [searchParams] = useSearchParams()
  const initialBoard = searchParams.get('board') || 'cbse'
  const [selectedBoard, setSelectedBoard] = useState(initialBoard)

  const boards = [
    { id: 'cbse', name: 'CBSE', desc: 'Central Board of Secondary Education', color: '#5A0090' },
    { id: 'state', name: 'STATE', desc: 'Karnataka SSLC Board', color: '#7B0099' },
    { id: 'icse', name: 'ICSE', desc: 'CISCE Board', color: '#C0007F' }
  ]

  const courses = {
    cbse: [
      { id: 'class-8', name: 'Class 8', level: 'Foundation', subjects: ['Maths', 'Science', 'SST', 'English', 'Hindi'], features: ['Concept building', 'NCERT focused', 'Regular tests'] },
      { id: 'class-9', name: 'Class 9', level: 'Intermediate', subjects: ['Physics', 'Chemistry', 'Biology', 'Maths', 'SST'], features: ['Board prep start', 'Detailed notes', 'Weekly tests'] },
      { id: 'class-10', name: 'Class 10', level: 'Board Prep', subjects: ['Physics', 'Chemistry', 'Biology', 'Maths', 'SST'], features: ['Board focused', 'PYQ practice', 'Mock tests'] }
    ],
    state: [
      { id: 'class-8', name: 'Class 8', level: 'Foundation', subjects: ['Maths', 'Science', 'SST', 'English', 'Kannada'], features: ['State syllabus', 'Kannada medium', 'Regular tests'] },
      { id: 'class-9', name: 'Class 9', level: 'Intermediate', subjects: ['Physics', 'Chemistry', 'Biology', 'Maths', 'SST'], features: ['SSLC prep start', 'Detailed notes', 'Weekly tests'] },
      { id: 'class-10', name: 'Class 10', level: 'SSLC Prep', subjects: ['Physics', 'Chemistry', 'Biology', 'Maths', 'SST'], features: ['SSLC focused', 'PYQ practice', 'Mock tests'] }
    ],
    icse: [
      { id: 'class-8', name: 'Class 8', level: 'Foundation', subjects: ['Maths', 'Physics', 'Chemistry', 'Biology', 'English'], features: ['ICSE pattern', 'In-depth study', 'Regular tests'] },
      { id: 'class-9', name: 'Class 9', level: 'Intermediate', subjects: ['Physics', 'Chemistry', 'Biology', 'Maths', 'History'], features: ['Board prep start', 'Detailed notes', 'Weekly tests'] },
      { id: 'class-10', name: 'Class 10', level: 'Board Prep', subjects: ['Physics', 'Chemistry', 'Biology', 'Maths', 'History'], features: ['ICSE focused', 'PYQ practice', 'Mock tests'] }
    ]
  }

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="page-tag">Our Programs</span>
          <h1>Choose Your <span className="highlight">Board</span></h1>
          <p>Comprehensive coaching for CBSE, Karnataka State Board & ICSE</p>
        </div>
      </section>

      <section className="section courses-section">
        {/* Board Selector */}
        <div className="board-selector-large">
          {boards.map(b => (
            <button
              key={b.id}
              className={`board-btn ${selectedBoard === b.id ? 'active' : ''}`}
              onClick={() => setSelectedBoard(b.id)}
              style={{'--board-color': b.color}}
            >
              <span className="board-icon">📚</span>
              <h3>{b.name}</h3>
              <p>{b.desc}</p>
            </button>
          ))}
        </div>

        {/* Courses Grid */}
        <div className="courses-grid">
          {courses[selectedBoard].map((course) => (
            <div className="course-card white-card" key={course.id}>
              <div className="course-level">{course.level}</div>
              <h2>{course.name}</h2>
              <p className="board-label">{boards.find(b => b.id === selectedBoard)?.name} Board</p>
              
              <div className="course-subjects">
                <h4>Subjects Covered</h4>
                <div className="subject-tags">
                  {course.subjects.map((s, i) => <span key={i}>{s}</span>)}
                </div>
              </div>
              
              <div className="course-features">
                <h4>Features</h4>
                <ul>
                  {course.features.map((f, i) => <li key={i}>✓ {f}</li>)}
                </ul>
              </div>
              
              <Link to="/contact" className="btn btn-primary course-btn">Enroll Now →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Not Sure Which Course?</h2>
          <p>Book a free counseling session with our team</p>
          <a href="https://wa.me/917349381455?text=Hi! I need help choosing the right course." target="_blank" rel="noopener noreferrer" className="btn btn-white">Get Free Counseling</a>
        </div>
      </section>
    </div>
  )
}

export default Courses
