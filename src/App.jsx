import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import NavDots from './components/NavDots';
import Card01 from './components/cards/Card01';
import Card02 from './components/cards/Card02';
import Card03 from './components/cards/Card03';
import Card04 from './components/cards/Card04';
import Card05 from './components/cards/Card05';
import Card06 from './components/cards/Card06';
import Card07 from './components/cards/Card07';

const CARDS = [Card01, Card02, Card03, Card04, Card05, Card06, Card07];

export default function App() {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = cardRefs.current.indexOf(entry.target);
            if (idx !== -1) setActiveCard(idx);
          }
        });
      },
      { root, threshold: 0.5 }
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goToCard(Math.min(activeCard + 1, CARDS.length - 1));
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToCard(Math.max(activeCard - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCard]);

  const goToCard = (idx) => {
    cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative bg-app-bg">
      <div className="fixed top-0 left-0 w-full h-1 bg-white/5 z-50">
        <motion.div
          className="h-full bg-gold origin-left"
          animate={{ scaleX: (activeCard + 1) / CARDS.length }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ transformOrigin: 'left' }}
        />
      </div>

      <NavDots total={CARDS.length} activeCard={activeCard} onDotClick={goToCard} />

      <div
        ref={containerRef}
        className="h-screen overflow-y-scroll scrollbar-hide"
        style={{ scrollSnapType: 'y mandatory' }}
      >
        {CARDS.map((CardComponent, i) => (
          <div
            key={i}
            ref={(el) => (cardRefs.current[i] = el)}
            style={{ scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
          >
            <CardComponent isActive={activeCard === i} />
          </div>
        ))}
      </div>
    </div>
  );
}
