// Edit this file to change the text on your website.

export const profile = {
  name: 'Hasna Fawzy',
  initials: 'HF',
  title: 'Aspiring Business Analyst | Information Systems Engineering Undergraduate',
  location: 'Wellampitiya, Colombo, Sri Lanka',
  email: 'hasnafawzy8@gmail.com',
  linkedin: 'https://linkedin.com/in/hasna-f-05a8172b1',
  github: 'https://github.com/hasnafawzy8-spec',
  cv: '/Hasna_Fawzy_CV.pdf',
}

export const about = [
  'I am a third-year Information Technology undergraduate specialising in Information Systems Engineering at SLIIT. I have academic project experience in requirements gathering and analysis, SRS documentation, user stories, UML diagrams, business process modelling and Agile project delivery.',
  'I have also gained professional experience in banking operations, data verification and document management. I am interested in building my career in Business Analysis by connecting business requirements with practical technology solutions.',
]

export const facts = [
  ['Education', 'BSc (Hons) in Information Technology, Information Systems Engineering, SLIIT. Third Year, Second Semester.'],
  ['Career objective', 'Business Analyst Internship and entry-level Business Analyst opportunities.'],
  ['Languages', 'Tamil, English and Sinhala'],
]

export const skills = [
  { group: 'Requirements Analysis', icon: 'clip', items: ['Requirements Gathering and Analysis', 'Functional and Non-Functional Requirements', 'Software Requirements Specification (SRS)', 'User Stories', 'Use Cases'] },
  { group: 'Modelling and Documentation', icon: 'flow', items: ['Use Case Diagrams', 'Activity Diagrams', 'Class Diagrams', 'Business Process Flow Diagrams', 'System Analysis', 'System Documentation'] },
  { group: 'Agile and Project Management', icon: 'loop', items: ['Agile and Scrum Practices', 'Software Development Life Cycle (SDLC)', 'Sprint Planning and Task Tracking', 'Jira', 'Stakeholder Communication'] },
  { group: 'Tools', icon: 'term', items: ['Jira', 'Microsoft Word', 'Microsoft Excel (Basic)', 'Git and GitHub'] },
  { group: 'Technical Exposure', icon: 'term', wide: true, items: ['MERN Stack', 'MongoDB', 'Express.js', 'React.js', 'Node.js', 'Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Postman'] },
]

export const projects = [
  {
    title: 'Web-Based English Learning Management System',
    art: 'lms',
    image: '/project-illumine-lms.jpg',
    imageAlt: 'Screenshot of the Illumine English Institute website home page',
    subtitle: 'Illumine English Institute',
    category: 'Web application | Learning management',
    role: 'Scrum Master / Team Leader',
    when: 'Third Year, First Semester',
    tech: ['MERN Stack'],
    summary: 'A web-based learning management system for an English institute, with separate Student, Teacher and Admin roles.',
    points: [
      'Analysed requirements for Student, Teacher and Admin user roles.',
      'Worked on the Book Ordering module, including preparing user stories and identifying functional requirements.',
      'Coordinated team activities and sprint tasks using Agile practices.',
      'Presented the system at the ISE Project Showcase.',
    ],
    achievement: 'Finalist, ISE Project Showcase 2026, SLIIT',
    blocks: ['Student', 'Teacher', 'Admin', 'Book Ordering'],
  },
  {
    title: 'Online Cake Ordering System',
    category: 'Web application | Online ordering',
    role: 'Scrum Master / Team Leader',
    when: 'Second Year, Second Semester',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    summary: 'A web application for ordering cakes online, built by a six-member Agile team.',
    points: [
      'Led a six-member Agile team.',
      'Used Jira for sprint and task tracking.',
      'Participated in gathering and analysing requirements.',
      'Prepared user stories and system requirements documentation.',
      'Coordinated the team to translate requirements into development tasks.',
      'Contributed to Admin Management features including cake management, stock management and customer feedback.',
    ],
    achievement: 'Top 12, Information Systems Module, SLIIT',
    images: [
      { src: '/project-cake-home.jpg', label: 'Home page', alt: 'Screenshot of the Online Cake Ordering System home page' },
      { src: '/project-cake-ordering.jpg', label: 'Cake catalogue', alt: 'Screenshot of the Online Cake Ordering System cake catalogue' },
    ],
    // video: '/cake-ordering-demo.mp4', // add your screen recording to the public folder, then remove the // at the start of this line
    blocks: ['Cake Management', 'Stock Management', 'Customer Feedback', 'Admin Management'],
  },
  {
    title: 'i-Computers System',
    art: 'computers',
    image: '/project-i-computers.jpg',
    imageAlt: 'Screenshot of the i-Computers website home page',
    category: 'System analysis and modelling',
    role: 'Individual Project',
    tech: [],
    summary: 'An individual project focused on system analysis and modelling.',
    points: [
      'Independently analysed system requirements.',
      'Identified essential system functionalities.',
      'Prepared system analysis documentation and UML diagrams.',
    ],
    blocks: ['Requirements', 'System Analysis', 'UML Diagrams', 'Documentation'],
  },
  {
    title: 'Staff Management System',
    art: 'staff',
    category: 'Team project | Staff management',
    role: 'Team Member',
    tech: [],
    summary: 'A team project covering staff management functionality.',
    points: ['Analysed system requirements.', 'Contributed to staff management functionalities.'],
    blocks: ['Requirements Analysis', 'Staff Management'],
  },
]

export const experience = [
  {
    role: 'Data Entry Operator',
    company: 'DOK Solutions Pvt Ltd (NDB Bank Head Office)',
    period: 'August 2025 – February 2026',
    points: [
      'Verified and maintained customer records in internal banking systems.',
      'Scanned, uploaded and organised customer documents.',
      'Handled confidential customer information according to company procedures.',
      'Gained experience in banking operations, data accuracy and document management.',
    ],
  },
  {
    role: 'Call Center Executive (Part-Time)',
    company: 'Activ8 Asia Pvt Ltd',
    period: 'July 2026 – December 2026',
    points: [
      'Handled customer enquiries and identified customer concerns.',
      'Communicated suitable solutions.',
      'Recorded and updated customer information in internal company systems.',
      'Developed communication and problem-solving skills.',
    ],
  },
]

export const education = [
  { period: '2024 – 2028', status: 'Reading | Third Year, Second Semester', title: 'BSc (Hons) Information Technology', detail: 'Specialisation: Information Systems Engineering', place: 'Sri Lanka Institute of Information Technology (SLIIT)' },
  { period: '2023', title: 'G.C.E. Advanced Level, Commerce Stream', place: 'Muslim Ladies College', results: ['Accounting: B', 'Economics: C', 'Business Studies: S'] },
]

export const certifications = [
  { title: 'Business Design Analyst Foundations', place: 'Alison', status: 'Completed', date: '6 April 2026', note: 'CPD certified', image: '/certificate-alison.jpg' },
  { title: 'Microsoft Business Analyst Fundamentals', place: 'Coursera', status: 'In Progress' },
]

export const achievements = [
  { title: 'Finalist', detail: 'ISE Project Showcase 2026, SLIIT', image: '/certificate-ise-finalist.jpg', note: 'Web-Based English Learning Management System, presented on 20 October 2026. Organised by the Department of Computer Systems Engineering under the Information Systems Project Management module.' },
  { title: 'Top 12', detail: 'Information Systems Module Project, SLIIT', note: 'Online Cake Ordering System.' },
]
