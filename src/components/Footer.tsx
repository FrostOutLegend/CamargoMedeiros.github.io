import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  const openWhatsApp = (message: string) => {
    const whatsappUrl = `https://wa.me/5511991163529?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-pink-900 to-rose-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-16">
          {/* Logo and Description */}
          <div className="flex flex-col h-full">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl font-bold">⚖️</span>
              </div>
              <span className="text-2xl font-black">MEDEIROS CAMARGO</span>
              <span className="text-sm font-semibold text-pink-300">ADVOGADAS ASSOCIADAS</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 flex-grow">
              Advocacia especializada em direito trabalhista com foco em atendimento humanizado e ética profissional.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => openWhatsApp('Olá! Gostaria de uma consulta.')}
                className="bg-green-500 hover:bg-green-400 text-white p-3 rounded-full hover:scale-110 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
              </button>
              <a
                href="https://www.instagram.com/dra.gabrielaschiavi?igsh=MXZnZ3YzZGlnZHZ6cQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-3 rounded-full hover:scale-110 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="mailto:atendimento@gabrielaschiavi.adv.br"
                className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full hover:scale-110 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/gabrielapachecocamargo/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-full hover:scale-110 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Services */}
          <div className="flex flex-col h-full">
            <h4 className="font-black text-xl mb-6 text-pink-300">SERVIÇOS</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="hover:text-pink-300 transition-colors cursor-pointer" onClick={() => openWhatsApp('Olá! Gostaria de saber sobre consulta trabalhista.')}>
                Consulta Trabalhista
              </li>
              <li className="hover:text-pink-300 transition-colors cursor-pointer" onClick={() => openWhatsApp('Olá! Gostaria de falar sobre rescisão de contrato.')}>
                Rescisão de Contrato
              </li>
              <li className="hover:text-pink-300 transition-colors cursor-pointer" onClick={() => openWhatsApp('Olá! Gostaria de saber sobre horas extras.')}>
                Horas Extras
              </li>
              <li className="hover:text-pink-300 transition-colors cursor-pointer" onClick={() => openWhatsApp('Olá! Gostaria de falar sobre assédio moral.')}>
                Assédio Moral
              </li>
              <li className="hover:text-pink-300 transition-colors cursor-pointer" onClick={() => openWhatsApp('Olá! Gostaria de falar sobre acidentes de trabalho.')}>
                Acidentes de Trabalho
              </li>
              <li className="hover:text-pink-300 transition-colors cursor-pointer" onClick={() => openWhatsApp('Olá! Gostaria de falar sobre FGTS e INSS.')}>
                FGTS e INSS
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="flex flex-col h-full">
            <h4 className="font-black text-xl mb-6 text-pink-300">CONTATO</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="text-pink-300">📞</span>
                <span>(11) 99116-3529</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-pink-300 mt-1">📧</span>
                <span className="break-all">atendimento@gabrielaschiavi.adv.br</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-pink-300">📍</span>
                <span>São Paulo - SP</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-pink-300">⏰</span>
                <span>Atendimento 24/7</span>
              </li>
            </ul>
          </div>
          
          {/* Information */}
          <div className="flex flex-col h-full">
            <h4 className="font-black text-xl mb-6 text-pink-300">INFORMAÇÕES</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="text-pink-300">⚖️</span>
                <span>OAB/SP 521.878</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-pink-300">🎓</span>
                <span>Especialista em Direito do Trabalho</span>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-pink-300 transition-colors">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="hover:text-pink-300 transition-colors">
                  Termos de Uso
                </Link>
              </li>
              <li>
                <Link to="/area-cliente" className="hover:text-pink-300 transition-colors font-semibold">
                  Área do Cliente
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-gray-400">
                &copy; 2025 Medeiros Camargo Advogadas Associadas – Todos os direitos reservados.
              </p>
            </div>
            <div className="flex space-x-6">
              <button
                onClick={() => openWhatsApp('Olá! Gostaria de uma consulta inicial.')}
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105"
              >
                CONSULTE AGORA
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 