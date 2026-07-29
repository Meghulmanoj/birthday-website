import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import StarryBackground from "../components/StarryBackground";
import FloatingHearts from "../components/FloatingHearts";

const photos = [
  "/images/images/1.jpg",
  "/images/images/2.jpg",
  "/images/images/3.jpg",
  "/images/images/4.jpg",
  "/images/images/5.jpg",
  "/images/images/6.jpg",
  "/images/images/7.jpg",
  
];

export default function Gallery() {

  const [selected, setSelected] = useState(null);

  return (
    <>
      <StarryBackground />
      <FloatingHearts />

      <div className="page gallery-page">

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="gallery-title"
        >
          📸 Our Beautiful Memories ❤️
        </motion.h1>

        <p className="gallery-subtitle">
          Every picture tells a story...
        </p>

        <div className="gallery-grid">

          {photos.map((photo, index) => (

            <motion.div
              className="photo-card"
              key={index}
              whileHover={{
                scale: 1.08,
                rotate: index % 2 === 0 ? -2 : 2,
              }}
              onClick={() => setSelected(photo)}
            >

              <img src={photo} alt="" />

              <p>Memory {index + 1}</p>

            </motion.div>

          ))}

        </div>

        <Link to="/end">
          <button className="next-btn">
            Final Surprise 🎁
          </button>
        </Link>

      </div>

      {selected && (
        <div
          className="lightbox"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            alt=""
            className="lightbox-image"
          />
        </div>
      )}
    </>
  );
}