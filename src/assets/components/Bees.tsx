import { motion } from 'framer-motion';
import { Link } from "react-router-dom";
import lamie1 from "../images/lamie1.png"; // <-- your local image

const GIRLFRIEND_NAME = 'BooBear';

export default function BirthdaySite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-950 text-yellow-100 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative gold bokeh */}
      <GoldBokeh />

      <main className="z-10 max-w-3xl w-full">
        <div className="backdrop-blur-md bg-black/40 border border-yellow-700/30 rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
            {/* Image */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 120, damping: 12 }}
              className="w-40 h-40 md:w-56 md:h-56 rounded-xl overflow-hidden ring-2 ring-yellow-500/40"
            >
              <img
                src={lamie1}
                alt={`${GIRLFRIEND_NAME} portrait`}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Text and button */}
            <div className="flex-1 flex flex-col items-center text-center gap-4">
              <motion.h1
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="text-4xl md:text-5xl font-semibold tracking-tight text-yellow-200"
              >
                Happy Birthday, <span className="text-yellow-50">{GIRLFRIEND_NAME}!</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="text-lg md:text-xl text-yellow-100/90"
              >
                Another year brighter, bolder, and more magical. May your story this year be filled with smiles, surprises, and unstoppable joy.
              </motion.p>

              {/* Centered button */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex flex-col sm:flex-row gap-3 justify-center"
              >
                <Link
                  to="/surprise"
                  className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-yellow-500 text-black font-medium shadow-md hover:scale-105 transform transition"
                >
                  Open Your Surprise
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Heartbeat line + message card */}
          <motion.div
            id="surprise"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 p-6 rounded-xl bg-gradient-to-br from-black/30 to-gray-900/40 border border-yellow-700/20"
          >
            <HeartbeatLine />

            <p className="mt-4 text-yellow-100/90 text-center md:text-left">
            You carry so much love and kindness in your heart. It shows in every smile, every word, every little gesture. Here’s to a year as radiant and generous as you are.
            </p>

            <div className="mt-6 text-center md:text-left">
              <small className="text-yellow-200/70">— always, someone who adores you</small>
            </div>
          </motion.div>
        </div>

        {/* Footer note */}
        <div className="mt-6 text-center text-yellow-200/50">
          <small>Made for you</small>
        </div>
      </main>

      {/* Subtle floating hearts */}
      <FloatingHearts />
    </div>
  );
}

/* ----------------------------- Decorative components ----------------------------- */

function GoldBokeh() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg className="absolute -left-20 -top-24 opacity-30" width="500" height="500" viewBox="0 0 200 200" fill="none">
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="#fbe8c7" />
            <stop offset="100%" stopColor="#d4a94a" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="80" fill="url(#g1)" filter="url(#f)" />
      </svg>

      <div className="absolute -right-32 bottom-0 opacity-20 blur-3xl">
        <div className="w-60 h-60 rounded-full bg-gradient-to-br from-yellow-400/60 via-amber-400/30 to-transparent" />
      </div>
    </div>
  );
}

function HeartbeatLine() {
  return (
    <div className="flex items-center justify-center">
      <svg className="w-64 h-10" viewBox="0 0 200 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 20 H40 L50 10 L65 30 L85 20 H200" stroke="#d6a944" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <animate attributeName="stroke-dashoffset" values="0;200" dur="3s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
}

function FloatingHearts() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: 120 + i * 10, opacity: 0 }}
          animate={{ y: -120 - i * 30, opacity: [0, 1, 0] }}
          transition={{ duration: 6 + i, repeat: Infinity, delay: i * 0.6 }}
          className="absolute"
          style={{ left: `${10 + i * 15}%` }}
        >
          <Heart size={22 + (i % 3) * 6} />
        </motion.div>
      ))}
    </div>
  );
}

function Heart({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21s-7.5-4.8-9.3-8.1C-0.2 6.3 5.1 3 7.4 5.5c1 1 1.6 2.3 4.6 2.3s3.6-1.3 4.6-2.3C18.9 3 24.2 6.3 21.3 12.9 19.5 16.2 12 21 12 21z" fill="#D6A944" />
    </svg>
  );
}
