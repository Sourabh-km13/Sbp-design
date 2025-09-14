
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
      <footer id="contact" className="bg-black/50 backdrop-blur-md py-16 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 items-center">
          {/* Map */}
          <div className="flex justify-center">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3445.4598900432134!2d77.97671607577844!3d30.280966774805435!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39092b168d28677b%3A0x2281423386cef7d0!2sSakshi%20Beauty%20Parlour!5e0!3m2!1sen!2sin!4v1757484590861!5m2!1sen!2sin" 

              width="400"
              height="300"
              allowFullScreen=""
              loading="lazy"
              className="rounded-lg shadow-lg border-2 border-white hover:border-pink-400 transition-colors duration-200"
            ></iframe>
          </div>

          {/* Contact Info */}
          <div className="text-left flex flex-col justify-between h-full">
            <h4 className="text-3xl font-bold text-pink-400 mb-4">Contact Us</h4>
            <p className="mb-2">📍 Address: Sakshi Beauty Parlour, Chandrabani , Dehradun</p>
            <p className="mb-2">📞 Phone: +91 9876543210</p>
            <p className="mb-4">✉️ Email: contact@sakshibeauty.in</p>
            <div className="flex space-x-6 text-xl">
              <a href="#" className="hover:text-pink-400 transition-colors duration-200"><FaEnvelope/></a>
              <a href="#" className="hover:text-pink-400 transition-colors duration-200"><FaFacebookF/></a>
              <a href="#" className="hover:text-pink-400 transition-colors duration-200"><FaInstagram/></a>
              <a href="#" className="hover:text-pink-400 transition-colors duration-200"><FaTwitter/></a>
            </div>
          </div>
        </div>
      </footer>
  )
}