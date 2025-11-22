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

// Glowing Cursor Trail
const CursorGlow = ({ darkMode }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <motion.div
      className="fixed pointer-events-none z-50 hidden md:block"
      animate={{ x: pos.x - 150, y: pos.y - 150, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
    >
      <div
        className={`w-72 h-72 rounded-full ${
          darkMode ? "bg-purple-500/10" : "bg-purple-500/5"
        } blur-3xl`}
      />
    </motion.div>
  );
};
export default CursorGlow;
