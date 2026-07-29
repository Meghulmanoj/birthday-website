import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import StarryBackground from "../components/StarryBackground";
import FloatingHearts from "../components/FloatingHearts";

export default function Video() {
  return (
    <>
      <StarryBackground />
      <FloatingHearts />

      <div className="page video-page">

        <motion.div
          className="video-card"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <h1 className="video-title">
            🎥 A Little Message For You ❤️
          </h1>

          <p className="video-text">
            Press play whenever you're ready...
          </p>

         
         <video
  className="birthday-video"
  controls
  playsInline
  preload="metadata"
>
  <source src="/video/birthday.mp4" type="video/mp4" />
  Your browser doesn't support the video tag.
</video>
         

          <Link to="/gallery">
            <button className="next-btn">
              Our Beautiful Memories 📸
            </button>
          </Link>

        </motion.div>

      </div>
    </>
  );
}