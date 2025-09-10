import { motion } from "framer-motion";

function InfoSection() {
  const services = [
    { title: "Engine Repair", desc: "Expert engine diagnostics and repair." },
    { title: "Car Wash", desc: "Premium wash & detailing service." },
    { title: "Oil Change", desc: "High-quality oil & filter replacement." },
    { title: "Tire Service", desc: "Tire replacement, balancing & alignment." },
    { title: "Battery Service", desc: "Battery replacement & charging check." },
    { title: "AC Repair", desc: "Cooling system maintenance & gas refill." },
    { title: "Custom Mods", desc: "Upgrade your car with custom modifications." },
  ];

  return (
    <section className="w-full py-20 bg-black text-white">
      {/* Section Title */}
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-4xl font-bold text-pink-400 mb-4">
          About Mort Garages India
        </h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto">
          Mort Garages India has been a trusted name in automobile care, delivering top-notch services with modern technology and skilled professionals. We ensure your vehicle gets the best treatment — from essential repairs to custom modifications.
        </p>
      </div>

      {/* Services Cards - Horizontal Scroll */}
      <div className="max-w-6xl mx-auto mt-12 overflow-x-auto scrollbar-thin scrollbar-thumb-pink-600 scrollbar-track-gray-800">
        <div className="flex gap-6 w-max px-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="min-w-[300px] bg-gradient-to-br from-pink-800 to-red-900 p-6 rounded-2xl shadow-lg"
            >
              <h3 className="text-2xl font-semibold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-gray-200">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default InfoSection;
