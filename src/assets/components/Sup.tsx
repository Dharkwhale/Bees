import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Surprise() {
  const navigate = useNavigate();
  const emojis = ["❤️", "💖", "💕", "💘", "😍", "😘"];

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      navigate("/");
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black text-yellow-200 z-50 overflow-hidden"
      onClick={handleOverlayClick}
    >
      {/* Floating emojis */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-4xl"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1.5, 1],
            opacity: [0, 1, 0],
            y: [0, -100],
          }}
          transition={{
            duration: 2,
            delay: Math.random() * 2,
            repeat: Infinity,
          }}
        >
          {emojis[Math.floor(Math.random() * emojis.length)]}
        </motion.span>
      ))}

      {/* Centered surprise content */}
      <motion.h1
        className="text-6xl font-bold text-yellow-300 z-10"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 100 }}
      >
        +1 🎂💛
      </motion.h1>
    </div>
  );
}

export default Surprise;
