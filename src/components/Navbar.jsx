import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun, Menu, X } from "lucide-react";

// Navbar
const Navbar = ({ darkMode, setDarkMode, activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = ["Home", "About", "Skills", "Projects", "Contact"];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? darkMode
            ? "bg-gray-900/80 backdrop-blur-xl shadow-2xl shadow-purple-500/5"
            : "bg-white/80 backdrop-blur-xl shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="relative">
          <span className="text-3xl font-black bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">
            AS
          </span>
          <motion.div className="absolute -inset-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg opacity-0 blur-lg group-hover:opacity-50 transition-opacity" />
        </motion.div>
        <div className="hidden md:flex items-center gap-1">
          {links.map((link, i) => (
            <motion.button
              key={link}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => scrollTo(link)}
              className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                activeSection === link.toLowerCase()
                  ? "text-purple-500"
                  : darkMode
                  ? "text-gray-400 hover:text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {link}
              {activeSection === link.toLowerCase() && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                />
              )}
            </motion.button>
          ))}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setDarkMode(!darkMode)}
            className={`ml-4 p-2.5 rounded-xl ${
              darkMode
                ? "bg-gray-800 text-yellow-400"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </motion.button>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden overflow-hidden ${
              darkMode
                ? "bg-gray-900/95 backdrop-blur-xl"
                : "bg-white/95 backdrop-blur-xl"
            }`}
          >
            {links.map((link, i) => (
              <motion.button
                key={link}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => scrollTo(link)}
                className={`block w-full text-left px-6 py-4 font-medium ${
                  darkMode
                    ? "text-gray-300 hover:bg-purple-500/10 hover:text-purple-400"
                    : "text-gray-600 hover:bg-purple-50 hover:text-purple-600"
                } transition-colors`}
              >
                {link}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
export default Navbar;
