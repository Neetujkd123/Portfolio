import { motion } from "framer-motion";
import { usePortfolio } from "../redux/hooks";

const Footer = () => {
  const portfolio = usePortfolio();
  const { personalInfo } = portfolio;
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={containerVariants}
      className="bg-primary border-t border-accent/20 py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <h3 className="text-2xl font-bold bg-gradient-text mb-2">
              {personalInfo.name}
            </h3>
            <p className="text-gray-400 text-sm">
              {personalInfo.title} | React.js | Micro-Frontend | UI/UX
              Specialist
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4 text-accent">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              {["About", "Projects", "Skills", "Contact"].map((link) => (
                <motion.li
                  key={link}
                  whileHover={{ x: 5, color: "#60a5fa" }}
                  className="cursor-pointer transition-colors"
                >
                  {link}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Tech Stack */}
          <motion.div variants={itemVariants}>
            <h4 className="font-semibold mb-4 text-accent">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {["React", "Redux", "Micro-Frontend", "Strapi"].map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.1 }}
                  className="px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-sm text-gray-400 hover:text-accent transition-colors cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          variants={itemVariants}
          className="border-t border-accent/20 pt-8"
        >
          {/* Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left text-sm text-gray-400">
            <motion.p variants={itemVariants}>
              © {currentYear} {personalInfo.name}. Senior Associate Consultant &
              React Developer.
            </motion.p>
            <motion.p variants={itemVariants} className="mt-4 md:mt-0">
              Designed with ❤️ and{" "}
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-accent font-semibold"
              >
                Animations
              </motion.span>
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Animated Background Elements */}
      <motion.div
        animate={{
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
        }}
        className="fixed bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none -z-10"
      />
    </motion.footer>
  );
};

export default Footer;
