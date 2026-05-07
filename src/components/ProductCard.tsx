import { Link } from 'react-router-dom';
import { Product } from '../types';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </Link>
      
      <div className="p-5">
        <div className="mb-2">
          <h3 className="font-bold text-lg text-gray-900 group-hover:text-red-600 transition-colors uppercase tracking-tight">
            {product.name}
          </h3>
          <p className="text-gray-500 text-sm line-clamp-2 min-h-[40px]">
            {product.shortDescription}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-6">
          <span className="font-black text-xl text-red-600">
            {product.price}
          </span>
          <div className="flex gap-2">
            <a 
              href={`https://wa.me/237699858981?text=${encodeURIComponent(product.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-green-50 text-green-600 rounded-full hover:bg-green-500 hover:text-white transition-all transform hover:scale-110"
              title="Commander sur WhatsApp"
            >
              <ShoppingCart className="w-5 h-5" />
            </a>
            <Link 
              to={`/product/${product.id}`}
              className="p-2 bg-gray-50 text-gray-900 rounded-full hover:bg-black hover:text-white transition-all transform hover:scale-110"
              title="Voir les détails"
            >
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
