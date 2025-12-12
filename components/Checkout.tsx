
import React, { useState } from 'react';
import { CreditCard, Truck, Check, Lock, ChevronLeft } from 'lucide-react';
import { CartItem, Order, Page } from '../App';
import { api } from '../utils/api';

interface CheckoutProps {
  cart: CartItem[];
  onPlaceOrder: (order: Order) => void;
  onNavigate: (page: Page) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onPlaceOrder, onNavigate }) => {
  const [loading, setLoading] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express' | 'overnight'>('standard');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  // Redirect if empty
  if (cart.length === 0) {
    onNavigate('cart');
    return null;
  }

  const shippingCost = {
    standard: 10,
    express: 25,
    overnight: 50
  }[shippingMethod];

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax + shippingCost;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        date: new Date().toLocaleDateString(),
        items: cart,
        subtotal,
        shipping: shippingCost,
        tax,
        total,
        shippingDetails: formData,
        paymentMethod: `Credit Card ending in ${formData.cardNumber.slice(-4) || '4242'}`
      };

      const completedOrder = await api.submitOrder(orderData);
      onPlaceOrder(completedOrder);
    } catch (error) {
      console.error("Checkout failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-luxe-black text-white px-6 py-12 animate-in fade-in">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column: Form */}
        <div>
          <button 
            onClick={() => onNavigate('cart')}
            className="flex items-center gap-2 text-luxe-gray hover:text-white mb-8 text-xs uppercase tracking-wider"
          >
            <ChevronLeft size={16} /> Back to Cart
          </button>
          
          <h1 className="font-serif text-3xl mb-8">Secure Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-12">
            {/* Contact & Shipping */}
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2 text-luxe-gold">
                <span className="w-6 h-6 rounded-full border border-luxe-gold flex items-center justify-center text-xs">1</span>
                Shipping Information
              </h2>
              
              <div className="grid grid-cols-2 gap-4">
                 <div className="col-span-2">
                   <label className="text-xs text-luxe-gray uppercase block mb-2">Email Address</label>
                   <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full bg-transparent border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                 </div>
                 <div>
                   <label className="text-xs text-luxe-gray uppercase block mb-2">First Name</label>
                   <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-transparent border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                 </div>
                 <div>
                   <label className="text-xs text-luxe-gray uppercase block mb-2">Last Name</label>
                   <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full bg-transparent border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                 </div>
                 <div className="col-span-2">
                   <label className="text-xs text-luxe-gray uppercase block mb-2">Street Address</label>
                   <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full bg-transparent border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                 </div>
                 <div>
                   <label className="text-xs text-luxe-gray uppercase block mb-2">City</label>
                   <input required type="text" name="city" value={formData.city} onChange={handleChange} className="w-full bg-transparent border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                 </div>
                 <div>
                   <label className="text-xs text-luxe-gray uppercase block mb-2">Zip / Postal Code</label>
                   <input required type="text" name="zip" value={formData.zip} onChange={handleChange} className="w-full bg-transparent border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                 </div>
                 <div className="col-span-2">
                   <label className="text-xs text-luxe-gray uppercase block mb-2">Country</label>
                   <select name="country" value={formData.country} onChange={handleChange} className="w-full bg-transparent border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none text-white [&>option]:bg-black">
                     <option value="United States">United States</option>
                     <option value="United Kingdom">United Kingdom</option>
                     <option value="Canada">Canada</option>
                     <option value="Australia">Australia</option>
                     <option value="Germany">Germany</option>
                   </select>
                 </div>
              </div>
            </section>

            {/* Shipping Method */}
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2 text-luxe-gold">
                <span className="w-6 h-6 rounded-full border border-luxe-gold flex items-center justify-center text-xs">2</span>
                Shipping Method
              </h2>
              <div className="space-y-4">
                {[
                  { id: 'standard', name: 'Standard Delivery', time: '5-7 Business Days', price: 10 },
                  { id: 'express', name: 'Express Delivery', time: '2-3 Business Days', price: 25 },
                  { id: 'overnight', name: 'Overnight Delivery', time: 'Next Business Day', price: 50 },
                ].map(method => (
                  <div 
                    key={method.id}
                    onClick={() => setShippingMethod(method.id as any)}
                    className={`flex justify-between items-center p-4 border cursor-pointer transition-colors ${shippingMethod === method.id ? 'border-luxe-gold bg-luxe-gold/5' : 'border-white/10 hover:border-white/30'}`}
                  >
                    <div className="flex items-center gap-3">
                       <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${shippingMethod === method.id ? 'border-luxe-gold' : 'border-white/30'}`}>
                          {shippingMethod === method.id && <div className="w-2 h-2 rounded-full bg-luxe-gold"></div>}
                       </div>
                       <div>
                         <span className="block text-sm font-bold text-white">{method.name}</span>
                         <span className="block text-xs text-luxe-gray">{method.time}</span>
                       </div>
                    </div>
                    <span className="text-sm font-serif">${method.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="text-lg font-bold uppercase tracking-wider mb-6 flex items-center gap-2 text-luxe-gold">
                <span className="w-6 h-6 rounded-full border border-luxe-gold flex items-center justify-center text-xs">3</span>
                Payment Details
              </h2>
              
              <div className="border border-white/20 p-6 bg-white/5 mb-6">
                <div className="flex gap-2 mb-4">
                  <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold border border-white">VISA</div>
                  <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold border border-white">AMEX</div>
                  <div className="w-10 h-6 bg-white rounded flex items-center justify-center text-[8px] text-black font-bold border border-white">MC</div>
                </div>
                
                <div className="space-y-4">
                  <div>
                     <label className="text-xs text-luxe-gray uppercase block mb-2">Card Number</label>
                     <div className="relative">
                       <input required type="text" maxLength={19} placeholder="0000 0000 0000 0000" name="cardNumber" value={formData.cardNumber} onChange={handleChange} className="w-full bg-black border border-white/20 p-3 pl-10 text-sm focus:border-luxe-gold outline-none font-mono" />
                       <CreditCard size={16} className="absolute top-3.5 left-3 text-luxe-gray" />
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                       <label className="text-xs text-luxe-gray uppercase block mb-2">Expiry Date</label>
                       <input required type="text" placeholder="MM/YY" name="expiry" value={formData.expiry} onChange={handleChange} className="w-full bg-black border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                     </div>
                     <div>
                       <label className="text-xs text-luxe-gray uppercase block mb-2">CVC</label>
                       <input required type="text" maxLength={4} placeholder="123" name="cvc" value={formData.cvc} onChange={handleChange} className="w-full bg-black border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                     </div>
                  </div>
                  <div>
                     <label className="text-xs text-luxe-gray uppercase block mb-2">Cardholder Name</label>
                     <input required type="text" name="cardName" value={formData.cardName} onChange={handleChange} className="w-full bg-black border border-white/20 p-3 text-sm focus:border-luxe-gold outline-none" />
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mb-8">
                <Lock size={14} className="text-luxe-gold" />
                <span className="text-xs text-luxe-gray">Payments are secure and encrypted.</span>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-luxe-gold text-black py-5 uppercase tracking-[0.2em] text-sm font-bold hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </button>
            </section>
          </form>
        </div>

        {/* Right Column: Order Review (Sticky) */}
        <div className="hidden lg:block">
           <div className="sticky top-24 bg-luxe-charcoal/50 border border-white/10 p-8">
             <h3 className="font-serif text-2xl text-white mb-6">Order Summary</h3>
             <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
               {cart.map(item => (
                 <div key={item.id} className="flex gap-4 mb-4 pb-4 border-b border-white/5 last:border-0">
                   <div className="w-16 h-16 bg-white/5 flex-shrink-0">
                     <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                   </div>
                   <div>
                     <p className="text-sm text-white font-bold">{item.name}</p>
                     <p className="text-xs text-luxe-gray mb-1">{item.details.color} / {item.details.size}</p>
                     <p className="text-xs text-luxe-gold">Qty: {item.quantity}</p>
                   </div>
                   <div className="ml-auto text-sm text-white">
                     ${(item.price * item.quantity).toFixed(0)}
                   </div>
                 </div>
               ))}
             </div>

             <div className="space-y-3 text-sm border-t border-white/10 pt-6">
                <div className="flex justify-between text-luxe-gray">
                   <span>Subtotal</span>
                   <span className="text-white">${subtotal.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-luxe-gray">
                   <span>Shipping</span>
                   <span className="text-white">${shippingCost.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between text-luxe-gray">
                   <span>Tax (10%)</span>
                   <span className="text-white">${tax.toFixed(2)}</span>
                 </div>
                 <div className="flex justify-between items-center pt-4 border-t border-white/10 mt-4">
                   <span className="text-base font-bold text-white uppercase tracking-widest">Total</span>
                   <span className="font-serif text-3xl text-luxe-gold">${total.toFixed(2)}</span>
                 </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
    