import React from "react";
import { motion } from "framer-motion";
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
  const services = [
    {
      title: "Bridal Makeup",
      desc: "Transform your special day with flawless bridal makeup crafted to suit your style and personality. We ensure a radiant look that lasts through every ceremony.",
      img: "https://source.unsplash.com/400x300/?bridal,makeup",
    },
    {
      title: "Hair Styling",
      desc: "Trendy cuts, smooth blowouts, or intricate braids — our hairstyling services add glam to your look while maintaining hair health.",
      img: "https://source.unsplash.com/400x300/?hair,salon",
    },
    {
      title: "Skin Care",
      desc: "Rejuvenate with facials, clean-ups, and treatments that restore your skin’s natural glow using premium organic products.",
      img: "https://source.unsplash.com/400x300/?spa,skincare",
    },
    {
      title: "Nail Art",
      desc: "From elegant French tips to creative gel art, our nail services keep your hands looking chic and stylish.",
      img: "https://source.unsplash.com/400x300/?nails,beauty",
    },
    {
      title: "Spa Therapy",
      desc: "Relax and unwind with our soothing spa treatments that combine luxury and therapeutic benefits.",
      img: "https://source.unsplash.com/400x300/?spa,massage",
    },
    {
      title: "Party Makeup",
      desc: "Be the star of any event with our quick and glamorous party makeup services tailored to your preferences.",
      img: "https://source.unsplash.com/400x300/?party,makeup",
    },
    {
      title: "Hair Coloring",
      desc: "Express yourself with vibrant hair colors, subtle highlights, or balayage styles crafted by our professionals.",
      img: "https://source.unsplash.com/400x300/?haircolor,dye",
    },
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-pink-900 via-black to-red-900 text-white overflow-hidden">
      {/* Floating blobs */}
      <FloatingBlob className="top-12 left-10 opacity-40" delay={0} />
      <FloatingBlob className="bottom-20 right-20 opacity-30" delay={2} />

      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-black/30 backdrop-blur-md fixed top-0 w-full z-50">
        <h1 className="text-2xl font-pacifico-regular font-bold text-pink-400">Sakshi Beauty Parlour</h1>
        <div className="space-x-6 text-lg">
          <a href="#services" className="hover:text-pink-400">Services</a>
          <a href="#contact" className="hover:text-pink-400">Contact</a>
          <a href="#about" className="hover:text-pink-400">About</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-pink-500/20 via-black/50 to-black z-0" />

        
        <div className="absolute bottom-20 right-12 flex flex-col items-center">
          {/* Rope/Line */}
          <div className="w-[1px] h-200 md:w-0.5 bg-pink-950"></div>

          {/* Swinging Image */}
          <motion.img
            src="/HeroSec.jpg"
            alt="bridal"
            className="w-36 h-36 object-cover rounded-3xl shadow-xl origin-top"
            animate={{ rotate: [-5, 5, -5] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>


        {/* Main Heading */}
        <motion.h2
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-7xl font-pacifico-regular text-pink-300 drop-shadow-2xl z-10"
        >
          Discover Your True Beauty
        </motion.h2>

        {/* Subtext with reveal */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 p-2 text-lg md:text-xl max-w-2xl text-gray-200 z-10"
        >
          At <span className="font-pacifico-regular text-pink-400 font-semibold">Sakshi Beauty Parlour</span>,
          we blend artistry and care to bring out the best in you. From bridal makeovers
          to everyday pampering, our team ensures you shine with confidence.
        </motion.p>
      </section>

      {/* Services Section */}
      <section
        id="services"
        className="relative py-20 bg-gradient-to-br from-pink-900 via-black to-red-900 text-white overflow-hidden"
      >
        {/* Animated Background Elements */}
        <motion.div
          className="absolute -top-20 -left-20 opacity-30"
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="300" height="300" viewBox="0 0 200 200">
            <path
              fill="#ec4899"
              d="M44.5,-70.2C56.8,-62.4,66.2,-49.6,73.1,-35.4C80,-21.2,84.5,-5.6,82.9,9.9C81.4,25.4,73.7,40.8,62.1,52.4C50.4,63.9,34.7,71.5,18.4,75.7C2.1,79.8,-14.8,80.5,-29.6,74C-44.5,67.4,-57.2,53.5,-65.7,38C-74.2,22.5,-78.6,5.4,-76.5,-10.9C-74.4,-27.1,-65.9,-42.4,-52.8,-50.7C-39.8,-59.1,-22.2,-60.6,-5.3,-55.5C11.6,-50.4,23.2,-38,44.5,-70.2Z"
              transform="translate(100 100)"
            />
          </svg>
        </motion.div>

        <motion.div
          className="absolute bottom-0 right-0 opacity-20"
          animate={{ x: [0, -40, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="400" height="200" viewBox="0 0 500 200">
            <path
              d="M0,100 Q150,200 300,100 T600,100"
              stroke="#f472b6"
              strokeWidth="4"
              fill="transparent"
            />
          </svg>
        </motion.div>

        {/* Section Title */}
        <div className="relative max-w-6xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-pink-400 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Explore our range of beauty services designed to pamper, refresh, and transform you.
          </p>
        </div>

        {/* Scrollable Cards */}
        <div className="relative max-w-6xl mx-auto mt-12 px-6">
          <div className="flex gap-8 overflow-x-scroll no-scrollbar pb-4">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="w-[420px] bg-pink-900/40 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition flex-shrink-0"
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-2xl font-pacifico-regular font-semibold text-pink-300 mb-2">
                    {service.title}
                  </h4>
                  <p className="text-gray-300 text-sm">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer id="contact" className="bg-black/50 backdrop-blur-md py-16 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">
          {/* Map */}
          <div className="flex justify-center">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.4598900432134!2d77.97671607577844!3d30.280966774805435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39092b168d28677b%3A0x2281423386cef7d0!2sSakshi%20Beauty%20Parlour!5e0!3m2!1sen!2sin!4v1757484590861!5m2!1sen!2sin" 

              width="400"
              height="300"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              className="rounded-lg shadow-lg"
            ></iframe>
          </div>

          {/* Contact Info */}
          <div className="text-left flex flex-col justify-between h-full">
            <h4 className="text-3xl font-bold text-pink-400 mb-4">Contact Us</h4>
            <p className="mb-2">📍 Address: Sakshi Beauty Parlour, Chandrabani , Dehradun</p>
            <p className="mb-2">📞 Phone: +91 9876543210</p>
            <p className="mb-4">✉️ Email: contact@sakshibeauty.in</p>
            <div className="flex space-x-6 text-xl">
              <a href="#" className="hover:text-pink-400">🌐</a>
              <a href="#" className="hover:text-pink-400">📘</a>
              <a href="#" className="hover:text-pink-400">📸</a>
              <a href="#" className="hover:text-pink-400">🐦</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
