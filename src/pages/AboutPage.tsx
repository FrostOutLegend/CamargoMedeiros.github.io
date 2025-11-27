import { useState, useEffect } from 'react';

const AboutPage: React.FC = () => {
  const [julianaImageError, setJulianaImageError] = useState(false);
  const [julianaImageLoaded, setJulianaImageLoaded] = useState(false);
  const [gabrielaImageError, setGabrielaImageError] = useState(false);
  const [gabrielaImageLoaded, setGabrielaImageLoaded] = useState(false);

  useEffect(() => {
    // Tentar carregar as imagens com diferentes caminhos
    const imagePaths = [
      '/gabriela-schiavi.jpg',
      './gabriela-schiavi.jpg',
      'gabriela-schiavi.jpg',
      '/images/gabriela-schiavi.jpg'
    ];

    let currentIndex = 0;

    const tryNextPath = (setImageLoaded: (loaded: boolean) => void, setImageError: (error: boolean) => void) => {
      if (currentIndex >= imagePaths.length) {
        setImageError(true);
        return;
      }

      const testImage = new Image();
      testImage.onload = () => {
        setImageLoaded(true);
        setImageError(false);
      };
      testImage.onerror = () => {
        currentIndex++;
        tryNextPath(setImageLoaded, setImageError);
      };
      testImage.src = imagePaths[currentIndex];
    };

    tryNextPath(setJulianaImageLoaded, setJulianaImageError);
    currentIndex = 0;
    tryNextPath(setGabrielaImageLoaded, setGabrielaImageError);
  }, []);

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Header Section */}
      <section className="py-8 md:py-12 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 tracking-tight text-gray-900">
            SOBRE NÓS
          </h1>
          <p className="text-lg md:text-xl text-pink-600 font-bold mb-8 max-w-3xl mx-auto">
            Conheça as sócias-fundadoras do escritório Medeiros Camargo Advogadas Associadas
          </p>
        </div>
      </section>

      {/* Juliana Medeiros Section */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            {/* Image */}
            <div className="relative">
              <div className="w-full h-80 sm:h-96 md:h-[500px] bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden relative">
                {!julianaImageError && (
                  <img 
                    src="/juliana-medeiros.jpg"
                    alt="Juliana Medeiros" 
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                    onError={() => setJulianaImageError(true)}
                    onLoad={() => {
                      setJulianaImageLoaded(true);
                      setJulianaImageError(false);
                    }}
                    style={{ display: julianaImageLoaded ? 'block' : 'none' }}
                  />
                )}
                
                {/* Fallback content when image doesn't load */}
                {(julianaImageError || !julianaImageLoaded) && (
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-6xl md:text-8xl mb-4">⚖️</div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-2">JULIANA MEDEIROS</h3>
                      <p className="text-lg md:text-xl text-blue-200">Advocacia</p>
                      {!julianaImageLoaded && !julianaImageError && (
                        <p className="text-sm text-blue-200 mt-2">Carregando imagem...</p>
                      )}
                      {julianaImageError && (
                        <p className="text-sm text-blue-200 mt-2">Imagem não encontrada</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute -bottom-4 md:-bottom-6 -right-4 md:-right-6 bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-xl">
                <div className="text-center">
                  <p className="text-xs md:text-sm text-gray-600">OAB/SP</p>
                  <p className="text-lg md:text-2xl font-black text-blue-600">XXX.XXX</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-gray-900">
                JULIANA MEDEIROS
              </h2>
              <p className="text-lg md:text-xl text-blue-600 font-bold mb-8">
                Sócia-Fundadora
              </p>
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <p>
                  Sou Juliana Medeiros, advogada e sócia-fundadora do escritório Medeiros Camargo Advogadas Associadas. 
                  Minha missão é oferecer serviços jurídicos de excelência com foco na satisfação e resultados dos nossos clientes.
                </p>
                <p>
                  Formada em Direito, atuo com dedicação e ética profissional, sempre buscando as melhores soluções 
                  para os casos que nos são confiados. Especializada em Direito do Trabalho e Direito Civil.
                </p>
                <p>
                  Trabalho com comprometimento e transparência, garantindo um atendimento personalizado e eficaz 
                  para cada cliente que confia em nossos serviços.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gabriela Camargo Section */}
      <section className="py-8 md:py-12 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tight text-gray-900">
                GABRIELA CAMARGO
              </h2>
              <p className="text-lg md:text-xl text-pink-600 font-bold mb-8">
                Sócia-Fundadora
              </p>
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <p>
                  Sou Gabriela Camargo, advogada e sócia-fundadora do escritório Medeiros Camargo Advogadas Associadas. 
                  Minha trajetória é marcada pela dedicação ao Direito e pela busca constante por excelência profissional.
                </p>
                <p>
                  Com formação sólida e experiência prática, atuo com foco em resultados e na construção 
                  de relacionamentos duradouros com nossos clientes. Especializada em Direito do Trabalho e Direito Previdenciário.
                </p>
                <p>
                  Trabalho com transparência e comprometimento, sempre priorizando os interesses e necessidades 
                  de quem confia em nossos serviços jurídicos.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="w-full h-80 sm:h-96 md:h-[500px] bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden relative">
                {!gabrielaImageError && (
                  <img 
                    src="/gabriela-schiavi.jpg"
                    alt="Gabriela Camargo" 
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                    onError={() => setGabrielaImageError(true)}
                    onLoad={() => {
                      setGabrielaImageLoaded(true);
                      setGabrielaImageError(false);
                    }}
                    style={{ display: gabrielaImageLoaded ? 'block' : 'none' }}
                  />
                )}
                
                {/* Fallback content when image doesn't load */}
                {(gabrielaImageError || !gabrielaImageLoaded) && (
                  <div className="absolute inset-0 flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-6xl md:text-8xl mb-4">⚖️</div>
                      <h3 className="text-2xl md:text-3xl font-bold mb-2">GABRIELA CAMARGO</h3>
                      <p className="text-lg md:text-xl text-pink-200">Advocacia</p>
                      {!gabrielaImageLoaded && !gabrielaImageError && (
                        <p className="text-sm text-pink-200 mt-2">Carregando imagem...</p>
                      )}
                      {gabrielaImageError && (
                        <p className="text-sm text-pink-200 mt-2">Imagem não encontrada</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute -bottom-4 md:-bottom-6 -right-4 md:-right-6 bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-xl">
                <div className="text-center">
                  <p className="text-xs md:text-sm text-gray-600">OAB/SP</p>
                  <p className="text-lg md:text-2xl font-black text-pink-600">521.878</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-3xl md:text-5xl font-black mb-6 text-gray-900">
              NOSSOS VALORES
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Compromisso com a excelência e dedicação total aos nossos clientes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-pink-50">
              <div className="text-4xl mb-4">⚖️</div>
              <h3 className="text-2xl font-black mb-4 text-gray-900">ÉTICA</h3>
              <p className="text-gray-600">
                Atuação pautada na ética profissional e transparência em todos os processos.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-rose-50">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-black mb-4 text-gray-900">DEDICAÇÃO</h3>
              <p className="text-gray-600">
                Dedicação total a cada caso, tratando cada cliente com atenção personalizada.
              </p>
            </div>
            <div className="text-center p-8 rounded-2xl bg-pink-50">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-black mb-4 text-gray-900">RESULTADO</h3>
              <p className="text-gray-600">
                Foco em resultados efetivos e na satisfação completa dos nossos clientes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;