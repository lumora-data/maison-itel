import { Product } from '../types';

export const products: Product[] = [
  {
    id: 'itel-a70',
    name: 'Itel A70',
    price: '50 000 FCFA',
    priceValue: 50000,
    description: 'Le Itel A70 est un smartphone pratique pour les personnes qui veulent un téléphone fiable, accessible et adapté à l’utilisation quotidienne : appels, WhatsApp, Facebook, TikTok, navigation internet et photos simples.',
    shortDescription: 'Un smartphone simple, rapide et économique pour appels, WhatsApp, Facebook, TikTok et usage quotidien.',
    specs: {
      'Stockage': '128 Go',
      'RAM': '3 Go + extension',
      'Écran': '6.6 pouces',
      'Batterie': '5000 mAh',
      'SIM': 'Double SIM'
    },
    image: '/images/produits/57073-itel-a70-2.jpg',
    category: 'smartphones',
    whatsappMessage: 'Bonjour Maison Itel Yaoundé-Sodicom, je veux commander le Itel A70 à 50 000 FCFA. Est-il disponible ?'
  },
  {
    id: 'itel-a18',
    name: 'Itel A18',
    price: '28 000 FCFA',
    priceValue: 28000,
    description: 'Idéal pour petit budget, premier téléphone Android ou téléphone secondaire.',
    shortDescription: 'Idéal pour petit budget, premier téléphone Android ou téléphone secondaire.',
    specs: {
      'Stockage': '32 Go',
      'RAM': '2 Go',
      'Écran': '5 pouces',
      'Batterie': '2400 mAh'
    },
    image: '/images/produits/itel-a-18.webp',
    category: 'budgets',
    whatsappMessage: 'Bonjour Maison Itel Yaoundé-Sodicom, je veux commander le Itel A18 à 28 000 FCFA. Est-il disponible ?'
  },
  {
    id: 'samsung-a15',
    name: 'Samsung Galaxy A15',
    price: '95 000 FCFA',
    priceValue: 95000,
    description: 'Un smartphone fiable avec bel écran, bonne autonomie et excellente qualité photo.',
    shortDescription: 'Un smartphone fiable avec bel écran, bonne autonomie et excellente qualité photo.',
    specs: {
      'Stockage': '128 Go',
      'RAM': '6 Go',
      'SIM': 'Double SIM',
      'Caméra': '50 MP',
      'Batterie': '5000 mAh'
    },
    image: '/images/produits/samsung-galaxy-a15.jpg',
    category: 'smartphones',
    whatsappMessage: 'Bonjour Maison Itel Yaoundé-Sodicom, je veux commander le Samsung Galaxy A15 à 95 000 FCFA. Est-il disponible ?'
  },
  {
    id: 'xiaomi-redmi-14c',
    name: 'Xiaomi Redmi 14C',
    price: '69 990 FCFA',
    priceValue: 69990,
    description: 'Excellent choix pour ceux qui veulent beaucoup d’espace, bonne autonomie et performance.',
    shortDescription: 'Excellent choix pour ceux qui veulent beaucoup d’espace, bonne autonomie et performance.',
    specs: {
      'Stockage': '256 Go',
      'RAM': '8 Go + extension',
      'Batterie': '5160 mAh',
      'Caméra': '50 MP'
    },
    image: '/images/produits/redmi14cv_2.png',
    category: 'smartphones',
    whatsappMessage: 'Bonjour Maison Itel Yaoundé-Sodicom, je veux commander le Xiaomi Redmi 14C à 69 990 FCFA. Est-il disponible ?'
  },
  {
    id: 'buds-itel',
    name: 'Itel Buds T1',
    price: '12 000 FCFA',
    priceValue: 12000,
    description: 'Écouteurs sans fil avec une excellente autonomie et un son clair pour vos appels.',
    shortDescription: 'Écouteurs sans fil confortables avec 20h d\'autonomie.',
    specs: {
      'Autonomie': '20h avec boîtier',
      'Bluetooth': '5.0',
      'Résistance': 'IPX4'
    },
    image: '/images/produits/buds-itel.webp',
    category: 'accessoires',
    whatsappMessage: 'Bonjour Maison Itel, je veux commander les Itel Buds T1 à 12 000 FCFA.'
  },
  {
    id: 'chargeur-fast',
    name: 'Chargeur Rapide 18W',
    price: '5 000 FCFA',
    priceValue: 5000,
    description: 'Chargeur haute performance pour vos smartphones Itel et autres Android.',
    shortDescription: 'Chargeur rapide 18W avec câble Type-C solide.',
    specs: {
      'Puissance': '18W',
      'Câble': 'Type-C inclus',
      'Qualité': 'Origine certiée'
    },
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop',
    category: 'accessoires',
    whatsappMessage: 'Bonjour Maison Itel, je veux commander le chargeur rapide 18W.'
  }
];
