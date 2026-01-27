
import { useCart } from "../context/CartContext";
import type { Product } from "../types/product";


interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const { cartItems, addToCart, removeFromCart } = useCart();

  const isInCart = cartItems.some((item) => item.id === product.id);

  return (
<div className="bg-white rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-4 flex flex-col">

      <div className="h-48 flex items-center justify-center mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
      </div>

      <h3 className="font-semibold text-lg line-clamp-2 mb-2">
        {product.title}
      </h3>

      <p className="text-gray-500 text-sm line-clamp-3 mb-3">
        {product.description}
      </p>

      <div className="mt-auto">
        <p className="text-xl font-bold text-blue-600 mb-3">
          ${product.price.toFixed(2)}
        </p>

        {isInCart ? (
          <button
            onClick={() => removeFromCart(product.id)}
            className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
          >
            Remove from Cart
          </button>
        ) : (
          <button
            onClick={() => addToCart(product)}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
