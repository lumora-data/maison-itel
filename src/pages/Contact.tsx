import { Phone, MapPin, Clock, MessageSquare, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const contactInfo = [
    { 
      label: 'Téléphone', 
      value: '6 99 85 89 81', 
      sub: 'Appelez-nous directement', 
      icon: Phone, 
      link: 'tel:+237699858981',
      bg: 'bg-red-50',
      color: 'text-red-600'
    },
    { 
      label: 'WhatsApp', 
      value: '6 99 85 89 81', 
      sub: 'Réponse rapide garantie', 
      icon: MessageSquare, 
      link: `https://wa.me/237699858981?text=${encodeURIComponent("Bonjour Maison Itel, je vous contacte depuis la page Contact du site pour une demande de renseignements.")}`,
      bg: 'bg-green-50',
      color: 'text-green-600'
    },
    { 
      label: 'Adresse', 
      value: 'VG79+JXV, Yaoundé-Sodicom', 
      sub: 'Venez nous voir en boutique', 
      icon: MapPin, 
      link: 'https://goo.gl/maps/placeholder',
      bg: 'bg-purple-50',
      color: 'text-purple-600'
    },
    { 
      label: 'Horaires', 
      value: 'Ouvert, ferme à 18h', 
      sub: 'Lundi - Samedi : 08:00 - 18:00', 
      icon: Clock, 
      link: '#',
      bg: 'bg-orange-50',
      color: 'text-orange-600'
    },
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter mb-8 leading-none">
              Besoin d'aide ? <br/> <span className="text-red-600 italic">Contactez-nous</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
              Toute l'équipe de Maison Itel Sodicom est à votre disposition pour vos achats et questions techniques.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {contactInfo.map((info, i) => (
              <motion.a
                key={i}
                href={info.link}
                target={info.link.startsWith('http') ? '_blank' : undefined}
                rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-8 bg-white border border-gray-100 rounded-[2rem] hover:ring-2 hover:ring-black transition-all group shadow-sm hover:shadow-xl"
              >
                <div className={`${info.bg} ${info.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <info.icon className="w-8 h-8" />
                </div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{info.label}</p>
                <h3 className="text-xl font-black text-gray-900 mb-2 uppercase tracking-tight">{info.value}</h3>
                <p className="text-sm text-gray-500 font-medium">{info.sub}</p>
              </motion.a>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            <div className="bg-gray-950 rounded-[2.5rem] p-12 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tighter mb-8 leading-none">Visitez notre <br/> boutique</h2>
                <div className="space-y-8 mb-12">
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-white w-5 h-5" />
                      </div>
                      <p className="text-gray-400 font-medium">VG79+JXV, Quartier Sodicom, Yaoundé, Cameroun</p>
                   </div>
                   <div className="flex gap-4">
                      <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Phone className="text-white w-5 h-5" />
                      </div>
                      <p className="text-gray-400 font-medium">+237 6 99 85 89 81</p>
                   </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="tel:+237699858981"
                  className="flex-1 bg-white text-black px-8 py-5 rounded-2xl font-black text-sm uppercase tracking-widest text-center hover:bg-gray-200 transition-colors"
                >
                  Appeler maintenant
                </a>
                <a 
                  href={`https://wa.me/237699858981?text=${encodeURIComponent("Bonjour Maison Itel, je vous contacte car j'ai besoin d'assistance.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-500 text-white px-8 py-5 rounded-2xl font-black text-sm uppercase tracking-widest text-center hover:bg-green-600 transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-gray-100 rounded-[2.5rem] overflow-hidden relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15923.364235882415!2d11.4912!3d3.8667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf7a309a7977%3A0x7f54781fcaeda77!2sYaound%C3%A9%2C%20Cameroon!5e0!3m2!1sen!2suk!4v1715077721832!5m2!1sen!2suk" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: '400px' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute top-8 right-8">
                <a 
                  href="https://goo.gl/maps/placeholder" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2 shadow-xl hover:bg-black hover:text-white transition-all transform hover:scale-105"
                >
                  <ExternalLink className="w-4 h-4" />
                  Itinéraire
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
