import React, { useState, useEffect } from 'react'
import { FiPlus, FiEdit, FiSend, FiMail, FiUsers, FiCheckCircle, FiXCircle } from 'react-icons/fi'
import { apiCall } from '../../config/api'

interface EmailCampaign {
  id: number
  nome: string
  assunto: string
  template_id: string
  destinatarios: string
  status: string
  emails_enviados: number
  emails_falharam: number
  data_envio?: string
  criado_por: string
  data_cadastro: string
}

interface Cliente {
  id: number
  nome: string
  cpf: string
  email?: string
  telefone?: string
}

interface EmailTemplate {
  id: string
  nome: string
  assunto: string
  conteudo: string
}

const EmailCampaigns: React.FC = () => {
  const [campaigns, setCampaigns] = useState<EmailCampaign[]>([])
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [templates, setTemplates] = useState<EmailTemplate[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingCampaign, setEditingCampaign] = useState<EmailCampaign | null>(null)
  const [formData, setFormData] = useState({
    nome: '',
    assunto: '',
    template_id: '',
    destinatarios: 'todos',
    clientes_selecionados: [] as number[]
  })

  useEffect(() => {
    loadCampaigns()
    loadClientes()
    loadTemplates()
  }, [])

  const loadCampaigns = async () => {
    try {
      const response = await apiCall('/api/email-campaigns')
      if (response.ok) {
        const data = await response.json()
        setCampaigns(data)
      }
    } catch (error) {
      console.error('Erro ao carregar campanhas:', error)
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

  const loadTemplates = async () => {
    try {
      const response = await apiCall('/api/email-templates')
      if (response.ok) {
        const data = await response.json()
        setTemplates(data)
      }
    } catch (error) {
      console.error('Erro ao carregar templates:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const url = editingCampaign ? `/api/email-campaigns/${editingCampaign.id}` : '/api/email-campaigns'
      const method = editingCampaign ? 'PUT' : 'POST'
      
      const response = await apiCall(url, {
        method,
        body: JSON.stringify({
          ...formData,
          clientes_selecionados: formData.destinatarios === 'selecionados' ? formData.clientes_selecionados : []
        })
      })

      if (response.ok) {
        await loadCampaigns()
        resetForm()
        setShowModal(false)
      }
    } catch (error) {
      console.error('Erro ao salvar campanha:', error)
    }
  }

  const handleSendCampaign = async (campaignId: number) => {
    if (!confirm('Tem certeza que deseja enviar esta campanha? Esta ação não pode ser desfeita.')) {
      return
    }

    try {
      const response = await apiCall(`/api/email-campaigns/${campaignId}/send`, {
        method: 'POST'
      })

      if (response.ok) {
        await loadCampaigns()
        alert('Campanha enviada com sucesso!')
      } else {
        alert('Erro ao enviar campanha')
      }
    } catch (error) {
      console.error('Erro ao enviar campanha:', error)
      alert('Erro ao enviar campanha')
    }
  }

  const resetForm = () => {
    setFormData({
      nome: '',
      assunto: '',
      template_id: '',
      destinatarios: 'todos',
      clientes_selecionados: []
    })
    setEditingCampaign(null)
  }

  const handleEdit = (campaign: EmailCampaign) => {
    setEditingCampaign(campaign)
    setFormData({
      nome: campaign.nome,
      assunto: campaign.assunto,
      template_id: campaign.template_id,
      destinatarios: campaign.destinatarios,
      clientes_selecionados: []
    })
    setShowModal(true)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'rascunho': return 'bg-gray-100 text-gray-800'
      case 'enviada': return 'bg-green-100 text-green-800'
      case 'enviando': return 'bg-blue-100 text-blue-800'
      case 'erro': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'enviada': return <FiCheckCircle className="h-4 w-4" />
      case 'erro': return <FiXCircle className="h-4 w-4" />
      case 'enviando': return <FiSend className="h-4 w-4" />
      default: return <FiMail className="h-4 w-4" />
    }
  }

  const handleClienteSelection = (clienteId: number, checked: boolean) => {
    if (checked) {
      setFormData({
        ...formData,
        clientes_selecionados: [...formData.clientes_selecionados, clienteId]
      })
    } else {
      setFormData({
        ...formData,
        clientes_selecionados: formData.clientes_selecionados.filter(id => id !== clienteId)
      })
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
        <h2 className="text-2xl font-bold text-gray-900">Campanhas de E-mail</h2>
        <button
          onClick={() => {
            resetForm()
            setShowModal(true)
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
        >
          <FiPlus /> Nova Campanha
        </button>
      </div>

      {/* Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiMail className="h-8 w-8 text-blue-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Total Campanhas</p>
              <p className="text-2xl font-semibold text-gray-900">{campaigns.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiSend className="h-8 w-8 text-green-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Enviadas</p>
              <p className="text-2xl font-semibold text-gray-900">
                {campaigns.filter(c => c.status === 'enviada').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiUsers className="h-8 w-8 text-purple-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">E-mails Enviados</p>
              <p className="text-2xl font-semibold text-gray-900">
                {campaigns.reduce((total, c) => total + c.emails_enviados, 0)}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <FiXCircle className="h-8 w-8 text-red-600" />
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-500">Falhas</p>
              <p className="text-2xl font-semibold text-gray-900">
                {campaigns.reduce((total, c) => total + c.emails_falharam, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Campanha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assunto
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Enviados
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Falhas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data Criação
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {campaigns.map((campaign) => (
                <tr key={campaign.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FiMail className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{campaign.nome}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate">{campaign.assunto}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full gap-1 ${getStatusColor(campaign.status)}`}>
                      {getStatusIcon(campaign.status)}
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.emails_enviados}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {campaign.emails_falharam}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(campaign.data_cadastro).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(campaign)}
                        className="text-blue-600 hover:text-blue-900"
                        disabled={campaign.status === 'enviada'}
                      >
                        <FiEdit className="h-4 w-4" />
                      </button>
                      {campaign.status === 'rascunho' && (
                        <button
                          onClick={() => handleSendCampaign(campaign.id)}
                          className="text-green-600 hover:text-green-900"
                        >
                          <FiSend className="h-4 w-4" />
                        </button>
                      )}
                    </div>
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
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">
              {editingCampaign ? 'Editar Campanha' : 'Nova Campanha'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome da Campanha *
                  </label>
                  <input
                    type="text"
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Template *
                  </label>
                  <select
                    value={formData.template_id}
                    onChange={(e) => setFormData({...formData, template_id: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2"
                    required
                  >
                    <option value="">Selecione um template</option>
                    {templates.map(template => (
                      <option key={template.id} value={template.id}>
                        {template.nome}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Assunto *
                </label>
                <input
                  type="text"
                  value={formData.assunto}
                  onChange={(e) => setFormData({...formData, assunto: e.target.value})}
                  className="w-full border border-gray-300 rounded-md px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Destinatários *
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="destinatarios"
                      value="todos"
                      checked={formData.destinatarios === 'todos'}
                      onChange={(e) => setFormData({...formData, destinatarios: e.target.value})}
                      className="mr-2"
                    />
                    Todos os clientes com e-mail
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="destinatarios"
                      value="selecionados"
                      checked={formData.destinatarios === 'selecionados'}
                      onChange={(e) => setFormData({...formData, destinatarios: e.target.value})}
                      className="mr-2"
                    />
                    Clientes selecionados
                  </label>
                </div>
              </div>

              {formData.destinatarios === 'selecionados' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Selecionar Clientes
                  </label>
                  <div className="max-h-40 overflow-y-auto border border-gray-300 rounded-md p-3 space-y-2">
                    {clientes.filter(c => c.email).map(cliente => (
                      <label key={cliente.id} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.clientes_selecionados.includes(cliente.id)}
                          onChange={(e) => handleClienteSelection(cliente.id, e.target.checked)}
                          className="mr-2"
                        />
                        <span className="text-sm">{cliente.nome} - {cliente.email}</span>
                      </label>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.clientes_selecionados.length} cliente(s) selecionado(s)
                  </p>
                </div>
              )}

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
                  {editingCampaign ? 'Atualizar' : 'Criar Rascunho'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default EmailCampaigns