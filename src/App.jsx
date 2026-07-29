import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Letter from "./pages/Letter";
import Video from "./pages/Video";
import Gallery from "./pages/Gallery";
import End from "./pages/End";

import "./App.css";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/letter" element={<Letter />} />
      <Route path="/video" element={<Video />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/end" element={<End />} />
    </Routes>
  );
}