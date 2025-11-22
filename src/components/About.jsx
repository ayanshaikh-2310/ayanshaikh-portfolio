import { useRef } from "react";
import TitleCard from "../Animation/TitleCard";
import { motion, useInView } from "framer-motion";
import { Zap } from "lucide-react";

// About Section
const About = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const stats = [
    { num: "25+", label: "Projects" },
    { num: "1.5+", label: "Years Exp" },
    { num: "10+", label: "Clients" },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-32 px-4 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row items-center gap-16"
        >
          <div className="relative">
            <TitleCard className="relative z-10">
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-3xl bg-gradient-to-br from-purple-500 via-pink-500 to-cyan-500 p-1">
                <div
                  className={`w-full h-full rounded-3xl ${
                    darkMode ? "bg-gray-900" : "bg-white"
                  } flex items-center justify-center overflow-hidden`}
                >
                  <img
                    src="/images/profile.jpg"
                    alt="Ayan Shaikh"
                    className="w-full h-full object-cover rounded-3xl"
                  />
                </div>
              </div>
            </TitleCard>

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-8 -right-8 w-32 h-32 border-2 border-dashed border-purple-500/30 rounded-full"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl -z-10"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute top-4 -right-12 p-3 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-xl"
            >
              <Zap size={24} />
            </motion.div>
          </div>

          <div className="flex-1 text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-500 text-sm font-semibold mb-4"
            >
              About Me
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className={`text-4xl md:text-5xl font-black mb-6 ${
                darkMode ? "text-white" : "text-gray-900"
              }`}
            >
              Passionate Developer &{" "}
              <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                Creative Thinker
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className={`text-lg mb-6 ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              I'm a Full-Stack Developer specializing in the MERN stack. With a
              keen eye for design and a love for clean code, I create web
              applications that are both beautiful and functional.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className={`text-lg mb-8 ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              When I'm not coding, you'll find me exploring new technologies,
              contributing to open-source, or sharing knowledge with the
              community.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="flex justify-center lg:justify-start gap-8"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                    {stat.num}
                  </div>
                  <div
                    className={`text-sm ${
                      darkMode ? "text-gray-500" : "text-gray-600"
                    }`}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
