import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Menu, X, Star, ArrowRight, Instagram, Facebook, Twitter } from 'lucide-react';

// --- Types ---
interface Flavor {
  id: string;
  name: string;
  description: string;
  price: number;
  color: string;
  image: string;
}

const FLAVORS: Flavor[] = [
  {
    id: 'truffe',
    name: 'Truffe Noire Royale',
    description: "L'essence de la terre, capturée dans un craquant inégalé.",
    price: 18,
    color: '#1D1D1F',
    image: 'https://images.unsplash.com/photo-1599490659223-935b0d978a63?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'piment',
    name: 'Piment Fumé Intense',
    description: 'Une chaleur boisée qui danse sur le palais.',
    price: 14,
    color: '#E67E22',
    image: 'https://images.unsplash.com/photo-1541533190791-3f36a54bd4aa?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fromage',
    name: 'Fromage Affiné Signature',
    description: "L'onctuosité d'un grand cru, le croustillant d'un artisan.",
    price: 16,
    color: '#D4AF37',
    image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'caramel',
    name: 'Caramel Épicé Prestige',
    description: 'Le mariage audacieux du sucre or et des épices secrètes.',
    price: 15,
    color: '#A0522D',
    image: 'https://images.unsplash.com/photo-1582176604447-aa5144b6c2e0?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'herbes',
    name: 'Herbes Méditerranéennes',
    description: 'Un souffle de Provence, frais et aromatique.',
    price: 12,
    color: '#4A5D23',
    image: 'https://images.unsplash.com/photo-1541533848490-bc8115cd6522?auto=format&fit=crop&q=80&w=800'
  }
];

// --- Components ---

const Navbar = ({ cartCount, onCartClick }: { cartCount: number, onCartClick: () => void }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-12">
          <a href="#" className="text-2xl font-serif font-bold tracking-tighter text-brand-noir">
            TASTY <span className="text-brand-accent italic">CROOSTY</span>
          </a>
          <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-noir/60">
            <a href="#flavors" className="hover:text-brand-noir transition-colors">Saveurs</a>
            <a href="#story" className="hover:text-brand-noir transition-colors">L'Histoire</a>
            <a href="#artisanat" className="hover:text-brand-noir transition-colors">Artisanat</a>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={onCartClick}
            className="relative p-2 hover:bg-brand-noir/5 rounded-full transition-colors group"
          >
            <ShoppingBag size={20} className="text-brand-noir group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-accent text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <button className="md:hidden">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-beige/30">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-brand-gold/10 rounded-full blur-[120px]" />
      </div>
      
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-noir/40 mb-8 block">Collection 2024 — Artisanal & Premium</span>
          <h1 className="text-7xl md:text-[110px] font-serif leading-[0.85] tracking-tighter text-brand-noir mb-12">
            Le Croosty <br />
            <span className="italic font-bold text-brand-accent">réinventé.</span>
          </h1>
          <p className="max-w-md mx-auto text-lg text-brand-noir/70 font-light mb-16 leading-relaxed">
            Des saveurs d’exception, croustillantes, audacieuses, inoubliables. L'art du snack élevé au rang d'objet de désir.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a 
              href="#flavors" 
              className="bg-brand-noir text-white px-12 py-6 rounded-full font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-neutral-800 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-brand-noir/20"
            >
              Découvrir les saveurs
            </a>
            <span className="text-[10px] uppercase tracking-widest font-bold opacity-40">Édition Limitée No. 04</span>
          </div>
        </motion.div>
      </div>

      {/* Decorative floating chips idea */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-5%] hidden xl:block w-1/3 opacity-80"
      >
        <img 
          src="https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&q=80&w=800" 
          alt="Premium Snack" 
          className="w-full rotate-[-12deg] drop-shadow-[0_50px_100px_rgba(0,0,0,0.15)] rounded-full aspect-square object-cover"
        />
      </motion.div>
    </section>
  );
};

const FlavorCard = ({ flavor, onAddToCart }: { flavor: Flavor, onAddToCart: (f: Flavor) => void, key?: string }) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-white rounded-[3rem] p-10 flex flex-col items-center text-center shadow-sm border border-brand-noir/5 hover:shadow-2xl transition-all duration-700"
    >
      <div className="relative mb-10 w-full aspect-square flex items-center justify-center overflow-hidden rounded-[2.5rem] bg-brand-offwhite">
        <img 
          src={flavor.image} 
          alt={flavor.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-[10px] font-black tracking-widest uppercase border border-brand-noir/5">
          {flavor.price}€
        </div>
      </div>
      
      <h3 className="text-3xl font-serif mb-4 group-hover:text-brand-accent transition-colors duration-500">{flavor.name}</h3>
      <p className="text-brand-noir/50 text-sm mb-10 flex-grow leading-relaxed font-light">
        {flavor.description}
      </p>
      
      <button 
        onClick={() => onAddToCart(flavor)}
        className="w-full py-5 text-[10px] font-black uppercase tracking-[0.3em] border border-brand-noir/10 rounded-full hover:bg-brand-noir hover:text-white transition-all duration-300 active:scale-95"
      >
        Ajouter au panier
      </button>
    </motion.div>
  );
};

