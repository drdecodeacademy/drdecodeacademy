import React, { useState, useEffect } from 'react'
import './Notes.css'

function Notes() {
  useEffect(() => { window.scrollTo(0, 0) }, [])
  
  const [selectedBoard, setSelectedBoard] = useState('cbse')
  const [selectedClass, setSelectedClass] = useState('10')
  const [selectedSubject, setSelectedSubject] = useState('physics')

  const boards = [
    { id: 'cbse', name: 'CBSE', desc: 'Central Board' },
    { id: 'state', name: 'STATE', desc: 'Karnataka SSLC' },
    { id: 'icse', name: 'ICSE', desc: 'CISCE Board' }
  ]

  const classes = ['8', '9', '10']

  const subjects = {
    cbse: [
      { id: 'physics', name: 'Physics', icon: '⚡' },
      { id: 'chemistry', name: 'Chemistry', icon: '🧪' },
      { id: 'biology', name: 'Biology', icon: '🧬' },
      { id: 'mathematics', name: 'Mathematics', icon: '📐' },
      { id: 'english', name: 'English', icon: '📖' },
      { id: 'hindi', name: 'Hindi', icon: '📝' },
      { id: 'socialscience', name: 'Social Science', icon: '🌍' },
      { id: 'sanskrit', name: 'Sanskrit', icon: '📜' }
    ],
    state: [
      { id: 'physics', name: 'Physics', icon: '⚡' },
      { id: 'chemistry', name: 'Chemistry', icon: '🧪' },
      { id: 'biology', name: 'Biology', icon: '🧬' },
      { id: 'mathematics', name: 'Mathematics', icon: '📐' },
      { id: 'english', name: 'English', icon: '📖' },
      { id: 'kannada', name: 'Kannada', icon: '📝' },
      { id: 'socialscience', name: 'Social Science', icon: '🌍' },
      { id: 'hindi', name: 'Hindi', icon: '📜' }
    ],
    icse: [
      { id: 'physics', name: 'Physics', icon: '⚡' },
      { id: 'chemistry', name: 'Chemistry', icon: '🧪' },
      { id: 'biology', name: 'Biology', icon: '🧬' },
      { id: 'mathematics', name: 'Mathematics', icon: '📐' },
      { id: 'english', name: 'English', icon: '📖' },
      { id: 'hindi', name: 'Hindi', icon: '📝' },
      { id: 'history', name: 'History & Civics', icon: '🏛️' },
      { id: 'geography', name: 'Geography', icon: '🗺️' }
    ]
  }

  // CBSE 2025-26 Syllabus
  const syllabusData = {
    cbse: {
      '10': {
        physics: [
          { ch: 1, name: 'Light – Reflection and Refraction' },
          { ch: 2, name: 'Human Eye and Colourful World' },
          { ch: 3, name: 'Electricity' },
          { ch: 4, name: 'Magnetic Effects of Electric Current' },
          { ch: 5, name: 'Sources of Energy' }
        ],
        chemistry: [
          { ch: 1, name: 'Chemical Reactions and Equations' },
          { ch: 2, name: 'Acids, Bases and Salts' },
          { ch: 3, name: 'Metals and Non-metals' },
          { ch: 4, name: 'Carbon and Its Compounds' },
          { ch: 5, name: 'Periodic Classification of Elements' }
        ],
        biology: [
          { ch: 1, name: 'Life Processes' },
          { ch: 2, name: 'Control and Coordination' },
          { ch: 3, name: 'How Do Organisms Reproduce?' },
          { ch: 4, name: 'Heredity and Evolution' },
          { ch: 5, name: 'Our Environment' },
          { ch: 6, name: 'Management of Natural Resources' }
        ],
        mathematics: [
          { ch: 1, name: 'Real Numbers' },
          { ch: 2, name: 'Polynomials' },
          { ch: 3, name: 'Pair of Linear Equations in Two Variables' },
          { ch: 4, name: 'Quadratic Equations' },
          { ch: 5, name: 'Arithmetic Progressions' },
          { ch: 6, name: 'Triangles' },
          { ch: 7, name: 'Coordinate Geometry' },
          { ch: 8, name: 'Introduction to Trigonometry' },
          { ch: 9, name: 'Some Applications of Trigonometry' },
          { ch: 10, name: 'Circles' },
          { ch: 11, name: 'Areas Related to Circles' },
          { ch: 12, name: 'Surface Areas and Volumes' },
          { ch: 13, name: 'Statistics' },
          { ch: 14, name: 'Probability' }
        ],
        english: [
          { ch: 1, name: 'A Letter to God (First Flight)' },
          { ch: 2, name: 'Nelson Mandela: Long Walk to Freedom' },
          { ch: 3, name: 'Two Stories about Flying' },
          { ch: 4, name: 'From the Diary of Anne Frank' },
          { ch: 5, name: 'The Hundred Dresses – I & II' },
          { ch: 6, name: 'A Triumph of Surgery (Footprints)' },
          { ch: 7, name: 'The Thief\'s Story' },
          { ch: 8, name: 'The Midnight Visitor' }
        ],
        hindi: [
          { ch: 1, name: 'बड़े भाई साहब' },
          { ch: 2, name: 'डायरी का एक पन्ना' },
          { ch: 3, name: 'तताँरा-वामीरो कथा' },
          { ch: 4, name: 'तीसरी कसम के शिल्पकार शैलेंद्र' },
          { ch: 5, name: 'गिरगिट' },
          { ch: 6, name: 'साखी (कबीर)' },
          { ch: 7, name: 'पद (मीरा)' },
          { ch: 8, name: 'दोहे (बिहारी)' }
        ],
        socialscience: [
          { ch: 1, name: 'Rise of Nationalism in Europe (History)' },
          { ch: 2, name: 'Nationalism in India (History)' },
          { ch: 3, name: 'The Making of a Global World (History)' },
          { ch: 4, name: 'Print Culture and Modern World (History)' },
          { ch: 5, name: 'Resources and Development (Geography)' },
          { ch: 6, name: 'Forest and Wildlife Resources (Geography)' },
          { ch: 7, name: 'Water Resources (Geography)' },
          { ch: 8, name: 'Agriculture (Geography)' },
          { ch: 9, name: 'Power Sharing (Civics)' },
          { ch: 10, name: 'Federalism (Civics)' },
          { ch: 11, name: 'Democracy and Diversity (Civics)' },
          { ch: 12, name: 'Development (Economics)' },
          { ch: 13, name: 'Sectors of Indian Economy (Economics)' }
        ],
        sanskrit: [
          { ch: 1, name: 'शुचिपर्यावरणम्' },
          { ch: 2, name: 'बुद्धिर्बलवती सदा' },
          { ch: 3, name: 'व्यायामः सर्वदा पथ्यः' },
          { ch: 4, name: 'शिशुलालनम्' },
          { ch: 5, name: 'जननी तुल्यवत्सला' }
        ]
      },
      '9': {
        physics: [
          { ch: 1, name: 'Motion' },
          { ch: 2, name: 'Force and Laws of Motion' },
          { ch: 3, name: 'Gravitation' },
          { ch: 4, name: 'Work and Energy' },
          { ch: 5, name: 'Sound' }
        ],
        chemistry: [
          { ch: 1, name: 'Matter in Our Surroundings' },
          { ch: 2, name: 'Is Matter Around Us Pure?' },
          { ch: 3, name: 'Atoms and Molecules' },
          { ch: 4, name: 'Structure of the Atom' }
        ],
        biology: [
          { ch: 1, name: 'The Fundamental Unit of Life' },
          { ch: 2, name: 'Tissues' },
          { ch: 3, name: 'Diversity in Living Organisms' },
          { ch: 4, name: 'Why Do We Fall Ill?' },
          { ch: 5, name: 'Natural Resources' }
        ],
        mathematics: [
          { ch: 1, name: 'Number Systems' },
          { ch: 2, name: 'Polynomials' },
          { ch: 3, name: 'Coordinate Geometry' },
          { ch: 4, name: 'Linear Equations in Two Variables' },
          { ch: 5, name: 'Introduction to Euclid\'s Geometry' },
          { ch: 6, name: 'Lines and Angles' },
          { ch: 7, name: 'Triangles' },
          { ch: 8, name: 'Quadrilaterals' },
          { ch: 9, name: 'Circles' },
          { ch: 10, name: 'Heron\'s Formula' },
          { ch: 11, name: 'Surface Areas and Volumes' },
          { ch: 12, name: 'Statistics' }
        ],
        english: [
          { ch: 1, name: 'The Fun They Had (Beehive)' },
          { ch: 2, name: 'The Sound of Music' },
          { ch: 3, name: 'The Little Girl' },
          { ch: 4, name: 'A Truly Beautiful Mind' },
          { ch: 5, name: 'The Snake and the Mirror' },
          { ch: 6, name: 'My Childhood' }
        ],
        hindi: [
          { ch: 1, name: 'दो बैलों की कथा' },
          { ch: 2, name: 'ल्हासा की ओर' },
          { ch: 3, name: 'उपभोक्तावाद की संस्कृति' },
          { ch: 4, name: 'साँवले सपनों की याद' },
          { ch: 5, name: 'नाना साहब की पुत्री' }
        ],
        socialscience: [
          { ch: 1, name: 'The French Revolution (History)' },
          { ch: 2, name: 'Socialism in Europe (History)' },
          { ch: 3, name: 'Nazism and Rise of Hitler (History)' },
          { ch: 4, name: 'India - Size and Location (Geography)' },
          { ch: 5, name: 'Physical Features of India (Geography)' },
          { ch: 6, name: 'Drainage (Geography)' },
          { ch: 7, name: 'Climate (Geography)' },
          { ch: 8, name: 'What is Democracy? (Civics)' },
          { ch: 9, name: 'Constitutional Design (Civics)' },
          { ch: 10, name: 'The Story of Village Palampur (Economics)' },
          { ch: 11, name: 'People as Resource (Economics)' }
        ],
        sanskrit: [
          { ch: 1, name: 'भारतीवसन्तगीतिः' },
          { ch: 2, name: 'स्वर्णकाकः' },
          { ch: 3, name: 'गोदोहनम्' },
          { ch: 4, name: 'कल्पतरूः' }
        ]
      },
      '8': {
        physics: [
          { ch: 1, name: 'Force and Pressure' },
          { ch: 2, name: 'Friction' },
          { ch: 3, name: 'Sound' },
          { ch: 4, name: 'Light' },
          { ch: 5, name: 'Stars and Solar System' }
        ],
        chemistry: [
          { ch: 1, name: 'Synthetic Fibres and Plastics' },
          { ch: 2, name: 'Materials: Metals and Non-Metals' },
          { ch: 3, name: 'Coal and Petroleum' },
          { ch: 4, name: 'Combustion and Flame' },
          { ch: 5, name: 'Chemical Effects of Electric Current' }
        ],
        biology: [
          { ch: 1, name: 'Crop Production and Management' },
          { ch: 2, name: 'Microorganisms: Friend and Foe' },
          { ch: 3, name: 'Conservation of Plants and Animals' },
          { ch: 4, name: 'Cell - Structure and Functions' },
          { ch: 5, name: 'Reproduction in Animals' },
          { ch: 6, name: 'Reaching the Age of Adolescence' }
        ],
        mathematics: [
          { ch: 1, name: 'Rational Numbers' },
          { ch: 2, name: 'Linear Equations in One Variable' },
          { ch: 3, name: 'Understanding Quadrilaterals' },
          { ch: 4, name: 'Data Handling' },
          { ch: 5, name: 'Squares and Square Roots' },
          { ch: 6, name: 'Cubes and Cube Roots' },
          { ch: 7, name: 'Comparing Quantities' },
          { ch: 8, name: 'Algebraic Expressions and Identities' },
          { ch: 9, name: 'Mensuration' },
          { ch: 10, name: 'Exponents and Powers' },
          { ch: 11, name: 'Direct and Inverse Proportions' },
          { ch: 12, name: 'Factorisation' },
          { ch: 13, name: 'Introduction to Graphs' }
        ],
        english: [
          { ch: 1, name: 'The Best Christmas Present' },
          { ch: 2, name: 'The Tsunami' },
          { ch: 3, name: 'Glimpses of the Past' },
          { ch: 4, name: 'Bepin Choudhury\'s Lapse of Memory' },
          { ch: 5, name: 'The Summit Within' },
          { ch: 6, name: 'This is Jody\'s Fawn' }
        ],
        hindi: [
          { ch: 1, name: 'ध्वनि' },
          { ch: 2, name: 'लाख की चूड़ियाँ' },
          { ch: 3, name: 'बस की यात्रा' },
          { ch: 4, name: 'दीवानों की हस्ती' },
          { ch: 5, name: 'चिट्ठियों की अनूठी दुनिया' }
        ],
        socialscience: [
          { ch: 1, name: 'How, When and Where (History)' },
          { ch: 2, name: 'From Trade to Territory (History)' },
          { ch: 3, name: 'Ruling the Countryside (History)' },
          { ch: 4, name: 'Resources (Geography)' },
          { ch: 5, name: 'Land, Soil, Water, Natural Vegetation (Geography)' },
          { ch: 6, name: 'Mineral and Power Resources (Geography)' },
          { ch: 7, name: 'The Indian Constitution (Civics)' },
          { ch: 8, name: 'Understanding Secularism (Civics)' }
        ],
        sanskrit: [
          { ch: 1, name: 'सुभाषितानि' },
          { ch: 2, name: 'बिलस्य वाणी' },
          { ch: 3, name: 'डिजीभारतम्' },
          { ch: 4, name: 'सदैव पुरतो निधेहि चरणम्' }
        ]
      }
    },
    state: {
      '10': {
        physics: [
          { ch: 1, name: 'Light – Reflection and Refraction' },
          { ch: 2, name: 'Human Eye and Colourful World' },
          { ch: 3, name: 'Electricity' },
          { ch: 4, name: 'Magnetic Effects of Electric Current' },
          { ch: 5, name: 'Sources of Energy' }
        ],
        chemistry: [
          { ch: 1, name: 'Chemical Reactions and Equations' },
          { ch: 2, name: 'Acids, Bases and Salts' },
          { ch: 3, name: 'Metals and Non-metals' },
          { ch: 4, name: 'Carbon and Its Compounds' },
          { ch: 5, name: 'Periodic Classification of Elements' }
        ],
        biology: [
          { ch: 1, name: 'Life Processes' },
          { ch: 2, name: 'Control and Coordination' },
          { ch: 3, name: 'How Do Organisms Reproduce?' },
          { ch: 4, name: 'Heredity and Evolution' },
          { ch: 5, name: 'Our Environment' }
        ],
        mathematics: [
          { ch: 1, name: 'Arithmetic Progressions' },
          { ch: 2, name: 'Triangles' },
          { ch: 3, name: 'Pair of Linear Equations' },
          { ch: 4, name: 'Circles' },
          { ch: 5, name: 'Surface Areas and Volumes' },
          { ch: 6, name: 'Quadratic Equations' },
          { ch: 7, name: 'Statistics' },
          { ch: 8, name: 'Real Numbers' },
          { ch: 9, name: 'Polynomials' },
          { ch: 10, name: 'Coordinate Geometry' },
          { ch: 11, name: 'Introduction to Trigonometry' },
          { ch: 12, name: 'Applications of Trigonometry' },
          { ch: 13, name: 'Probability' }
        ],
        english: [
          { ch: 1, name: 'A Hero' },
          { ch: 2, name: 'There\'s a Girl by the Tracks!' },
          { ch: 3, name: 'Gentleman of Rio en Medio' },
          { ch: 4, name: 'Dr. B.R. Ambedkar' },
          { ch: 5, name: 'The Concert' },
          { ch: 6, name: 'Colours of Silence' }
        ],
        kannada: [
          { ch: 1, name: 'ಸಂಕಲ್ಪ ಗೀತೆ' },
          { ch: 2, name: 'ಬೆಳಗು' },
          { ch: 3, name: 'ವೃಕ್ಷ ಸಾಕ್ಷಿ' },
          { ch: 4, name: 'ವ್ಯಾಘ್ರಗೀತೆ' },
          { ch: 5, name: 'ಶಬರಿ' },
          { ch: 6, name: 'ಕನ್ನಡ ಕೈಗಾರಿಕೆ' }
        ],
        socialscience: [
          { ch: 1, name: 'Rise of Nationalism in Europe' },
          { ch: 2, name: 'Nationalism in India' },
          { ch: 3, name: 'World Wars and Peace' },
          { ch: 4, name: 'Resources and Development' },
          { ch: 5, name: 'Water Resources' },
          { ch: 6, name: 'Agriculture' },
          { ch: 7, name: 'Manufacturing Industries' },
          { ch: 8, name: 'Power Sharing' },
          { ch: 9, name: 'Federalism' },
          { ch: 10, name: 'Development' },
          { ch: 11, name: 'Sectors of Indian Economy' }
        ],
        hindi: [
          { ch: 1, name: 'वह चिड़िया जो' },
          { ch: 2, name: 'बचपन' },
          { ch: 3, name: 'नादान दोस्त' },
          { ch: 4, name: 'चाँद से थोड़ी सी गप्पें' },
          { ch: 5, name: 'अक्षरों का महत्व' }
        ]
      },
      '9': {
        physics: [
          { ch: 1, name: 'Motion' },
          { ch: 2, name: 'Force and Laws of Motion' },
          { ch: 3, name: 'Gravitation' },
          { ch: 4, name: 'Work and Energy' },
          { ch: 5, name: 'Sound' }
        ],
        chemistry: [
          { ch: 1, name: 'Matter in Our Surroundings' },
          { ch: 2, name: 'Is Matter Around Us Pure?' },
          { ch: 3, name: 'Atoms and Molecules' },
          { ch: 4, name: 'Structure of the Atom' }
        ],
        biology: [
          { ch: 1, name: 'The Fundamental Unit of Life' },
          { ch: 2, name: 'Tissues' },
          { ch: 3, name: 'Diversity in Living Organisms' },
          { ch: 4, name: 'Why Do We Fall Ill?' },
          { ch: 5, name: 'Natural Resources' }
        ],
        mathematics: [
          { ch: 1, name: 'Number Systems' },
          { ch: 2, name: 'Polynomials' },
          { ch: 3, name: 'Coordinate Geometry' },
          { ch: 4, name: 'Linear Equations' },
          { ch: 5, name: 'Lines and Angles' },
          { ch: 6, name: 'Triangles' },
          { ch: 7, name: 'Quadrilaterals' },
          { ch: 8, name: 'Circles' },
          { ch: 9, name: 'Surface Areas and Volumes' },
          { ch: 10, name: 'Statistics' },
          { ch: 11, name: 'Probability' }
        ],
        english: [
          { ch: 1, name: 'The Fun They Had' },
          { ch: 2, name: 'The Sound of Music' },
          { ch: 3, name: 'The Little Girl' },
          { ch: 4, name: 'A Truly Beautiful Mind' }
        ],
        kannada: [
          { ch: 1, name: 'ಗಾಂಧೀಜಿ ನೆನಪು' },
          { ch: 2, name: 'ಶ್ರೀ ರಾಮಾಯಣ ದರ್ಶನಂ' },
          { ch: 3, name: 'ಬೇಡಿ ತಂದ ಭಾಗ್ಯ' },
          { ch: 4, name: 'ಜಯ ಭಾರತ ಜನನಿಯ ತನುಜಾತೆ' }
        ],
        socialscience: [
          { ch: 1, name: 'The French Revolution' },
          { ch: 2, name: 'Socialism in Europe' },
          { ch: 3, name: 'India - Size and Location' },
          { ch: 4, name: 'Physical Features of India' },
          { ch: 5, name: 'Drainage' },
          { ch: 6, name: 'What is Democracy?' },
          { ch: 7, name: 'Electoral Politics' }
        ],
        hindi: [
          { ch: 1, name: 'दो बैलों की कथा' },
          { ch: 2, name: 'ल्हासा की ओर' },
          { ch: 3, name: 'उपभोक्तावाद की संस्कृति' }
        ]
      },
      '8': {
        physics: [
          { ch: 1, name: 'Force and Pressure' },
          { ch: 2, name: 'Friction' },
          { ch: 3, name: 'Sound' },
          { ch: 4, name: 'Light' }
        ],
        chemistry: [
          { ch: 1, name: 'Synthetic Fibres and Plastics' },
          { ch: 2, name: 'Metals and Non-Metals' },
          { ch: 3, name: 'Coal and Petroleum' },
          { ch: 4, name: 'Combustion and Flame' }
        ],
        biology: [
          { ch: 1, name: 'Crop Production and Management' },
          { ch: 2, name: 'Microorganisms' },
          { ch: 3, name: 'Conservation of Plants and Animals' },
          { ch: 4, name: 'Cell Structure' },
          { ch: 5, name: 'Reproduction in Animals' }
        ],
        mathematics: [
          { ch: 1, name: 'Rational Numbers' },
          { ch: 2, name: 'Linear Equations' },
          { ch: 3, name: 'Understanding Quadrilaterals' },
          { ch: 4, name: 'Practical Geometry' },
          { ch: 5, name: 'Data Handling' },
          { ch: 6, name: 'Squares and Square Roots' },
          { ch: 7, name: 'Cubes and Cube Roots' },
          { ch: 8, name: 'Comparing Quantities' },
          { ch: 9, name: 'Algebraic Expressions' },
          { ch: 10, name: 'Mensuration' }
        ],
        english: [
          { ch: 1, name: 'The Best Christmas Present' },
          { ch: 2, name: 'The Tsunami' },
          { ch: 3, name: 'Glimpses of the Past' },
          { ch: 4, name: 'Bepin Choudhury\'s Lapse of Memory' }
        ],
        kannada: [
          { ch: 1, name: 'ಹಕ್ಕಿ ಹಾರುತಿದೆ ನೋಡಿದಿರಾ' },
          { ch: 2, name: 'ನಮ್ಮ ಮನೆ' },
          { ch: 3, name: 'ಹೆಸರಾಯಿತು ಕರ್ನಾಟಕ' },
          { ch: 4, name: 'ಸಾಹಸ ಪಯಣ' }
        ],
        socialscience: [
          { ch: 1, name: 'How, When and Where' },
          { ch: 2, name: 'From Trade to Territory' },
          { ch: 3, name: 'Resources' },
          { ch: 4, name: 'Land, Soil, Water' },
          { ch: 5, name: 'The Indian Constitution' }
        ],
        hindi: [
          { ch: 1, name: 'ध्वनि' },
          { ch: 2, name: 'लाख की चूड़ियाँ' },
          { ch: 3, name: 'बस की यात्रा' }
        ]
      }
    },
    icse: {
      '10': {
        physics: [
          { ch: 1, name: 'Force, Work, Energy and Power' },
          { ch: 2, name: 'Light' },
          { ch: 3, name: 'Sound' },
          { ch: 4, name: 'Current Electricity' },
          { ch: 5, name: 'Electromagnetism' },
          { ch: 6, name: 'Heat' },
          { ch: 7, name: 'Modern Physics' }
        ],
        chemistry: [
          { ch: 1, name: 'Periodic Table and Periodicity' },
          { ch: 2, name: 'Chemical Bonding' },
          { ch: 3, name: 'Study of Acids, Bases and Salts' },
          { ch: 4, name: 'Analytical Chemistry' },
          { ch: 5, name: 'Mole Concept' },
          { ch: 6, name: 'Electrolysis' },
          { ch: 7, name: 'Metallurgy' },
          { ch: 8, name: 'Study of Compounds' },
          { ch: 9, name: 'Organic Chemistry' }
        ],
        biology: [
          { ch: 1, name: 'Cell Division' },
          { ch: 2, name: 'Genetics' },
          { ch: 3, name: 'Absorption by Roots' },
          { ch: 4, name: 'Transpiration' },
          { ch: 5, name: 'Photosynthesis' },
          { ch: 6, name: 'Chemical Coordination in Plants' },
          { ch: 7, name: 'The Circulatory System' },
          { ch: 8, name: 'The Excretory System' },
          { ch: 9, name: 'The Nervous System' },
          { ch: 10, name: 'The Reproductive System' }
        ],
        mathematics: [
          { ch: 1, name: 'Value Added Tax' },
          { ch: 2, name: 'Banking' },
          { ch: 3, name: 'Shares and Dividends' },
          { ch: 4, name: 'Linear Inequations' },
          { ch: 5, name: 'Quadratic Equations' },
          { ch: 6, name: 'Ratio and Proportion' },
          { ch: 7, name: 'Factorisation' },
          { ch: 8, name: 'Matrices' },
          { ch: 9, name: 'Arithmetic and Geometric Progression' },
          { ch: 10, name: 'Coordinate Geometry' },
          { ch: 11, name: 'Similarity' },
          { ch: 12, name: 'Locus' },
          { ch: 13, name: 'Circles' },
          { ch: 14, name: 'Constructions' },
          { ch: 15, name: 'Mensuration' },
          { ch: 16, name: 'Trigonometry' },
          { ch: 17, name: 'Statistics' },
          { ch: 18, name: 'Probability' }
        ],
        english: [
          { ch: 1, name: 'Merchant of Venice' },
          { ch: 2, name: 'Collection of Short Stories' },
          { ch: 3, name: 'Collection of Poems' },
          { ch: 4, name: 'Grammar and Composition' },
          { ch: 5, name: 'Letter Writing' },
          { ch: 6, name: 'Comprehension' }
        ],
        hindi: [
          { ch: 1, name: 'गद्य संकलन' },
          { ch: 2, name: 'काव्य संकलन' },
          { ch: 3, name: 'नाटक' },
          { ch: 4, name: 'व्याकरण' },
          { ch: 5, name: 'रचना' }
        ],
        history: [
          { ch: 1, name: 'The First War of Independence, 1857' },
          { ch: 2, name: 'Growth of Nationalism' },
          { ch: 3, name: 'First Phase of Indian National Movement' },
          { ch: 4, name: 'Second Phase of Indian National Movement' },
          { ch: 5, name: 'The World Wars' },
          { ch: 6, name: 'Rise of Dictatorships' },
          { ch: 7, name: 'United Nations Organization' }
        ],
        geography: [
          { ch: 1, name: 'Map Work' },
          { ch: 2, name: 'Climate of India' },
          { ch: 3, name: 'Soils of India' },
          { ch: 4, name: 'Natural Vegetation of India' },
          { ch: 5, name: 'Water Resources' },
          { ch: 6, name: 'Mineral Resources' },
          { ch: 7, name: 'Agriculture' },
          { ch: 8, name: 'Manufacturing Industries' },
          { ch: 9, name: 'Transport' }
        ]
      },
      '9': {
        physics: [
          { ch: 1, name: 'Measurements and Experimentation' },
          { ch: 2, name: 'Motion in One Dimension' },
          { ch: 3, name: 'Laws of Motion' },
          { ch: 4, name: 'Fluids' },
          { ch: 5, name: 'Heat and Energy' },
          { ch: 6, name: 'Light' },
          { ch: 7, name: 'Sound' }
        ],
        chemistry: [
          { ch: 1, name: 'The Language of Chemistry' },
          { ch: 2, name: 'Chemical Changes and Reactions' },
          { ch: 3, name: 'Water' },
          { ch: 4, name: 'Atomic Structure' },
          { ch: 5, name: 'The Periodic Table' },
          { ch: 6, name: 'Study of Gas Laws' }
        ],
        biology: [
          { ch: 1, name: 'Introduction to Biology' },
          { ch: 2, name: 'Cell: The Unit of Life' },
          { ch: 3, name: 'Tissues' },
          { ch: 4, name: 'The Flower' },
          { ch: 5, name: 'Pollination and Fertilization' },
          { ch: 6, name: 'Seeds' },
          { ch: 7, name: 'Respiration in Plants' },
          { ch: 8, name: 'Five Kingdom Classification' }
        ],
        mathematics: [
          { ch: 1, name: 'Rational and Irrational Numbers' },
          { ch: 2, name: 'Compound Interest' },
          { ch: 3, name: 'Expansions' },
          { ch: 4, name: 'Factorisation' },
          { ch: 5, name: 'Simultaneous Linear Equations' },
          { ch: 6, name: 'Indices' },
          { ch: 7, name: 'Logarithms' },
          { ch: 8, name: 'Triangles' },
          { ch: 9, name: 'Rectilinear Figures' },
          { ch: 10, name: 'Circle' },
          { ch: 11, name: 'Statistics' },
          { ch: 12, name: 'Mensuration' }
        ],
        english: [
          { ch: 1, name: 'Prose' },
          { ch: 2, name: 'Poetry' },
          { ch: 3, name: 'Drama' },
          { ch: 4, name: 'Grammar' },
          { ch: 5, name: 'Composition' }
        ],
        hindi: [
          { ch: 1, name: 'गद्य संकलन' },
          { ch: 2, name: 'काव्य संकलन' },
          { ch: 3, name: 'व्याकरण' }
        ],
        history: [
          { ch: 1, name: 'The Harappan Civilization' },
          { ch: 2, name: 'The Vedic Period' },
          { ch: 3, name: 'Jainism and Buddhism' },
          { ch: 4, name: 'The Mauryan Empire' },
          { ch: 5, name: 'The Sangam Age' },
          { ch: 6, name: 'The Age of Guptas' }
        ],
        geography: [
          { ch: 1, name: 'Our World' },
          { ch: 2, name: 'Representation of Geographical Features' },
          { ch: 3, name: 'Weathering and Soil' },
          { ch: 4, name: 'Volcanoes' },
          { ch: 5, name: 'Earthquakes' },
          { ch: 6, name: 'Hydrosphere' }
        ]
      },
      '8': {
        physics: [
          { ch: 1, name: 'Matter' },
          { ch: 2, name: 'Physical Quantities and Measurement' },
          { ch: 3, name: 'Force and Pressure' },
          { ch: 4, name: 'Energy' },
          { ch: 5, name: 'Light Energy' },
          { ch: 6, name: 'Heat Transfer' },
          { ch: 7, name: 'Sound' }
        ],
        chemistry: [
          { ch: 1, name: 'Matter' },
          { ch: 2, name: 'Physical and Chemical Changes' },
          { ch: 3, name: 'Elements, Compounds and Mixtures' },
          { ch: 4, name: 'Atomic Structure' },
          { ch: 5, name: 'Language of Chemistry' },
          { ch: 6, name: 'Chemical Reactions' }
        ],
        biology: [
          { ch: 1, name: 'Transport of Food and Minerals' },
          { ch: 2, name: 'Reproduction in Plants and Animals' },
          { ch: 3, name: 'Ecosystems' },
          { ch: 4, name: 'Human Body: Endocrine System' },
          { ch: 5, name: 'The Circulatory System' },
          { ch: 6, name: 'Health and Hygiene' }
        ],
        mathematics: [
          { ch: 1, name: 'Number System' },
          { ch: 2, name: 'Ratio and Proportion' },
          { ch: 3, name: 'Direct and Inverse Variation' },
          { ch: 4, name: 'Profit, Loss and Discount' },
          { ch: 5, name: 'Interest' },
          { ch: 6, name: 'Algebraic Expressions' },
          { ch: 7, name: 'Linear Equations' },
          { ch: 8, name: 'Parallel Lines' },
          { ch: 9, name: 'Polygons' },
          { ch: 10, name: 'Construction' },
          { ch: 11, name: 'Area and Perimeter' },
          { ch: 12, name: 'Data Handling' }
        ],
        english: [
          { ch: 1, name: 'Prose Lessons' },
          { ch: 2, name: 'Poetry' },
          { ch: 3, name: 'Grammar' },
          { ch: 4, name: 'Composition' }
        ],
        hindi: [
          { ch: 1, name: 'गद्य' },
          { ch: 2, name: 'पद्य' },
          { ch: 3, name: 'व्याकरण' }
        ],
        history: [
          { ch: 1, name: 'The Modern Period in India' },
          { ch: 2, name: 'The Decline of the Mughal Empire' },
          { ch: 3, name: 'The British Expansion' },
          { ch: 4, name: 'Revolt of 1857' }
        ],
        geography: [
          { ch: 1, name: 'Planet Earth' },
          { ch: 2, name: 'Geographic Grid' },
          { ch: 3, name: 'Rotation and Revolution' },
          { ch: 4, name: 'The Interior of the Earth' },
          { ch: 5, name: 'Rocks' }
        ]
      }
    }
  }

  const currentSubjects = subjects[selectedBoard] || subjects.cbse
  const currentChapters = syllabusData[selectedBoard]?.[selectedClass]?.[selectedSubject] || []

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="page-tag">Study Materials</span>
          <h1>Free <span className="highlight">Notes</span> 2025-26</h1>
          <p>Complete chapter-wise notes for all boards - CBSE, Karnataka State & ICSE</p>
        </div>
      </section>

      <section className="section notes-section">
        {/* Board Selector */}
        <div className="board-selector">
          <h3>Select Board</h3>
          <div className="board-tabs">
            {boards.map(b => (
              <button
                key={b.id}
                className={`board-tab ${selectedBoard === b.id ? 'active' : ''}`}
                onClick={() => { setSelectedBoard(b.id); setSelectedSubject('physics'); }}
              >
                <span>{b.name}</span>
                <small>{b.desc}</small>
              </button>
            ))}
          </div>
        </div>

        {/* Class Selector */}
        <div className="class-selector">
          <h3>Select Class</h3>
          <div className="class-tabs">
            {classes.map(c => (
              <button
                key={c}
                className={`class-tab ${selectedClass === c ? 'active' : ''}`}
                onClick={() => setSelectedClass(c)}
              >
                Class {c}
              </button>
            ))}
          </div>
        </div>

        {/* Subject Selector */}
        <div className="subject-selector">
          <h3>Select Subject</h3>
          <div className="subject-tabs">
            {currentSubjects.map(s => (
              <button
                key={s.id}
                className={`subject-tab ${selectedSubject === s.id ? 'active' : ''}`}
                onClick={() => setSelectedSubject(s.id)}
              >
                <span className="sub-icon">{s.icon}</span>
                <span>{s.name}</span>
                <span className="sub-count">{syllabusData[selectedBoard]?.[selectedClass]?.[s.id]?.length || 0}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Chapters Grid */}
        <div className="chapters-section">
          <div className="chapters-header">
            <h2>{currentSubjects.find(s => s.id === selectedSubject)?.name || 'Subject'} - Class {selectedClass}</h2>
            <span className="chapter-count">{currentChapters.length} Chapters</span>
          </div>
          <div className="chapters-grid">
            {currentChapters.map((chapter) => (
              <div className="chapter-card white-card" key={chapter.ch}>
                <div className="chapter-number">Ch {chapter.ch}</div>
                <h4>{chapter.name}</h4>
                <span className="coming-soon">Coming Soon</span>
              </div>
            ))}
          </div>
        </div>

        {/* Request Notes */}
        <div className="notes-info glass-card">
          <span className="info-icon">📞</span>
          <div>
            <h4>Need specific notes?</h4>
            <p>Request chapter notes via WhatsApp and we'll prepare them for you!</p>
          </div>
          <a href="https://wa.me/917349381455?text=Hi! I need study notes for Class ____, Subject: ____, Chapter: ____" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Request Notes →</a>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Want Personalized Coaching?</h2>
          <p>Join Dr. Decode Academy for concept-based learning</p>
          <a href="https://wa.me/917349381455" target="_blank" rel="noopener noreferrer" className="btn btn-white">Contact Us</a>
        </div>
      </section>
    </div>
  )
}

export default Notes
