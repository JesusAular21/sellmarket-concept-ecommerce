import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";
import { Link } from "react-router-dom";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CartSidebar = ({ isOpen, onClose }: Props) => {
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart, totalItems } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex justify-end">

      <div 
        className="absolute inset-0 bg-slate-900/40 md:bg-slate-900/60 backdrop-blur-sm md:backdrop-blur-md animate-in fade-in duration-500" 
        onClick={onClose} 
      />


      <div className="relative w-full md:max-w-md bg-white h-dvh md:h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        

        <div className="p-6 md:p-8 flex items-center justify-between border-b border-slate-100">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-sky-600" />
              <h2 className="text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tighter">My Cart</h2>
            </div>
            <p className="text-[10px] md:text-[11px] font-black text-slate-500 uppercase tracking-[0.15em] mt-1">
              {totalItems} items in your bag
            </p>
          </div>
          
          <button 
            onClick={onClose} 
            className="w-10 h-10 flex items-center justify-center bg-slate-100 text-slate-600 hover:bg-slate-900 hover:text-white rounded-full transition-all duration-300 active:scale-90"
            aria-label="Close cart"
          >
           <X strokeWidth={2.5} className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        </div>

   
        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-10">
              <div className="w-20 h-20 bg-slate-100 rounded-[30px] flex items-center justify-center mb-6">
                <ShoppingBag size={32} className="text-slate-400" />
              </div>
              <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Empty Bag</h3>
              <p className="text-slate-500 text-sm mt-2 max-w-50 font-medium">Your selection is waiting for some premium items.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div 
                key={item.id} 
                className="flex gap-4 items-center group animate-in fade-in slide-in-from-bottom-2 duration-300"
              >
             
                <div className="h-20 w-20 md:h-24 md:w-24 shrink-0 bg-slate-100 rounded-[18px] md:rounded-[20px] p-3 md:p-4 flex items-center justify-center overflow-hidden border border-slate-200/50">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="h-full w-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-black text-[12px] md:text-[13px] text-slate-900 uppercase tracking-tight leading-tight max-w-30 md:max-w-40">
                      {item.name}
                    </h3>
                    <button 
                      onClick={() => {
                        removeFromCart(item.id);
                        toast.error("Removed from bag");
                      }} 
                      className="text-slate-300 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-base md:text-lg font-black text-slate-900 tabular-nums">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
  
                    <div className="flex items-center gap-1.5 md:gap-2 bg-slate-100 p-1 rounded-xl">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center bg-white shadow-sm rounded-lg text-slate-600 active:bg-slate-50 transition-all"
                      >
                        <Minus size={10} strokeWidth={3} />
                      </button>
                      <span className="text-slate-900 text-[10px] md:text-xs font-black w-4 md:w-5 text-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)} 
                        className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center bg-white shadow-sm rounded-lg text-sky-600 active:bg-slate-50 transition-all"
                      >
                        <Plus size={10} strokeWidth={3} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>


        {cart.length > 0 && (
          <div className="p-6 md:p-8 border-t border-slate-100 bg-slate-50/50">
            <div className="flex justify-between items-end mb-6 md:mb-8">
              <div className="flex flex-col">
                <span className="text-[10px] md:text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">Subtotal</span>
                <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <div className="text-[9px] md:text-[10px] font-black text-sky-600 uppercase bg-sky-100 px-2.5 py-1.5 rounded-lg border border-sky-200">
                VAT included
              </div>
            </div>

            <div className="space-y-4">
              <Link 
                to="/checkout"
                onClick={onClose}
                className="
                  group relative w-full py-4 md:py-5 rounded-2xl font-black 
                  bg-slate-900 text-white 
                  overflow-hidden transition-all duration-500
                  flex items-center justify-center gap-3 
                  active:scale-[0.98] uppercase tracking-widest text-[10px] md:text-xs
                  
                  /* Efecto Neón en Hover */
                  hover:bg-linear-to-r hover:from-sky-500 hover:via-indigo-500 hover:to-purple-600
                  hover:shadow-[0_0_30px_rgba(14,165,233,0.5)]
                  hover:border-transparent
                "
              >
          
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <span className="relative z-10">Checkout Now</span>
                <ArrowRight className="relative z-10 w-4 h-4 md:w-5 md:h-5 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>

              <button
                onClick={() => {
                  if(confirm('Clear your bag?')) {
                    clearCart();
                    toast.info('Bag is empty');
                  }
                }}
                className="w-full text-slate-400 font-black uppercase text-[9px] md:text-[10px] tracking-[0.2em] hover:text-red-600 transition-colors py-2"
              >
                Empty Selection
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};