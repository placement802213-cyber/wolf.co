import React from 'react';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { CartItem, Page } from '../App';

interface CartProps {
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  onNavigate: (page: Page) => void;
}

const Cart: React.FC<CartProps> = ({ cart, removeFromCart, updateQuantity, onNavigate }) => {
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const shipping = 0; // Calculated at checkout
  const total = subtotal + tax + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-luxe-black animate-in fade-in text-center px-6">
        <div className="w-24 h-24 rounded-full bg-luxe-charcoal flex items-center justify-center mb-6 text-luxe-gray">
            <ShoppingBag size={48} strokeWidth={1} />
        </div>
        <h2 className="font-serif text-3xl text-white mb-4">Your Bag is Empty</h2>
        <p className="text-luxe-gray mb-8 max-w-md">Browse our collection to find your next favorite piece.</p>
        <button 
          onClick={() => onNavigate('shop')}
          className="bg-luxe-gold text-black px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-white transition-colors"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxe-black px-6 py-12 animate-in fade-in">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-serif text-4xl text-white mb-8 border-b border-white/10 pb-4">Your Shopping Bag</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items List */}
          <div className="w-full lg:w-2/3 space-y-8">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col sm:flex-row gap-6 bg-luxe-charcoal/30 p-6 border border-white/5 rounded-lg relative group">
                {/* Image */}
                <div className="w-full sm:w-32 aspect-square bg-[#151515] flex items-center justify-center overflow-hidden rounded-sm">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-xl text-white">{item.name}</h3>
                    <span className="font-serif text-lg text-white">${item.price * item.quantity}</span>
                  </div>
                  <p className="text-luxe-gray text-xs uppercase tracking-wider mb-4">{item.productType} • {item.details?.leather || 'Leather'} • {item.details?.color || 'Standard'}</p>
                  
                  {/* Actions */}
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-3 border border-white/10 rounded-full px-3 py-1 bg-black/20">
                      <button onClick={() => updateQuantity(item.id, -1)} className="text-white hover:text-luxe-gold p-1"><Minus size={14} /></button>
                      <span className="text-sm font-medium text-white w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="text-white hover:text-luxe-gold p-1"><Plus size={14} /></button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 opacity-70 hover:opacity-100 transition-opacity"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <button 
              onClick={() => onNavigate('shop')}
              className="text-luxe-gray hover:text-white text-sm flex items-center gap-2 mt-8 transition-colors"
            >
              <ArrowRight size={16} className="rotate-180" /> Continue Shopping
            </button>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
             <div className="bg-luxe-charcoal border border-white/10 p-8 sticky top-24">
               <h3 className="font-serif text-2xl text-white mb-6">Order Summary</h3>
               
               <div className="space-y-4 text-sm mb-6 border-b border-white/10 pb-6">
                 <div className="flex justify-between text-luxe-gray">
                   <span>Subtotal</span>
                   <span className="text-white">${subtotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-luxe-gray">
                   <span>Estimated Tax (10%)</span>
                   <span className="text-white">${tax.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-luxe-gray">
                   <span>Shipping</span>
                   <span className="text-white italic">Calculated at Checkout</span>
                 </div>
               </div>

               <div className="flex justify-between items-end mb-8">
                 <span className="text-sm font-bold uppercase tracking-widest text-white">Total Estimate</span>
                 <span className="font-serif text-3xl text-luxe-gold">${total.toFixed(2)}</span>
               </div>

               <button 
                 onClick={() => onNavigate('checkout')}
                 className="w-full bg-luxe-gold text-black py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-white transition-colors flex items-center justify-center gap-2"
               >
                 Proceed to Checkout <ArrowRight size={16} />
               </button>
               
               <p className="text-[10px] text-luxe-gray text-center mt-4">
                 Secure Checkout. International Shipping Available.
               </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;