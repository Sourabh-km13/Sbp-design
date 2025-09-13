import Locator from "./Locator";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-r from-red-900 via-pink-900 to-black text-white py-16 px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        
        {/* Left - Map */}
        <div className="flex flex-col gap-4  bg-black/40 backdrop-blur-md showdow-lg rounded-2xl p-8">
          <h3 className="text-2xl font-semibold mb-2 text-pink-400">Find Us</h3>
          <Locator />
        </div>

        {/* Right - Contact Info with Dark Glass Effect */}
        <div className="flex flex-col justify-between h-full bg-black/40 backdrop-blur-md p-8 rounded-2xl shadow-lg">
          <div>
            <h3 className="text-2xl font-semibold text-pink-400 mb-6">Contact Us</h3>
            <div className="space-y-4 text-gray-200">
              <p className="flex items-center gap-3">
                <FaPhone className="text-pink-500" /> +91 98765 43210
              </p>
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-pink-500" /> info@mortgarages.in
              </p>
              <p>123 Garage Street, New Delhi, India</p>
            </div>
          </div>

          {/* Social Links aligned at bottom */}
          <div className="flex gap-5 mt-10">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-700 hover:bg-pink-600 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-700 hover:bg-pink-600 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-700 hover:bg-pink-600 transition"
            >
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-pink-700 mt-12 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Mort Garages India. All rights reserved.
      </div>
    </footer>
  );
}