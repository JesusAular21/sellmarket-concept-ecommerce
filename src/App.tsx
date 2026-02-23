import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import { Home } from "./pages/Home";
import { ProductDetail } from "./pages/ProductDetail";
import { CartSidebar } from "./components/CartSidebar";
import { Checkout } from "./pages/Checkout";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <Routes>
        <Route
          path="/"
          element={<Home onOpenCart={() => setIsCartOpen(true)} />}
        />

        <Route path="/product/:id" element={<ProductDetail />} />

        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </div>
  );
}

export default App;
