import { Plus } from "lucide-react";
import { type Product } from "../types";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import type React from "react";

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  const { addToCart } = useCart();

  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} Added`, {
      description: "Successfully added to your collection.",
      duration: 2000,
    });
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative bg-white rounded-[50px] p-5 transition-all duration-500 hover:-translate-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_40px_80px_-15px_rgba(79,70,229,0.35),0_40px_80px_-15px_rgba(14,165,233,0.35)] block border-2 border-slate-200/60"
    >
      <div className="relative aspect-square rounded-[40px] overflow-hidden bg-slate-100/90 mb-6 flex items-center justify-center p-8 transition-all duration-500 group-hover:bg-white">
        <img
          src={product.image}
          alt={product.name}
          className="object-contain w-full h-full mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute top-5 left-5">
          <span className="bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.15em] px-4 py-2 rounded-2xl shadow-xl">
            {product.category}
          </span>
        </div>

        <button
          onClick={handleAddClick}
          className="absolute bottom-5 right-5 bg-sky-500 text-white p-5 rounded-full shadow-[0_10px_20px_rgba(14,165,233,0.4)] transition-all duration-500 translate-y-2 group-hover:translate-y-0 hover:bg-indigo-600 hover:scale-110 active:scale-95 z-20"
        >
          <Plus size={24} strokeWidth={4} />
        </button>
      </div>

      <div className="px-2 space-y-4">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter leading-none line-clamp-1">
            {product.name}
          </h3>
          <p className="text-slate-500 text-[13px] font-medium leading-relaxed line-clamp-2 h-10">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-3xl font-black text-transparent bg-clip-text bg-linear-to-r from-sky-500 to-indigo-600 tabular-nums">
            ${product.price.toFixed(2)}
          </span>

          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
            Limited Ed.
          </span>
        </div>
      </div>
    </Link>
  );
};
