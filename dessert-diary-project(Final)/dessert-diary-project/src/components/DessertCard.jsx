// src/components/DessertCard.jsx
import { Star, Heart } from "lucide-react";

function DessertCard({ name, price, image, rating, onViewDetails, children }) {
  return (
    <div className="relative card bg-white shadow-lg hover:shadow-2xl transition duration-300">
      <div className="badge badge-secondary absolute top-3 left-3 z-10 bg-pink-200 text-pink-700">
        <Star size={14} className="mr-1 text-pink-600" /> {rating}
      </div>

      <Heart className="absolute top-3 right-3 text-gray-400 hover:text-pink-500 cursor-pointer z-10" />

      <figure className="h-52 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="object-cover w-full h-full hover:scale-105 transition duration-300"
        />
      </figure>

      <div className="card-body flex flex-col items-center">
        <h2 className="card-title text-rose-700">{name}</h2>
        <p className="text-pink-600 font-semibold text-lg">৳ {price}</p>
        
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => onViewDetails && onViewDetails({ name, price, image, rating })}
            className="btn btn-sm btn-rose"
          >
            View Details
          </button>

          {/* Render any extra buttons passed as children */}
          {children}
        </div>
      </div>
    </div>
  );
}

export default DessertCard;
