import { ArrowRight } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
}

export function Hero({ onExplore }: HeroProps) {
  return (
    <div className="bg-white w-full overflow-hidden">
      <nav className="w-full bg-white border-b border-slate-100 px-4 md:px-10 py-3">
        <div className="max-w-360 mx-auto">
          <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-y-4 md:gap-8">
            <div className="flex items-center justify-between w-full md:w-auto md:justify-start gap-6">
              <a
                href="#"
                className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.2em] text-sky-500 flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                Hot Deals
              </a>

              <a
                href="#"
                className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 md:text-slate-500 hover:text-black transition-colors"
              >
                Track Your Order
              </a>
            </div>

            <div className="flex items-center justify-center gap-6 md:gap-8 w-full md:w-auto border-t border-slate-50 md:border-none pt-3 md:pt-0">
              {["Home", "Collections", "Products"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-slate-900 hover:text-sky-500 transition-colors"
                >
                  {item}
                </a>
              ))}
              <a
                href="#"
                className="hidden sm:block text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-slate-900 hover:text-sky-500 transition-colors"
              >
                Blog
              </a>
            </div>
          </div>
        </div>
      </nav>

      <section className="w-full px-4 md:px-10 py-4 md:py-6">
        <div className="max-w-360 mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
          <div className="lg:col-span-8 relative rounded-[30px] md:rounded-[40px] overflow-hidden bg-slate-100 shadow-sm h-112.5 md:h-150 lg:h-175">
            <img
              src="https://images.unsplash.com/photo-1593118247619-e2d6f056869e?q=80&w=1000&auto=format&fit=crop"
              alt="Gaming Gear"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30 md:bg-black/20"></div>

            <div className="relative h-full flex flex-col justify-center px-6 md:px-20 space-y-4 md:space-y-6">
              <p className="text-white font-bold uppercase tracking-[0.3em] text-[10px] md:text-sm">
                Gaming Gear
              </p>
              <h1 className="text-4xl md:text-6xl lg:text-8xl font-black text-white uppercase leading-[0.9] tracking-tighter">
                GAME <br /> CONTROLLER
              </h1>
              <p className="text-white/90 font-medium max-w-62.5 md:max-w-sm text-[10px] md:text-sm uppercase tracking-widest leading-relaxed">
                Next-gen performance. <br className="hidden md:block" />{" "}
                Wireless Connector.
              </p>
              <div className="pt-2 md:pt-4">
                <button
                  onClick={onExplore}
                  className="bg-white text-black px-8 md:px-12 py-4 md:py-5 rounded-full font-black uppercase text-[10px] md:text-xs hover:bg-black hover:text-white transition-all cursor-pointer shadow-2xl flex items-center gap-3 tracking-widest"
                >
                  Shop Now <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="absolute bottom-8 left-8 md:left-20 flex gap-2 md:gap-3">
              <div className="w-8 md:w-12 h-1.5 bg-white rounded-full"></div>
              <div className="w-2 md:w-3 h-1.5 bg-white/40 rounded-full"></div>
              <div className="w-2 md:w-3 h-1.5 bg-white/40 rounded-full"></div>
            </div>
          </div>

          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 md:gap-5">
            <div className="relative rounded-[30px] md:rounded-[40px] overflow-hidden bg-slate-200 h-62.5 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1610041321327-b794c052db27?q=80&w=1000&auto=format&fit=crop"
                alt="Headphones"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative h-full flex flex-col justify-end p-6 md:p-10 space-y-1">
                <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter">
                  Pro Wireless
                </h3>
                <p className="text-white/80 text-[8px] md:text-[10px] font-bold uppercase tracking-widest">
                  Noise Cancelling
                </p>
                <button
                  onClick={onExplore}
                  className="text-white text-[10px] font-black uppercase border-b-2 border-white/50 hover:border-white w-fit pt-2 transition-all cursor-pointer tracking-widest"
                >
                  Explore
                </button>
              </div>
            </div>

            <div className="relative rounded-[30px] md:rounded-[40px] overflow-hidden bg-slate-200 h-62.5 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=1000&auto=format&fit=crop"
                alt="Smart Speaker"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative h-full flex flex-col justify-end p-6 md:p-10 space-y-1">
                <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter">
                  Smart Beats
                </h3>
                <p className="text-white/80 text-[8px] md:text-[10px] font-bold uppercase tracking-widest">
                  Surround Sound
                </p>
                <button
                  onClick={onExplore}
                  className="text-white text-[10px] font-black uppercase border-b-2 border-white/50 hover:border-white w-fit pt-2 transition-all cursor-pointer tracking-widest"
                >
                  Explore
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
