import React from 'react';
import { Link } from 'react-router-dom';

const ContactPreview: React.FC = () => {
  const openWhatsApp = (message: string) => {
    const whatsappUrl = `https://wa.me/5511991163529?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-8 md:py-12 bg-gradient-to-br from-pink-500 to-rose-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 text-white">
            PRECISA DE AJUDA?
          </h2>
          <p className="text-xl md:text-2xl text-white mb-8 font-semibold">
            Entre em contato agora mesmo e tire suas dúvidas
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center mb-8">
            <button
              onClick={() => openWhatsApp('Olá! Gostaria de uma consulta inicial.')}
              className="bg-white text-pink-600 font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              FALE CONOSCO
            </button>
            <Link
              to="/contato"
              className="bg-pink-600 hover:bg-pink-700 text-white font-bold text-lg md:text-xl px-8 md:px-12 py-4 md:py-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-white"
            >
              VER CONTATOS
            </Link>
          </div>

          {/* Quick Contact Info */}
          <div className="grid md:grid-cols-3 gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl mb-2">📞</div>
              <p className="font-semibold">(11) 99116-3529</p>
              <p className="text-pink-200">Atendimento 24/7</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📧</div>
              <p className="font-semibold">atendimento@gabrielaschiavi.adv.br</p>
              <p className="text-pink-200">Email profissional</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📍</div>
              <p className="font-semibold">São Paulo - SP</p>
              <p className="text-pink-200">Atendimento presencial</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPreview;