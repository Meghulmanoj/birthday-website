import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

import StarryBackground from "../components/StarryBackground";
import FloatingHearts from "../components/FloatingHearts";
import Fireworks from "../components/Fireworks";

export default function End() {

  useEffect(() => {

    const duration = 10000;
    const end = Date.now() + duration;

    const interval = setInterval(() => {

      if (Date.now() > end) {
        clearInterval(interval);
        return;
      }

      confetti({
        particleCount: 120,
        spread: 160,
        startVelocity: 60,
        origin: {
          x: Math.random(),
          y: Math.random() * 0.5,
        }
      });

    }, 500);

    return () => clearInterval(interval);

  }, []);

  return (
    <>
      <StarryBackground />
      <FloatingHearts />
      <Fireworks />

      <div className="page end-page">

        <motion.h1
          className="end-title"
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
           Happy Birthday ❤️
        </motion.h1>

        <motion.div
          className="cake"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="candles">

            <div className="candle">
              <span className="flame"></span>
            </div>

            <div className="candle">
              <span className="flame"></span>
            </div>

            <div className="candle">
              <span className="flame"></span>
            </div>

          </div>

          <div className="cake-top"></div>

          <div className="cake-bottom"></div>

        </motion.div>

        <motion.div
          className="end-message"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >

          <p>
            Thank you for being such an amazing person. ❤️
          </p>

          <p>
            Every memory with you is something I truly cherish.
          </p>

          <p>
            I hope this birthday brings endless happiness,
            beautiful adventures,
            and lots of smiles.
          </p>

          <p>
            Keep shining,
            keep smiling,
            and never stop being the wonderful person you are.
          </p>

          <h2>
            Happy Birthday Once Again 🎂❤️
          </h2>

        </motion.div>

      </div>
    </>
  );
}