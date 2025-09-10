import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const textVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15, // delay each letter
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

function AnimatedText({ text, delayOffset = 0 }) {
  return (
    <h1 className="text-[5rem] font-extrabold leading-tight text-pink-300 drop-shadow-lg flex">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          custom={i + delayOffset}
          initial="hidden"
          animate="visible"
          variants={textVariant}
        >
          {char}
        </motion.span>
      ))}
    </h1>
  );
}

export default function HomeSection() {
  return (
    <div className="w-full h-screen flex flex-col bg-gradient-to-r from-black via-pink-900 to-black text-white">
      {/* Navbar */}
      <nav className="w-full flex justify-between items-center px-8 py-4 bg-black/50 fixed top-0 z-50">
        <div className="text-2xl font-bold text-pink-400">🚗 Mort</div>
        <div className="flex gap-6 items-center text-lg">
          <button className="hover:text-pink-400 transition">Home</button>
          <button className="hover:text-pink-400 transition">Services</button>
          <button className="hover:text-pink-400 transition">About</button>
          <button className="bg-pink-600 px-5 py-2 rounded-lg hover:bg-pink-700 transition">
            Contact
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex flex-1 mt-20">
        {/* Left Side - Smooth Reveal */}
        <div className="w-1/2 flex flex-col justify-center items-center gap-4">
          <AnimatedText text="Mort" />
          <AnimatedText text="Garages" delayOffset={5} />
          <AnimatedText text="India" delayOffset={12} />
        </div>

        {/* Right Side - Carousel */}
        <div className="w-1/2 h-full">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            className="w-full h-full rounded-l-2xl overflow-hidden shadow-2xl"
          >
            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d"
                alt="Car 1"
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1549924231-f129b911e442"
                alt="Car 2"
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
            <SwiperSlide>
              <img
                src="https://images.unsplash.com/photo-1613130859943-7d30c71e6a25"
                alt="Car 3"
                className="w-full h-full object-cover"
              />
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </div>
  );
}
