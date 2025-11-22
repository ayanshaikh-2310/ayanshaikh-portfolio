import { useState, useEffect, useRef } from "react";
import TitleCard from "../Animation/TitleCard";
import {
  motion,
  useScroll,
  useSpring,
  AnimatePresence,
  useInView,
} from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Moon,
  Sun,
  Menu,
  X,
  Download,
  ChevronUp,
} from "lucide-react";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };
const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.5 } },
};

// Skills data
const skills = [
  {
    name: "MongoDB",
    icon: "🍃",
    color: "from-green-400 to-emerald-600",
    level: 90,
  },
  {
    name: "Express.js",
    icon: "⚡",
    color: "from-gray-400 to-gray-600",
    level: 85,
  },
  {
    name: "React.js",
    icon: "⚛️",
    color: "from-cyan-400 to-blue-500",
    level: 95,
  },
  {
    name: "Node.js",
    icon: "🟢",
    color: "from-green-500 to-green-700",
    level: 88,
  },
  {
    name: "JavaScript",
    icon: "📜",
    color: "from-yellow-400 to-orange-500",
    level: 95,
  },
  {
    name: "Tailwind",
    icon: "🎨",
    color: "from-teal-400 to-cyan-500",
    level: 92,
  },

  {
    name: "Bootstrap",
    icon: "🅱️",
    color: "from-purple-500 to-pink-500",
    level: 80,
  },

  { name: "Git", icon: "🔀", color: "from-orange-400 to-red-500", level: 88 },
];

const Skills = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-32 px-4 relative ${
        darkMode ? "bg-gray-800/30" : "bg-gray-50"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-500 text-sm font-semibold mb-4">
            My Skills
          </span>
          <h2
            className={`text-4xl md:text-5xl font-black ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Technologies I{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              Work With
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50, rotateX: -30 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ delay: i * 0.1, type: "spring" }}
            >
              <TitleCard
                className={`group p-6 rounded-3xl ${
                  darkMode
                    ? "bg-gray-900/80 border-gray-700/50"
                    : "bg-white border-gray-200"
                } border backdrop-blur-sm cursor-pointer transition-all hover:shadow-2xl ${
                  darkMode
                    ? "hover:shadow-purple-500/10"
                    : "hover:shadow-purple-500/20"
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  className="text-5xl mb-4"
                >
                  {skill.icon}
                </motion.div>
                <h3
                  className={`font-bold text-lg mb-3 ${
                    darkMode ? "text-white" : "text-gray-900"
                  }`}
                >
                  {skill.name}
                </h3>
                <div
                  className={`h-2 rounded-full ${
                    darkMode ? "bg-gray-800" : "bg-gray-200"
                  } overflow-hidden`}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{
                      delay: i * 0.1 + 0.5,
                      duration: 1,
                      ease: "easeOut",
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
                <span
                  className={`text-sm mt-2 inline-block ${
                    darkMode ? "text-gray-500" : "text-gray-600"
                  }`}
                >
                  {skill.level}%
                </span>
              </TitleCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
