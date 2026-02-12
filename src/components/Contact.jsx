import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub } from 'react-icons/fa'
import { usePortfolio } from '../redux/hooks'

const Contact = () => {
  const portfolio = usePortfolio()
  const { personalInfo } = portfolio
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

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

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const socialLinks = [
    { icon: <FaGithub />, label: 'GitHub', link: '#' },
    { icon: <FaLinkedin />, label: 'LinkedIn', link: personalInfo.linkedin },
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
            className="text-4xl sm:text-5xl font-bold mb-4 text-center"
          >
            Get in <span className="bg-gradient-text">Touch</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-center text-gray-300 mb-16 max-w-2xl mx-auto"
          >
            Have a project in mind? Let&apos;s connect and create something amazing together!
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Contact Information */}
            <motion.div
              variants={itemVariants}
              className="space-y-8"
            >
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>

              {/* Email */}
              <motion.div
                whileHover={{ x: 10 }}
                className="flex gap-4 items-start group cursor-pointer"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-3xl text-accent mt-2 group-hover:text-accentLight transition-colors"
                >
                  <FaEnvelope />
                </motion.div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Email</p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-lg font-semibold hover:text-accent transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </motion.div>

              {/* Phone */}
              <motion.div
                whileHover={{ x: 10 }}
                className="flex gap-4 items-start group cursor-pointer"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-3xl text-accent mt-2 group-hover:text-accentLight transition-colors"
                >
                  <FaPhone />
                </motion.div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Phone</p>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="text-lg font-semibold hover:text-accent transition-colors"
                  >
                    {personalInfo.phone}
                  </a>
                </div>
              </motion.div>

              {/* Social Links */}
              <motion.div variants={itemVariants}>
                <p className="text-sm text-gray-400 mb-6">Connect with me on social media</p>
                <div className="flex gap-6">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.link}
                      whileHover={{ scale: 1.3, rotate: 20 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-2xl text-accent hover:text-accentLight transition-colors"
                      title={social.label}
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              variants={itemVariants}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">
                  Name
                </label>
                <motion.input
                  whileFocus={{ boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)' }}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-primary border border-accent/20 focus:border-accent focus:outline-none transition-colors text-white placeholder-gray-500"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">
                  Email
                </label>
                <motion.input
                  whileFocus={{ boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)' }}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-primary border border-accent/20 focus:border-accent focus:outline-none transition-colors text-white placeholder-gray-500"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">
                  Subject
                </label>
                <motion.input
                  whileFocus={{ boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)' }}
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-primary border border-accent/20 focus:border-accent focus:outline-none transition-colors text-white placeholder-gray-500"
                  placeholder="Subject"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-300">
                  Message
                </label>
                <motion.textarea
                  whileFocus={{ boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)' }}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg bg-primary border border-accent/20 focus:border-accent focus:outline-none transition-colors text-white placeholder-gray-500 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(59, 130, 246, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="w-full btn-primary"
              >
                {submitted ? 'Message Sent! ✓' : 'Send Message'}
              </motion.button>
            </motion.form>
          </div>

          {/* Map - Animated Background */}
          {/* <motion.div
            variants={itemVariants}
            className="h-96 rounded-lg overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-secondary/50 border border-accent/20 flex items-center justify-center">
              <motion.div
                animate={{
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-center"
              >
                <p className="text-2xl font-bold text-accent mb-2">📍 Location</p>
                <p className="text-gray-400">Available for Remote & Hybrid Roles</p>
              </motion.div>
            </div>
          </motion.div> */}
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
