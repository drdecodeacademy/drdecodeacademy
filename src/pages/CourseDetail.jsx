import React, { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './CourseDetail.css'

function CourseDetail() {
  const { courseId } = useParams()
  useEffect(() => { window.scrollTo(0, 0) }, [courseId])

  const data = {
    'class-8': { title: 'Class 8', level: 'Foundation', color: '#4A007A', subjects: ['Mathematics', 'Science', 'Social Science', 'English'] },
    'class-9': { title: 'Class 9', level: 'Intermediate', color: '#7B0099', subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics'] },
    'class-10': { title: 'Class 10', level: 'Board Prep', color: '#E000A7', subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'Social Science'] }
  }

  const course = data[courseId]
  if (!course) return <div className="page-wrapper"><section className="page-hero"><h1>Course Not Found</h1><Link to="/courses" className="btn btn-primary">View All Courses</Link></section></div>

  return (
    <div className="page-wrapper">
      <section className="course-hero" style={{'--course-color': course.color}}>
        <div className="course-hero-content">
          <Link to="/courses" className="back-link">← All Courses</Link>
          <span className="course-badge">{course.level}</span>
          <h1>{course.title}</h1>
          <p>Comprehensive program designed for academic excellence.</p>
          <div className="course-hero-buttons">
            <Link to="/contact" className="btn btn-white">Enroll Now</Link>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Chat on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="section course-content">
        <div className="course-grid">
          <div className="course-info">
            <h2>Program Overview</h2>
            <p>A structured curriculum aligned with board requirements, focusing on conceptual clarity and exam preparation.</p>
            <h3>Subjects Covered</h3>
            <div className="subjects-list">
              {course.subjects.map((s, i) => <span key={i} className="subject-tag">{s}</span>)}
            </div>
          </div>
          <div className="course-features glass-card">
            <h3>Program Features</h3>
            <ul>
              <li>✓ 100% Syllabus Coverage</li>
              <li>✓ Regular Assessments</li>
              <li>✓ Doubt Clearing Sessions</li>
              <li>✓ Study Materials Provided</li>
              <li>✓ Parent Progress Updates</li>
              <li>✓ Mock Examinations</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start {course.title}?</h2>
          <p>Join our {course.level} program and build your path to success.</p>
          <Link to="/contact" className="btn btn-white">Enroll Now</Link>
        </div>
      </section>
    </div>
  )
}

export default CourseDetail
