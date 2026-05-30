import { useState } from "react";
import { useCart } from "../Context/CartContext";
import CheckoutModal from "../components/CheckoutModal";

function Cart() {
  const { cart, updateCartQty, removeFromCart } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (!cart || cart.length === 0)
    return (
      <div className="p-10 text-center">
        <h1 className="text-4xl font-bold text-rose-700 mb-4">Your Cart 🛒</h1>
        <p className="text-gray-600">No items in cart yet!</p>
      </div>
    );

  return (
    <div className="min-h-screen px-8 py-12">
      <h1 className="text-4xl font-bold text-rose-700 mb-8">Your Cart 🛒</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cart.map((item) => (
          <div
            key={item.name}
            className="bg-white p-4 rounded-2xl shadow-md flex flex-col items-center mb-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-48 object-cover rounded-2xl mb-4"
            />
            <h2 className="text-xl font-semibold text-rose-700 mb-1">{item.name}</h2>
            <p className="text-gray-700 mb-2">Price: ₹{item.price}</p>

            {/* Quantity Badge */}
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={() => updateCartQty(item.name, item.qty - 1)}
                className="px-3 py-1 bg-rose-200 rounded-full text-rose-700 hover:bg-rose-300 transition"
              >
                -
              </button>

              <span className="w-10 h-10 flex items-center justify-center bg-rose-100 text-rose-700 rounded-full font-bold text-lg">
                {item.qty}
              </span>

              <button
                onClick={() => updateCartQty(item.name, item.qty + 1)}
                className="px-3 py-1 bg-rose-200 rounded-full text-rose-700 hover:bg-rose-300 transition"
              >
                +
              </button>
            </div>

            <p className="font-bold text-rose-600 mb-2">
              Subtotal: ₹{item.price * item.qty}
            </p>

            <button
              onClick={() => removeFromCart(item.name)}
              className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 text-right text-2xl font-bold text-rose-700">
        Total: ₹{totalPrice}
      </div>

      <div className="mt-4 text-right">
        <button
          onClick={() => setCheckoutOpen(true)}
          className="px-6 py-3 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition"
        >
          Place Order
        </button>
      </div>

      {/* Checkout Modal */}
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}

export default Cart;
