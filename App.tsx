import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Shop from './components/Shop';
import About from './components/About';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';

export type Page = 'home' | 'shop' | 'about' | 'cart' | 'checkout' | 'confirmation';
export type Category = 'all' | 'jackets' | 'belts' | 'shoes';

export interface CartItem {
  id: string;
  productId?: number;
  productType: 'Jacket' | 'Belt' | 'Shoe';
  name: string;
  price: number;
  quantity: number;
  image: string;
  details: any; 
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  shippingDetails: any;
  paymentMethod: string;
}

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [shopCategory, setShopCategory] = useState<Category>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  const handleNavigate = (page: Page, category: Category = 'all') => {
    setCurrentPage(page);
    setShopCategory(category);
    window.scrollTo(0, 0);
  };

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      // Check if identical item exists (same id/config)
      const existing = prev.find(i => i.id === item.id || (i.productId === item.productId && JSON.stringify(i.details) === JSON.stringify(item.details))); 
      if (existing) {
        return prev.map(i => i.id === existing.id ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (order: Order) => {
    setLastOrder(order);
    clearCart();
    handleNavigate('confirmation');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'shop':
        return <Shop onNavigate={handleNavigate} initialCategory={shopCategory} addToCart={addToCart} />;
      case 'about':
        return <About />;
      case 'cart':
        return <Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} onNavigate={handleNavigate} />;
      case 'checkout':
        return <Checkout cart={cart} onPlaceOrder={placeOrder} onNavigate={handleNavigate} />;
      case 'confirmation':
        return <OrderConfirmation order={lastOrder} onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-luxe-black text-luxe-cream font-sans selection:bg-luxe-gold selection:text-luxe-black">
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
      />
      <main className="pt-20">
        {renderPage()}
      </main>
      
      {/* Global Footer (Hide on Checkout/Confirmation for cleaner flow) */}
      {currentPage !== 'checkout' && currentPage !== 'confirmation' && (
        <footer className="bg-luxe-charcoal border-t border-white/5 py-12 px-6 mt-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-serif text-2xl mb-4 text-luxe-gold">Wolf Leathers</h3>
              <p className="text-luxe-gray text-sm leading-relaxed">
                Crafting legacy pieces for the modern gentleman. Hand-stitched, made-to-measure, forever yours.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-xs">Shop</h4>
              <ul className="space-y-2 text-luxe-gray text-sm">
                <li onClick={() => handleNavigate('shop', 'jackets')} className="hover:text-luxe-gold cursor-pointer transition">Jackets</li>
                <li onClick={() => handleNavigate('shop', 'belts')} className="hover:text-luxe-gold cursor-pointer transition">Belts</li>
                <li onClick={() => handleNavigate('shop', 'shoes')} className="hover:text-luxe-gold cursor-pointer transition">Shoes</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-xs">Discover</h4>
              <ul className="space-y-2 text-luxe-gray text-sm">
                <li onClick={() => handleNavigate('about')} className="hover:text-luxe-gold cursor-pointer transition">Our Story</li>
                <li className="hover:text-luxe-gold cursor-pointer transition">Size Guide</li>
                <li className="hover:text-luxe-gold cursor-pointer transition">Care Instructions</li>
              </ul>
            </div>
            <div>
               <h4 className="font-bold mb-4 text-white uppercase tracking-widest text-xs">Stay in the Loop</h4>
               <div className="flex border-b border-luxe-gray py-2">
                 <input type="email" placeholder="Email Address" className="bg-transparent w-full outline-none placeholder-luxe-gray/50 text-sm"/>
                 <button className="text-luxe-gold uppercase text-xs font-bold">Join</button>
               </div>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-luxe-gray">
             <p>© 2024 Wolf Leathers. All rights reserved.</p>
             <div className="flex gap-4 mt-4 md:mt-0">
               <span onClick={() => handleNavigate('about')} className="cursor-pointer hover:text-white">About Us</span>
               <span>Privacy Policy</span>
               <span>Terms of Service</span>
             </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;