const Flavors = ({ onAddToCart }: { onAddToCart: (f: Flavor) => void }) => {
  return (
    <section id="flavors" className="py-40 px-6 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent mb-6 block">La Collection de Saison</span>
          <h2 className="text-6xl md:text-7xl font-serif leading-[1.1] tracking-tight">Des saveurs <br /><span className="italic">extraordinaires.</span></h2>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {FLAVORS.map(flavor => (
            <FlavorCard key={flavor.id} flavor={flavor} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Story = () => {
  return (
    <section id="story" className="py-40 px-6 bg-brand-noir text-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 items-center">
        <div className="relative">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-[4/5] rounded-[4rem] overflow-hidden border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800" 
              alt="Artisan Chef" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-12 -right-12 bg-brand-accent p-16 rounded-[3rem] hidden md:block"
          >
            <h4 className="text-4xl font-serif leading-tight">100%<br /><span className="italic font-bold">Héritage</span></h4>
          </motion.div>
        </div>
        
        <div className="space-y-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-accent">Notre Vision</span>
          <h2 className="text-6xl md:text-7xl font-serif leading-[1.1] tracking-tight">L'art du <span className="italic font-bold text-brand-accent">grignotage</span> élevé au rang de luxe.</h2>
          <p className="text-xl text-brand-noir/60 font-light leading-relaxed">
            Née de la passion pour la haute gastronomie, Tasty Croosty n'est pas qu'un snack. C'est une œuvre d'art comestible. Nous sélectionnons les meilleurs ingrédients du monde pour créer des textures et des saveurs qui redéfinissent ce que signifie "l'exceptionnel".
          </p>
          <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/10">
            <div>
              <h5 className="font-serif text-3xl mb-4">Pureté</h5>
              <p className="text-sm text-white/30 font-light leading-relaxed">Zéro compromis sur la qualité. Des ingrédients intraitables pour un goût parfait.</p>
            </div>
            <div>
              <h5 className="font-serif text-3xl mb-4">Audace</h5>
              <p className="text-sm text-white/30 font-light leading-relaxed">Des mélanges de saveurs que vous n’auriez jamais osé imaginer.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Sonia M.", review: "Le croquant est absolument divin. On sent toute la qualité de la truffe.", stars: 5 },
    { name: "Marc A.", review: "Un packaging aussi beau que le snack est bon. Une révolution dans mon apéritif.", stars: 5 },
    { name: "Elena K.", review: "Le piment fumé est une claque gustative. Subtil et puissant.", stars: 5 }
  ];

  return (
    <section className="py-40 px-6 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24">
          <h2 className="text-5xl md:text-6xl font-serif text-center italic">Leurs mots, notre fierté.</h2>
        </header>
        <div className="grid md:grid-cols-3 gap-16">
          {reviews.map((r, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className="p-12 bg-white rounded-[3rem] border border-brand-noir/5 text-center shadow-sm"
            >
              <div className="flex justify-center gap-2 mb-8 text-brand-accent">
                {[...Array(r.stars)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
              </div>
              <p className="text-xl font-light italic mb-10 leading-relaxed text-brand-noir/80">"{r.review}"</p>
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-accent">{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CartOverlay = ({ isOpen, onClose, cartItems, onRemove }: { 
  isOpen: boolean, 
  onClose: () => void, 
  cartItems: { flavor: Flavor, quantity: number }[],
  onRemove: (id: string) => void
}) => {
  const total = cartItems.reduce((acc, item) => acc + (item.flavor.price * item.quantity), 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-noir/60 backdrop-blur-lg z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-white z-[70] p-12 flex flex-col shadow-2xl"
          >
            <div className="flex justify-between items-center mb-16">
              <h2 className="text-4xl font-serif">Le Panier</h2>
              <button onClick={onClose} className="p-3 hover:bg-brand-noir/5 rounded-full transition-colors">
                <X size={28} />
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto space-y-10 pr-4 custom-scrollbar">
              {cartItems.length === 0 ? (
                <div className="text-center py-32 text-brand-noir/20 italic space-y-4">
                  <ShoppingBag size={48} className="mx-auto opacity-10" />
                  <p className="text-xl">Votre panier est vide.</p>
                </div>
              ) : (
                cartItems.map((item, idx) => (
                  <div key={idx} className="flex gap-8 items-center animate-in fade-in slide-in-from-right-8 duration-500">
                    <div className="w-28 h-28 rounded-[2rem] overflow-hidden bg-brand-offwhite flex-shrink-0 border border-brand-noir/5">
                      <img src={item.flavor.image} alt={item.flavor.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow space-y-1">
                      <h4 className="font-serif text-2xl">{item.flavor.name}</h4>
                      <p className="text-[10px] font-bold text-brand-noir/30 uppercase tracking-widest">{item.quantity} x {item.flavor.price}€</p>
                    </div>
                    <button 
                      onClick={() => onRemove(item.flavor.id)}
                      className="text-[10px] font-bold text-brand-noir/20 hover:text-brand-orange uppercase tracking-widest transition-colors"
                    >
                      Supprimer
                    </button>
                  </div>
                ))
              )}
            </div>
            
            <div className="pt-12 border-t border-brand-noir/5 space-y-10 mt-auto">
              <div className="flex justify-between items-center">
                <span className="text-brand-noir/30 uppercase text-[10px] font-black tracking-[0.3em]">Total estimé</span>
                <span className="text-4xl font-serif">{total}€</span>
              </div>
              <button className="w-full bg-brand-noir text-white py-7 rounded-full font-black uppercase tracking-[0.3em] text-[11px] hover:bg-brand-noir/90 transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-brand-noir/20">
                Procéder au paiement
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-offwhite py-32 px-6 border-t border-brand-noir/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
          <div className="md:col-span-2 space-y-10">
            <h3 className="text-4xl font-serif font-bold tracking-tight">TASTY <span className="text-brand-accent italic font-normal">CROOSTY</span></h3>
            <p className="text-brand-noir/40 max-w-md font-light leading-relaxed text-lg">
              L'excellence gastronomique redéfinie pour vos moments d'exception. <br /> Artisanal, rare, et inoubliable.
            </p>
            <div className="flex gap-8">
              <Instagram size={22} className="text-brand-noir/30 hover:text-brand-noir cursor-pointer transition-colors" />
              <Facebook size={22} className="text-brand-noir/30 hover:text-brand-noir cursor-pointer transition-colors" />
              <Twitter size={22} className="text-brand-noir/30 hover:text-brand-noir cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-noir">Univers</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-brand-noir/40">
              <li><a href="#" className="hover:text-brand-noir transition-colors">La Maison</a></li>
              <li><a href="#" className="hover:text-brand-noir transition-colors">Nos Saveurs</a></li>
              <li><a href="#" className="hover:text-brand-noir transition-colors">Éditions</a></li>
              <li><a href="#" className="hover:text-brand-noir transition-colors">Conciergerie</a></li>
            </ul>
          </div>
          
          <div className="space-y-8">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-noir">Légal</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-brand-noir/40">
              <li><a href="#" className="hover:text-brand-noir transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-brand-noir transition-colors">Livraison Luxe</a></li>
              <li><a href="#" className="hover:text-brand-noir transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-brand-noir transition-colors">Mentions</a></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-brand-noir/10 gap-8">
          <p className="text-[9px] uppercase font-black tracking-[0.4em] text-brand-noir/20">
            © 2024 TASTY CROOSTY — PARIS.
          </p>
          <div className="flex gap-10 text-[9px] uppercase font-black tracking-[0.4em] text-brand-noir/20">
            <a href="#" className="hover:text-brand-noir transition-colors">Terms of Desire</a>
            <a href="#" className="hover:text-brand-noir transition-colors">Imprint</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  const [cartItems, setCartItems] = useState<{ flavor: Flavor, quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (flavor: Flavor) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.flavor.id === flavor.id);
      if (existing) {
        return prev.map(item => 
          item.flavor.id === flavor.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { flavor, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.flavor.id !== id));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white selection:bg-brand-accent/80 font-sans">
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      
      <main>
        <Hero />
        <Flavors onAddToCart={addToCart} />
        <Story />
        <Testimonials />
        
        <section className="py-40 bg-brand-beige/20 text-center px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-5xl md:text-7xl font-serif italic">Inscrivez-vous au club <br /> Tasty Croosty.</h2>
            <p className="text-xl text-brand-noir/40 font-light">Accédez en avant-première à nos cuvées limitées et nos événements privés.</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input 
                type="email" 
                placeholder="VOTRE ADRESSE EMAIL" 
                className="flex-grow bg-white border border-brand-noir/10 px-8 py-6 rounded-full text-[10px] font-bold tracking-[0.2em] focus:outline-none focus:border-brand-accent transition-colors"
              />
              <button className="bg-brand-noir text-white px-10 py-6 rounded-full text-[10px] font-black uppercase tracking-[0.3em] hover:bg-neutral-800 transition-all">
                S'inscrire
              </button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
      
      <CartOverlay 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems} 
        onRemove={removeFromCart}
      />
    </div>
  );
}
