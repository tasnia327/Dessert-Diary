import { useCart } from "../Context/CartContext";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderModal() {
  const { modalItem, addToCart, closeOrder } = useCart();
  const [quantity, setQuantity] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    if (modalItem) setQuantity(1);
  }, [modalItem]);

  if (!modalItem) return null;

  const handleConfirm = () => {
    addToCart(modalItem, quantity);
    closeOrder();
    navigate("/cart");
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl shadow-lg w-11/12 max-w-md p-6 relative">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 font-bold text-xl"
          onClick={closeOrder}
        >
          &times;
        </button>

        <h2 className="text-2xl font-bold text-rose-700 mb-4">{modalItem.name}</h2>
        <img
          src={modalItem.image}
          alt={modalItem.name}
          className="w-full h-48 object-cover rounded-2xl mb-4"
        />
        <p className="text-gray-700 mb-2">Price: ₹{modalItem.price}</p>

        {/* Quantity Controls */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-2 bg-rose-200 rounded-full text-rose-700 hover:bg-rose-300 transition"
          >
            -
          </button>

          <span className="w-12 h-12 flex items-center justify-center bg-rose-100 text-rose-700 rounded-full font-bold text-lg">
            {quantity}
          </span>

          <button
            onClick={() => setQuantity(quantity + 1)}
            className="px-4 py-2 bg-rose-200 rounded-full text-rose-700 hover:bg-rose-300 transition"
          >
            +
          </button>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full py-3 bg-rose-500 text-white font-semibold rounded-full hover:bg-rose-600 transition"
        >
          Confirm & Go to Cart
        </button>
      </div>
    </div>
  );
}
