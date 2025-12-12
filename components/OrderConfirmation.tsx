import React from 'react';
import { Check, ShoppingBag, ArrowRight, Printer } from 'lucide-react';
import { Order, Page } from '../App';

interface OrderConfirmationProps {
  order: Order | null;
  onNavigate: (page: Page) => void;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ order, onNavigate }) => {
  if (!order) {
    onNavigate('home');
    return null;
  }

  return (
    <div className="min-h-screen bg-luxe-black flex flex-col items-center justify-center p-6 animate-in fade-in">
      <div className="max-w-2xl w-full bg-luxe-charcoal/20 border border-white/10 p-8 md:p-12 text-center">
        
        <div className="w-20 h-20 bg-luxe-gold rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
          <Check size={40} className="text-black" strokeWidth={3} />
        </div>

        <h1 className="font-serif text-4xl text-white mb-4">Order Confirmed</h1>
        <p className="text-luxe-gray mb-8">
          Thank you for choosing Wolf Leathers. Your legacy piece is being processed.
        </p>

        <div className="bg-white/5 p-6 rounded-sm text-left mb-8 border border-white/5">
          <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-4">
            <div>
              <span className="block text-xs text-luxe-gray uppercase tracking-wider mb-1">Order Number</span>
              <span className="font-mono text-luxe-gold text-lg">{order.id}</span>
            </div>
            <div className="text-right">
              <span className="block text-xs text-luxe-gray uppercase tracking-wider mb-1">Date</span>
              <span className="text-white text-sm">{order.date}</span>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-white">
                  <span className="text-luxe-gray mr-2">{item.quantity}x</span> 
                  {item.name} <span className="text-xs text-luxe-gray">({item.details.productType})</span>
                </span>
                <span className="text-white">${item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-4 flex justify-between items-center">
            <span className="text-white font-bold uppercase tracking-wider text-sm">Total Paid</span>
            <span className="text-luxe-gold font-serif text-2xl">${order.total.toFixed(2)}</span>
          </div>
        </div>

        <div className="text-sm text-luxe-gray mb-8">
          <p>A confirmation email has been sent to <span className="text-white">{order.shippingDetails.email}</span>.</p>
          <p>We will notify you when your items ship.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.print()}
            className="px-6 py-3 border border-white/20 text-white hover:bg-white/5 flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
          >
            <Printer size={16} /> Print Receipt
          </button>
          <button 
            onClick={() => onNavigate('shop')}
            className="px-8 py-3 bg-luxe-gold text-black font-bold uppercase tracking-wider text-sm hover:bg-white transition-colors flex items-center justify-center gap-2"
          >
            Continue Shopping <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;