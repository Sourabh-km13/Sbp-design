import { motion } from "framer-motion"
import BridalImg from "../assets/BridalMakeup.jpeg"

export default function InfoSection() {
  const services = [
    {
      title: "Bridal Makeup",
      desc: "Transform your special day with flawless bridal makeup crafted to suit your style and personality. We ensure a radiant look that lasts through every ceremony.",
      img: BridalImg,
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
    <>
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
                  className="w-full h-64 object-cover"
                  loading="lazy"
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
    </>
  )
}
