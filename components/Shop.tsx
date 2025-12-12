import React, { useState, useEffect } from 'react';
import { Filter, ChevronDown, Loader2, Check } from 'lucide-react';
import { Page, Category, CartItem } from '../App';
import { api, Product } from '../utils/api';

interface ShopProps {
  onNavigate: (page: Page, category?: Category) => void;
  initialCategory: Category;
  addToCart: (item: CartItem) => void;
}

const Shop: React.FC<ShopProps> = ({ onNavigate, initialCategory, addToCart }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const [addedIds, setAddedIds] = useState<number[]>([]);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const data = await api.getProducts();
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, []);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    
    // Determine product type based on category
    let type: 'Jacket' | 'Belt' | 'Shoe' = 'Jacket';
    if (product.category === 'belts') type = 'Belt';
    if (product.category === 'shoes') type = 'Shoe';

    const newItem: CartItem = {
      id: Date.now().toString(),
      productId: product.id,
      productType: type,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.img,
      details: {
        size: 'Standard',
        color: 'Standard',
        leather: 'Premium',
        hardware: 'Standard'
      }
    };
    
    addToCart(newItem);
    
    setAddedIds(prev => [...prev, product.id]);
    setTimeout(() => {
      setAddedIds(prev => prev.filter(id => id !== product.id));
    }, 2000);
  };

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-white/10 pb-8">
        <div>
          <h1 className="font-serif text-4xl text-white mb-3 capitalize">
            {activeCategory === 'all' ? 'The Collection' : `${activeCategory} Collection`}
          </h1>
          <p className="text-luxe-gray text-sm max-w-lg leading-relaxed">
            Discover our range of premium leather goods. Sourced from the finest tanneries and handcrafted by master artisans.
          </p>
        </div>
        
        <div className="flex items-center gap-4 mt-6 md:mt-0">
          <button 
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 text-sm text-white border border-white/20 px-4 py-2 hover:bg-white/5 transition"
          >
            <Filter size={16} /> Filters
          </button>
          <div className="relative group">
            <button className="flex items-center gap-2 text-sm text-white border border-white/20 px-4 py-2 hover:bg-white/5 transition">
              Sort by: Recommended <ChevronDown size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-8 mb-10 overflow-x-auto no-scrollbar">
         {['all', 'jackets', 'belts', 'shoes'].map((cat) => (
           <button
             key={cat}
             onClick={() => setActiveCategory(cat as Category)}
             className={`pb-2 text-sm uppercase tracking-widest transition-colors whitespace-nowrap ${activeCategory === cat ? 'text-luxe-gold border-b-2 border-luxe-gold' : 'text-luxe-gray hover:text-white border-b-2 border-transparent'}`}
           >
             {cat === 'all' ? 'All Products' : cat}
           </button>
         ))}
      </div>

      {/* Filters Panel (Collapsible) */}
      {filterOpen && (
        <div className="mb-10 p-6 border border-white/10 bg-luxe-charcoal/30 grid grid-cols-2 md:grid-cols-4 gap-6 animate-in slide-in-from-top-2">
           <div>
             <h4 className="text-white text-xs uppercase font-bold mb-3">Leather Type</h4>
             <ul className="text-luxe-gray text-sm space-y-2">
               <li className="hover:text-luxe-gold cursor-pointer">Full Grain</li>
               <li className="hover:text-luxe-gold cursor-pointer">Top Grain</li>
               <li className="hover:text-luxe-gold cursor-pointer">Suede</li>
               <li className="hover:text-luxe-gold cursor-pointer">Nubuck</li>
             </ul>
           </div>
           <div>
             <h4 className="text-white text-xs uppercase font-bold mb-3">Color</h4>
             <div className="flex gap-2">
               <div className="w-6 h-6 rounded-full bg-black border border-white/20 cursor-pointer hover:scale-110 transition"></div>
               <div className="w-6 h-6 rounded-full bg-[#3E2723] cursor-pointer hover:scale-110 transition"></div>
               <div className="w-6 h-6 rounded-full bg-[#8D6E63] cursor-pointer hover:scale-110 transition"></div>
               <div className="w-6 h-6 rounded-full bg-[#C4A484] cursor-pointer hover:scale-110 transition"></div>
             </div>
           </div>
           <div>
             <h4 className="text-white text-xs uppercase font-bold mb-3">Availability</h4>
             <ul className="text-luxe-gray text-sm space-y-2">
               <li className="hover:text-luxe-gold cursor-pointer">In Stock</li>
               <li className="hover:text-luxe-gold cursor-pointer">Made to Order</li>
             </ul>
           </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center h-64">
           <Loader2 className="animate-spin text-luxe-gold" size={32} />
        </div>
      )}

      {/* Product Grid */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {filteredProducts.map(product => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-luxe-charcoal">
                {product.tag && (
                  <div className="absolute top-4 left-4 z-10 bg-luxe-gold text-black text-[10px] font-bold uppercase px-3 py-1 tracking-widest shadow-lg">
                    {product.tag}
                  </div>
                )}
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                
                {/* Quick Actions */}
                <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2">
                  <button 
                    onClick={(e) => handleAddToCart(e, product)}
                    className={`flex-1 py-3 text-xs uppercase font-bold tracking-wider transition-colors shadow-xl flex items-center justify-center gap-2 ${addedIds.includes(product.id) ? 'bg-luxe-gold text-black' : 'bg-white text-black hover:bg-luxe-gold'}`}
                  >
                    {addedIds.includes(product.id) ? (
                      <>
                        <Check size={14} /> Added
                      </>
                    ) : (
                      'Add to Bag'
                    )}
                  </button>
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-white font-serif text-lg mb-1 group-hover:text-luxe-gold transition-colors leading-tight">{product.name}</h3>
                  <p className="text-luxe-gray text-xs uppercase tracking-wider">{product.category}</p>
                </div>
                <span className="text-white font-medium font-serif">${product.price}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-20 text-luxe-gray">
              <p>No products found in this category.</p>
          </div>
      )}

    </div>
  );
};

export default Shop;