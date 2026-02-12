import { motion } from 'framer-motion'
import { useSkills } from '../redux/hooks'

const Skills = () => {
  const skills = useSkills()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const categoryVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  const skillVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  }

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
            variants={categoryVariants}
            className="text-4xl sm:text-5xl font-bold mb-16 text-center"
          >
            Technical <span className="bg-gradient-text">Skills</span>
          </motion.h2>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skills.map((skillCategory, categoryIndex) => (
              <motion.div
                key={skillCategory.category}
                variants={categoryVariants}
                whileHover={{ y: -5 }}
                className="p-6 rounded-lg bg-secondary/50 border border-accent/20 hover:border-accent/50 transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-6 text-accent">
                  {skillCategory.category}
                </h3>

                <div className="space-y-3">
                  {skillCategory.items.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      custom={skillIndex}
                      variants={skillVariants}
                      whileHover={{ x: 10, color: '#60a5fa' }}
                      className="flex items-center gap-3 cursor-default group"
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: categoryIndex * 0.1 + skillIndex * 0.1,
                        }}
                        className="w-2 h-2 bg-accent rounded-full"
                      />
                      <span className="text-gray-300 group-hover:text-accent transition-colors">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Skill Proficiency Bars */}
          <motion.div
            variants={categoryVariants}
            className="mt-20 grid md:grid-cols-2 gap-12"
          >
            {[
              { name: 'React & State Management', percentage: 95 },
              { name: 'Tailwind CSS & Responsive Design', percentage: 90 },
              { name: 'JavaScript/ES6+', percentage: 92 },
              { name: 'Animations & Performance', percentage: 88 },
            ].map((skill, index) => (
              <motion.div key={index} variants={categoryVariants}>
                <div className="flex justify-between mb-3">
                  <span className="font-semibold text-gray-300">{skill.name}</span>
                  <span className="text-accent font-bold">{skill.percentage}%</span>
                </div>
                <div className="h-3 bg-secondary/50 rounded-full overflow-hidden border border-accent/20">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-accent to-accentLight rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
