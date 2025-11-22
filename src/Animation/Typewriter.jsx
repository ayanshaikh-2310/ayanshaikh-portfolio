import { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useInView,
  AnimatePresence,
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
  Code,
  Sparkles,
  Zap,
  Star,
} from "lucide-react";

// Typewriter Effect
const Typewriter = ({ words, className, darkMode }) => {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[idx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(word.substring(0, text.length + 1));
          if (text === word) setTimeout(() => setDeleting(true), 2000);
        } else {
          setText(word.substring(0, text.length - 1));
          if (text === "") {
            setDeleting(false);
            setIdx((idx + 1) % words.length);
          }
        }
      },
      deleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, idx, words]);

  return (
    <span className={className}>
      {text}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.5, repeat: Infinity }}
        className={darkMode ? "text-purple-400" : "text-purple-600"}
      >
        |
      </motion.span>
    </span>
  );
};

export default Typewriter;
