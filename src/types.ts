export interface Product {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  description: string;
  shortDescription: string;
  specs: { [key: string]: string };
  image: string;
  category: 'smartphones' | 'accessories' | 'promotions' | 'budgets';
  whatsappMessage: string;
}
