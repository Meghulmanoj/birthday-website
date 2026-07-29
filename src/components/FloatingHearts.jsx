export default function FloatingHearts() {
  const hearts = Array.from({ length: 25 });

  return (
    <>
      {hearts.map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDuration: `${6 + Math.random() * 8}s`,
            animationDelay: `${Math.random() * 6}s`,
            fontSize: `${18 + Math.random() * 20}px`,
          }}
        >
          ❤️
        </span>
      ))}
    </>
  );
}