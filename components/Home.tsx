import React from 'react';
import { ArrowRight, Star, Scissors, Ruler, Truck } from 'lucide-react';
import { Page, Category } from '../App';

interface HomeProps {
  onNavigate: (page: Page, category?: Category) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="animate-in fade-in duration-700">
      
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image - Premium Vintage Jacket */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1520975954732-35dd22299614?q=80&w=2000&auto=format&fit=crop" 
            alt="Vintage Premium Leather Jacket" 
            className="w-full h-full object-cover opacity-80 filter brightness-50 sepia-[0.3] contrast-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-luxe-black via-black/20 to-black/60"></div>
          {/* Subtle noise texture for vintage feel */}
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        </div>

        <div className="relative z-10 text-center max-w-5xl px-6">
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl text-white mb-8 leading-tight animate-fade-in-up drop-shadow-2xl tracking-tight">
            Timeless <br/>
            <span className="italic text-luxe-gold font-light">Rebellion</span>
          </h1>
          <p className="text-luxe-cream/90 text-xl md:text-2xl font-light mb-12 max-w-3xl mx-auto leading-relaxed animate-fade-in-up delay-200 tracking-wide font-serif italic">
            "Fashion fades, style is eternal." <br/>
            <span className="text-base font-sans normal-case not-italic text-luxe-gray mt-4 block tracking-widest uppercase opacity-80">
              Bespoke leatherwear crafted for the modern icon. 
            </span>
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up delay-300">
            <button 
              onClick={() => onNavigate('shop')}
              className="bg-luxe-gold text-black px-10 py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-white transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)]"
            >
              Shop Collection
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className="border border-white/40 text-white px-10 py-4 uppercase tracking-[0.2em] text-xs font-bold hover:border-luxe-gold hover:text-luxe-gold transition-all duration-500 backdrop-blur-sm"
            >
              Our Heritage
            </button>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-white mb-4">The Essentials</h2>
          <div className="w-16 h-[1px] bg-luxe-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'The Jackets', category: 'jackets', img: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop' },
            { title: 'The Belts', category: 'belts', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop' },
            { title: 'The Boots', category: 'shoes', img: 'https://images.unsplash.com/photo-1608256246200-53e635b5b69f?q=80&w=800&auto=format&fit=crop' },
          ].map((item, idx) => (
            <div 
              key={idx} 
              className="group relative h-[500px] cursor-pointer overflow-hidden"
              onClick={() => onNavigate('shop', item.category as Category)}
            >
              <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              <div className="absolute bottom-0 left-0 w-full p-8 text-center bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="font-serif text-3xl text-white mb-2 italic">{item.title}</h3>
                <span className="text-luxe-gold text-xs uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity delay-100 inline-flex items-center gap-2">
                  Shop Now <ArrowRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-luxe-charcoal py-24 px-6">
        <div className="max-w-7xl mx-auto">
           <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">The Wolf Standard</h2>
            <p className="text-luxe-gray max-w-xl mx-auto">Uncompromising quality delivered directly to your door.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full border border-luxe-gold/30 flex items-center justify-center mb-6 text-luxe-gold">
                <Scissors size={32} strokeWidth={1} />
              </div>
              <h3 className="text-xl font-serif text-white mb-3">1. Select Your Style</h3>
              <p className="text-luxe-gray text-sm leading-relaxed max-w-xs">Browse our curated collection of timeless designs, crafted for the modern individual.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full border border-luxe-gold/30 flex items-center justify-center mb-6 text-luxe-gold">
                <Ruler size={32} strokeWidth={1} />
              </div>
              <h3 className="text-xl font-serif text-white mb-3">2. Perfect Fit</h3>
              <p className="text-luxe-gray text-sm leading-relaxed max-w-xs">Detailed sizing guides ensure your leather piece fits like a second skin from day one.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full border border-luxe-gold/30 flex items-center justify-center mb-6 text-luxe-gold">
                <Truck size={32} strokeWidth={1} />
              </div>
              <h3 className="text-xl font-serif text-white mb-3">3. Global Delivery</h3>
              <p className="text-luxe-gray text-sm leading-relaxed max-w-xs">Securely packaged and shipped worldwide. Ready to wear, ready to age beautifully.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="font-serif text-4xl text-center text-white mb-16">Client Stories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { name: "James K.", city: "New York", text: "The fit is absolutely perfect. I've never owned a jacket that felt this good immediately.", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop" },
             { name: "Sarah L.", city: "London", text: "The quality of the lambskin is incredible. Soft, buttery, yet durable. Worth every penny.", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" },
             { name: "Marcus R.", city: "Berlin", text: "My racer jacket is a staple. The gold hardware really pops.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" },
           ].map((review, idx) => (
             <div key={idx} className="bg-luxe-charcoal p-8 border border-white/5 rounded-sm">
               <div className="flex gap-1 text-luxe-gold mb-4">
                 {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
               </div>
               <p className="text-luxe-cream/90 italic mb-6 leading-relaxed">"{review.text}"</p>
               <div className="flex items-center gap-4">
                 <img src={review.img} alt={review.name} className="w-10 h-10 rounded-full object-cover grayscale" />
                 <div>
                   <span className="block text-white text-sm font-bold">{review.name}</span>
                   <span className="block text-luxe-gray text-xs">{review.city}</span>
                 </div>
               </div>
             </div>
           ))}
        </div>
      </section>
      
    </div>
  );
};

export default Home;