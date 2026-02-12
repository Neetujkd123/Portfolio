import { motion } from 'framer-motion'
import { useExperience } from '../redux/hooks'

const Experience = () => {
  const experience = useExperience()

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

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary">
      <div className="max-w-4xl mx-auto">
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
            Professional <span className="bg-gradient-text">Experience</span>
          </motion.h2>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full top-0 bg-gradient-to-b from-accent via-accentLight to-transparent opacity-60" />

            {/* Experience Items - Zigzag Layout */}
            <div className="space-y-12 md:space-y-16 lg:space-y-20">
              {experience.map((exp, index) => (
                <div
                  key={exp.id}
                  className={`flex items-start gap-6 md:gap-8 ${
                    index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
                  }`}
                >
                  {/* Left/Right Content - 50% width on desktop, full on mobile */}
                  <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    className="w-full md:w-5/12"
                  >
                    <motion.div
                      className="p-6 rounded-lg bg-secondary/50 border border-accent/20 hover:border-accent/50 transition-all duration-300"
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                      >
                        <h3 className="text-2xl font-bold text-accent mb-2">
                          {exp.position}
                        </h3>
                        <p className="text-xl font-semibold text-gray-300 mb-2">
                          {exp.company}
                        </p>
                        <p className="text-sm text-gray-400 mb-4">{exp.duration}</p>
                        <p className="text-gray-400 leading-relaxed mb-4">
                          {exp.description}
                        </p>
                        {exp.achievements && (
                          <div className="mt-4 space-y-2">
                            {exp.achievements.map((achievement, idx) => (
                              <div key={idx} className="flex gap-2 text-sm text-gray-300">
                                <span className="text-accent">✓</span>
                                <span>{achievement}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  {/* Timeline Dot - Center on desktop, hidden on mobile */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                    className="hidden md:flex flex-none w-2/12 justify-center items-start pt-6"
                  >
                    <motion.div
                      animate={{
                        boxShadow: ['0 0 0 0 rgba(59, 130, 246, 0.7)', '0 0 0 20px rgba(59, 130, 246, 0)'],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="relative w-12 h-12 rounded-full bg-gradient-to-r from-accent to-accentLight flex items-center justify-center"
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-2 border-2 border-transparent border-t-white border-r-white rounded-full opacity-30"
                      />
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </motion.div>
                  </motion.div>

                  {/* Empty space for right side on desktop */}
                  <div className="hidden md:block w-5/12" />
                </div>
              ))}
            </div>
          </div>

          {/* Summary Stats */}
          {/* <motion.div
            variants={itemVariants}
            className="mt-20 grid md:grid-cols-3 gap-8"
          >
            {[
              { label: 'Years Experience', value: '5+', icon: Briefcase },
              { label: 'Projects Completed', value: '20+', icon: Code },
              { label: 'Happy Clients', value: '15+', icon: Users },
            ].map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="p-6 rounded-lg bg-secondary/50 border border-accent/20 text-center"
                >
                  <div className="flex justify-center mb-4">
                    <IconComponent size={32} className="text-accent" />
                  </div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-accent mb-2"
                  >
                    {stat.value}
                  </motion.p>
                  <p className="text-gray-400">{stat.label}</p>
                </motion.div>
              )
            })}
          </motion.div> */}
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
