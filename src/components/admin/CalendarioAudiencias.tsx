import React, { useState, useEffect } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiCalendar, FiClock, FiMapPin, FiUser } from 'react-icons/fi'
import { apiCall } from '../../config/api'

interface Audiencia {
  id: number
  cliente_id: number
  titulo: string
  descricao?: string
  data_audiencia: string
  hora_audiencia: string
  local?: string
  tipo: string
  status: string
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

const CalendarioAudiencias: React.FC = () => {
  const [audiencias, setAudiencias] = useState<Audiencia[]>([])
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingAudiencia, setEditingAudiencia] = useState<Audiencia | null>(null)
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('list')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [formData, setFormData] = useState({
    cliente_id: '',
    titulo: '',
    descricao: '',
    data_audiencia: new Date().toISOString().split('T')[0],
    hora_audiencia: '09:00',
    local: '',
    tipo: 'inicial',
    status: 'agendada',
    observacoes: ''
  })

  useEffect(() => {
    loadAudiencias()
    loadClientes()
  }, [])

  const loadAudiencias = async () => {
    try {
      const response = await apiCall('/api/audiencias')
      if (response.ok) {
        const data = await response.json()
        setAudiencias(data)
      }
    } catch (error) {
      console.error('Erro ao carregar audiências:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadClientes = async () => {
    try {
      const response = await apiCall('/api/admin/clientes', {
        headers: {
          'Authorization': 'Bearer gabriela2024'
        }
      })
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
      const url = editingAudiencia ? `/api/audiencias/${editingAudiencia.id}` : '/api/audiencias'
      const method = editingAudiencia ? 'PUT' : 'POST'
      
      const response = await apiCall(url, {
        method,
        body: JSON.stringify({
          ...formData,
          cliente_id: parseInt(formData.cliente_id)
        })
      })

      if (response.ok) {
        await loadAudiencias()
        resetForm()
        setShowModal(false)
      }
    } catch (error) {
      console.error('Erro ao salvar audiência:', error)
    }
  }

  const resetForm = () => {
    setFormData({
      cliente_id: '',
      titulo: '',
      descricao: '',
      data_audiencia: new Date().toISOString().split('T')[0],
      hora_audiencia: '09:00',
      local: '',
      tipo: 'inicial',
      status: 'agendada',
      observacoes: ''
    })
    setEditingAudiencia(null)
  }

  const handleEdit = (audiencia: Audiencia) => {
    setEditingAudiencia(audiencia)
    setFormData({
      cliente_id: audiencia.cliente_id.toString(),
      titulo: audiencia.titulo,
      descricao: audiencia.descricao || '',
      data_audiencia: audiencia.data_audiencia.split('T')[0],
      hora_audiencia: audiencia.hora_audiencia,
      local: audiencia.local || '',
      tipo: audiencia.tipo,
      status: audiencia.status,
      observacoes: audiencia.observacoes || ''
    })
    setShowModal(true)
  }

  const getClienteNome = (clienteId: number) => {
    const cliente = clientes.find(c => c.id === clienteId)
    return cliente ? cliente.nome : 'Cliente não encontrado'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'agendada': return 'bg-blue-100 text-blue-800'
      case 'confirmada': return 'bg-green-100 text-green-800'
      case 'cancelada': return 'bg-red-100 text-red-800'
      case 'concluida': return 'bg-gray-100 text-gray-800'
      case 'adiada': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getTipoColor = (tipo: string) => {
    switch (tipo) {
      case 'inicial': return 'bg-blue-100 text-blue-800'
      case 'instrucao': return 'bg-green-100 text-green-800'
      case 'julgamento': return 'bg-purple-100 text-purple-800'
      case 'conciliacao': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getAudienciasDoMes = () => {
    const hoje = new Date()
    const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1)
    const fimMes = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0)
    
    return audiencias.filter(audiencia => {
      const dataAudiencia = new Date(audiencia.data_audiencia)
      return dataAudiencia >= inicioMes && dataAudiencia <= fimMes
    })
  }

  const getAudienciasProximas = () => {
    const hoje = new Date()
    const proximosDias = new Date()
    proximosDias.setDate(hoje.getDate() + 7)
    
    return audiencias.filter(audiencia => {
      const dataAudiencia = new Date(audiencia.data_audiencia)
      return dataAudiencia >= hoje && dataAudiencia <= proximosDias && audiencia.status !== 'cancelada'
    }).sort((a, b) => new Date(a.data_audiencia).getTime() - new Date(b.data_audiencia).getTime())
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
        <h2 className="text-2xl font-bold text-gray-900">Calendário de Audiências</h2>
        <div className="flex gap-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Lista
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'calendar' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600'
              }`}
            >
              Calendário
            </button>
          </div>
          <button
            onClick={() => {
              resetForm()
              setShowModal(true)
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <FiPlus /> Nova Audiência
          </button>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiCalendar className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Este Mês</p>
              <p className="text-2xl font-semibold text-gray-900">{getAudienciasDoMes().length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiClock className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Próximos 7 dias</p>
              <p className="text-2xl font-semibold text-gray-900">{getAudienciasProximas().length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiUser className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Confirmadas</p>
              <p className="text-2xl font-semibold text-gray-900">
                {audiencias.filter(a => a.status === 'confirmada').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiMapPin className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Pendentes</p>
              <p className="text-2xl font-semibold text-gray-900">
                {audiencias.filter(a => a.status === 'agendada').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {viewMode === 'list' ? (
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
                    Data/Hora
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tipo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Local
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {audiencias.map((audiencia) => (
                  <tr key={audiencia.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <FiUser className="h-5 w-5 text-gray-400 mr-2" />
                        <span className="text-sm font-medium text-gray-900">
                          {getClienteNome(audiencia.cliente_id)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{audiencia.titulo}</div>
                      {audiencia.descricao && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">{audiencia.descricao}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(audiencia.data_audiencia).toLocaleDateString('pt-BR')}
                      </div>
                      <div className="text-sm text-gray-500">{audiencia.hora_audiencia}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTipoColor(audiencia.tipo)}`}>
                        {audiencia.tipo}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(audiencia.status)}`}>
                        {audiencia.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {audiencia.local || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(audiencia)}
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
      ) : (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-center text-gray-500">
            <FiCalendar className="h-12 w-12 mx-auto mb-4" />
            <p>Visualização de calendário será implementada em breve</p>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingAudiencia ? 'Editar Audiência' : 'Nova Audiência'}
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
                    <option value="inicial">Inicial</option>
                    <option value="instrucao">Instrução</option>
                    <option value="julgamento">Julgamento</option>
                    <option value="conciliacao">Conciliação</option>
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
                  Descrição
                </label>
                <textarea
                  value={formData.descricao}
                  onChange={(e) => setFormData({...formData, descricao: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 h-20"
                  placeholder="Detalhes da audiência..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Data *
                  </label>
                  <input
                    type="date"
                    value={formData.data_audiencia}
                    onChange={(e) => setFormData({...formData, data_audiencia: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hora *
                  </label>
                  <input
                    type="time"
                    value={formData.hora_audiencia}
                    onChange={(e) => setFormData({...formData, hora_audiencia: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                  >
                    <option value="agendada">Agendada</option>
                    <option value="confirmada">Confirmada</option>
                    <option value="cancelada">Cancelada</option>
                    <option value="concluida">Concluída</option>
                    <option value="adiada">Adiada</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Local
                </label>
                <input
                  type="text"
                  value={formData.local}
                  onChange={(e) => setFormData({...formData, local: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Ex: Fórum Central - Sala 205"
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
                  {editingAudiencia ? 'Atualizar' : 'Criar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default CalendarioAudiencias