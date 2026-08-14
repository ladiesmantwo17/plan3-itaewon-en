import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card02({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="px-8 max-w-md mx-auto w-full"
      >
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-xs tracking-widest text-gold/40 font-medium">02 / 07</span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mt-4 text-3xl font-bold leading-snug"
        >
          Itaewon — starting the engine with{' '}
          <span className="gold-text">a huge slice</span>
        </motion.h2>

        {/* Visual: pizza slice + beer glass, neon sign lines */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-8 flex justify-center">
          <svg width="220" height="150" viewBox="0 0 220 150" fill="none">
            {/* neon sign lines */}
            <line x1="10" y1="15" x2="60" y2="15" stroke="#a21caf" strokeWidth="2" opacity="0.5" />
            <line x1="160" y1="10" x2="210" y2="10" stroke="#d946ef" strokeWidth="2" opacity="0.5" />
            <line x1="180" y1="25" x2="210" y2="25" stroke="#f0abfc" strokeWidth="2" opacity="0.4" />

            {/* pizza slice */}
            <g transform="translate(35,45)">
              <path d="M0 60 L35 0 L70 60 Z" fill="#0c0c15" stroke="#d946ef" strokeWidth="2" />
              <circle cx="35" cy="30" r="4" fill="#f0abfc" />
              <circle cx="22" cy="42" r="3.5" fill="#f0abfc" />
              <circle cx="48" cy="42" r="3.5" fill="#f0abfc" />
              <path d="M0 60 L70 60 L35 68 Z" fill="#a21caf" opacity="0.6" />
            </g>

            {/* beer glass */}
            <g transform="translate(135,35)">
              <path d="M0 10 L40 10 L36 80 L4 80 Z" fill="none" stroke="#d946ef" strokeWidth="2" />
              <path d="M2 10 L38 10 L35 30 L5 30 Z" fill="#f0abfc" opacity="0.7" />
              <rect x="4" y="30" width="32" height="45" fill="#d946ef" opacity="0.15" />
            </g>
          </svg>
        </motion.div>

        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-8 space-y-3 text-sm sm:text-base text-text-primary/85">
          <p><span className="text-gold-light font-medium">Where:</span> Itaewon</p>
          <p><span className="text-gold-light font-medium">Menu:</span> huge slices of hot pizza + cold draft beer</p>
          <p><span className="text-gold-light font-medium">Purpose:</span> carb up and set the stage for the night ahead</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
