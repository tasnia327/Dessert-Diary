// cSpell: ignore Nutella Biscoff Mascarpone
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Heart,
  Truck,
  CreditCard,
  Sparkles,
  ChefHat,
  PartyPopper,
  Smile,
  HeartHandshake,
  Coffee,
  Gift,
} from "lucide-react";

import { menuData } from "../data/MenuData";
import Footer from "../components/Footer";
import { useCart } from "../Context/CartContext";
import OrderModal from "../components/OrderModal";

function Home() {
  const navigate = useNavigate();
  const { openOrder } = useCart();

  const [selectedMood, setSelectedMood] = useState(null);
  const [showIngredients, setShowIngredients] = useState(null);
  const [showDetails, setShowDetails] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    // Load Google Fonts: Playfair Display for headings, Poppins for body
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const allDesserts = Object.values(menuData).flat();

  const bestSellers = allDesserts.filter((d) => d.isBestSeller).slice(0, 3);
  const dessertSlides = allDesserts.filter((d) => d.highlight).slice(0, 8);

  const moods = [
    {
      id: "comfort",
      title: "Need Comfort 💗",
      vibe: "Warm, chocolatey & comforting",
      icon: Coffee,
      filter: (d) =>
        d.name.toLowerCase().includes("chocolate") ||
        d.name.toLowerCase().includes("nutella") ||
        d.name.toLowerCase().includes("brownie"),
    },
    {
      id: "romantic",
      title: "Romantic",
      vibe: "Soft, elegant & shareable",
      icon: HeartHandshake,
      filter: (d) =>
        d.name.toLowerCase().includes("pie") ||
        d.name.toLowerCase().includes("tiramisu"),
    },
    {
      id: "stress",
      title: "Stressed Out 😮‍💨",
      vibe: "Creamy, slow & calming",
      icon: Smile,
      filter: (d) =>
        d.name.toLowerCase().includes("cheesecake") ||
        d.name.toLowerCase().includes("brownie"),
    },
    {
      id: "party",
      title: "Celebration Mode 🎉",
      vibe: "Fun, colorful crowd-pleasers",
      icon: Gift,
      filter: (d) =>
        d.name.toLowerCase().includes("cupcake") ||
        d.name.toLowerCase().includes("box") ||
        d.name.toLowerCase().includes("special"),
    },
  ];

  const moodResults = selectedMood
    ? allDesserts.filter(selectedMood.filter).slice(0, 6)
    : [];

  const features = [
    {
      title: "Fast Delivery",
      description: "Get your desserts delivered quickly.",
      icon: Truck,
      gradient: "bg-gradient-to-tr from-pink-200 via-rose-100 to-amber-200",
    },
    {
      title: "Handcrafted",
      description: "Every dessert is made with love.",
      icon: Heart,
      gradient: "bg-gradient-to-tr from-rose-200 via-pink-100 to-yellow-100",
    },
    {
      title: "Seasonal Specials",
      description: "Limited-edition desserts every season.",
      icon: Sparkles,
      gradient: "bg-gradient-to-tr from-amber-200 via-pink-100 to-rose-200",
    },
    {
      title: "Gift Options",
      description: "Perfect desserts for celebrations.",
      icon: PartyPopper,
      gradient: "bg-gradient-to-tr from-pink-100 via-rose-100 to-amber-200",
    },
    {
      title: "Loyalty Rewards",
      description: "Earn points with every order.",
      icon: CreditCard,
      gradient: "bg-gradient-to-tr from-rose-200 via-pink-100 to-amber-100",
    },
    {
      title: "Chef’s Choice",
      description: "Handpicked premium desserts.",
      icon: ChefHat,
      gradient: "bg-gradient-to-tr from-amber-200 via-rose-100 to-pink-200",
    },
  ];

  return (
    <div className="font-poppins">
      {/* HERO */}
      <section className="relative h-[420px] sm:h-[500px] w-full overflow-hidden">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/WhatsApp Video 2025-12-18 at 20.27.11.mp4"
          autoPlay
          loop
          muted
        />
        <div className="absolute inset-0 bg-pink-100/40 flex items-center justify-center">
          <div className="text-center max-w-xl px-4">
            <h1 className="text-5xl sm:text-6xl font-playfair font-extrabold text-rose-700 mb-4">
              Dessert Diary
            </h1>
            <p className="text-lg text-rose-700 mb-6">
              Handcrafted desserts inspired by love & tradition
            </p>
            <button
              className="btn btn-lg bg-rose-700 hover:bg-rose-800 text-white"
              onClick={() => navigate("/menu")}
            >
              Grab Your Dessert 🍰
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-16 bg-amber-50">
        <h2 className="text-4xl font-playfair font-bold text-center text-rose-700 mb-12">
          What We Offer
        </h2>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                data-aos="fade-up"
                className={`${f.gradient} break-inside-avoid rounded-2xl p-6 shadow-lg hover:-translate-y-2 transition`}
              >
                <Icon size={36} className="mx-auto mb-4 text-rose-600" />
                <h3 className="text-xl font-playfair font-bold text-center text-rose-700">
                  {f.title}
                </h3>
                <p className="text-center text-gray-700 text-sm mt-2">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="px-10 py-14 bg-amber-50">
        <h2 className="text-4xl font-playfair font-bold text-center mb-10 text-rose-700">
          Best Sellers 🍰
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {bestSellers.map((d, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center"
            >
              <img
                src={d.image}
                alt={d.name}
                className="w-full h-48 object-cover rounded-2xl mb-4 shadow-[0_0_20px_rgba(255,105,180,0.7)]"
              />
              <h3 className="text-xl font-playfair font-bold text-rose-700 mb-2">
                {d.name}
              </h3>

              <div className="flex gap-3 mb-3">
                <button
                  onClick={() =>
                    setShowDetails(showDetails === i ? null : i)
                  }
                  className="px-4 py-2 rounded-full bg-rose-600 text-white font-semibold hover:bg-rose-700 transition"
                >
                  {showDetails === i ? "Hide Details" : "View Details"}
                </button>

                <button
                  onClick={() => openOrder(d)}
                  className="px-4 py-2 rounded-full bg-rose-500 text-white hover:bg-rose-600 transition"
                >
                  Order
                </button>
              </div>

              {showDetails === i && (
                <div className="mt-3 text-center text-gray-700">
                  <p>
                    <span className="font-semibold">Price:</span> ₹{d.price}
                  </p>
                  {d.whyChoose && (
                    <p className="mt-1">
                      <span className="font-semibold">Why Choose:</span>{" "}
                      {d.whyChoose}
                    </p>
                  )}
                  {d.healthBenefits && (
                    <p className="mt-1">
                      <span className="font-semibold">Health Benefits:</span>{" "}
                      {d.healthBenefits}
                    </p>
                  )}
                  {d.orderProcedure && (
                    <p className="mt-1">
                      <span className="font-semibold">Order Procedure:</span>{" "}
                      {d.orderProcedure}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* MOOD RESULTS */}
        {selectedMood && (
          <div
            data-aos="fade-up"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10"
          >
            {moodResults.map((d) => (
              <div
                key={d.name}
                className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg hover:-translate-y-2 transition"
              >
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-52 object-cover rounded-t-3xl"
                />
                <div className="p-5 text-center">
                  <h3 className="text-xl font-playfair font-bold text-rose-700">{d.name}</h3>
                  <p className="text-pink-600 font-semibold">৳ {d.price}</p>
                  <p className="text-sm text-gray-500 mb-4">⭐ {d.rating}</p>
                  <button
                    onClick={() => openOrder(d)}
                    className="px-6 py-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* SLIDER */}
      <section className="bg-pink-50 py-20 px-6">
        <h2 className="text-4xl font-playfair font-bold text-center mb-12 text-rose-700">
          Dessert Highlights ✨
        </h2>

        <div className="relative">
          <button
            onClick={() =>
              document
                .getElementById("dessert-slider")
                .scrollBy({ left: -350, behavior: "smooth" })
            }
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-pink-500 to-rose-600 text-white px-4 py-3 rounded-full shadow-[0_0_25px_rgba(255,20,147,0.9)] hover:scale-110 transition"
          >
            ❮
          </button>

          <div
            id="dessert-slider"
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
          >
            {dessertSlides.map((d, i) => (
              <div
                key={i}
                className="min-w-[320px] bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg p-6 flex flex-col items-center flex-shrink-0"
              >
                <img
                  src={d.image}
                  className="w-full h-40 object-cover rounded-2xl mb-4 shadow-[0_0_20px_rgba(255,105,180,0.7)]"
                  alt={d.name}
                />

                <h3 className="text-xl font-playfair font-bold text-rose-700 mb-2">
                  {d.name}
                </h3>

                <button
                  onClick={() =>
                    setShowIngredients(showIngredients === i ? null : i)
                  }
                  className="mt-2 px-5 py-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 text-white font-semibold shadow-[0_0_20px_rgba(255,105,180,0.8)] hover:scale-105 transition"
                >
                  {showIngredients === i
                    ? "Hide Ingredients"
                    : "View Ingredients"}
                </button>

                {showIngredients === i && (
                  <p className="text-sm text-gray-600 mt-3 text-center">
                    <span className="font-semibold">Ingredients:</span>
                    <br />
                    {d.ingredients}
                  </p>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() =>
              document
                .getElementById("dessert-slider")
                .scrollBy({ left: 350, behavior: "smooth" })
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-gradient-to-r from-rose-600 to-pink-500 text-white px-4 py-3 rounded-full shadow-[0_0_25px_rgba(255,20,147,0.9)] hover:scale-110 transition"
          >
            ❯
          </button>
        </div>
      </section>

      {/* MOOD EXPERIENCE */}
      <section className="bg-gradient-to-br from-pink-50 via-amber-50 to-rose-50 px-6 py-20">
        <h2 className="text-4xl font-playfair font-extrabold text-center text-rose-700 mb-4">
          How Are You Feeling Today? 💭
        </h2>
        <p className="text-center text-gray-600 mb-14">
          We curate desserts based on your mood
        </p>

        {/* MOOD CARDS - CIRCULAR & 3D */}
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {moods.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.id}
                onClick={() => setSelectedMood(m)}
                className={`relative cursor-pointer w-48 h-48 rounded-full shadow-xl transform transition duration-500 hover:-translate-y-2 hover:scale-105 hover:rotate-1 flex flex-col items-center justify-center text-center p-6 ${
                  selectedMood?.id === m.id
                    ? "scale-105 border-4 border-rose-500"
                    : ""
                }`}
                style={{
                  background:
                    "linear-gradient(135deg, #fbcfe8, #fde68a, #fee2e2)",
                }}
              >
                <Icon size={36} className="text-rose-700 mb-2" />
                <h3 className="text-xl font-playfair font-extrabold text-rose-700 mb-1">
                  {m.title}
                </h3>
                <p className="text-sm text-gray-600">{m.vibe}</p>

                {/* Decorative dot */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
                  <div className="w-6 h-1 rounded-full bg-rose-500 shadow-md"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* MOOD RESULTS */}
        {selectedMood && (
          <div
            data-aos="fade-up"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {moodResults.map((d) => (
              <div
                key={d.name}
                className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg hover:-translate-y-2 transition"
              >
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-52 object-cover rounded-t-3xl"
                />
                <div className="p-5 text-center">
                  <h3 className="text-xl font-playfair font-bold text-rose-700">{d.name}</h3>
                  <p className="text-pink-600 font-semibold">৳ {d.price}</p>
                  <p className="text-sm text-gray-500 mb-4">⭐ {d.rating}</p>
                  <button
                    onClick={() => openOrder(d)}
                    className="px-6 py-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition"
                  >
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <Footer />
      <OrderModal />
    </div>
  );
}

export default Home;
