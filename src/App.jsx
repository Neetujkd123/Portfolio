// import { lazy, Suspense } from 'react'
// import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
// import Projects from './components/Projects'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Loading Spinner Component
// const LoadingSpinner = () => (
//   <motion.div
//     animate={{ rotate: 360 }}
//     transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
//     className="w-8 h-8 border-3 border-accent border-t-transparent rounded-full mx-auto my-10"
//   />
// )

function App() {
  return (
    <div className="bg-primary text-white overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        {/* <section id="projects">
          <Projects />
        </section> */}

        <section id="skills">
          <Skills />
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
