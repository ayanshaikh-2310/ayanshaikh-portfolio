import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Download, Sparkles, Github, Linkedin } from "lucide-react";
import MorphingBlob from "../Animation/MorphingBlob";
import AnimatedText from "../Animation/AnimatedText";
import Typewriter from "../Animation/Typewriter";
import MagneticButton from "../Animation/MagneticButton";

// Hero Section
const Hero = ({ darkMode }) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      <MorphingBlob
        className={`absolute top-20 left-10 w-96 h-96 ${
          darkMode ? "bg-purple-500/20" : "bg-purple-500/10"
        } blur-3xl`}
      />
      <MorphingBlob
        className={`absolute bottom-20 right-10 w-[500px] h-[500px] ${
          darkMode ? "bg-pink-500/20" : "bg-pink-500/10"
        } blur-3xl`}
      />
      <MorphingBlob
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] ${
          darkMode ? "bg-cyan-500/10" : "bg-cyan-500/5"
        } blur-3xl`}
      />

      <motion.div
        style={{ y, opacity, scale }}
        className="text-center z-10 px-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20"
        >
          <Sparkles size={16} className="text-purple-500" />
          <span
            className={`text-sm font-medium ${
              darkMode ? "text-purple-300" : "text-purple-600"
            }`}
          >
            Available for freelance work
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-purple-500 font-semibold mb-4 text-lg"
        >
          Hello, I'm
        </motion.p>

        <h1
          className={`text-6xl md:text-8xl font-black mb-6 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          <AnimatedText text="Ayan Shaikh" delay={0.3} />
        </h1>

        <div
          className={`text-2xl md:text-4xl font-bold mb-6 h-12 ${
            darkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          <Typewriter
            words={[
              "Full-Stack Developer",
              "MERN Specialist",
              "UI/UX Enthusiast",
              "Problem Solver",
            ]}
            darkMode={darkMode}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className={`text-lg md:text-xl max-w-2xl mx-auto mb-10 ${
            darkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          I build{" "}
          <span className="text-purple-500 font-semibold">
            scalable web apps
          </span>{" "}
          with great user experience
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center gap-4 mb-10"
        >
          {[
            { icon: Github, href: "https://github.com/ayanshaikh-2310" },
            {
              icon: Linkedin,
              href: "https://www.linkedin.com/in/ayan-shaikh-8a2522240/",
            },
            { icon: Mail, href: "mailto:shkayan228@gmail.com" },
          ].map((item, i) => (
            <a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MagneticButton
                className={`p-4 rounded-2xl cursor-pointer ${
                  darkMode
                    ? "bg-gray-800/50 text-gray-300 hover:text-white hover:bg-gray-700/50"
                    : "bg-gray-100 text-gray-600 hover:text-gray-900 hover:bg-gray-200"
                } backdrop-blur-sm transition-all border ${
                  darkMode ? "border-gray-700" : "border-gray-200"
                }`}
              >
                <item.icon size={24} />
              </MagneticButton>
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <a href="/Shaikh-Ayan-resume.pdf" download>
            <MagneticButton className="group mx-20 px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-size-200 bg-pos-0 hover:bg-pos-100 text-white font-bold rounded-2xl shadow-2xl shadow-purple-500/25 transition-all flex items-center gap-3 cursor-pointer">
              <Download size={20} className="group-hover:animate-bounce" />
              Download Resume
            </MagneticButton>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`w-6 h-10 rounded-full border-2 ${
            darkMode ? "border-gray-600" : "border-gray-400"
          } flex justify-center pt-2`}
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className={`w-1.5 h-1.5 rounded-full ${
              darkMode ? "bg-purple-500" : "bg-purple-600"
            }`}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
