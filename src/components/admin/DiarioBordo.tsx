import React, { useState, useEffect } from 'react'
import { FiPlus, FiEdit, FiTrash2, FiFileText, FiCalendar, FiSearch, FiTag } from 'react-icons/fi'
import { apiCall } from '../../config/api'

interface EntradaDiario {
  id: number
  titulo: string
  conteudo: string
  categoria: string
  data_entrada: string
  tags?: string
  anexos?: string
  criado_em: string
  criado_por: string
}

const DiarioBordo: React.FC = () => {
  const [entradas, setEntradas] = useState<EntradaDiario[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingEntrada, setEditingEntrada] = useState<EntradaDiario | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('')
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString())
  const [formData, setFormData] = useState({
    titulo: '',
    conteudo: '',
    categoria: 'geral',
    data_entrada: new Date().toISOString().split('T')[0],
    tags: '',
    anexos: ''
  })

  const categorias = [
    'geral',
    'reuniao',
    'cliente',
    'processo',
    'administrativo',
    'financeiro',
    'marketing',
    'desenvolvimento'
  ]

  useEffect(() => {
    loadEntradas()
  }, [])

  const loadEntradas = async () => {
    try {
      const response = await apiCall('/api/diario-bordo')
      if (response.ok) {
        const data = await response.json()
        setEntradas(data)
      }
    } catch (error) {
      console.error('Erro ao carregar entradas:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const url = editingEntrada ? `/api/diario-bordo/${editingEntrada.id}` : '/api/diario-bordo'
      const method = editingEntrada ? 'PUT' : 'POST'
      
      const response = await apiCall(url, {
         method,
         body: JSON.stringify(formData)
       })

      if (response.ok) {
        await loadEntradas()
        resetForm()
        setShowModal(false)
      }
    } catch (error) {
      console.error('Erro ao salvar entrada:', error)
    }
  }

  const resetForm = () => {
    setFormData({
      titulo: '',
      conteudo: '',
      categoria: 'geral',
      data_entrada: new Date().toISOString().split('T')[0],
      tags: '',
      anexos: ''
    })
    setEditingEntrada(null)
  }

  const handleEdit = (entrada: EntradaDiario) => {
    setEditingEntrada(entrada)
    setFormData({
      titulo: entrada.titulo,
      conteudo: entrada.conteudo,
      categoria: entrada.categoria,
      data_entrada: entrada.data_entrada.split('T')[0],
      tags: entrada.tags || '',
      anexos: entrada.anexos || ''
    })
    setShowModal(true)
  }

  const getCategoryColor = (categoria: string) => {
    switch (categoria) {
      case 'reuniao': return 'bg-blue-100 text-blue-800'
      case 'cliente': return 'bg-green-100 text-green-800'
      case 'processo': return 'bg-purple-100 text-purple-800'
      case 'administrativo': return 'bg-yellow-100 text-yellow-800'
      case 'financeiro': return 'bg-red-100 text-red-800'
      case 'marketing': return 'bg-pink-100 text-pink-800'
      case 'desenvolvimento': return 'bg-indigo-100 text-indigo-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredEntradas = entradas.filter(entrada => {
    const matchesSearch = entrada.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entrada.conteudo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (entrada.tags && entrada.tags.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = !selectedCategory || entrada.categoria === selectedCategory
    
    const entradaDate = new Date(entrada.data_entrada)
    const matchesMonth = !selectedMonth || (entradaDate.getMonth() + 1).toString().padStart(2, '0') === selectedMonth
    const matchesYear = entradaDate.getFullYear().toString() === selectedYear
    
    return matchesSearch && matchesCategory && matchesMonth && matchesYear
  })

  const getEntradasPorCategoria = () => {
    const stats: { [key: string]: number } = {}
    entradas.forEach(entrada => {
      stats[entrada.categoria] = (stats[entrada.categoria] || 0) + 1
    })
    return stats
  }

  const getEntradasDoMes = () => {
    const hoje = new Date()
    const inicioMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1)
    const fimMes = new Date(hoje.getFullYear(), hoje.getMonth() + 1, 0)
    
    return entradas.filter(entrada => {
      const dataEntrada = new Date(entrada.data_entrada)
      return dataEntrada >= inicioMes && dataEntrada <= fimMes
    }).length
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
        <h2 className="text-2xl font-bold text-gray-900">Diário de Bordo</h2>
        <button
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <FiPlus /> Nova Entrada
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white p-4 rounded-lg shadow space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Buscar
            </label>
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md"
                placeholder="Buscar por título, conteúdo ou tags..."
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoria
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">Todas as categorias</option>
              {categorias.map(categoria => (
                <option key={categoria} value={categoria}>
                  {categoria.charAt(0).toUpperCase() + categoria.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mês
            </label>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">Todos os meses</option>
              <option value="01">Janeiro</option>
              <option value="02">Fevereiro</option>
              <option value="03">Março</option>
              <option value="04">Abril</option>
              <option value="05">Maio</option>
              <option value="06">Junho</option>
              <option value="07">Julho</option>
              <option value="08">Agosto</option>
              <option value="09">Setembro</option>
              <option value="10">Outubro</option>
              <option value="11">Novembro</option>
              <option value="12">Dezembro</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ano
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              {[2024, 2025, 2026].map(year => (
                <option key={year} value={year.toString()}>{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiFileText className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Entradas</p>
              <p className="text-2xl font-semibold text-gray-900">{entradas.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiCalendar className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Este Mês</p>
              <p className="text-2xl font-semibold text-gray-900">{getEntradasDoMes()}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiTag className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Categorias</p>
              <p className="text-2xl font-semibold text-gray-900">{Object.keys(getEntradasPorCategoria()).length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiSearch className="h-8 w-8 text-orange-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Filtradas</p>
              <p className="text-2xl font-semibold text-gray-900">{filteredEntradas.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Entradas */}
      <div className="space-y-4">
        {filteredEntradas.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <FiFileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">Nenhuma entrada encontrada</p>
          </div>
        ) : (
          filteredEntradas.map((entrada) => (
            <div key={entrada.id} className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{entrada.titulo}</h3>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(entrada.categoria)}`}>
                      {entrada.categoria}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <FiCalendar className="h-4 w-4" />
                      {new Date(entrada.data_entrada).toLocaleDateString('pt-BR')}
                    </span>
                    <span>Por: {entrada.criado_por}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEdit(entrada)}
                    className="text-blue-600 hover:text-blue-900 p-1"
                  >
                    <FiEdit className="h-4 w-4" />
                  </button>
                </div>
              </div>
              
              <div className="text-gray-700 mb-3">
                <p className="whitespace-pre-wrap">{entrada.conteudo}</p>
              </div>
              
              {entrada.tags && (
                <div className="flex items-center gap-2 mb-2">
                  <FiTag className="h-4 w-4 text-gray-400" />
                  <div className="flex flex-wrap gap-1">
                    {entrada.tags.split(',').map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="text-xs text-gray-400">
                Criado em: {new Date(entrada.criado_em).toLocaleString('pt-BR')}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingEntrada ? 'Editar Entrada' : 'Nova Entrada'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    Categoria *
                  </label>
                  <select
                    value={formData.categoria}
                    onChange={(e) => setFormData({...formData, categoria: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  >
                    {categorias.map(categoria => (
                      <option key={categoria} value={categoria}>
                        {categoria.charAt(0).toUpperCase() + categoria.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Data *
                </label>
                <input
                  type="date"
                  value={formData.data_entrada}
                  onChange={(e) => setFormData({...formData, data_entrada: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Conteúdo *
                </label>
                <textarea
                  value={formData.conteudo}
                  onChange={(e) => setFormData({...formData, conteudo: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 h-32"
                  required
                  placeholder="Descreva detalhadamente o que aconteceu, decisões tomadas, próximos passos, etc..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tags (separadas por vírgula)
                </label>
                <input
                  type="text"
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Ex: urgente, prazo, documentos, cliente-vip"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Anexos (URLs ou referências)
                </label>
                <input
                  type="text"
                  value={formData.anexos}
                  onChange={(e) => setFormData({...formData, anexos: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  placeholder="Ex: link para documento, pasta no drive, etc."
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
                  {editingEntrada ? 'Atualizar' : 'Criar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default DiarioBordo