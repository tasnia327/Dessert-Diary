import { useCart } from "../Context/CartContext";
import { useState } from "react";

export default function CheckoutModal({ open, onClose }) {
  const { cart, clearCart } = useCart();
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order Details:", { customer, cart });
    alert(`Thank you ${customer.name}! Your order is confirmed 🎉`);
    clearCart();
    onClose();
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl flex flex-col md:flex-row overflow-hidden">
        
        {/* LEFT: Order Summary */}
        <div className="md:w-1/2 bg-rose-50 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-rose-700">Your Order</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 font-bold text-2xl"
            >
              &times;
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4">
            {cart.map((item) => (
              <div
                key={item.name}
                className="flex items-center bg-white rounded-2xl shadow-md p-3 gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold text-gray-700">{item.name}</p>
                  <p className="text-gray-500 text-sm">
                    Qty: {item.qty} × ₹{item.price}
                  </p>
                </div>
                <p className="font-bold text-rose-600">₹{item.qty * item.price}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 text-right font-bold text-rose-700 text-lg">
            Total: ₹{totalPrice}
          </div>
        </div>

        {/* RIGHT: Customer Form */}
        <div className="md:w-1/2 p-6 flex flex-col">
          <h2 className="text-2xl font-bold text-rose-700 mb-6">
            Customer Details
          </h2>

          <form className="flex flex-col gap-4 flex-1" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              value={customer.name}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 text-gray-900 shadow-sm"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              value={customer.email}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 text-gray-900 shadow-sm"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              value={customer.phone}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 text-gray-900 shadow-sm"
            />
            <textarea
              name="address"
              placeholder="Address"
              required
              value={customer.address}
              onChange={handleChange}
              className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 text-gray-900 shadow-sm"
            ></textarea>

            <button
              type="submit"
              className="mt-auto py-3 bg-rose-500 text-white rounded-full font-semibold hover:bg-rose-600 transition shadow-lg"
            >
              Confirm Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
