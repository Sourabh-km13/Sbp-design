import { motion } from "framer-motion"

export default function HomeSection() {
  return (
    <>

      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-black/30 backdrop-blur-md fixed top-0 w-full z-50">
        <h1 className="text-2xl font-pacifico-regular font-bold text-pink-400">Sakshi Beauty Parlour</h1>
        <div className="space-x-6 text-lg">
          <a href="#services" className="hover:text-pink-400 transition-colors duration-200">Services</a>
          <a href="#contact" className="hover:text-pink-400 transition-colors duration-200">Contact</a>
          <a href="#about" className="hover:text-pink-400 transition-colors duration-200">About</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center items-center text-center overflow-hidden">
        {/* Background Hero Image */}
        <img
          src="/HeroImg.jpeg"
          alt="Salon Background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/60 to-black z-0" />

        {/* Floating Swinging Image with Rope */}
        <div className="absolute bottom-20 right-12 flex flex-col items-center z-10">
          {/* Rope/Line */}
          <div className="w-[1px] h-screen bg-pink-800"></div>

          {/* Swinging Image */}
          <motion.img
            src="/HeroSec.jpg"
            alt="bridal"
            className="w-20 h-20 md:w-36 md:h-36 border-4 border-pink-300/30 rounded-full shadow-[0_0_40px_rgba(236,72,153,0.6)] origin-top"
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
          className="text-6xl md:text-7xl font-pacifico-regular text-pink-400 drop-shadow-2xl z-10"
        >
          Discover Your True Beauty
        </motion.h2>

        {/* Subtext */}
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

    </>
  )
}
