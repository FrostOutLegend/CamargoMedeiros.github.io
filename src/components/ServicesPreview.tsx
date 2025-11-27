import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPreview: React.FC = () => {
  const services = [
    {
      id: 1,
      title: 'HORAS EXTRAS',
      description: 'Cálculo e cobrança de horas extras não pagas.',
      icon: '⏰',
      color: 'from-pink-500 to-rose-500'
    },
    {
      id: 2,
      title: 'RESCISÃO DE CONTRATO',
      description: 'Assessoria completa em processos de demissão.',
      icon: '📋',
      color: 'from-rose-500 to-pink-600'
    },
    {
      id: 3,
      title: 'ASSÉDIO MORAL',
      description: 'Proteção contra assédio moral no trabalho.',
      icon: '🛡️',
      color: 'from-pink-600 to-rose-600'
    }
  ];

  return (
    <section className="py-8 md:py-12 bg-gradient-to-br from-gray-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 tracking-tight text-gray-900">
            SERVIÇOS
          </h2>
          <p className="text-lg md:text-xl text-pink-600 font-bold mb-6">
            Direitos Trabalhistas
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ofereço consultoria e representação especializada em temas trabalhistas
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl p-6 md:p-8 hover:transform hover:scale-105 transition-all duration-500 border border-pink-100"
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="text-4xl md:text-5xl mb-4 text-center">{service.icon}</div>
                
                <h3 className="text-xl md:text-2xl font-black mb-3 text-center tracking-tight text-gray-800">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 text-center leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 border-2 border-pink-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            to="/servicos"
            className="inline-block bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl"
          >
            VER TODOS OS SERVIÇOS
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;