import { useState } from 'react'
import { Link } from 'react-router-dom'

const ClientArea: React.FC = () => {
  const [loginType, setLoginType] = useState<'cliente' | 'admin'>('cliente')
  const [cpf, setCpf] = useState('')
  const [senha, setSenha] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
    }
    return value
  }

  const handleCPFChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numbers = e.target.value.replace(/\D/g, '')
    const formatted = formatCPF(e.target.value)
    setCpf(formatted)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // Simular autenticação
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      if (loginType === 'cliente') {
        // Redirecionar para área do cliente
        window.location.href = '/#/area-cliente-dashboard'
          } else {
        // Redirecionar para área administrativa
        window.location.href = '/#/admin'
      }
    } catch (err) {
      setError('Erro ao fazer login. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Mobile Header */}
      <div className="md:hidden bg-white shadow-lg sticky top-0 z-50">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">⚖️</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-800">Acesso ao Sistema</h1>
                <p className="text-xs text-gray-600">Medeiros Camargo</p>
              </div>
            </div>
            <Link
              to="/"
              className="px-3 py-2 bg-gray-100 rounded-lg text-gray-600 text-sm font-medium"
            >
              🏠 Início
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        {/* Desktop Header */}
        <div className="hidden md:block text-center mb-8">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center shadow-xl">
              <span className="text-white text-2xl">⚖️</span>
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                Acesso ao Sistema
              </h1>
              <p className="text-lg text-gray-600">
                Entre com suas credenciais para acessar sua área
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          {/* Seletor de Tipo de Login */}
          <div className="mb-6">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                type="button"
                onClick={() => setLoginType('cliente')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
                  loginType === 'cliente'
                    ? 'bg-white text-pink-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                👤 Cliente
              </button>
              <button
                type="button"
                onClick={() => setLoginType('admin')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
                  loginType === 'admin'
                    ? 'bg-white text-pink-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                🔧 Administrador
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Campo CPF */}
            <div>
              <label htmlFor="cpf" className="block text-sm font-medium text-gray-700 mb-2">
                CPF
                </label>
                <div className="relative">
                  <input
                    type="text"
                    id="cpf"
                    value={cpf}
                    onChange={handleCPFChange}
                    placeholder="000.000.000-00"
                    maxLength={14}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-pink-500 focus:border-pink-500 transition-all duration-300 text-center text-lg font-medium"
                    required
                  />
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-400 text-lg">📄</span>
                </div>
                </div>
              </div>

            {/* Campo Senha */}
            <div>
              <label htmlFor="senha" className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-4 focus:ring-pink-500 focus:border-pink-500 transition-all duration-300 text-center text-lg font-medium"
                  required
                />
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-400 text-lg">🔒</span>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                <p className="text-red-600 text-center text-sm font-medium">{error}</p>
                </div>
              )}

            {/* Botão de Login */}
                <button
                  type="submit"
                  disabled={isLoading}
              className="w-full bg-gradient-to-r from-pink-600 to-rose-600 text-white text-lg py-4 rounded-lg font-bold hover:from-pink-700 hover:to-rose-700 transition-all duration-300 shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  <span>Entrando...</span>
                    </div>
                  ) : (
                    <span className="flex items-center justify-center">
                  <span className="mr-2 text-lg">🚀</span>
                  {loginType === 'cliente' ? 'Entrar como Cliente' : 'Entrar como Admin'}
                    </span>
                  )}
                </button>

            {/* Informações de Acesso */}
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">
                {loginType === 'cliente' ? 'Acesse seus processos trabalhistas' : 'Gerencie o sistema'}
              </p>
                <Link
                to="/contato"
                className="text-sm text-pink-600 hover:text-pink-700 font-medium"
                >
                Esqueci minha senha
                </Link>
              </div>
            </form>

          {/* Botão Voltar ao Início */}
          <div className="mt-6 pt-6 border-t border-gray-200">
                <Link
                  to="/"
              className="w-full inline-flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-200 transition-all duration-300"
                >
              <span className="mr-2 text-base">🏠</span>
                  Voltar ao Início
                </Link>
              </div>
            </div>

        {/* Informações Adicionais */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Sistema seguro • Dados protegidos • Atendimento 24/7
          </p>
        </div>
      </div>
    </div>
  )
}

export default ClientArea