import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService";
import type { Product } from "../types";
import {
  Store as StoreIcon,
  Package,
  Search,
  ShoppingCart,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headset,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useRef, useState } from "react";
import { ProductCard } from "../components/ProductCard";
import { ProductSkeleton } from "../components/ProductSkeleton";
import { Hero } from "../components/Hero";
import { Footer } from "../components/Footer";
// IMAGES
import img15 from "../assets/images/15.png";
import imgSneakers from "../assets/images/sneaker.jpeg";
import imgNecklace from "../assets/images/necklace.jpg";
import imgWatch from "../assets/images/watch.jpeg";
import imgGaming from "../assets/images/gaming.jpg";
import imgGlasses from "../assets/images/sunglasses.jpg";
import imgBag from "../assets/images/bag.jpg";
import imgCosmetics from "../assets/images/cosmetics.jpg";
import imgMcbook from "../assets/images/mcbook.png";
import imgSpeaker from "../assets/images/speaker.png";
import imgWide from "../assets/images/wide.png";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "general", label: "Generals" },
  { id: "electronics", label: "Electronics" },
  { id: "fashion", label: "Fashion" },
];

interface HomeProps {
  onOpenCart: () => void;
}

export function Home({ onOpenCart }: HomeProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { totalItems, totalPrice } = useCart();
  const productsSectionRef = useRef<HTMLDivElement>(null);

  const {
    data: products,
    isLoading,
    isError,
  } = useQuery<Product[]>({
    queryKey: ["products", selectedCategory],
    queryFn: () => getProducts(selectedCategory),
  });

  const filteredProducts = (products || []).filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const scrollToProducts = () => {
    productsSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  if (isError) return <div className="text-white text-center py-20">Error</div>;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="w-full bg-white border-b border-slate-100 sticky top-0 z-50 py-3 md:py-4">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0 cursor-pointer">
            <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center shrink-0">
              <StoreIcon className="text-white" size={18} />
            </div>
            <span className="text-xl md:text-2xl font-black tracking-tighter text-slate-900 uppercase">
              Sell<span className="text-sky-500">Market</span>
            </span>
          </div>

          <div className="hidden lg:flex flex-1 max-w-2xl items-center gap-4">
            <div className="relative flex-1 group">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-sky-500 transition-colors"
                size={18}
              />
              <input
                type="text"
                placeholder="Search for products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-full py-2.5 pl-12 pr-4 text-sm text-slate-800 outline-none focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10 transition-all"
              />
            </div>

            <button
              onClick={scrollToProducts}
              className="px-6 py-2.5 border-2 border-sky-500 text-sky-500 font-bold text-sm rounded-full hover:bg-sky-500 hover:text-white transition-all duration-300 uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              Shop Now
            </button>
          </div>

          <div className="flex items-center gap-2 md:gap-6">
            <button className="lg:hidden p-2 text-slate-700 hover:bg-slate-50 rounded-full transition-colors">
              <Search size={22} />
            </button>

            <div className="flex items-center gap-2 border-r border-slate-100 pr-2 md:pr-6">
              <button className="text-slate-700 hover:text-red-500 transition-colors cursor-pointer p-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </button>
              <span
                className="hidden md:flex relative bg-sky-500 text-white text-[10px] font-black px-2 py-0.5 rounded-sm shadow-sm items-center h-5
          before:content-[''] before:absolute before:right-full before:top-1/2 before:-translate-y-1/2 before:border-4 before:border-transparent before:border-r-sky-500"
              >
                0
              </span>
            </div>

            <button
              onClick={onOpenCart}
              className="flex items-center gap-1 md:gap-3 group cursor-pointer"
            >
              <div className="relative flex flex-col items-center">
                <span
                  className="absolute -top-2 -right-2 md:-top-5 md:left-1/2 md:-translate-x-1/2 bg-sky-500 text-white text-[9px] md:text-[10px] font-black px-1.5 py-0.5 rounded-full md:rounded-sm shadow-sm z-10
      md:after:content-[''] md:after:absolute md:after:top-full md:after:left-1/2 md:after:-translate-x-1/2 md:after:border-4 md:after:border-transparent md:after:border-t-sky-500"
                >
                  {totalItems}
                </span>
                <ShoppingCart
                  className="text-slate-700 group-hover:text-sky-500 transition-colors"
                  size={24}
                />
              </div>

              <div
                className="hidden sm:flex relative ml-2 bg-sky-500 text-white text-[10px] font-black px-2 py-1 rounded-sm shadow-sm items-center h-6
    before:content-[''] before:absolute before:right-full before:top-1/2 before:-translate-y-1/2 before:border-4 before:border-transparent before:border-r-sky-500"
              >
                ${totalPrice.toFixed(2)}
              </div>
            </button>
          </div>
        </div>
      </header>

      <Hero onExplore={scrollToProducts} />

      <div className="bg-white py-10 md:py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {[
            {
              icon: <Truck size={24} className="md:w-7 md:h-7" />,
              label: "Express Shipping",
              desc: "Delivery in 24/48 hours",
            },
            {
              icon: <ShieldCheck size={24} className="md:w-7 md:h-7" />,
              label: "Secure Payment",
              desc: "Encrypted transactions",
            },
            {
              icon: <RotateCcw size={24} className="md:w-7 md:h-7" />,
              label: "Easy Returns",
              desc: "30-day money back",
            },
            {
              icon: <Headset size={24} className="md:w-7 md:h-7" />,
              label: "24/7 Support",
              desc: "Personalized attention",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex flex-row items-center text-left md:items-center gap-4 md:gap-5 group"
            >
              <div className="text-sky-500 group-hover:scale-110 transition-transform duration-300 ease-out shrink-0 bg-slate-50 p-3 rounded-2xl md:bg-transparent md:p-0">
                {item.icon}
              </div>

              <div className="space-y-1.5">
                <p className="text-slate-900 font-black uppercase text-[11px] md:text-[13px] tracking-[0.15em] leading-tight">
                  {item.label}
                </p>
                <p className="text-slate-400 text-[9px] md:text-[11px] uppercase font-bold tracking-widest leading-tight">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <main
        ref={productsSectionRef}
        className="max-w-450 mx-auto px-10 pb-32 scroll-mt-24 bg-white"
      >
        <div className="flex flex-col gap-12 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-0 px-4 md:px-0">
            {[
              {
                name: imgMcbook,
                img: "/src/assets/images/mcbook.png",
                glow: "from-blue-200 via-indigo-100 to-white",
                spotlight: "rgba(56, 189, 248, 0.25)",
              },
              {
                name: imgSpeaker,
                img: "/src/assets/images/speaker.png",
                glow: "from-purple-200 via-fuchsia-100 to-white",
                spotlight: "rgba(168, 85, 247, 0.25)",
              },
              {
                name: imgWide,
                img: "/src/assets/images/wide.png",
                glow: "from-cyan-200 via-emerald-100 to-white",
                spotlight: "rgba(34, 211, 238, 0.25)",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative h-100 md:h-140 rounded-[45px] md:rounded-[60px] overflow-hidden group cursor-pointer border border-slate-100 bg-white transition-all duration-700 hover:shadow-2xl hover:shadow-slate-300/40"
              >
                <div
                  className={`absolute inset-0 bg-linear-to-tr ${item.glow} z-0 opacity-80`}
                />

                <div
                  className="absolute inset-0 z-0"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${item.spotlight} 0%, transparent 65%)`,
                  }}
                />

                <div className="absolute inset-0 z-10 flex items-center justify-center p-6 md:p-4">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-[85%] md:h-[90%] object-contain mix-blend-multiply drop-shadow-[0_20px_40px_rgba(0,0,0,0.1)] md:drop-shadow-[0_30px_50px_rgba(0,0,0,0.12)] transition-opacity duration-700"
                  />
                </div>

                <div className="relative z-20 p-10 md:p-12 h-full flex flex-col justify-between pointer-events-none">
                  <div className="space-y-2">
                    <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-slate-500/80">
                      Featured Product
                    </p>
                    <h4 className="text-3xl md:text-4xl font-black uppercase tracking-tighter text-slate-900 leading-[0.9] md:leading-[0.85] drop-shadow-sm">
                      {item.name}
                    </h4>
                  </div>

                  <div className="pointer-events-auto">
                    <button className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em] text-slate-900 border-b-2 border-slate-900 pb-1 hover:text-sky-600 hover:border-sky-600 transition-all duration-300">
                      Discover More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative mb-0 py-8 md:py-12 overflow-hidden px-4 md:px-0">
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full pointer-events-none select-none z-0">
              <span className="text-[25vw] md:text-[18vw] font-black uppercase tracking-tighter whitespace-nowrap text-slate-900 opacity-[0.05] md:opacity-[0.07] block leading-none">
                Sell Market Shop
              </span>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8">
              <div className="max-w-4xl">
                <div className="flex items-center gap-3 mb-3 md:mb-4">
                  <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 md:h-3 md:w-3 bg-sky-500"></span>
                  </span>
                  <p className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-sky-600">
                    Exclusive Collection / 2026
                  </p>
                </div>

                <h2 className="text-5xl md:text-9xl font-black uppercase tracking-tighter leading-[0.85] md:leading-[0.8] text-slate-900">
                  Elevate Your <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-500 via-indigo-500 to-purple-600">
                    Lifestyle
                  </span>
                </h2>
              </div>

              <div className="hidden lg:flex flex-col items-end text-right gap-6">
                <div className="group relative cursor-pointer">
                  <div className="absolute inset-0 bg-sky-500 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500"></div>

                  <div className="relative p-8 border-2 border-slate-900 rounded-full group-hover:border-sky-500 group-hover:text-white transition-all duration-500">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="40"
                      height="40"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="group-hover:rotate-45 transition-transform duration-500"
                    >
                      <path d="M7 7h10v10" />
                      <path d="M7 17 17 7" />
                    </svg>
                  </div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                  Swipe to unlock <br /> the collection
                </p>
              </div>
            </div>
          </div>

          <div className="relative mb-4 md:mb-6 p-1 rounded-[30px] md:rounded-[50px] overflow-hidden group mx-4 md:mx-auto max-w-7xl">
            <div className="absolute inset-0 z-0 pointer-events-none">
              <div className="absolute inset-0 bg-linear-to-tr from-blue-400/20 via-purple-400/20 to-emerald-300/20 animate-pulse duration-[10s]" />
              <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-sky-200/30 via-transparent to-transparent blur-3xl" />
              <div className="absolute -bottom-1/2 -right-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-indigo-200/30 via-transparent to-transparent blur-3xl" />
            </div>

            <div className="relative z-10 px-4 py-5 md:px-10 md:py-8 flex flex-wrap justify-center items-start gap-4 md:gap-8">
              {[
                { name: "iPhone 15", img: img15 },
                  { name: "Sneakers", img: imgSneakers },
                  { name: "Necklace", img: imgNecklace },
                  { name: "Watch", img: imgWatch },
                  { name: "Gaming", img: imgGaming },
                  { name: "Glasses", img: imgGlasses },
                  { name: "Bags", img: imgBag },
                  { name: "Cosmetics", img: imgCosmetics },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-2 md:gap-3 cursor-pointer group/item w-[28%] sm:w-30 max-w-27.5"
                >
                  <div className="w-full aspect-square rounded-full p-[2.5px] bg-linear-to-br from-blue-400 via-purple-500 to-violet-600 shadow-[0_0_15px_rgba(168,85,247,0.4)] transition-all duration-500 group-hover/item:shadow-[0_0_20px_rgba(56,189,248,0.7)] group-hover/item:scale-110">
                    <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center bg-black">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover/item:scale-110"
                      />
                    </div>
                  </div>

                  <span className="text-[7px] md:text-[9px] font-black uppercase tracking-wider md:tracking-widest text-slate-600 group-hover/item:text-purple-500 transition-colors text-center leading-none">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 mb-8 md:mb-12 pt-4 md:pt-6 px-4 md:px-0">
            <div className="flex flex-wrap justify-center md:justify-start gap-3 md:gap-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative px-6 md:px-10 py-3.5 md:py-4 rounded-full text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.25em] transition-all duration-500 cursor-pointer overflow-hidden border ${
                    selectedCategory === cat.id
                      ? "text-white border-transparent scale-105 shadow-[0_15px_40px_rgba(14,165,233,0.4)]"
                      : "text-slate-400 bg-white border-slate-200 hover:border-slate-900 hover:text-slate-900 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  {selectedCategory === cat.id && (
                    <div className="absolute inset-0 bg-linear-to-r from-sky-500 via-indigo-500 to-purple-600 z-0" />
                  )}

                  <span className="relative z-10 flex items-center gap-2">
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>

            {!isLoading && filteredProducts && (
              <div className="flex items-center gap-6 md:gap-4 group">
                <div className="flex flex-col items-end">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 leading-none">
                    Live Stock
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                      Ready to ship
                    </span>
                  </div>
                </div>

                <div className="relative flex items-center justify-center w-14 h-14 md:w-16 md:h-16 shrink-0">
                  <div className="absolute inset-0 border-2 border-slate-100 rounded-full group-hover:border-sky-100 transition-colors duration-500"></div>
                  <div className="absolute inset-0 border-t-2 border-r-2 border-sky-500 rounded-full rotate-45 group-hover:rotate-225 transition-transform duration-1000"></div>

                  <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tighter tabular-nums relative z-10">
                    {filteredProducts.length.toString().padStart(2, "0")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          key={searchTerm + selectedCategory}
          className="grid grid-cols-1 gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-in fade-in slide-in-from-bottom-8 duration-1000"
        >
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
          ) : filteredProducts && filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full py-40 flex flex-col items-center gap-6 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm">
                <Package size={32} className="text-slate-300" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-slate-900 font-black uppercase text-xl tracking-tighter">
                  Nothing Found
                </p>
                <p className="text-slate-400 text-sm font-medium tracking-wide">
                  Try adjusting your filters or search terms.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
