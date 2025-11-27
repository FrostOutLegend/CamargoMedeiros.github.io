import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoMC from '../assets/logo-mc.svg'

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md shadow-lg border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img
              src={logoMC}
              alt="Logo Medeiros Camargo"
              className="w-10 h-10 md:w-12 md:h-12"
              loading="eager"
              decoding="async"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-lg md:text-2xl font-black text-gray-900">MEDEIROS CAMARGO</span>
              <span className="text-[10px] md:text-xs font-semibold text-pink-600 tracking-wide">ADVOGADAS ASSOCIADAS</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-semibold transition-colors ${
                isActive('/') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              INÍCIO
            </Link>
            <Link
              to="/servicos"
              className={`font-semibold transition-colors ${
                isActive('/servicos') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              SERVIÇOS
            </Link>
            <Link
              to="/sobre"
              className={`font-semibold transition-colors ${
                isActive('/sobre') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              SOBRE
            </Link>
            <Link
              to="/contato"
              className={`font-semibold transition-colors ${
                isActive('/contato') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              CONTATO
            </Link>
            <Link
              to="/conteudos"
              className={`font-semibold transition-colors ${
                isActive('/conteudos') ? 'text-pink-600' : 'text-gray-700 hover:text-pink-600'
              }`}
            >
              CONTEÚDOS
            </Link>

            <Link
              to="/area-cliente"
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 text-white font-bold px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              ÁREA DO CLIENTE
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:text-pink-600 focus:outline-none"
            aria-label="Abrir menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-pink-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                className={`block px-3 py-2 rounded-md font-semibold ${
                  isActive('/') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                INÍCIO
              </Link>
              <Link
                to="/servicos"
                className={`block px-3 py-2 rounded-md font-semibold ${
                  isActive('/servicos') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                SERVIÇOS
              </Link>
              <Link
                to="/sobre"
                className={`block px-3 py-2 rounded-md font-semibold ${
                  isActive('/sobre') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                SOBRE
              </Link>
              <Link
                to="/contato"
                className={`block px-3 py-2 rounded-md font-semibold ${
                  isActive('/contato') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                CONTATO
              </Link>
              <Link
                to="/conteudos"
                className={`block px-3 py-2 rounded-md font-semibold ${
                  isActive('/conteudos') ? 'text-pink-600 bg-pink-50' : 'text-gray-700 hover:text-pink-600 hover:bg-pink-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                CONTEÚDOS
              </Link>

              <Link
                to="/area-cliente"
                className="block px-3 py-2 rounded-md font-semibold bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-400 hover:to-rose-400"
                onClick={() => setIsMenuOpen(false)}
              >
                ÁREA DO CLIENTE
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

