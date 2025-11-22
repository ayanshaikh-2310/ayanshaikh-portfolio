import { useState, useRef } from "react";
import MagneticButton from "../Animation/MagneticButton";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Mail, Star } from "lucide-react";

const Contact = ({ darkMode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name) e.name = "Required";
    if (!form.email) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.message) e.message = "Required";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length === 0) {
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 3000);
    } else setErrors(errs);
  };

  const inputClass = (field) =>
    `w-full px-5 py-4 rounded-2xl ${
      darkMode
        ? "bg-gray-800/50 border-gray-700 text-white placeholder-gray-500"
        : "bg-white border-gray-200 text-gray-900"
    } border-2 outline-none transition-all ${
      focused === field
        ? "border-purple-500 shadow-lg shadow-purple-500/10"
        : ""
    } ${errors[field] ? "border-red-500" : ""}`;

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-32 px-4 relative ${
        darkMode ? "bg-gray-800/30" : "bg-gray-50"
      }`}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-500 text-sm font-semibold mb-4">
            Contact
          </span>
          <h2
            className={`text-4xl md:text-5xl font-black mb-4 ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            Let's Work{" "}
            <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
              Together
            </span>
          </h2>
          <p
            className={`text-lg ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Have a project in mind? Let's create something amazing!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className={`p-8 md:p-12 rounded-3xl ${
            darkMode
              ? "bg-gray-900/50 border-gray-700"
              : "bg-white border-gray-200"
          } border backdrop-blur-sm`}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <motion.div whileTap={{ scale: 0.99 }}>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    setErrors({ ...errors, name: "" });
                  }}
                  className={inputClass("name")}
                />
                <AnimatePresence>
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-500 text-sm mt-2"
                    >
                      {errors.name}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
              <motion.div whileTap={{ scale: 0.99 }}>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={form.email}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    setErrors({ ...errors, email: "" });
                  }}
                  className={inputClass("email")}
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-red-500 text-sm mt-2"
                    >
                      {errors.email}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>
            <motion.div whileTap={{ scale: 0.99 }}>
              <textarea
                rows={5}
                placeholder="Your Message"
                value={form.message}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                  setErrors({ ...errors, message: "" });
                }}
                className={`${inputClass("message")} resize-none`}
              />
              <AnimatePresence>
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-500 text-sm mt-2"
                  >
                    {errors.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
            <MagneticButton
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 bg-size-200 hover:bg-pos-100 text-white font-bold rounded-2xl shadow-2xl shadow-purple-500/25 transition-all relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {sent ? (
                  <>
                    <Star className="animate-spin" size={20} /> Message Sent!
                  </>
                ) : (
                  <>
                    <Mail size={20} /> Send Message
                  </>
                )}
              </span>
              <motion.div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </MagneticButton>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
export default Contact;
