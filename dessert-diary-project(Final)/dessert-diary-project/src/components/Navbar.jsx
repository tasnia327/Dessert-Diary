import { IceCream, Home, LogIn, Menu, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext";

function Navbar() {
  const { cart } = useCart();
  const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header className="bg-white shadow-md border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        <div className="flex items-center gap-2">
          <IceCream className="text-rose-500" size={28} />
          <span className="text-2xl font-bold text-rose-600">DessertDiary</span>
        </div>

        <nav className="flex items-center gap-2">
          <Link to="/" className="btn btn-sm bg-rose-50 text-rose-600 flex items-center gap-1">
            <Home size={16} /> Home
          </Link>

          <div className="dropdown dropdown-hover relative">
            <label
              tabIndex={0}
              className="btn btn-sm bg-rose-50 text-rose-600 hover:bg-rose-100 flex items-center gap-1"
            >
              <Menu size={16} /> Menu
            </label>

            <ul
              tabIndex={0}
              className="dropdown-content z-[1] menu p-2 shadow bg-white rounded-box w-44 mt-2 border border-rose-100"
            >
              <li>
                <Link to="/menu" className="hover:bg-rose-50 text-rose-600">
                  Drop Menu
                </Link>
              </li>
              <li>
                <Link to="/recipe" className="hover:bg-rose-50 text-rose-600">
                  Recipe
                </Link>
              </li>
            </ul>
          </div>

          <Link to="/auth" className="btn btn-sm bg-pink-50 text-pink-600 flex items-center gap-1">
            <LogIn size={16} /> Login / Register
          </Link>

          <Link to="/about-us" className="btn btn-sm bg-rose-500 text-white flex items-center gap-1">
            About us
          </Link>

          <Link
            to="/cart"
            className="btn btn-sm bg-rose-50 text-rose-600 relative flex items-center gap-1"
          >
            <ShoppingCart size={16} /> Cart
            {totalQty > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full">
                {totalQty}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
