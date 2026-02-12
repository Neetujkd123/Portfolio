import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  personalInfo: {
    name: 'Neeta Jakalwad',
    title: 'Senior Associate Consultant',
    location: 'Pune, India',
    email: 'neetuj0216@gmail.com',
    phone: '+91 8624062659',
    linkedin: 'https://www.linkedin.com/in/neeta-j-876b39198/',
    experience: '5+',
    summary: 'Experienced Senior Associate Consultant with 5+ years of expertise in building scalable, high-performance React.js applications. Specialized in micro-frontend architecture, UI/UX optimization, and component-based design. Proven track record of delivering enterprise-level solutions with focus on code quality, performance optimization, and user experience. Proficient in React, Redux and modern web technologies.',
  },
  projects: [
    {
      id: 1,
      title: 'LIC Project',
      description: 'Architected and developed a large-scale enterprise React application with micro-frontend architecture. Implemented performance optimization strategies reducing load time by 40%. Designed reusable, modular components improving code maintainability.',
      technologies: ['React.js', 'Micro-Frontend', 'Redux', 'Performance Optimization', 'Module Federation'],
      achievements: [
        'Implemented micro-frontend architecture for scalability',
        'Optimized performance reducing initial load by 40%',
        'Designed reusable component library',
        'Mentored junior developers on best practices',
      ],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
      link: '#',
      github: '#',
    },
    {
      id: 2,
      title: 'Woodside Enterprise Frontend',
      description: 'Developed robust React.js frontend features for Woodside project. Built responsive UI components with focus on enterprise requirements. Implemented complex state management using Redux with improved data flow.',
      technologies: ['React.js', 'Redux', 'HTML5', 'CSS3', 'Responsive Design'],
      achievements: [
        'Developed enterprise-level React components',
        'Implemented complex data management',
        'Ensured cross-browser compatibility',
        'Delivered 15+ feature components',
      ],
      image: 'https://images.unsplash.com/photo-1661956600684-38aa08e585b0?w=500&h=300&fit=crop',
      link: '#',
      github: '#',
    },
    {
      id: 3,
      title: 'Insight Cosmetic E-Commerce',
      description: 'Built a fully functional e-commerce platform from scratch using React.js, Redux, and Strapi CMS. Implemented server-side rendering for SEO optimization. Integrated payment gateway and inventory management system.',
      technologies: ['React.js', 'Redux', 'Strapi CMS', 'Node.js', 'MongoDB'],
      achievements: [
        'Developed full-stack e-commerce solution',
        'Created dynamic product catalog with Strapi CMS',
        'Integrated secure payment processing',
        '25% improvement in page load time',
      ],
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=300&fit=crop',
      link: '#',
      github: '#',
    },
    {
      id: 4,
      title: 'IndiaShelter Micro-Frontend',
      description: 'Architected and implemented micro-frontend solution for IndiaShelter platform. Optimized performance through code splitting and lazy loading. Built independent modules that can be deployed separately.',
      technologies: ['Micro-Frontend', 'React.js', 'Module Federation', 'Webpack', 'Performance Optimization'],
      achievements: [
        'Designed scalable micro-frontend architecture',
        'Reduced bundle size by 45%',
        'Implemented independent deployment system',
        'Improved application performance significantly',
      ],
      image: 'https://images.unsplash.com/photo-1560869713-8cc369dd587b?w=500&h=300&fit=crop',
      link: '#',
      github: '#',
    },
  ],
  skills: [
    {
      category: 'Frontend',
      items: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Web Design'],
    },
    {
      category: 'State Management',
      items: ['Redux', 'Context API', 'Redux Hooks', 'Redux Toolkit'],
    },
    // {
    //   category: 'Advanced Frontend',
    //   items: ['Micro-Frontend Architecture', 'Module Federation', 'Performance Optimization'],
    // },
    {
      category: 'CMS & Backend',
      items: ['Strapi', 'API Integration'],
    },
    {
      category: 'Tools & Technologies',
      items: ['Webpack', 'Git', 'Automation Anywhere (RPA)', 'Agile/Scrum', 'VS Code'],
    },
    {
      category: 'UI/UX',
      items: ['Component Design', 'UI/UX Strategy', 'Accessibility', 'Performance Metrics'],
    },
  ],
  experience: [
    {
      id: 1,
      company: 'Infosys Ltd',
      position: 'Senior Associate Consultant',
      duration: 'Jan 2025 – Present',
      description: 'Leading React.js development for enterprise applications with focus on scalability and performance.',
      achievements: [
        'Built scalable React.js applications with component-driven architecture',
        'Designed reusable modular components reducing development time by 30%',
        'Worked on LIC and Woodside projects implementing micro-frontend architecture',
        'Improved application performance and responsiveness',
        'Led code reviews and mentored junior developers',
      ],
      technologies: ['React.js', 'Redux', 'Micro-Frontend', 'HTML5', 'CSS3'],
    },
    {
      id: 2,
      company: 'GlobalStep',
      position: 'UI/UX Developer',
      duration: 'Apr 2024 – Jul 2024',
      description: 'Developed interactive user interfaces and integrated backend APIs for enhanced user experience.',
      achievements: [
        'Developed interactive puzzles using JavaScript and modern web technologies',
        'Built responsive UI flows improving user engagement',
        'Integrated backend APIs with frontend components',
        'Improved user retention by 20% through UI/UX enhancements',
        'Collaborated with design teams on UI implementation',
      ],
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'React', 'API Integration'],
    },
    {
      id: 3,
      company: 'Nowfloats Technologies',
      position: 'Software Engineer',
      duration: 'Apr 2023 – Feb 2024',
      description: 'Developed web applications using React.js with focus on component reusability and performance.',
      achievements: [
        'Developed apps using React.js',
        'Built reusable UI components reducing code duplication by 35%',
        'Worked closely with UX teams to implement design specifications',
        'Implemented server-side rendering for improved SEO',
        'Optimized application performance and bundle size',
      ],
      technologies: ['React.js', 'Redux', 'Node.js'],
    },
    {
      id: 4,
      company: 'Atos',
      position: 'Associate Engineer',
      duration: 'Feb 2020 – Apr 2023',
      description: 'Developed and maintained web applications using React and Redux, with additional experience in RPA and UI/UX optimization.',
      achievements: [
        'Built web pages using React.js and Redux for state management',
        'Worked in Agile teams delivering features on tight deadlines',
        'Enhanced Grafana queries and monitoring dashboards',
        'Developed RPA solutions using Automation Anywhere platform',
        'Improved UI/UX strategies resulting in better user experience',
        'Contributed to team of 10+ developers on complex projects',
      ],
      technologies: ['React.js', 'Redux', 'JavaScript', 'Automation Anywhere', 'Grafana'],
    },
  ],
}

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    // Reducers for portfolio state management
    updateProject: (state, action) => {
      const index = state.projects.findIndex((p) => p.id === action.payload.id)
      if (index !== -1) {
        state.projects[index] = action.payload
      }
    },
    addProject: (state, action) => {
      state.projects.push(action.payload)
    },
  },
})

export const { updateProject, addProject } = portfolioSlice.actions
export default portfolioSlice.reducer
