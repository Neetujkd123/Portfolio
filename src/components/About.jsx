import { motion } from 'framer-motion'
import { Code, Monitor, GitBranch, MapPin, Clock, Briefcase } from 'lucide-react'
import { usePortfolio } from '../redux/hooks'

const About = () => {
  const portfolio = usePortfolio()
  const { personalInfo } = portfolio

  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = '/Resume_Neeta.pdf'
    link.download = 'Resume_Neeta.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
    hover: {
      scale: 1.05,
      rotate: 5,
    },
  }

  const features = [
    {
      icon: <Code size={32} />,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and well-documented code',
    },
    {
      icon: <Monitor size={32} />,
      title: 'Responsive Design',
      description: 'Creating beautiful interfaces that work on all devices',
    },
    {
      icon: <GitBranch size={32} />,
      title: 'Version Control',
      description: 'Proficient with Git and collaborative development workflows',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {/* Section Title */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-5xl font-bold mb-16 text-center"
          >
            <span className="text-white">About </span>
            <span className="bg-gradient-text">Me</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <motion.div className="space-y-4">
                <h3 className="text-2xl font-bold text-accent">Welcome!</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {personalInfo.summary}
                </p>
              </motion.div>
              <motion.div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <MapPin size={18} className="text-accent" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <Clock size={18} className="text-accent" />
                  <span>{personalInfo.experience} years of experience</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <Briefcase size={18} className="text-accent" />
                  <span>Current Role: {personalInfo.title}</span>
                </div>
              </motion.div>
              <motion.button
                onClick={handleDownloadResume}
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(59, 130, 246, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary mt-8"
              >
                Download Resume
              </motion.button>
            </motion.div>

            {/* Image */}
            <motion.div
              variants={imageVariants}
              whileHover="hover"
              className="relative"
            >
              <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-purple-500/20 to-pink-500/20 z-10" />
                <img
                  src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=600&fit=crop"
                  alt="Developer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Animated Border */}
              <motion.div
                animate={{
                  borderColor: ['rgba(59, 130, 246, 0.3)', 'rgba(96, 165, 250, 0.8)', 'rgba(59, 130, 246, 0.3)'],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-lg border-2 border-accent/30"
              />
            </motion.div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)' }}
                className="p-8 rounded-lg bg-secondary/50 border border-accent/20 hover:border-accent/50 transition-all duration-300 card-hover"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 20 }}
                  className="text-accent mb-4 inline-block"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
