import React from 'react'

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-800 mb-4">Política de Privacidade</h1>
            <p className="text-neutral-600">Última atualização: Dezembro 2024</p>
          </div>

          <div className="prose prose-lg max-w-none text-neutral-700">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">1. Informações Coletadas</h2>
              <p className="mb-4">
                Coletamos informações que você nos fornece diretamente, como nome, email, telefone e mensagens enviadas através do formulário de contato.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">2. Como Usamos Suas Informações</h2>
              <p className="mb-4">
                Utilizamos suas informações para:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Responder suas consultas e solicitações</li>
                <li>Fornecer serviços jurídicos</li>
                <li>Enviar comunicações relacionadas aos nossos serviços</li>
                <li>Melhorar nossos serviços e atendimento</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">3. Compartilhamento de Informações</h2>
              <p className="mb-4">
                Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, exceto quando necessário para prestação de serviços jurídicos ou quando exigido por lei.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">4. Segurança</h2>
              <p className="mb-4">
                Implementamos medidas de segurança adequadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">5. Seus Direitos</h2>
              <p className="mb-4">
                Você tem o direito de:
              </p>
              <ul className="list-disc pl-6 mb-4 space-y-2">
                <li>Acessar suas informações pessoais</li>
                <li>Corrigir informações imprecisas</li>
                <li>Solicitar a exclusão de suas informações</li>
                <li>Retirar o consentimento para o processamento</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">6. Cookies</h2>
              <p className="mb-4">
                Utilizamos cookies para melhorar sua experiência no site. Você pode desativar os cookies nas configurações do seu navegador.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">7. Alterações na Política</h2>
              <p className="mb-4">
                Podemos atualizar esta política periodicamente. Recomendamos que você revise regularmente esta página para se manter informado sobre nossas práticas de privacidade.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">8. Contato</h2>
              <p className="mb-4">
                Se você tiver dúvidas sobre esta política de privacidade, entre em contato conosco:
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

export default PrivacyPolicy 