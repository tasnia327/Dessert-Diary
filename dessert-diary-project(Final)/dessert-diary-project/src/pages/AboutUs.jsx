import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function AboutUs() {
  const [slideIn, setSlideIn] = useState(false);
  const [subtitleSlide, setSubtitleSlide] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Trigger animation when page changes to AboutUs
    if (location.pathname === "/about-us") {
      setSlideIn(false);
      setSubtitleSlide(false);

      // Small delay to allow CSS transition
      setTimeout(() => {
        setSlideIn(true);
        setSubtitleSlide(true);
      }, 50);
    }
  }, [location]);

  const bestMenu = [
    {
      name: "Nutella Tiramisu",
      description: "Soft, creamy, and filled with Nutella goodness",
      healthBenefit: "Contains antioxidants from cocoa, boosts mood",
    },
    {
      name: "Strawberry Cheesecake",
      description: "Fresh strawberries with smooth cream cheese",
      healthBenefit: "Rich in calcium, vitamin C from strawberries",
    },
    {
      name: "Red Velvet Cupcake",
      description: "Fluffy cupcake with cream cheese frosting",
      healthBenefit: "Provides energy, mood booster",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-amber-50">
      
      {/* Animated Welcome Section */}
      <section className="px-6 py-20 max-w-6xl mx-auto text-center">
        <h1
          className={`text-5xl sm:text-6xl font-extrabold text-rose-700 mb-6 transition-transform transition-opacity duration-1000 ease-out inline-block ${
            slideIn ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
          }`}
        >
          Welcome to Our Dessert Diary
        </h1>
      </section>

      <section className="px-6 py-20 max-w-6xl mx-auto">
        {/* Section 1: Why we are best */}
        <h1
          className={`text-4xl font-bold text-rose-700 mb-6 text-center transition-transform transition-opacity duration-1000 ease-out ${
            subtitleSlide ? "translate-x-0 opacity-100" : "translate-x-[-50px] opacity-0"
          }`}
        >
          Why We Are the Best 🍰
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          At DessertDiary, we craft desserts with love, quality ingredients, and unique recipes that bring smiles to every bite. Our passion for perfection sets us apart in taste and presentation.
        </p>

        {/* Section 2: Our Best Menu */}
        <h2
          className={`text-3xl font-bold text-rose-700 mb-6 text-center transition-transform transition-opacity duration-1000 ease-out ${
            subtitleSlide ? "translate-x-0 opacity-100" : "translate-x-[50px] opacity-0"
          }`}
        >
          Our Best Menu ✨
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {bestMenu.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-2xl transition duration-300"
            >
              <h3 className="text-xl font-bold text-rose-700 mb-2">{item.name}</h3>
              <p className="text-gray-600 mb-3">{item.description}</p>
              <p className="text-sm font-semibold text-rose-500">
                Health Benefits:
              </p>
              <p className="text-gray-600 text-sm">{item.healthBenefit}</p>
            </div>
          ))}
        </div>

        {/* Section 3: Why people choose us */}
        <h2
          className={`text-3xl font-bold text-rose-700 mb-6 text-center transition-transform transition-opacity duration-1000 ease-out ${
            subtitleSlide ? "translate-x-0 opacity-100" : "translate-x-[-50px] opacity-0"
          }`}
        >
          Why People Choose Our Desserts 💖
        </h2>
        <ul className="list-disc list-inside text-gray-600 text-lg space-y-2 mb-12">
          <li>Handcrafted desserts made with premium ingredients.</li>
          <li>Unique flavors and textures that delight every palate.</li>
          <li>Beautiful presentation – perfect for gifts and celebrations.</li>
          <li>Health-conscious options with natural ingredients.</li>
        </ul>
      </section>

      <Footer />
    </div>
  );
}

export default AboutUs;
