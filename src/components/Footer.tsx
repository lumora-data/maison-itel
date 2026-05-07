import { Link } from 'react-router-dom';
import { Smartphone, ShieldCheck, Truck, Clock } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-1.5 mb-6 group">
              <span className="font-black text-2xl tracking-tighter uppercase text-gray-900 leading-none">Maison</span>
              <div className="bg-red-600 px-2 py-1 rounded flex items-center justify-center">
                 <span className="text-white font-black text-sm italic tracking-tighter uppercase">itel</span>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Votre boutique de référence à {siteConfig.location} pour des smartphones originaux et accessoires de qualité au meilleur prix.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-sm text-gray-600 hover:text-black">Accueil</Link></li>
              <li><Link to="/about" className="text-sm text-gray-600 hover:text-black">À propos</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-600 hover:text-black">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li>Adresse : VG79+JXV, Yaoundé-Sodicom</li>
              <li>Téléphone : +237 6 99 85 89 81</li>
              <li>Horaires : Lun - Sam, 08h - 18h</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-6">Légal</h4>
            <p className="text-xs text-gray-400">
              © 2026 Maison Itel Yaoundé-Sodicom. Tous droits réservés.
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-6">
             <ShieldCheck className="w-5 h-5 text-gray-400" />
             <Truck className="w-5 h-5 text-gray-400" />
             <Clock className="w-5 h-5 text-gray-400" />
             <Smartphone className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-xs text-gray-400">
            Conçu pour Yaoundé, Cameroun.
          </p>
        </div>
      </div>
    </footer>
  );
}
