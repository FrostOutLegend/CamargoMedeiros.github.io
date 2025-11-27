import React from 'react'

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-800 mb-4">Termos de Uso</h1>
            <p className="text-neutral-600">Última atualização: Dezembro 2024</p>
          </div>

          <div className="prose prose-lg max-w-none text-neutral-700">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">1. Aceitação dos Termos</h2>
              <p className="mb-4">
                Ao acessar e usar este site, você concorda em cumprir e estar vinculado a estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deve usar nosso site.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">2. Uso do Site</h2>
              <p className="mb-4">
                Este site é destinado para uso pessoal e não comercial. Você concorda em:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Usar o site apenas para fins legais</li>
                <li>Não interferir no funcionamento do site</li>
                <li>Não tentar acessar áreas restritas do site</li>
                <li>Fornecer informações verdadeiras e precisas</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">3. Serviços Jurídicos</h2>
              <p className="mb-4">
                As informações contidas neste site são fornecidas apenas para fins informativos e não constituem aconselhamento jurídico. Para obter aconselhamento jurídico específico, entre em contato conosco diretamente.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">4. Propriedade Intelectual</h2>
              <p className="mb-4">
                Todo o conteúdo deste site, incluindo textos, imagens, logotipos e design, é protegido por direitos autorais e outras leis de propriedade intelectual. É proibida a reprodução sem autorização prévia.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">5. Limitação de Responsabilidade</h2>
              <p className="mb-4">
                Não nos responsabilizamos por danos diretos, indiretos, incidentais ou consequenciais decorrentes do uso ou impossibilidade de uso deste site ou dos serviços oferecidos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">6. Links Externos</h2>
              <p className="mb-4">
                Nosso site pode conter links para sites de terceiros. Não endossamos ou assumimos responsabilidade pelo conteúdo desses sites externos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">7. Modificações</h2>
              <p className="mb-4">
                Reservamo-nos o direito de modificar estes termos a qualquer momento. As alterações entrarão em vigor imediatamente após sua publicação no site.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">8. Lei Aplicável</h2>
              <p className="mb-4">
                Estes termos são regidos pelas leis brasileiras. Qualquer disputa será resolvida nos tribunais competentes de São Paulo, SP.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">9. Contato</h2>
              <p className="mb-4">
                Se você tiver dúvidas sobre estes termos, entre em contato conosco:
              </p>
              <div className="bg-neutral-50 p-4 rounded-lg">
                <p className="mb-2"><strong>Email:</strong> atendimento@gabrielaschiavi.adv.br</p>
                <p className="mb-2"><strong>Telefone:</strong> (11) 99116-3529</p>
                <p><strong>Endereço:</strong> São Paulo - SP</p>
              </div>
            </section>
          </div>

          <div className="text-center mt-12">
            <a 
              href="/"
              className="bg-gradient-to-r from-primary-500 to-rose-500 text-white px-8 py-3 rounded-full font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Voltar ao Site
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TermsOfService 