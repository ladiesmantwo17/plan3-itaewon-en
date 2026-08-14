import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const STOPS = [
  { x: 20, y: 90, color: '#a21caf', label: 'Pizza' },
  { x: 65, y: 40, color: '#d946ef', label: 'Beer Pong' },
  { x: 130, y: 15, color: '#f0abfc', label: 'Club Peak' },
  { x: 195, y: 40, color: '#d946ef', label: 'Poker/Kart' },
  { x: 240, y: 90, color: '#c9752c', label: 'Whiskey' },
];

export default function Card07({ isActive }) {
  const pathD = `M${STOPS.map((s) => `${s.x},${s.y}`).join(' L')}`;

  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full text-center"
      >
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-xs tracking-widest text-gold/40 font-medium">07 / 07</span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mt-4 text-3xl sm:text-4xl font-black leading-tight"
        >
          This wasn't a night.<br />
          It was a <span className="gold-text">climax</span>.
        </motion.h2>

        {/* Visual: neon timeline connecting five scenes */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-8 flex justify-center">
          <svg width="260" height="110" viewBox="0 0 260 110" fill="none">
            <motion.path
              d={pathD}
              fill="none"
              stroke="#d946ef"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isActive ? 1 : 0 }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
            {STOPS.map((s, i) => (
              <motion.circle
                key={i}
                cx={s.x}
                cy={s.y}
                r={i === 2 ? 7 : 5}
                fill={s.color}
                initial={{ opacity: 0, scale: 0 }}
                animate={isActive ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.2 }}
                style={{
                  filter: i === 2 ? 'drop-shadow(0 0 8px rgba(240,171,252,0.9))' : 'none',
                }}
              />
            ))}
          </svg>
        </motion.div>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mt-6 text-lg sm:text-xl font-semibold text-text-primary"
        >
          From pizza to a club peak to whiskey at dawn — one complete arc.
        </motion.p>

        <motion.p
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mt-4 text-sm sm:text-base text-gold-light/80 font-light"
        >
          If you want the wildest night, the answer's already clear.
        </motion.p>
      </motion.div>
    </section>
  );
}
