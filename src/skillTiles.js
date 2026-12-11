import { siJira, siGithub, siReact, siNodedotjs, siMongodb, siExpress, siSpringboot, siMysql, siPostman, siOpenjdk } from 'simple-icons'

const accent = '#6C9EFF'

// Tiles: brand logos come from simple-icons; business-analysis skills use simple line icons.
export const tiles = [
  { label: 'Requirements Analysis', icon: 'clip', color: accent },
  { label: 'User Stories', icon: 'list', color: accent },
  { label: 'UML Diagrams', icon: 'flow', color: accent },
  { label: 'Agile and Scrum', icon: 'loop', color: accent },
  { label: 'Jira', si: siJira },
  { label: 'Git and GitHub', si: siGithub },
  { label: 'Microsoft Word', icon: 'doc', color: '#2B7CD3' },
  { label: 'Microsoft Excel', icon: 'sheet', color: '#21A366' },
  { label: 'React.js', si: siReact },
  { label: 'Node.js', si: siNodedotjs },
  { label: 'Express.js', si: siExpress },
  { label: 'MongoDB', si: siMongodb },
  { label: 'Java', si: siOpenjdk },
  { label: 'Spring Boot', si: siSpringboot },
  { label: 'MySQL', si: siMysql },
  { label: 'Postman', si: siPostman },
]

// Where each skill appears in my project contributions (taken from the project case studies).
export const applied = [
  { skill: 'Requirements analysis', projects: ['Illumine LMS', 'Cake Ordering', 'i-Computers', 'Staff Management'] },
  { skill: 'User stories', projects: ['Illumine LMS', 'Cake Ordering'] },
  { skill: 'Agile and Scrum leadership', projects: ['Illumine LMS', 'Cake Ordering'] },
  { skill: 'Jira sprint tracking', projects: ['Cake Ordering'] },
  { skill: 'UML and system models', projects: ['i-Computers'] },
]
