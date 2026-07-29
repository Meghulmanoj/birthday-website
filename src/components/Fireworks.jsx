import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function Fireworks() {
  useEffect(() => {
    const duration = 12000;
    const end = Date.now() + duration;

    const interval = setInterval(() => {
      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }

      confetti({
        particleCount: 80,
        spread: 120,
        startVelocity: 55,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.5,
        },
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return null;
}