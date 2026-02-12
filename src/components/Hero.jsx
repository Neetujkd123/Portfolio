import { motion } from 'framer-motion'
import { FaReact, FaJs } from 'react-icons/fa'
import { SiRedux } from 'react-icons/si'
import { usePortfolio } from '../redux/hooks'

const Hero = () => {
  const portfolio = usePortfolio()
  const { personalInfo } = portfolio
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  const iconVariants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.6 + i * 0.2,
        duration: 0.6,
        type: 'spring',
        stiffness: 100,
      },
    }),
    hover: {
      scale: 1.2,
      rotate: 10,
      transition: {
        duration: 0.3,
      },
    },
  }

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute top-10 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute bottom-10 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Main Title */}
        <motion.div variants={itemVariants}>
          <h2 className="text-sm font-semibold text-accent mb-4 tracking-widest">
            Welcome to my portfolio
          </h2>
        </motion.div>

        {/* Large Heading */}
        <motion.h1 variants={itemVariants} className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-accent to-accentLight bg-clip-text text-transparent">
            {personalInfo.name}
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p
          variants={itemVariants}
          className="text-2xl font-semibold text-accent mb-6"
        >
          {personalInfo.title}
        </motion.p>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto"
        >
          {personalInfo.summary}
        </motion.p>

        {/* Tech Stack Icons */}
        <motion.div
          className="flex justify-center gap-8 mb-12"
          variants={itemVariants}
        >
          <motion.div
            custom={0}
            variants={iconVariants}
            whileHover="hover"
            className="text-6xl text-blue-500 cursor-pointer"
            title="React"
          >
            <FaReact />
          </motion.div>
          <motion.div
            custom={1}
            variants={iconVariants}
            whileHover="hover"
            className="text-6xl text-purple-600 cursor-pointer"
            title="Redux"
          >
            <SiRedux />
          </motion.div>
          <motion.div
            custom={2}
            variants={iconVariants}
            whileHover="hover"
            className="text-6xl text-yellow-400 cursor-pointer"
            title="JavaScript"
          >
            <FaJs />
          </motion.div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(59, 130, 246, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            View My Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            Get in Touch
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-accent"
        >
          <div className="text-3xl">↓</div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
