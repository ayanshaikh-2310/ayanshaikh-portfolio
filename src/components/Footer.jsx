import { motion } from "framer-motion";
import MagneticButton from "../Animation/MagneticButton";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = ({ darkMode }) => (
  <footer
    className={`py-12 px-4 ${
      darkMode
        ? "bg-gray-900 border-t border-gray-800"
        : "bg-white border-t border-gray-200"
    }`}
  >
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-3xl font-black bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent"
        >
          AS
        </motion.div>

        <p
          className={`text-sm ${darkMode ? "text-gray-500" : "text-gray-600"}`}
        >
          © 2025 Ayan Shaikh. Crafted with 💜
        </p>

        <div className="flex gap-4">
          <a
            href="https://github.com/ayanshaikh-2310"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagneticButton
              className={`p-3 rounded-xl ${
                darkMode
                  ? "bg-gray-800 text-gray-400 hover:text-white"
                  : "bg-gray-100 text-gray-600 hover:text-gray-900"
              } transition-colors`}
            >
              <Github size={20} />
            </MagneticButton>
          </a>

          <a
            href="https://linkedin.com/in/ayan-shaikh-2310"
            target="_blank"
            rel="noopener noreferrer"
          >
            <MagneticButton
              className={`p-3 rounded-xl ${
                darkMode
                  ? "bg-gray-800 text-gray-400 hover:text-white"
                  : "bg-gray-100 text-gray-600 hover:text-gray-900"
              } transition-colors`}
            >
              <Linkedin size={20} />
            </MagneticButton>
          </a>

          <a href="mailto:ayanshaikh.2310@gmail.com">
            <MagneticButton
              className={`p-3 rounded-xl ${
                darkMode
                  ? "bg-gray-800 text-gray-400 hover:text-white"
                  : "bg-gray-100 text-gray-600 hover:text-gray-900"
              } transition-colors`}
            >
              <Mail size={20} />
            </MagneticButton>
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
