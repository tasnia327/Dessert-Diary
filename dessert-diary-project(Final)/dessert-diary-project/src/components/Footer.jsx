import { Facebook, Instagram, Twitter } from "lucide-react";
import Logo from "../assets/react.svg"; // Replace with your dessert logo

function Footer() {
  return (
    <footer className="bg-rose-900 text-gray-100 font-poppins">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

        {/* CONTACT INFORMATION */}
        <div>
          <h2 className="text-xl font-bold mb-4 tracking-wide">Contact Us</h2>
          <p>12 Sweet Lane</p>
          <p>Chittagong, Bangladesh</p>
          <p className="mt-2">+880 1234 567890</p>
          <p className="mt-1">hello@dessertdiary.com</p>
        </div>

        {/* ABOUT US */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold mb-4 flex items-center justify-center md:justify-start gap-2 tracking-wide">
            <img src={Logo} alt="Logo" className="w-8 h-8" />
            About Us
          </h2>
          <p className="text-gray-200 leading-relaxed">
            Dessert Diary creates handcrafted desserts in Chittagong that bring joy to every celebration.
            We blend traditional recipes with modern flavors for birthdays, weddings, or any sweet occasion.
          </p>
        </div>

        {/* FOLLOW & SUBSCRIBE */}
        <div>
          <h2 className="text-xl font-bold mb-4 tracking-wide">Follow & Subscribe</h2>
          <div className="flex items-center gap-4 mb-4">
            <a href="#" className="p-2 rounded-full bg-rose-800 hover:bg-pink-500 transition text-white shadow-md">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-rose-800 hover:bg-pink-500 transition text-white shadow-md">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-2 rounded-full bg-rose-800 hover:bg-pink-500 transition text-white shadow-md">
              <Twitter size={20} />
            </a>
          </div>
          <p className="text-gray-300 text-sm mb-2">Subscribe for latest updates & offers</p>
          <form className="flex gap-2 mt-2">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-2 rounded-l-full focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-800"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-pink-500 rounded-r-full text-white font-semibold hover:bg-pink-600 transition shadow-md"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* DISCLAIMER AND COPYRIGHT */}
      <div className="text-sm text-gray-400 text-center mt-12 px-6 space-y-2 pb-6 border-t border-rose-700 pt-6">
        <p>
          Dessert Diary is a home-based dessert producer in Chittagong, Bangladesh, committed to safe and delicious handmade desserts.
        </p>
        <p>
          For more information about local food safety guidelines, visit{" "}
          <a href="https://www.fnb.gov.bd" className="text-pink-400 underline hover:text-pink-300 transition">
            F&B Bangladesh
          </a>
        </p>
        <p>© 2026 Dessert Diary. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
