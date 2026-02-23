import {
  Store,
  Instagram,
  Twitter,
  Github,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8 mb-12">
          <div className="space-y-4 md:space-y-3">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-8 h-8 bg-slate-900 rounded-xl flex items-center justify-center">
                <Store size={16} className="text-sky-400" />
              </div>
              <span className="text-xl font-black uppercase tracking-tighter text-slate-900">
                Sell<span className="text-sky-500">Market</span>
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tighter leading-none">
              Digital{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-500 to-indigo-600">
                Revolution.
              </span>
            </h2>
          </div>

          <div className="flex gap-2">
            {[Instagram, Twitter, Github].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-all duration-300 shadow-sm"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-4 py-10 border-y border-slate-200">
          <div className="space-y-4">
            <h3 className="text-slate-900 font-black uppercase text-[10px] tracking-[0.3em]">
              Collections
            </h3>
            <ul className="space-y-2 text-slate-500 text-[12px] font-bold uppercase tracking-tight">
              <li className="hover:text-sky-500 cursor-pointer flex items-center gap-2 group transition-colors">
                Tech{" "}
                <ArrowUpRight
                  size={12}
                  className="opacity-0 group-hover:opacity-100 transition-all"
                />
              </li>
              <li className="hover:text-sky-500 cursor-pointer flex items-center gap-2 group transition-colors">
                Drops{" "}
                <ArrowUpRight
                  size={12}
                  className="opacity-0 group-hover:opacity-100 transition-all"
                />
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-slate-900 font-black uppercase text-[10px] tracking-[0.3em]">
              Support
            </h3>
            <ul className="space-y-2 text-slate-500 text-[12px] font-bold uppercase tracking-tight">
              <li className="hover:text-sky-500 cursor-pointer transition-colors">
                Help Center
              </li>
              <li className="hover:text-sky-500 cursor-pointer transition-colors">
                Shipment
              </li>
            </ul>
          </div>

          <div className="col-span-2 space-y-6 md:space-y-4 flex flex-col items-center md:items-start">
            <h3 className="text-slate-900 font-black uppercase text-[10px] tracking-[0.3em]">
              Contact
            </h3>

            <div className="inline-flex flex-col sm:flex-row gap-6 md:gap-8">
              <div className="flex items-center gap-4 min-w-45 md:min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border border-slate-200 shadow-sm shrink-0">
                  <MapPin size={15} className="text-sky-500" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[11px] font-black text-slate-900 uppercase tracking-tight">
                    Location
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Anywhere, CITY.
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 min-w-45 md:min-w-0">
                <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center border border-slate-200 shadow-sm shrink-0">
                  <Phone size={15} className="text-sky-500" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-[11px] font-black text-slate-900 uppercase tracking-tight">
                    Phone
                  </span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    +11 111 111
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-6 text-center">
          <p className="text-slate-400 text-[9px] font-black uppercase tracking-[0.4em]">
            © 2026 SellMarket System
          </p>
          <div className="flex items-center gap-8 text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
            <span className="hover:text-slate-900 cursor-pointer transition-colors">
              Privacy
            </span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
