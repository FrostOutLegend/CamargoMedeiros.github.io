import React, { useState, useEffect } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiFileText, FiUser, FiCalendar } from 'react-icons/fi'
import { apiCall } from '../../config/api'

interface CasoManual {
  id: number
  cliente_id: number
  titulo: string
  descricao: string
  tipo: string
  status: string
  data_inicio: string
  data_prazo?: string
  valor?: number
  observacoes?: string
  criado_em: string
  atualizado_em: string
}

interface Cliente {
  id: number
  nome: string
  cpf: string
  email?: string
  telefone?: string
}

const CasosManuais: React.FC = () => {
  const [casos, setCasos] = useState<CasoManual[]>([])
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingCaso, setEditingCaso] = useState<CasoManual | null>(null)
  const [formData, setFormData] = useState({
    cliente_id: '',
    titulo: '',
    descricao: '',
    tipo: 'civil',
    status: 'ativo',
    data_inicio: new Date().toISOString().split('T')[0],
    data_prazo: '',
    valor: '',
    observacoes: ''
  })

  useEffect(() => {
    loadCasos()
    loadClientes()
  }, [])

  const loadCasos = async () => {
    try {
      const response = await apiCall('/api/casos-manuais')
      if (response.ok) {
        const data = await response.json()
        setCasos(data)
      }
    } catch (error) {
      console.error('Erro ao carregar casos:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadClientes = async () => {
    try {
      const response = await apiCall('/api/admin/clientes')
      if (response.ok) {
        const data = await response.json()
        setClientes(data)
      }
    } catch (error) {
      console.error('Erro ao carregar clientes:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const url = editingCaso ? `/api/casos-manuais/${editingCaso.id}` : '/api/casos-manuais'
      const method = editingCaso ? 'PUT' : 'POST'
      
      const response = await apiCall(url, {
         method,
         body: JSON.stringify({
           ...formData,
           cliente_id: parseInt(formData.cliente_id),
           valor: formData.valor ? parseFloat(formData.valor) : null
         })
      });

      if (response.ok) {
        await loadCasos()
        resetForm()
        setShowModal(false)
      }
    } catch (error) {
      console.error('Erro ao salvar caso:', error)
    }
  }

  const resetForm = () => {
    setFormData({
      cliente_id: '',
      titulo: '',
      descricao: '',
      tipo: 'civil',
      status: 'ativo',
      data_inicio: new Date().toISOString().split('T')[0],
      data_prazo: '',
      valor: '',
      observacoes: ''
    })
    setEditingCaso(null)
  }

  const handleEdit = (caso: CasoManual) => {
    setEditingCaso(caso)
    setFormData({
      cliente_id: caso.cliente_id.toString(),
      titulo: caso.titulo,
      descricao: caso.descricao,
      tipo: caso.tipo,
      status: caso.status,
      data_inicio: caso.data_inicio.split('T')[0],
      data_prazo: caso.data_prazo ? caso.data_prazo.split('T')[0] : '',
      valor: caso.valor ? caso.valor.toString() : '',
      observacoes: caso.observacoes || ''
    })
    setShowModal(true)
  }

  const getClienteNome = (clienteId: number) => {
    const cliente = clientes.find(c => c.id === clienteId)
    return cliente ? cliente.nome : 'Cliente não encontrado'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ativo': return 'bg-green-100 text-green-800'
      case 'concluido': return 'bg-blue-100 text-blue-800'
      case 'suspenso': return 'bg-yellow-100 text-yellow-800'
      case 'cancelado': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'civil': return 'bg-blue-100 text-blue-800'
      case 'trabalhista': return 'bg-green-100 text-green-800'
      case 'criminal': return 'bg-red-100 text-red-800'
      case 'familia': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Casos Manuais</h2>
        <button
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <FiPlus /> Novo Caso
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Título
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tipo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data Início
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Valor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {casos.map((caso) => (
                <tr key={caso.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FiUser className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">
                        {getClienteNome(caso.cliente_id)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{caso.titulo}</div>
                    <div className="text-sm text-gray-500 truncate max-w-xs">{caso.descricao}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTipoColor(caso.tipo)}`}>
                      {caso.tipo}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(caso.status)}`}>
                      {caso.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(caso.data_inicio).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {caso.valor ? `R$ ${caso.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleEdit(caso)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      <FiEdit className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingCaso ? 'Editar Caso' : 'Novo Caso'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cliente *
                  </label>
                  <select
                    value={formData.cliente_id}
                    onChange={(e) => setFormData({...formData, cliente_id: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  >
                    <option value="">Selecione um cliente</option>
                    {clientes.map(cliente => (
                      <option key={cliente.id} value={cliente.id}>
                        {cliente.nome} - {cliente.cpf}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tipo *
                  </label>
                  <select
                    value={formData.tipo}
                    onChange={(e) => setFormData({...formData, tipo: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  >
                    <option value="civil">Civil</option>
                    <option value="trabalhista">Trabalhista</option>
                    <option value="criminal">Criminal</option>
                    <option value="familia">Família</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  value={formData.titulo}
                  onChange={(e) => setFormData({...formData, titulo: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descrição *
                </label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) => setFormData({...formData, descricao: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 h-24"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                    <option value="ativo">Ativo</option>
                    <option value="concluido">Concluído</option>
                    <option value="suspenso">Suspenso</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Data Início *
                  </label>
                  <input
                    type="date"
                    value={formData.data_inicio}
                    onChange={(e) => setFormData({...formData, data_inicio: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Data Prazo
                  </label>
                  <input
                    type="date"
                    value={formData.data_prazo}
                    onChange={(e) => setFormData({...formData, data_prazo: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valor (R$)
                </label>
                <input
                  type="text"
                  value={formData.valor}
                  onChange={(e) => {
                    const numbers = e.target.value.replace(/\D/g, '')
                    const amount = parseFloat(numbers) / 100
                    const formatted = isNaN(amount) ? 'R$ 0,00' : new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: 'BRL'
                    }).format(amount)
                    setFormData({...formData, valor: formatted})
                  }}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="R$ 0,00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Observações
                </label>
                <textarea
                  value={formData.observacoes}
                  onChange={(e) => setFormData({...formData, observacoes: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 h-20"
                  placeholder="Observações adicionais..."
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false)
                    resetForm()
                  }}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  {editingCaso ? 'Atualizar' : 'Criar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default CasosManuais