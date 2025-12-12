import React from 'react';
import { Ruler, Scissors, Hammer, CheckCircle, Heart, Star } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-luxe-black text-luxe-cream min-h-screen animate-in fade-in duration-700">
      
      {/* Hero Section */}
      <section className="relative h-[70vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1615803795369-b3a16d56d7df?q=80&w=2000&auto=format&fit=crop" 
            alt="Leather Workshop" 
            className="w-full h-full object-cover opacity-50 filter brightness-50 sepia-[.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxe-black/30 via-transparent to-luxe-black"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6 leading-tight">
            Our Story: <br/>
            <span className="italic text-luxe-gold">Heritage Meets Innovation</span>
          </h1>
          <div className="w-24 h-1 bg-luxe-gold mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl text-luxe-cream/90 font-light tracking-wide uppercase">
            Handcrafted Excellence from the Heart of India
          </p>
        </div>
      </section>

      {/* Section 1: The Beginning */}
      <section className="py-24 px-6 max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-4xl text-white mb-8">Born from a Dream in India</h2>
        <p className="text-luxe-gray text-lg leading-relaxed mb-6">
          Wolf Leathers was born from a passion for authentic craftsmanship. Deep in the workshops of India, where leather-working traditions span generations, our artisans create each jacket with meticulous care. We source the finest leathers and partner with master craftspeople who believe that every stitch tells a story.
        </p>
        <p className="text-luxe-gray text-lg leading-relaxed">
          Our journey began with a simple philosophy: In an age of mass production, we wanted to create something different. Something that couldn't be replicated by machines. Something that celebrated human skill, dedication, and the soul of true craftsmanship.
        </p>
      </section>

      {/* Section 2: The Handcraft Story */}
      <section className="py-24 bg-luxe-charcoal border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative h-[600px]">
            <div className="absolute top-0 left-0 w-full h-full border border-luxe-gold/20 transform -translate-x-4 -translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1549495146-527e02df35b8?q=80&w=1200&auto=format&fit=crop" 
              alt="Artisan stitching leather" 
              className="w-full h-full object-cover relative z-10 shadow-2xl filter grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div>
            <h2 className="font-serif text-4xl text-white mb-8">Hand-Stitched, Hand-Crafted, Handmade</h2>
            <p className="text-luxe-cream/80 mb-8 italic">Every single Wolf Leather jacket is a masterpiece of human craftsmanship.</p>
            
            <ul className="space-y-6">
              {[
                { title: "Human-Made", desc: "No machines. No shortcuts. Each jacket is cut, shaped, and assembled entirely by hand." },
                { title: "Every Stitch Counts", desc: "Our master craftspeople average 15+ years of experience. A single jacket requires 400-600 individual hand stitches." },
                { title: "Premium Leather", desc: "Italian lambskin for softness, Indian cowhide for durability, premium suedes for luxury." },
                { title: "Attention to Detail", desc: "From hand-stitched seams to custom hardware placement, nothing is left to chance." },
                { title: "Quality That Lasts", desc: "Made to last. These jackets develop character and patina, becoming more beautiful with every wear." }
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="mt-1 min-w-4 text-luxe-gold">✦</div>
                  <div>
                    <strong className="text-white block mb-1 uppercase tracking-wider text-sm">{item.title}</strong>
                    <span className="text-luxe-gray text-sm leading-relaxed">{item.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: The Artisans */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl text-white mb-6">Meet the Masters</h2>
          <p className="text-luxe-gray leading-relaxed">
            Behind every Wolf Leather jacket are the dedicated hands of Indian master artisans. These craftspeople come from families with generations of leather-working heritage. They're not factory workers—they're artists. We pay them fair wages, provide safe working conditions, and honor their craft. Because without them, there is no Wolf Leathers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-luxe-charcoal p-8 border border-white/5 text-center group hover:border-luxe-gold/30 transition-colors">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-6 border-2 border-luxe-gold/50">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" alt="Artisan 1" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"/>
                </div>
                <p className="text-luxe-gold italic mb-4">"Leather speaks to you. You must listen to the grain before you cut."</p>
                <h4 className="text-white font-serif text-xl">Rajesh K.</h4>
                <span className="text-xs uppercase tracking-widest text-luxe-gray">Master Cutter, 22 Years Exp.</span>
            </div>
            <div className="bg-luxe-charcoal p-8 border border-white/5 text-center group hover:border-luxe-gold/30 transition-colors">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-6 border-2 border-luxe-gold/50">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop" alt="Artisan 2" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"/>
                </div>
                <p className="text-luxe-gold italic mb-4">"A machine stitches fast. A hand stitches with soul. The difference is felt."</p>
                <h4 className="text-white font-serif text-xl">Amara S.</h4>
                <span className="text-xs uppercase tracking-widest text-luxe-gray">Head of Assembly, 18 Years Exp.</span>
            </div>
            <div className="bg-luxe-charcoal p-8 border border-white/5 text-center group hover:border-luxe-gold/30 transition-colors">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-6 border-2 border-luxe-gold/50">
                    <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&auto=format&fit=crop" alt="Artisan 3" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"/>
                </div>
                <p className="text-luxe-gold italic mb-4">"We build these jackets to outlive us. That is the honor of our work."</p>
                <h4 className="text-white font-serif text-xl">Vikram M.</h4>
                <span className="text-xs uppercase tracking-widest text-luxe-gray">Finish Specialist, 25 Years Exp.</span>
            </div>
        </div>
      </section>

      {/* Section 4: The Process */}
      <section className="py-24 bg-luxe-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-serif text-4xl text-white mb-16 text-center">The Journey of a Jacket</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
             {[
               { icon: <Ruler size={32}/>, step: "01", title: "Design", desc: "Master designers sketch and plan each jacket style, considering movement, fit, and aesthetic." },
               { icon: <CheckCircle size={32}/>, step: "02", title: "Selection", desc: "Premium hides are inspected, graded, and selected for color consistency and texture." },
               { icon: <Scissors size={32}/>, step: "03", title: "Cutting", desc: "Expert cutters hand-cut each pattern piece with precision for perfect fit and minimal waste." },
               { icon: <Hammer size={32}/>, step: "04", title: "Assembly", desc: "Pieces are carefully assembled, with each section hand-stitched using traditional techniques." },
               { icon: <Star size={32}/>, step: "05", title: "Finishing", desc: "Final details are added—buttons, zips, hardware—followed by rigorous quality inspection." },
             ].map((item, idx) => (
               <div key={idx} className="relative group">
                 <div className="text-luxe-gold/20 font-serif text-8xl absolute -top-8 -left-4 font-bold select-none group-hover:text-luxe-gold/10 transition-colors">{item.step}</div>
                 <div className="relative z-10 pt-12">
                   <div className="text-luxe-gold mb-4">{item.icon}</div>
                   <h3 className="text-white font-serif text-xl mb-3">{item.title}</h3>
                   <p className="text-luxe-gray text-sm leading-relaxed">{item.desc}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Section 5: Why Handmade Matters */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
         <div className="order-2 lg:order-1">
           <h2 className="font-serif text-4xl text-white mb-8">The Difference You Can Feel</h2>
           <p className="text-luxe-gray text-lg mb-6">
             Machine-made jackets are efficient. Handmade jackets are alive.
           </p>
           <p className="text-luxe-gray mb-8 leading-relaxed">
             When you wear a Wolf Leather jacket, you're wearing the product of 15+ years of skill, countless hours of focused attention, and genuine pride in craftsmanship. You feel it in the drape of the leather, the precision of the seams, the way it molds to your body.
           </p>
           
           <div className="bg-luxe-charcoal p-6 border-l-4 border-luxe-gold">
             <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Handmade Means:</h4>
             <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-luxe-cream/80 text-sm">
               <li className="flex items-center gap-2"><Heart size={14} className="text-luxe-gold"/> Unique character</li>
               <li className="flex items-center gap-2"><Heart size={14} className="text-luxe-gold"/> Impeccable detail</li>
               <li className="flex items-center gap-2"><Heart size={14} className="text-luxe-gold"/> Decades of durability</li>
               <li className="flex items-center gap-2"><Heart size={14} className="text-luxe-gold"/> Human connection</li>
               <li className="flex items-center gap-2"><Heart size={14} className="text-luxe-gold"/> Ethical craft</li>
             </ul>
           </div>
         </div>
         <div className="order-1 lg:order-2 h-[500px] relative">
            <div className="absolute inset-4 border border-white/10 z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1621051512402-d967520e7195?q=80&w=1000&auto=format&fit=crop" 
              alt="Handmade details" 
              className="w-full h-full object-cover relative z-10 shadow-2xl filter brightness-75"
            />
         </div>
      </section>

      {/* Section 6: Our Commitment */}
      <section className="py-24 bg-gradient-to-br from-luxe-charcoal to-luxe-black px-6 text-center">
        <div className="max-w-3xl mx-auto">
           <div className="w-16 h-16 mx-auto bg-luxe-gold rounded-full flex items-center justify-center text-black mb-8">
             <CheckCircle size={32} />
           </div>
           <h2 className="font-serif text-4xl text-white mb-6">Crafted for Those Who Demand More</h2>
           <p className="text-luxe-cream/80 text-lg leading-relaxed mb-8">
             We believe in quality over quantity. Slow fashion over fast trends. Artisan pride over assembly line apathy.
             Every Wolf Leather jacket is made with the understanding that you're not just buying a product—you're investing in wearable art, in heritage, in the hands of master craftspeople.
           </p>
           <p className="font-serif text-2xl text-luxe-gold italic">"This is why we'll never compromise. This is why every stitch matters."</p>
        </div>
      </section>

      {/* Section 7: Visual Callout */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
             src="https://images.unsplash.com/photo-1605218427368-35b80a3746c2?q=80&w=2000&auto=format&fit=crop"
             alt="Stitching Hands" 
             className="w-full h-full object-cover filter brightness-[0.25]"
          />
        </div>
        <div className="relative z-10 text-center px-6">
           <h2 className="font-serif text-5xl md:text-8xl text-white mb-6 leading-none">
             Handmade by masters. <br/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-luxe-gold to-white">Worn by rebels.</span>
           </h2>
        </div>
      </section>

    </div>
  );
};

export default About;