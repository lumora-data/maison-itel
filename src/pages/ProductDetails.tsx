import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { Phone, CheckCircle2, ArrowLeft, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
        <h2 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Produit non trouvé</h2>
        <Link to="/" className="text-blue-600 hover:underline font-bold underline-offset-4">Retourner à l'accueil</Link>
      </div>
    );
  }

  return (
    <div className="pt-12 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-black transition-colors uppercase tracking-widest">
            <ArrowLeft className="w-4 h-4" />
            Retour aux produits
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="aspect-square bg-gray-50 rounded-3xl overflow-hidden border border-gray-100"
          >
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Details */}
          <div>
            <div className="mb-8">
              <span className="inline-block bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
                Promo Stock Limité
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-tighter mb-4 leading-none">{product.name}</h1>
              <p className="text-3xl font-black text-red-600 mb-6">{product.price}</p>
              <p className="text-gray-600 leading-relaxed text-lg font-medium">
                {product.description}
              </p>
            </div>

            {/* Specs */}
            <div className="mb-10">
              <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6 underline underline-offset-8">Caractéristiques</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">{key}</span>
                      <span className="block text-sm font-black text-gray-900">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a 
                href={`https://wa.me/237699858981?text=${encodeURIComponent(product.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-[2] flex items-center justify-center gap-3 bg-green-500 text-white px-8 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-green-600 transition-all shadow-lg shadow-green-200"
              >
                <Phone className="w-5 h-5" />
                Acheter maintenant
              </a>
              <a 
                href={`https://wa.me/237699858981?text=${encodeURIComponent(product.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-[1] flex items-center justify-center gap-3 bg-black text-white px-8 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] hover:bg-gray-800 transition-all shadow-lg shadow-gray-200"
              >
                WhatsApp
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-8">
              <div className="text-center">
                <ShieldCheck className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest block">Original</span>
              </div>
              <div className="text-center">
                <Truck className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest block">Livraison</span>
              </div>
              <div className="text-center">
                <RefreshCw className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest block">Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
