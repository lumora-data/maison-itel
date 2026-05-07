import { useState, useMemo } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Search as SearchIcon, SlidersHorizontal, PackageX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('search') || '';
  
  const [search, setSearch] = useState(queryParam);
  const [activeCategory, setActiveCategory] = useState<'all' | 'smartphones' | 'accessories' | 'promotions' | 'budgets'>('all');

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                            p.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const categories = [
    { id: 'all', label: 'Tous' },
    { id: 'smartphones', label: 'Smartphones' },
    { id: 'accessories', label: 'Accessoires' },
    { id: 'budgets', label: 'Petits Budgets' },
  ];

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Header */}
      <section className="bg-gray-50 pt-10 md:pt-16 pb-8 md:pb-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl md:text-4xl font-black text-gray-900 uppercase tracking-tighter mb-6 md:mb-8 italic">Catalogue Complet</h1>
          
          <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
            {/* Search Bar */}
            <div className="relative flex-grow">
              <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Ex: Itel A70, Samsung..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSearchParams({ search: e.target.value });
                }}
                className="w-full pl-14 pr-6 py-4 md:py-5 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-red-600 focus:border-red-600 focus:outline-none transition-all text-base md:text-lg font-medium shadow-sm"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-4 lg:pb-0 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`whitespace-nowrap px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all border ${
                    activeCategory === cat.id 
                      ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-200' 
                      : 'bg-white text-gray-500 border-gray-100 hover:border-gray-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
              {filteredProducts.length} {filteredProducts.length > 1 ? 'Produits trouvés' : 'Produit trouvé'}
            </p>
            <div className="h-px bg-gray-100 flex-grow mx-8 hidden sm:block" />
          </div>

          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-24 text-center max-w-sm mx-auto"
              >
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <PackageX className="w-10 h-10 text-gray-300" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-tight mb-2">Aucun résultat</h3>
                <p className="text-gray-500 mb-8">Nous n'avons pas trouvé de produit correspondant à votre recherche.</p>
                <button 
                  onClick={() => { setSearch(''); setActiveCategory('all'); setSearchParams({}); }}
                  className="px-8 py-3 bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest"
                >
                  Réinitialiser
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
