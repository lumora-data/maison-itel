import { CheckCircle2, History, Target, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { siteConfig } from '../data/siteConfig';

export default function About() {
  const values = [
    { title: 'Fiabilité', desc: 'Des produits 100% originaux testés avant chaque vente.', icon: CheckCircle2 },
    { title: 'Rapidité', desc: 'Commande WhatsApp et service de retrait immédiat.', icon: History },
    { title: 'Service Client', desc: 'Une assistance personnalisée pour vous aider à choisir.', icon: Users },
    { title: 'Accessibilité', desc: 'Des prix adaptés à tous les budgets camerounais.', icon: Target },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-24 bg-gray-50 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-8 italic">
              À propos de <br/> <span className="text-red-600 not-italic">{siteConfig.name}</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed font-medium">
              Votre partenaire de confiance pour la téléphonie et les accessoires à {siteConfig.location}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-8">Notre Mission</h2>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-medium">
                <p>
                  {siteConfig.name} {siteConfig.location} est une boutique spécialisée dans la vente de smartphones, téléphones Android, accessoires et gadgets électroniques à Yaoundé.
                </p>
                <p>
                  Notre mission est simple : proposer des produits fiables, disponibles rapidement et accessibles aux clients qui veulent acheter sans complication.
                </p>
                <p>
                  Que vous cherchiez un téléphone pour le travail, les réseaux sociaux, les appels, les photos ou un usage quotidien, notre équipe vous aide à choisir le modèle adapté à votre budget.
                </p>
              </div>
            </motion.div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1000&auto=format&fit=crop" 
                alt="Store Interior" 
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black uppercase tracking-tighter mb-16 text-center">Nos Valeurs Core</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map((v, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="bg-red-600/20 text-red-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <v.icon className="w-8 h-8" />
                </div>
                <h3 className="font-black text-xl mb-4 uppercase tracking-tight">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
