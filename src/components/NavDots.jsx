export default function NavDots({ total, activeCard, onDotClick }) {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {Array.from({ length: total }).map((_, i) => {
        const isActive = activeCard === i;
        return (
          <button
            key={i}
            aria-label={`Go to card ${i + 1}`}
            onClick={() => onDotClick(i)}
            className={`rounded-full transition-all duration-300 border ${
              isActive
                ? 'w-3 h-3 bg-gold border-gold ring-2 ring-gold/40'
                : 'w-2 h-2 bg-text-muted/40 border-transparent hover:bg-text-muted/70'
            }`}
          />
        );
      })}
    </div>
  );
}
