import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card06({ isActive }) {
  return (
    <section
      className="card-section"
      style={{
        background: 'linear-gradient(180deg, #1a0620 0%, #2a1230 30%, #3a2a35 55%, #5a3a2a 80%, #7a4a1a 100%)',
      }}
    >
      {/* fading stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
          {[
            [40, 60], [90, 110], [150, 40], [210, 130], [260, 70],
            [320, 100], [370, 50], [60, 180], [180, 200], [300, 190],
          ].map(([x, y], i) => (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={1.5}
              fill="#f0ede6"
              animate={isActive ? { opacity: [0.2, 0.9, 0.2] } : { opacity: 0.4 }}
              transition={
                isActive
                  ? { duration: 2 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }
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
          <span className="text-xs tracking-widest text-gold-light/50 font-medium">06 / 07</span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mt-4 text-3xl font-bold leading-snug"
        >
          <span className="gold-text">Whiskey</span>, under the night sky
        </motion.h2>

        {/* Visual: whiskey glass silhouette on terrace */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-8 flex justify-center">
          <svg width="200" height="140" viewBox="0 0 200 140" fill="none">
            {/* terrace rail */}
            <line x1="10" y1="120" x2="190" y2="120" stroke="#d946ef" strokeWidth="1.5" opacity="0.4" />
            <line x1="10" y1="120" x2="10" y2="105" stroke="#d946ef" strokeWidth="1.5" opacity="0.4" />
            <line x1="190" y1="120" x2="190" y2="105" stroke="#d946ef" strokeWidth="1.5" opacity="0.4" />
            {/* whiskey glass */}
            <g transform="translate(75,50)">
              <rect x="0" y="10" width="50" height="45" rx="3" fill="none" stroke="#f0abfc" strokeWidth="2" />
              <rect x="3" y="30" width="44" height="22" fill="#c9752c" opacity="0.55" />
              <circle cx="15" cy="38" r="5" fill="none" stroke="#f0ede6" strokeWidth="1" opacity="0.5" />
            </g>
          </svg>
        </motion.div>

        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-8 space-y-3 text-sm sm:text-base text-text-primary/85">
          <p><span className="text-gold-light font-medium">Where:</span> the terrace</p>
          <p><span className="text-gold-light font-medium">Drinks:</span> whiskey + cold beer</p>
          <p><span className="text-gold-light font-medium">Vibe:</span> recapping the wildest moments as the night slowly fades</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
