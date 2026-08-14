import { motion } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export default function Card03({ isActive }) {
  return (
    <section className="card-section bg-app-bg">
      {/* magenta neon splash */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-20 -left-20 w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(217,70,239,0.35) 0%, rgba(217,70,239,0) 70%)' }}
          animate={isActive ? { opacity: [0.5, 0.9, 0.5] } : { opacity: 0.5 }}
          transition={isActive ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.4 }}
        />
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        animate={isActive ? 'visible' : 'hidden'}
        className="relative px-8 max-w-md mx-auto w-full"
      >
        <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
          <span className="text-xs tracking-widest text-gold/40 font-medium">03 / 07</span>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mt-4 text-3xl font-bold leading-snug"
        >
          Thursday Party — <span className="gold-text">pure chaos begins</span>
        </motion.h2>

        {/* Visual: tequila shot + beer pong table + mic */}
        <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mt-8 flex justify-center">
          <svg width="240" height="140" viewBox="0 0 240 140" fill="none">
            {/* beer pong table */}
            <g transform="translate(20,70)">
              <rect x="0" y="0" width="140" height="16" rx="2" fill="#0c0c15" stroke="#d946ef" strokeWidth="2" />
              {[0, 20, 40, 120, 140].map((x, i) => (
                <circle key={i} cx={10 + x * 0.86} cy="8" r="4" fill="none" stroke="#f0abfc" strokeWidth="1.5" />
              ))}
            </g>

            {/* tequila shot glass overlapping table */}
            <g transform="translate(55,25)">
              <path d="M0 0 L26 0 L21 40 L5 40 Z" fill="#0c0c15" stroke="#d946ef" strokeWidth="2" />
              <rect x="3" y="14" width="20" height="24" fill="#f0abfc" opacity="0.6" />
            </g>

            {/* microphone icon */}
            <g transform="translate(175,20)">
              <rect x="8" y="0" width="14" height="26" rx="7" fill="none" stroke="#d946ef" strokeWidth="2" />
              <path d="M2 22 Q2 40 15 40 Q28 40 28 22" fill="none" stroke="#f0abfc" strokeWidth="2" />
              <line x1="15" y1="40" x2="15" y2="52" stroke="#f0abfc" strokeWidth="2" />
              <line x1="6" y1="52" x2="24" y2="52" stroke="#f0abfc" strokeWidth="2" />
            </g>
          </svg>
        </motion.div>

        <motion.div variants={fadeUp} transition={{ duration: 0.5 }} className="mt-8 space-y-3 text-sm sm:text-base text-text-primary/85">
          <p><span className="text-gold-light font-medium">Where:</span> Thursday Party</p>
          <p><span className="text-gold-light font-medium">Menu/Activity:</span> tequila shots, beer, beer pong matches</p>
          <p><span className="text-gold-light font-medium">Vibe:</span> crowd-wide singalong anthems</p>
          <p><span className="text-gold-light font-medium">Purpose:</span> push the buzz and the energy to a peak, together</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
