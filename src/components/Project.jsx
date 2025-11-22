import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

// Projects data
const projects = [
  // {
  //   id: 2,
  //   title: "Airbnb Clone – Full-Stack Booking Platform",
  //   desc: "A complete booking system with user authentication, property listings, reviews & map integration.",
  //   tags: ["Node.js", "Express.js", "MongoDB", "EJS"],
  //   img: "/images/airbnb.png", // add your project screenshot
  //   live: "https://github.com/ayanshaikh-2310/wanderlust",
  //   code: "https://github.com/ayanshaikh-2310/wanderlust",
  // },
  {
    id: 1,
    title: "FK Recruitment Company Website (Client Project)",
    desc: "Modern business website with animations, Tailwind CSS & React components.",
    tags: ["React.js", "Tailwind CSS", "Framer Motion"],
    img: "/images/fk.png",
    live: "https://fkrecruitment.netlify.app/",
    code: "https://github.com/ayanshaikh-2310/f.k-recruitment", // if available or remove
  },
  {
    id: 2,
    title: "Gemini AI Chatbot",
    desc: "Real-time chatbot using Google Gemini API with streaming responses & chat history.",
    tags: ["React.js", "Gemini API", "WebSockets"],
    img: "/images/chatbot.png",
    live: "https://aichatbot23.netlify.app/",
    code: "https://github.com/ayanshaikh-2310/aichatbot",
  },
  {
    id: 3,
    title: "Airbnb Clone – Full-Stack Booking Platform",
    desc: "A complete booking system with user authentication, property listings, reviews & map integration.",
    tags: ["Node.js", "Express.js", "MongoDB", "EJS"],
    img: "/images/airbnb.png", // add your project screenshot
    live: "https://github.com/ayanshaikh-2310/wanderlust",
    code: "https://github.com/ayanshaikh-2310/wanderlust",
  },
  {
    id: 4,
    title: "MedGuide – Smart Medicine Information App",
    desc: "Multilingual medicine information web app with features like side effects, warnings & responsive search UI.",
    tags: ["HTML", "CSS", "JavaScript"],
    img: "/images/medguide.png",
    live: "https://ayanshaikh-2310.github.io/medguide/",
    code: "https://github.com/ayanshaikh-2310/medguide",
  },
];

// Projects Section
const Project = ({ darkMode }) => (
  <section id="projects" className="py-20 px-4">
    <div className="max-w-6xl mx-auto">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className={`text-3xl font-bold text-center mb-12 ${
          darkMode ? "text-white" : "text-gray-900"
        }`}
      >
        Featured Projects
      </motion.h2>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={stagger}
        className="grid md:grid-cols-2 gap-8"
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={fadeIn}
            whileHover={{ y: -10 }}
            className={`rounded-2xl overflow-hidden ${
              darkMode
                ? "bg-gray-800 border border-gray-700"
                : "bg-white shadow-xl"
            }`}
          >
            <div className="h-48 overflow-hidden">
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              <h3
                className={`text-xl font-bold mb-2 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {project.title}
              </h3>

              <p
                className={`mb-4 text-sm ${
                  darkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 text-xs rounded-full ${
                      darkMode
                        ? "bg-gray-700 text-gray-300"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.live && (
                  <motion.a
                    href={project.live}
                    target="_blank"
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium rounded-lg"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </motion.a>
                )}

                {project.code && (
                  <motion.a
                    href={project.code}
                    target="_blank"
                    whileHover={{ scale: 1.05 }}
                    className={`flex items-center gap-2 px-4 py-2 ${
                      darkMode
                        ? "bg-gray-700 text-white"
                        : "bg-gray-100 text-gray-700"
                    } text-sm font-medium rounded-lg`}
                  >
                    <Github size={16} /> Code
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Project;
