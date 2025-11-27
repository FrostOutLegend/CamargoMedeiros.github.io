import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface CarouselSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  overlayColor: string;
}

const HeroCarousel: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: CarouselSlide[] = [
    {
      id: 1,
      image: '/images/gabriela-schiavi.jpg',
      title: 'MEDEIROS CAMARGO',
      subtitle: 'Advogadas Associadas',
      description: 'Seus direitos trabalhistas em boas mãos. Atendimento humanizado e especializado.',
      ctaText: 'CONSULTE AGORA',
      ctaLink: 'https://wa.me/5511991163529?text=Olá! Gostaria de uma consulta trabalhista.',
      overlayColor: 'from-black/60 to-black/20'
    },
    {
      id: 2,
      image: '/images/gabriela-schiavi.jpg',
      title: 'HORAS EXTRAS',
      subtitle: 'Direitos Trabalhistas',
      description: 'Cálculo e cobrança de horas extras não pagas ou pagas incorretamente.',
      ctaText: 'SAIBA MAIS',
      ctaLink: 'https://wa.me/5511991163529?text=Olá! Gostaria de saber sobre horas extras.',
      overlayColor: 'from-black/55 to-black/15'
    },
    {
      id: 3,
      image: '/gabriela-schiavi.jpg',
      title: 'RESCISÃO DE CONTRATO',
      subtitle: 'Assessoria Completa',
      description: 'Assessoria completa em processos de demissão, garantindo todos os seus direitos.',
      ctaText: 'CONSULTE',
      ctaLink: 'https://wa.me/5511991163529?text=Olá! Gostaria de falar sobre rescisão de contrato.',
      overlayColor: 'from-black/55 to-black/15'
    },
    {
      id: 4,
      image: '/gabriela-schiavi.jpg',
      title: 'ASSÉDIO MORAL',
      subtitle: 'Proteção Trabalhista',
      description: 'Proteção contra assédio moral no ambiente de trabalho com medidas preventivas.',
      ctaText: 'PROTEJA-SE',
      ctaLink: 'https://wa.me/5511991163529?text=Olá! Gostaria de falar sobre assédio moral.',
      overlayColor: 'from-black/55 to-black/15'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const openWhatsApp = (link: string) => {
    console.log('WhatsApp clicked:', link);
    window.open(link, '_blank');
  };

  const handleSlideChange = (index: number) => {
    console.log('Slide changed to:', index);
    setCurrentSlide(index);
  };

  return (
    <div className="relative h-screen overflow-hidden -mt-16 md:-mt-20">
      {/* Carousel Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${slide.image})`,
            }}
          >
            {/* Fallback background if image doesn't load */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0b0b0b] via-[#111111] to-[#0b0b0b]"></div>
          </div>

          {/* Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.overlayColor}`}></div>

          {/* Content */}
          <div className="relative z-10 flex items-center justify-center h-full px-4 pt-16 md:pt-20">
            <div className="text-center text-white max-w-4xl">
              <div className="mb-6 md:mb-8">
                <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black mb-2 md:mb-4 tracking-tight leading-tight">
                  {slide.title}
                </h1>
                <h2 className="text-lg sm:text-xl md:text-2xl lg:text-4xl font-bold mb-4 md:mb-6 text-pink-200">
                  {slide.subtitle}
                </h2>
                <p className="text-sm sm:text-base md:text-xl lg:text-2xl mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
                  {slide.description}
                </p>
              </div>

              <button
                onClick={() => openWhatsApp(slide.ctaLink)}
                className="bg-gradient-to-r from-[#C8A34D] to-[#E9D8A6] hover:from-[#D2B261] hover:to-[#F2E0B8] text-black font-extrabold text-sm sm:text-base md:text-xl lg:text-2xl px-6 sm:px-8 md:px-12 py-3 sm:py-4 md:py-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl"
              >
                {slide.ctaText}
              </button>
            </div>
          </div>
        </div>
      ))}

             {/* Navigation Dots */}
       <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 md:space-x-4 z-30">
         {slides.map((_, index) => (
           <button
             key={index}
             onClick={() => handleSlideChange(index)}
             className={`w-3 h-3 md:w-4 md:h-4 rounded-full transition-all duration-300 cursor-pointer ${
               index === currentSlide 
                  ? 'bg-[#C8A34D] scale-125' 
                 : 'bg-white/50 hover:bg-white/75'
             }`}
           />
         ))}
       </div>

             {/* Navigation Arrows - Visible on all devices */}
       <button
         onClick={() => handleSlideChange((currentSlide - 1 + slides.length) % slides.length)}
         className="absolute left-2 md:left-8 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white text-2xl md:text-4xl w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 z-30 cursor-pointer"
       >
         ‹
       </button>
       <button
         onClick={() => handleSlideChange((currentSlide + 1) % slides.length)}
         className="absolute right-2 md:right-8 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white text-2xl md:text-4xl w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-300 z-30 cursor-pointer"
       >
         ›
       </button>

      {/* Logo */}
      <div className="absolute top-20 md:top-24 left-4 md:left-8 z-20">
        <div className="flex items-center space-x-2 md:space-x-3">
          <div className="w-8 h-8 md:w-12 md:h-12 bg-gradient-to-r from-[#C8A34D] to-[#E9D8A6] rounded-lg flex items-center justify-center">
            <span className="text-white text-lg md:text-2xl font-bold">⚖️</span>
          </div>
          <span className="text-white text-sm md:text-2xl font-bold">MEDEIROS CAMARGO</span>
        </div>
      </div>

      {/* Contact Info */}
      <div className="absolute top-20 md:top-24 right-4 md:right-8 z-20 text-white text-right">
        <div className="text-xs md:text-sm">
          <p className="font-semibold">(11) 99116-3529</p>
          <p className="text-pink-200">Atendimento 24/7</p>
        </div>
      </div>
    </div>
  );
};

export default HeroCarousel;
