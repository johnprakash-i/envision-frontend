import { useCart } from "../context/CartContext";
import {
  getCartSubtotal,
  getDiscount,
  getFinalTotal,
  getItemTotal,
} from "../utils/cartUtils";

const CartPage = () => {
  const { cartItems, increaseQty, decreaseQty, removeFromCart } = useCart();

  const subtotal = getCartSubtotal(cartItems);
  const discount = getDiscount(subtotal);
  const finalTotal = getFinalTotal(subtotal);
if (cartItems.length === 0) {
  return (
    <div className="p-10 text-center">
      <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
      <p className="text-gray-500 mb-4">Looks like you haven’t added anything yet.</p>
      <a
        href="/"
        className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Browse Products
      </a>
    </div>
  );
}


  return (
    <div className="p-6 grid lg:grid-cols-3 gap-8">
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-6">
        <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>

        {cartItems.map((item) => (
          <div
            key={item.id}
            className="bg-white p-4 rounded-xl shadow-sm flex flex-col sm:flex-row gap-4 items-center"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-24 object-contain"
            />

            <div className="flex-1">
              <h3 className="font-semibold line-clamp-1">{item.title}</h3>
              <p className="text-gray-500 text-sm">${item.price.toFixed(2)}</p>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3 mt-2">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  −
                </button>
                <span className="font-medium">{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item.id)}
                  className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>

            <div className="text-right">
              <p className="font-semibold text-lg text-blue-600">
                ${getItemTotal(item).toFixed(2)}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 text-sm hover:underline mt-2"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
        <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

        <div className="flex justify-between mb-2 text-gray-600">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2 text-green-600">
          <span>Discount (10%)</span>
          <span>- ${discount.toFixed(2)}</span>
        </div>

        <hr className="my-3" />

        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>${finalTotal.toFixed(2)}</span>
        </div>

        <button className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default CartPage;
