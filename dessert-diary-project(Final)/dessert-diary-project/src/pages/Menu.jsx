import { useState } from "react";
import { useCart } from "../Context/CartContext";
import { menuData } from "../data/MenuData";
import OrderModal from "../components/OrderModal";

function Menu() {
  const categories = Object.keys(menuData);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { openOrder } = useCart();

  const [showDetails, setShowDetails] = useState(null);

  const allItems = Object.values(menuData).flat();
  const displayItems =
    selectedCategory === "All" ? allItems : menuData[selectedCategory];

  return (
    <div className="min-h-screen bg-amber-50 px-8 py-12">
      <h1 className="text-4xl font-bold text-center text-rose-700 mb-10">
        Menu 🍰
      </h1>

      {/* CATEGORY BUTTONS */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setSelectedCategory("All")}
          className={`btn btn-sm ${
            selectedCategory === "All"
              ? "bg-rose-500 text-white"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`btn btn-sm ${
              selectedCategory === cat
                ? "bg-rose-500 text-white"
                : "bg-rose-50 text-rose-600 hover:bg-rose-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* MENU ITEMS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {displayItems.map((item) => (
          <div
            key={item.name}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover rounded-2xl mb-4 shadow-[0_0_20px_rgba(255,105,180,0.7)]"
            />
            <h3 className="text-xl font-bold text-rose-700 mb-2">{item.name}</h3>
            <p className="text-pink-600 font-semibold mb-2">৳ {item.price}</p>
            <p className="text-sm text-gray-500 mb-4">⭐ {item.rating}</p>

            {/* Buttons */}
            <div className="flex gap-3 mb-3">
              <button
                onClick={() =>
                  setShowDetails(showDetails === item.name ? null : item.name)
                }
                className="px-4 py-2 rounded-full bg-rose-600 text-white font-semibold hover:bg-rose-700 transition"
              >
                {showDetails === item.name ? "Hide Details" : "View Details"}
              </button>

              <button
  onClick={() => openOrder(item)}
  className="px-4 py-2 rounded-full bg-rose-500 text-white hover:bg-rose-600 transition"
>
  Order
</button>

            </div>

            {/* Inline Details */}
            {showDetails === item.name && (
              <div className="mt-3 text-center text-gray-700">
                <p>
                  <span className="font-semibold">Price:</span> ৳{item.price}
                </p>
                {item.ingredients?.length > 0 && (
                  <p className="mt-1">
                    <span className="font-semibold">Ingredients:</span>{" "}
                    {item.ingredients.join(", ")}
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add this line to make Order button work */}
      <OrderModal />
    </div>
  );
}

export default Menu;
