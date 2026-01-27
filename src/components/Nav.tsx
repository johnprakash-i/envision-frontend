import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Nav = () => {
  const { cartItems } = useCart();

  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-blue-600">
          FakeStore
        </Link>

        <div className="space-x-6 flex items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"
            }
          >
            Products
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive
                ? "relative text-blue-600 font-semibold"
                : "relative text-gray-600 hover:text-blue-600"
            }
          >
            Cart
            {totalQty > 0 && (
              <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                {totalQty}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Nav;
