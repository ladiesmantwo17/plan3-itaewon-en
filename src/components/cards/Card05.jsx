import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card05({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full"
      >
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-xs tracking-widest text-gold/40 font-medium">05 / 07</span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mt-4 text-3xl font-bold leading-snug"
        >
          Adrenaline still pumping — <span className="gold-text">straight back home</span>
        </motion.h2>

        {/* Visual: poker chips + game controller with club-light afterimage */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-8 flex justify-center">
          <svg width="240" height="140" viewBox="0 0 240 140" fill="none">
            {/* club-light afterimage glow */}
            <motion.ellipse
              cx="120"
              cy="70"
              rx="100"
              ry="55"
              fill="url(#glow5)"
              animate={isActive ? { opacity: [0.3, 0.6, 0.3] } : { opacity: 0.3 }}
              transition={isActive ? { duration: 2.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
            />
            <defs>
              <radialGradient id="glow5" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#d946ef" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#d946ef" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* poker chips stack */}
            <g transform="translate(30,55)">
              <ellipse cx="30" cy="45" rx="30" ry="10" fill="none" stroke="#d946ef" strokeWidth="2" />
              <ellipse cx="30" cy="32" rx="30" ry="10" fill="#0c0c15" stroke="#f0abfc" strokeWidth="2" />
              <ellipse cx="30" cy="19" rx="30" ry="10" fill="#0c0c15" stroke="#d946ef" strokeWidth="2" />
              <ellipse cx="30" cy="6" rx="30" ry="10" fill="#0c0c15" stroke="#f0abfc" strokeWidth="2" />
            </g>

            {/* game controller */}
            <g transform="translate(120,50)">
              <rect x="0" y="10" width="90" height="40" rx="20" fill="#0c0c15" stroke="#d946ef" strokeWidth="2" />
              <circle cx="20" cy="30" r="5" fill="none" stroke="#f0abfc" strokeWidth="1.5" />
              <line x1="14" y1="30" x2="26" y2="30" stroke="#f0abfc" strokeWidth="1.5" />
              <line x1="20" y1="24" x2="20" y2="36" stroke="#f0abfc" strokeWidth="1.5" />
              <circle cx="68" cy="24" r="4" fill="#f0abfc" />
              <circle cx="78" cy="34" r="4" fill="#d946ef" />
            </g>
          </svg>
        </motion.div>

        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-8 space-y-3 text-sm sm:text-base text-text-primary/85">
          <p><span className="text-gold-light font-medium">Poker:</span> the betting keeps going</p>
          <p><span className="text-gold-light font-medium">Mario Kart:</span> club-level competitive energy, carried indoors</p>
          <p><span className="text-gold-light font-medium">Purpose:</span> channel the night's excitement into house games</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
