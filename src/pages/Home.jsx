import { Link } from "react-router-dom";
import FlowerBouquet from "../components/FlowerBouquet";
import Fireworks from "../components/Fireworks";
import FloatingHearts from "../components/FloatingHearts";
import StarryBackground from "../components/StarryBackground";

export default function Home() {
  return (
    <>
      <StarryBackground />
      <Fireworks />
      <FloatingHearts />

      <div className="page home">

        <div className="moon"></div>

        <h1 className="birthday">
          Happy Birthday
        </h1>

        <h2 className="name">
          Achumma❤️
        </h2>

        <p className="quote">
          Today is all about celebrating someone truly special.
        </p>

        <Link to="/letter">
          <button>
            Open Your Surprise 🎁
          </button>
        </Link>

      </div>
    </>
  );
}