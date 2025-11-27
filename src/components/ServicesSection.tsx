import React from 'react';
import { Link } from 'react-router-dom';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
  whatsappMessage: string;
}

const ServicesSection: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: 'HORAS EXTRAS',
      description: 'Cálculo e cobrança de horas extras não pagas ou pagas incorretamente.',
      icon: '⏰',
      color: 'from-pink-500 to-rose-500',
      whatsappMessage: 'Olá! Gostaria de saber sobre horas extras.'
    },
    {
      id: 2,
      title: 'RESCISÃO DE CONTRATO',
      description: 'Assessoria completa em processos de demissão, garantindo todos os seus direitos.',
      icon: '📋',
      color: 'from-rose-500 to-pink-600',
      whatsappMessage: 'Olá! Gostaria de falar sobre rescisão de contrato.'
    },
    {
      id: 3,
      title: 'ASSÉDIO MORAL',
      description: 'Proteção contra assédio moral no ambiente de trabalho com medidas preventivas.',
      icon: '🛡️',
      color: 'from-pink-600 to-rose-600',
      whatsappMessage: 'Olá! Gostaria de falar sobre assédio moral.'
    },
    {
      id: 4,
      title: 'ACIDENTES DE TRABALHO',
      description: 'Direitos em casos de acidentes laborais e doenças ocupacionais.',
      icon: '🏥',
      color: 'from-rose-600 to-pink-700',
      whatsappMessage: 'Olá! Gostaria de falar sobre acidentes de trabalho.'
    },
    {
      id: 5,
      title: 'FGTS E INSS',
      description: 'Regularização de contribuições previdenciárias e fundo de garantia.',
      icon: '💰',
      color: 'from-pink-700 to-rose-700',
      whatsappMessage: 'Olá! Gostaria de falar sobre FGTS e INSS.'
    },
    {
      id: 6,
      title: 'CONSULTA TRABALHISTA',
      description: 'Avaliação inicial do seu caso trabalhista com análise completa dos seus direitos.',
      icon: '⚖️',
      color: 'from-rose-700 to-pink-800',
      whatsappMessage: 'Olá! Gostaria de uma consulta trabalhista.'
    }
  ];

  const openWhatsApp = (message: string) => {
    const whatsappUrl = `https://wa.me/5511991163529?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-8 md:py-12 bg-gradient-to-br from-gray-50 to-pink-50 text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-4 md:mb-6 tracking-tight">
            SERVIÇOS
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-pink-600 font-bold mb-6 md:mb-8">
            Direitos Trabalhistas
          </p>
          <p className="text-sm sm:text-base md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ofereço consultoria e representação em temas trabalhistas com clareza, 
            seriedade e foco no seu direito
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl p-6 md:p-8 hover:transform hover:scale-105 transition-all duration-500 cursor-pointer border border-pink-100"
              onClick={() => openWhatsApp(service.whatsappMessage)}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="text-4xl md:text-6xl mb-4 md:mb-6 text-center">{service.icon}</div>
                
                <h3 className="text-lg sm:text-xl md:text-2xl font-black mb-3 md:mb-4 text-center tracking-tight text-gray-800">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 text-center leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
                  {service.description}
                </p>
                
                <div className="text-center">
                  <button className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold px-6 md:px-8 py-3 md:py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-pink-500/50 text-sm md:text-base">
                    CONSULTE AGORA
                  </button>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-pink-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12 md:mt-20">
          <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-8 md:p-12 rounded-3xl shadow-2xl">
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 md:mb-6">
              PRECISA DE AJUDA?
            </h3>
            <p className="text-base sm:text-lg md:text-xl text-white mb-6 md:mb-8 font-semibold">
              Entre em contato agora mesmo e tire suas dúvidas
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center">
              <button
                onClick={() => openWhatsApp('Olá! Gostaria de uma consulta inicial.')}
                className="bg-white text-pink-600 font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                FALE CONOSCO
              </button>
              <Link
                to="/area-cliente"
                className="bg-pink-600 hover:bg-pink-700 text-white font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-white"
              >
                ÁREA DO CLIENTE
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;