
import { motion } from "framer-motion";
import HomePage from "./pages/HomePage";
// Floating SVG background elements
const FloatingBlob = ({ className, delay }) => (
  <motion.div
    className={`absolute ${className}`}
    animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
    transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
  >
    <svg width="120" height="120" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="#ec4899"
        d="M44.5,-70.2C56.8,-62.4,66.2,-49.6,73.1,-35.4C80,-21.2,84.5,-5.6,82.9,9.9C81.4,25.4,73.7,40.8,62.1,52.4C50.4,63.9,34.7,71.5,18.4,75.7C2.1,79.8,-14.8,80.5,-29.6,74C-44.5,67.4,-57.2,53.5,-65.7,38C-74.2,22.5,-78.6,5.4,-76.5,-10.9C-74.4,-27.1,-65.9,-42.4,-52.8,-50.7C-39.8,-59.1,-22.2,-60.6,-5.3,-55.5C11.6,-50.4,23.2,-38,44.5,-70.2Z"
        transform="translate(100 100)"
      />
    </svg>
  </motion.div>
);

function App() {
  

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-900 via-black to-red-900 text-white overflow-hidden">
      {/* Floating blobs */}
      <FloatingBlob className="top-12 left-10 opacity-40" delay={0} />
      <FloatingBlob className="bottom-20 right-20 opacity-30" delay={2} />
      <HomePage/>
      
    </div>
  );
}

export default App;
