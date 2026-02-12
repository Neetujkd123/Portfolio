import { motion } from "framer-motion";
import { useUI, usePortfolio } from "../redux/hooks";

const Navbar = () => {
  const { isMenuOpen, toggleMenu, closeMenu, activeSection, setActiveSection } =
    useUI();
  const portfolio = usePortfolio();
  const { personalInfo } = portfolio;

  const navItems = ["Home", "About", "Skills", "Experience", "Contact"];

  const handleNavClick = (item) => {
    const sectionId = item.toLowerCase();
    setActiveSection(sectionId);
    closeMenu();
    // Scroll to the section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="fixed w-full top-0 z-50 bg-primary/80 backdrop-blur-md border-b border-accent/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer"
          >
            <div className="flex flex-col">
              <h1 className="text-2xl font-bold bg-gradient-text">Neeta</h1>
              <p className="text-xs text-accent">React Developer</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item, i) => (
              <motion.button
                key={item}
                custom={i}
                variants={itemVariants}
                whileHover={{ scale: 1.1, color: "#60a5fa" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick(item)}
                className={`transition-colors duration-300 ${
                  activeSection === item.toLowerCase()
                    ? "text-accent border-b-2 border-accent"
                    : "text-white"
                }`}
              >
                {item}
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="md:hidden text-accent text-2xl"
            onClick={toggleMenu}
          >
            {isMenuOpen ? "✕" : "☰"}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isMenuOpen ? 1 : 0,
            height: isMenuOpen ? "auto" : 0,
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="flex flex-col space-y-4 pb-4">
            {navItems.map((item) => (
              <motion.button
                key={item}
                whileHover={{ x: 10 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleNavClick(item)}
                className={`text-left transition-colors duration-300 ${
                  activeSection === item.toLowerCase()
                    ? "text-accent"
                    : "text-white"
                }`}
              >
                {item}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
