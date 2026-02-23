import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";
import {
  ShoppingCart,
  ArrowLeft,
  Star,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

export function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const { data: products, isLoading } = useQuery({
    queryKey: ["products", "all"],
    queryFn: () => getProducts("all"),
  });

  const product = products?.find((p) => p.id === id);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-white">
        <div className="w-10 h-10 border-4 border-sky-500 border-t-purple-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20">
      <div className="max-w-7xl mx-auto px-6 pt-6 md:pt-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[10px] md:text-[11px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-sky-500 transition-all group"
        >
          <ArrowLeft
            size={14}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Back to Store
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start lg:items-center">
          <div className="lg:col-span-7 flex justify-center order-1">
            <div className="relative w-full max-w-full md:max-w-[90%] aspect-square bg-slate-50 rounded-[40px] md:rounded-[60px] border border-slate-100 flex items-center justify-center p-8 md:p-20 shadow-sm overflow-hidden">
              <div className="absolute inset-0 bg-linear-to-tr from-sky-400/5 to-purple-500/5" />

              <img
                src={product.image}
                alt={product.name}
                className="max-h-[80%] max-w-[80%] md:max-h-full md:max-w-full object-contain mix-blend-multiply relative z-10 transition-transform duration-700 hover:scale-110"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-8 md:space-y-10 order-2">
            <div className="space-y-4">
              <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-transparent bg-clip-text bg-linear-to-r from-sky-500 to-purple-600">
                {product.category} // Sell Selection
              </span>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter leading-[0.95] md:leading-[0.9] text-slate-900">
                {product.name}
              </h1>

              <div className="flex items-center gap-5 pt-2">
                <span className="text-4xl md:text-5xl font-black text-slate-900 tabular-nums tracking-tighter">
                  ${product.price}
                </span>
                <div className="flex items-center gap-1.5 bg-slate-900 text-white px-3 py-1 rounded-lg">
                  <Star
                    size={12}
                    className="text-sky-400"
                    fill="currentColor"
                  />
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    4.8
                  </span>
                </div>
              </div>
            </div>

            <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed max-w-md border-l-2 border-slate-100 pl-6">
              {product.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl border border-sky-100 bg-sky-50/30 transition-colors hover:bg-sky-50">
                <Truck size={18} className="text-sky-500 shrink-0" />
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">
                  Free Shipping
                </span>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl border border-purple-100 bg-purple-50/30 transition-colors hover:bg-purple-50">
                <ShieldCheck size={18} className="text-purple-500 shrink-0" />
                <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">
                  Pro Warranty
                </span>
              </div>
            </div>

            <div className="pt-4 md:pt-6">
              <button
                onClick={() => {
                  addToCart(product);
                  toast.success("Item added to cart");
                }}
                className="w-full relative group overflow-hidden py-5 md:py-6 rounded-[20px] md:rounded-[25px] font-black text-[10px] md:text-xs uppercase tracking-[0.3em] transition-all duration-300 active:scale-95 shadow-xl shadow-sky-100 hover:shadow-sky-400/40 hover:scale-[1.02]"
              >
                <div className="absolute inset-0 bg-linear-to-r from-sky-500 to-purple-600 transition-transform duration-500" />

                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite] transition-transform" />

                <div className="relative flex items-center justify-center gap-3 text-white">
                  <ShoppingCart
                    size={18}
                    className="group-hover:rotate-12 transition-transform"
                  />
                  Add to Cart
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
