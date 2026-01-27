import { Routes, Route } from "react-router-dom";


import CartPage from "./pages/CartPage";
import Navbar from "./components/Nav";
import ProductsPage from "./pages/ProductPage";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto">
        <Routes>
          <Route path="/" element={<ProductsPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
