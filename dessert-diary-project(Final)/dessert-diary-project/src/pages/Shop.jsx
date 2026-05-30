// src/pages/Shop.jsx
import { useState } from "react";
import Navbar from "../components/Navbar";

function Shop() {
  const categories = [
    {
      name: "Cakes",
      image: "/images/cake-category.jpeg",
      items: [
        { name: "Nutella Tiramisu", price: 400, image: "/images/nutella.jpg", description: "Delicious chocolate and cream cake" },
        { name: "Strawberry Cheesecake", price: 350, image: "/images/strawberry.jpg", description: "Fresh strawberries & cheese" },
      ],
    },
    {
      name: "Ice Cream",
      image: "/images/icecream-category.jpeg",
      items: [
        { name: "Mango Sorbet", price: 250, image: "/images/mango.jpg", description: "Refreshing mango sorbet" },
        { name: "Chocolate Delight", price: 300, image: "/images/choco-icecream.jpg", description: "Rich chocolate ice cream" },
      ],
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);

  return (
    <div className="bg-rose-50 min-h-screen">
      <Navbar />

      {/* CATEGORY SELECTION */}
      {!selectedCategory && (
        <section className="px-6 py-12">
          <h2 className="text-3xl font-bold text-rose-700 mb-6 text-center">
            Choose a Category
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-md p-4 cursor-pointer hover:shadow-xl transition"
                onClick={() => {
                  setSelectedCategory(cat);
                  setHoveredItem(cat.items[0]);
                }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-36 object-cover rounded-lg mb-2"
                />
                <h3 className="text-center font-semibold text-rose-600">{cat.name}</h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PINTEREST-STYLE MENU */}
      {selectedCategory && (
        <section className="px-6 py-12 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          {/* LEFT IMAGE */}
          <div className="lg:w-1/2 sticky top-20 transition-all duration-500">
            <img
              key={hoveredItem?.name}
              src={hoveredItem?.image}
              alt={hoveredItem?.name}
              className="rounded-xl w-full object-cover h-[400px] shadow-lg transition-all duration-500 transform hover:scale-105"
            />
          </div>

          {/* RIGHT MENU */}
          <div className="lg:w-1/2 flex flex-col gap-6 max-h-[500px] overflow-y-auto">
            {selectedCategory.items.map((item, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl shadow hover:shadow-xl cursor-pointer transition border ${
                  hoveredItem === item ? "border-2 border-rose-500" : "border-transparent"
                }`}
                onMouseEnter={() => setHoveredItem(item)}
              >
                <h3 className="text-xl font-bold text-rose-700">{item.name}</h3>
                <p className="text-gray-600">{item.description}</p>
                <p className="font-semibold text-rose-600">৳ {item.price}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Shop;
