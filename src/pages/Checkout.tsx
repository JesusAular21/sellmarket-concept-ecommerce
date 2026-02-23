import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  Truck,
  ShoppingBag,
  Ticket,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

const VALID_COUPONS: Record<string, number> = {
  SELLK20: 0.2,
  WELCOME: 0.1,
  PROMO50: 0.5,
};

export function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [isCouponApplied, setIsCouponApplied] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const discountAmount = totalPrice * discount;
  const finalTotal = totalPrice - discountAmount;

  const handleApplyCoupon = () => {
    const code = couponCode.toUpperCase().trim();
    if (VALID_COUPONS[code]) {
      setDiscount(VALID_COUPONS[code]);
      setIsCouponApplied(true);
      toast.success(`Coupon ${code} applied`);
    } else {
      toast.error("Invalid coupon code");
      setDiscount(0);
      setIsCouponApplied(false);
    }
  };

  const handlePurchase = async () => {
    setIsProcessing(true);
    toast.loading("Verifying transaction...", { id: "checkout-process" });

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("Transaction Complete", {
        id: "checkout-process",
        description: "Your order is being prepared.",
      });
      clearCart();
      setTimeout(() => navigate("/"), 1500);
    } catch {
      toast.error("Payment failed", { id: "checkout-process" });
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-white p-6 text-center">
        <div className="w-20 h-20 md:w-24 md:h-24 bg-slate-100 rounded-[30px] md:rounded-[40px] flex items-center justify-center mb-8 border border-slate-200">
          <ShoppingBag size={32} className="text-slate-400" />
        </div>
        <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-slate-900">
          Bag Empty
        </h2>
        <Link
          to="/"
          className="mt-8 px-8 py-4 bg-slate-900 text-white rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-sky-500 transition-all active:scale-95"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20">
      <div className="bg-white/90 backdrop-blur-md border-b border-slate-100 pt-6 md:pt-10 pb-4 md:pb-6 px-4 md:px-6 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-slate-600 hover:text-sky-500 transition-colors"
          >
            <ArrowLeft size={14} /> Back
          </Link>
          <div className="flex items-center gap-2">
            <Zap size={14} className="text-purple-600 fill-purple-600" />
            <span className="font-black uppercase tracking-[0.2em] text-[10px] md:text-[11px] text-slate-900">
              Sell_Pay
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 mt-8 md:mt-12">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 md:mb-12 uppercase tracking-tighter leading-none italic">
          Check
          <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-500 to-purple-600">
            out.
          </span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 space-y-6 md:space-y-8 flex flex-col">
            <section className="bg-white p-6 md:p-8 rounded-4xl md:rounded-[40px] border border-slate-100 shadow-[0_15px_35px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <div className="w-9 h-9 md:w-10 md:h-10 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center">
                  <Truck size={18} />
                </div>
                <h2 className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-900">
                  Shipping Info
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                {["Full Name", "Email", "Address", "City"].map((label, i) => (
                  <div
                    key={i}
                    className={label === "Address" ? "md:col-span-2" : ""}
                  >
                    <input
                      type="text"
                      placeholder={label}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl p-4 text-[11px] font-bold uppercase tracking-tight focus:bg-white focus:ring-2 focus:ring-sky-500/20 outline-none transition-all placeholder:text-slate-400 text-slate-900"
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white p-6 md:p-8 rounded-4xl md:rounded-[40px] border border-slate-100 shadow-[0_15px_35px_rgba(0,0,0,0.04)]">
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <div className="w-9 h-9 md:w-10 md:h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                  <CreditCard size={18} />
                </div>
                <h2 className="text-[10px] md:text-[11px] font-black uppercase tracking-widest text-slate-900">
                  Payment
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-slate-900 text-white p-4 md:p-5 rounded-xl md:rounded-2xl flex flex-col items-center gap-2 border-2 border-slate-900 transition-transform active:scale-95 shadow-lg shadow-slate-200">
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">
                    Credit Card
                  </span>
                </button>
                <button className="flex-1 bg-slate-100 border border-slate-200 p-4 md:p-5 rounded-xl md:rounded-2xl text-slate-400 flex flex-col items-center gap-2 cursor-not-allowed">
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest">
                    PayPal
                  </span>
                </button>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-white p-6 md:p-8 rounded-4xl md:rounded-[40px] border border-slate-100 shadow-[0_25px_50px_rgba(0,0,0,0.08)] flex flex-col h-full ring-1 ring-slate-100">
              <h2 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6 md:mb-8">
                Cart Summary
              </h2>

              <div className="space-y-5 mb-8 flex-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-slate-50 rounded-xl md:rounded-2xl p-2 shrink-0 border border-slate-100">
                      <img
                        src={item.image}
                        alt=""
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] md:text-[11px] font-black uppercase text-slate-900 truncate">
                        {item.name}
                      </p>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="text-[11px] md:text-[12px] font-black text-slate-900 tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mb-8 flex gap-2">
                <div className="relative flex-1">
                  <Ticket
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    size={14}
                  />
                  <input
                    type="text"
                    placeholder="CODE"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    disabled={isCouponApplied}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl py-3 pl-10 pr-4 text-[10px] font-black focus:outline-none focus:bg-white focus:ring-2 focus:ring-sky-500/10 uppercase tracking-widest text-slate-900 placeholder:text-slate-400"
                  />
                </div>
                <button
                  onClick={handleApplyCoupon}
                  disabled={isCouponApplied || !couponCode}
                  className="bg-slate-900 text-white px-4 md:px-6 rounded-xl md:rounded-2xl text-[9px] md:text-[10px] font-black uppercase tracking-widest hover:bg-sky-600 transition-all disabled:opacity-50 active:scale-95"
                >
                  {isCouponApplied ? (
                    <CheckCircle2 size={16} className="text-sky-400" />
                  ) : (
                    "Apply"
                  )}
                </button>
              </div>

              <div className="space-y-3 md:space-y-4 border-t border-slate-100 pt-6 md:pt-8 mt-auto">
                <div className="flex justify-between text-[10px] md:text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span className="text-slate-900 tabular-nums">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                {isCouponApplied && (
                  <div className="flex justify-between text-[10px] md:text-[11px] font-black text-sky-600 uppercase tracking-widest">
                    <span>Discount</span>
                    <span className="tabular-nums">
                      -${discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between items-end pt-2">
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-slate-400 pb-1">
                    Total Due
                  </span>
                  <span className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter tabular-nums italic">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={handlePurchase}
                disabled={isProcessing}
                className="group relative w-full mt-8 md:mt-10 overflow-hidden py-5 md:py-6 rounded-[20px] md:rounded-[25px] transition-all active:scale-95 shadow-xl shadow-sky-100"
              >
                <div className="absolute inset-0 bg-linear-to-r from-sky-500 via-indigo-500 to-purple-600 transition-transform duration-500 group-hover:scale-105" />
                <div className="relative flex items-center justify-center gap-3 text-white font-black uppercase text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em]">
                  {isProcessing ? "Processing..." : "Complete Checkout"}
                  {!isProcessing && <ShieldCheck size={18} />}
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
