import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card01({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      {/* Itaewon street silhouette with magenta neon bleed */}
      <div className="absolute inset-0 overflow-hidden">
        <svg viewBox="0 0 400 800" className="w-full h-full" preserveAspectRatio="xMidYMax slice">
          <defs>
            <linearGradient id="neonBleed1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#d946ef" stopOpacity="0" />
              <stop offset="100%" stopColor="#d946ef" stopOpacity="0.35" />
            </linearGradient>
            <linearGradient id="neonBleed2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a21caf" stopOpacity="0" />
              <stop offset="100%" stopColor="#a21caf" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="400" height="800" fill="url(#neonBleed1)" />
          {/* building silhouettes */}
          <g fill="#0c0c15" stroke="rgba(217,70,239,0.25)" strokeWidth="1">
            <rect x="0" y="520" width="90" height="280" />
            <rect x="95" y="460" width="70" height="340" />
            <rect x="170" y="560" width="110" height="240" />
            <rect x="285" y="480" width="60" height="320" />
            <rect x="350" y="540" width="50" height="260" />
          </g>
          {/* neon window glows */}
          <motion.g
            animate={isActive ? { opacity: [0.4, 1, 0.5, 0.9, 0.4] } : { opacity: 0.4 }}
            transition={isActive ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
          >
            <rect x="15" y="560" width="18" height="18" fill="#f0abfc" />
            <rect x="55" y="600" width="18" height="18" fill="#d946ef" />
            <rect x="115" y="500" width="16" height="16" fill="#f0abfc" />
            <rect x="190" y="600" width="20" height="20" fill="#d946ef" />
            <rect x="240" y="640" width="16" height="16" fill="#f0abfc" />
            <rect x="300" y="520" width="18" height="18" fill="#d946ef" />
            <rect x="360" y="580" width="16" height="16" fill="#f0abfc" />
          </motion.g>
          <rect x="0" y="0" width="400" height="800" fill="url(#neonBleed2)" />
        </svg>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="relative px-8 max-w-md mx-auto w-full text-center"
      >
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-xs tracking-widest text-gold/40 font-medium">01 / 07</span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-6 text-4xl sm:text-5xl font-black leading-tight gold-text"
          style={{ filter: 'drop-shadow(0 0 18px rgba(217,70,239,0.45))' }}
        >
          Tonight, we go until sunrise.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-6 text-base sm:text-lg text-text-primary/80 font-light"
        >
          From one slice of pizza to a club peak to whiskey at dawn.
        </motion.p>
      </motion.div>
    </section>
  );
}
