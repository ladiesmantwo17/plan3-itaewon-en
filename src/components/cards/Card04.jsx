import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card04({ isActive }) {
  return (
    <section
      className="card-section"
      style={{
        background: 'radial-gradient(circle at 50% 40%, #3a0a3f 0%, #1a0620 45%, #06060b 100%)',
      }}
    >
      {/* dance-floor light beams */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
          {[60, 130, 200, 270, 340].map((x, i) => (
            <motion.polygon
              key={i}
              points={`${x - 10},0 ${x + 10},0 ${x + 90},800 ${x - 90},800`}
              fill={i % 2 === 0 ? 'rgba(240,171,252,0.10)' : 'rgba(217,70,239,0.14)'}
              animate={isActive ? { opacity: [0.3, 0.9, 0.3] } : { opacity: 0.3 }}
              transition={
                isActive
                  ? { duration: 1.6 + i * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }
                  : { duration: 0.4 }
              }
            />
          ))}
        </svg>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="relative px-8 max-w-md mx-auto w-full"
      >
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-xs tracking-widest text-gold-light/60 font-medium">04 / 07</span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mt-4 text-3xl font-black leading-snug"
          style={{ filter: 'drop-shadow(0 0 24px rgba(240,171,252,0.6))' }}
        >
          <span className="gold-text">The Mansion</span> — peak time, back in the 2000s
        </motion.h2>

        {/* Visual: soundwaves from speaker + light beams */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-8 flex justify-center">
          <svg width="220" height="150" viewBox="0 0 220 150" fill="none">
            {/* speaker */}
            <g transform="translate(70,45)">
              <rect x="0" y="0" width="60" height="60" rx="6" fill="#1a0620" stroke="#f0abfc" strokeWidth="2" />
              <circle cx="30" cy="20" r="8" fill="none" stroke="#f0abfc" strokeWidth="2" />
              <circle cx="30" cy="42" r="13" fill="none" stroke="#d946ef" strokeWidth="2" />
              <circle cx="30" cy="42" r="6" fill="#d946ef" />
            </g>
            {/* soundwaves radiating */}
            {[24, 34, 44, 54].map((r, i) => (
              <motion.circle
                key={i}
                cx="100"
                cy="87"
                r={r}
                fill="none"
                stroke="#f0abfc"
                strokeWidth="1.5"
                animate={isActive ? { opacity: [0, 0.7, 0], scale: [0.9, 1.15, 0.9] } : { opacity: 0.3 }}
                transition={
                  isActive
                    ? { duration: 2, repeat: Infinity, ease: 'easeOut', delay: i * 0.25 }
                    : { duration: 0.4 }
                }
                style={{ transformOrigin: '100px 87px' }}
              />
            ))}
          </svg>
        </motion.div>

        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-8 space-y-3 text-sm sm:text-base text-text-primary/90">
          <p><span className="text-gold-light font-medium">Where:</span> The Mansion</p>
          <p><span className="text-gold-light font-medium">Sound:</span> 2000s classics (Black Eyed Peas and more)</p>
          <p><span className="text-gold-light font-medium">Vibe:</span> heavy bass, the peak of the night</p>
          <p><span className="text-gold-light font-medium">Purpose:</span> create the single most intense moment of the whole night</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
