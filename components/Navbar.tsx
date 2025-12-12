import React, { useState, useEffect } from 'react';
import { Menu, ShoppingBag, Search, X, User } from 'lucide-react';
import { Page, Category } from '../App';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page, category?: Category) => void;
  cartCount?: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, cartCount = 0 }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = isScrolled || currentPage !== 'home'
    ? 'bg-luxe-black/95 backdrop-blur-md border-b border-white/10 py-4'
    : 'bg-transparent py-6';

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${navClass}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={24} strokeWidth={1} />
        </button>

        {/* Logo */}
        <div 
          className="cursor-pointer flex flex-col items-center md:items-start"
          onClick={() => onNavigate('home')}
        >
          <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-white">
            WOLF
          </span>
          <span className="text-[0.6rem] uppercase tracking-[0.3em] text-luxe-gold hidden md:block">
            Bespoke Leathers
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 font-light text-sm tracking-widest text-luxe-gray uppercase">
          <button 
            onClick={() => onNavigate('shop', 'jackets')}
            className="hover:text-luxe-gold transition-colors"
          >
            Jackets
          </button>
          <button 
            onClick={() => onNavigate('shop', 'belts')}
            className="hover:text-luxe-gold transition-colors"
          >
            Belts
          </button>
          <button 
            onClick={() => onNavigate('shop', 'shoes')}
            className="hover:text-luxe-gold transition-colors"
          >
            Shoes
          </button>
           <div className="w-[1px] h-4 bg-white/20 mx-1"></div>
          <button 
            onClick={() => onNavigate('about')}
            className={`hover:text-luxe-gold transition-colors ${currentPage === 'about' ? 'text-white' : ''}`}
          >
            Our Story
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6">
          <button className="text-white hover:text-luxe-gold transition-colors hidden md:block">
            <Search size={20} strokeWidth={1} />
          </button>
          <button className="text-white hover:text-luxe-gold transition-colors hidden md:block">
            <User size={20} strokeWidth={1} />
          </button>
          <button 
            className="text-white hover:text-luxe-gold transition-colors relative"
            onClick={() => onNavigate('cart')}
          >
            <ShoppingBag size={20} strokeWidth={1} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-luxe-gold text-[10px] font-bold text-black animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-luxe-black z-50 transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex justify-end">
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-white">
            <X size={24} strokeWidth={1} />
          </button>
        </div>
        <div className="flex flex-col items-center gap-8 p-10 font-serif text-2xl">
          <button onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }} className="hover:text-luxe-gold">Home</button>
          <button onClick={() => { onNavigate('shop', 'jackets'); setIsMobileMenuOpen(false); }} className="hover:text-luxe-gold">Jackets</button>
          <button onClick={() => { onNavigate('shop', 'belts'); setIsMobileMenuOpen(false); }} className="hover:text-luxe-gold">Belts</button>
          <button onClick={() => { onNavigate('shop', 'shoes'); setIsMobileMenuOpen(false); }} className="hover:text-luxe-gold">Shoes</button>
          <button onClick={() => { onNavigate('about'); setIsMobileMenuOpen(false); }} className="hover:text-luxe-gold">Our Story</button>
          <button onClick={() => { onNavigate('cart'); setIsMobileMenuOpen(false); }} className="hover:text-luxe-gold">Cart ({cartCount})</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;