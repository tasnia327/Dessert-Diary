import React, { useState } from "react";
import { motion } from "framer-motion";
import { menuData } from "../data/MenuData";

function Recipe() {
  const categories = Object.keys(menuData);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  return (
    <div className="min-h-screen bg-amber-50 px-8 py-12">
      <h1 className="text-5xl font-extrabold text-center text-rose-700 mb-12">
        Dessert Recipes 
      </h1>

      {/* Category buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-6 py-2 rounded-full font-semibold ${
              selectedCategory === cat
                ? "bg-rose-500 text-white shadow-lg"
                : "bg-rose-50 text-rose-700 hover:bg-rose-100"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Recipe list (book-style scroll) */}
      <div className="flex flex-col gap-24">
        {menuData[selectedCategory].map((item) => (
          <motion.div
            key={item.name}
            className="flex flex-col lg:flex-row items-center gap-10 bg-white p-8 rounded-3xl shadow-xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {/* Image slides upward (slightly smaller than full width) */}
            <motion.img
              src={item.image}
              alt={item.name}
              className="w-full lg:w-2/3 h-[450px] lg:h-[500px] object-cover rounded-3xl shadow-lg"
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            />

            {/* Description slides downward */}
            <motion.div
  className="flex-1"
  initial={{ y: -50, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.8 }}
>
  <h2 className="text-2xl font-bold text-rose-700 mb-3">
    {item.name}
  </h2>
  <p className="text-gray-600 mb-1">Price: {item.price} BDT</p>
  <p className="text-gray-600 mb-1">Rating: {item.rating} ⭐</p>
  <p className="text-gray-600 mb-1">Weight: {item.weight}</p>
  <p className="text-gray-600 mb-1">
    Ingredients: {item.ingredients.join(", ")}
  </p>
  <p className="text-gray-700 mt-2">
    Making Process: {item.process}
  </p>
</motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Recipe;
