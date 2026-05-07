import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Phone, ArrowRight, ShieldCheck, Truck, Store, MessageCircle, Search } from 'lucide-react';
import { motion } from 'motion/react';

import { siteConfig } from '../data/siteConfig';

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const categories = siteConfig.categories.map((cat, i) => {
    const icons = [ShieldCheck, Truck, Store, MessageCircle];
    const colors = ['text-red-600', 'text-red-700', 'text-orange-600', 'text-green-600'];
    const bgs = ['bg-red-50', 'bg-red-50', 'bg-orange-50', 'bg-green-50'];
    return { ...cat, icon: icons[i], color: colors[i], bg: bgs[i] };
  });

  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-center bg-gray-950 overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img 
            src={siteConfig.hero.image} 
            alt="Store Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/80 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-white/10 backdrop-blur-md px-3 py-1 md:px-4 md:py-1.5 rounded-full text-white text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-6 md:mb-8 border border-white/20">
              {siteConfig.location}
            </span>
            <h1 className="text-4xl md:text-7xl font-black text-white leading-tight md:leading-[1.1] mb-6 md:mb-8 tracking-tighter uppercase">
              {siteConfig.hero.title} <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">{siteConfig.hero.highlight}</span>
            </h1>
            <p className="text-base md:text-xl text-gray-400 mb-8 md:mb-10 leading-relaxed font-medium">
              {siteConfig.hero.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8 md:mb-10">
              <Link 
                to="/products"
                className="flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-4 md:px-8 md:py-4 rounded-xl font-black text-xs md:text-sm uppercase tracking-widest hover:bg-red-700 transition-all transform hover:scale-105 shadow-xl shadow-red-900/20"
              >
                Catalogue
                <ArrowRight className="w-4 h-4" />
              </Link>
              <form onSubmit={handleSearch} className="flex-grow relative group w-full">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white pl-14 pr-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-600/50 focus:bg-white/10 transition-all placeholder:text-gray-500 font-medium text-sm md:text-base"
                />
              </form>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent("Bonjour Maison Itel, j'aimerais voir vos produits disponibles à Yaoundé.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-green-500 text-white px-8 py-4 rounded-xl font-black text-xs md:text-sm uppercase tracking-widest hover:bg-green-600 transition-all border border-green-400/30 transform hover:scale-105"
              >
                <Phone className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="produits" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-red-600 font-black text-xs uppercase tracking-widest mb-2 block">Meilleures Offres</span>
              <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter">Produits Populaires</h2>
            </div>
            <p className="text-gray-500 md:max-w-xs text-sm">
              Découvrez les favoris de nos clients au meilleur prix.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Sections Catégories (Optimisé Mobile) */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase tracking-tighter mb-10 md:mb-12 text-center">Nos Catégories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-black transition-all group shadow-sm hover:shadow-xl"
              >
                <div className={`${cat.bg} ${cat.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <h3 className="font-black text-xl mb-3 uppercase tracking-tight">{cat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {cat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
               <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl" />
               <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-green-50 rounded-full blur-3xl" />
               <img 
                src="https://images.unsplash.com/photo-1542435503-956c469947f6?q=80&w=1000&auto=format&fit=crop" 
                alt="Support" 
                className="relative rounded-[2rem] shadow-2xl z-10"
               />
            </div>
            <div>
              <h2 className="text-4xl font-black text-gray-900 uppercase tracking-tighter mb-10 leading-none">
                Pourquoi acheter chez <br/> <span className="text-red-600">Maison Itel Yaoundé-Sodicom ?</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
                {[
                  "Produits disponibles à Yaoundé",
                  "Prix adaptés au marché local",
                  "Commande rapide par WhatsApp",
                  "Retrait en boutique possible",
                  "Assistance avant achat",
                  "Téléphones testés avant livraison"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                    </div>
                    <span className="text-gray-700 font-medium text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <a 
                href={`https://wa.me/237699858981?text=${encodeURIComponent("Bonjour Maison Itel, je souhaite discuter de l'achat d'un téléphone.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-12 p-8 bg-black rounded-3xl text-white flex items-center justify-between group cursor-pointer block"
              >
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Prêt à commander ?</p>
                  <p className="text-xl font-black uppercase tracking-tight">Discutez avec nous</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:translate-x-2 transition-transform">
                  <ArrowRight className="w-6 h-6" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
