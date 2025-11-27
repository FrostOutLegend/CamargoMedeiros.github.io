import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SocialMediaConfig from '../components/admin/SocialMediaConfig'
import ContentManagement from '../components/admin/ContentManagement'
import { apiCall } from '../config/api'

// Interfaces
interface Cliente {
  id: string
  nome: string
  cpf: string
  telefone: string
  email: string
  endereco: string
  sexo: 'M' | 'F'
  status: 'ativo' | 'inativo'
  observacoes: string
  dataCadastro: string
  acessos: LogAcesso[]
}

interface LogAcesso {
  id: string
  data: string
  ip?: string
  dispositivo?: string
}

interface Processo {
  id: string
  clienteId: string
  numeroProcesso: string
  tipoAcao: string
  tribunal: string
  vara: string
  dataDistribuicao: string
  valorCausa: string
  status: 'Ativo' | 'Suspenso' | 'Finalizado' | 'Arquivado'
  faseProcessual: 'Protocolo' | 'Conciliacao' | 'Instrucao' | 'Sentenca' | 'Recurso' | 'Finalizado'
  parteContraria: string
  advogadoContrario: string
  observacoes: string
  proximaAudiencia: string
  documentos: DocumentoProcesso[]
  atualizacoes: AtualizacaoProcesso[]
  audiencias: Audiencia[]
  jornada: JornadaHeroi
}

interface DocumentoProcesso {
  id: string
  nome: string
  tipo: string
  tamanho: number
  dataUpload: string
  url: string
}

interface AtualizacaoProcesso {
  id: string
  data: string
  tipo: 'status' | 'fase' | 'observacao' | 'documento' | 'audiencia'
  descricao: string
  usuario: string
  novaFase?: string
}

interface Audiencia {
  id: string
  data: string
  hora: string
  tipo: 'Conciliacao' | 'Instrucao' | 'Julgamento' | 'Outras'
  local: string
  resultado: string
  observacoes: string
  anexos: DocumentoProcesso[]
  proposta?: string
  valorProposta?: string
}

interface JornadaHeroi {
  etapaAtual: number
  etapas: EtapaJornada[]
  progresso: number
}

interface EtapaJornada {
  id: number
  nome: string
  nomeExibicao: string
  descricao: string
  icone: string
  concluida: boolean
  ativa: boolean
  dataInicio?: string
  dataConclusao?: string
  observacoes?: string
}

interface Honorario {
  id: string
  clienteId: string
  processoId?: string
  tipo: 'Contratado' | 'Sucumbencial' | 'Exito' | 'Pro labore'
  valorTotal: number
  formaPagamento: 'Boleto' | 'Pix' | 'Cartao' | 'Transferencia' | 'Especie'
  parcelamento: Parcela[]
  status: 'Pendente' | 'Pago' | 'Atrasado' | 'Isento'
  dataContratacao: string
  observacoes: string
}

interface Parcela {
  numero: number
  valor: number
  vencimento: string
  status: 'Pendente' | 'Pago' | 'Atrasado'
  dataPagamento?: string
}

interface EmailCampaign {
  id: string
  nome: string
  assunto: string
  conteudo: string
  destinatarios: string[]
  status: 'rascunho' | 'enviada' | 'agendada'
  dataEnvio?: string
  dataCriacao: string
  estatisticas?: {
    enviados: number
    abertos: number
    cliques: number
  }
}

interface DiarioBordo {
  id: string
  data: string
  titulo: string
  descricao: string
  categoria: 'reuniao' | 'audiencia' | 'documento' | 'ligacao' | 'outro'
  clienteId?: string
  processoId?: string
  tags: string[]
  prioridade: 'baixa' | 'media' | 'alta'
}

interface AnalyticsData {
  acessosHoje: number
  acessosSemana: number
  acessosMes: number
  clientesAtivos: number
  processosNovos: number
  faturamentoMes: number
  topClientes: { nome: string; acessos: number }[]
  graficoAcessos: { data: string; acessos: number }[]
}

interface LogAction {
  id: string
  timestamp: string
  usuario: string
  acao: string
  entidade: 'cliente' | 'processo' | 'honorario' | 'audiencia' | 'documento' | 'sistema'
  entidadeId?: string
  detalhes: string
  ip?: string
}

interface Stats {
  totalClientes: number
  totalProcessos: number
  processosAtivos: number
  processosSuspensos: number
  processosFinalizados: number
  clientesSemProcesso: number
  faturamentoMensal: number
  inadimplencia: number
}

const AdminArea: React.FC = () => {
  // Estados de autenticação
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  // Estados de navegação
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Estados de dados
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [processos, setProcessos] = useState<Processo[]>([])
  const [honorarios, setHonorarios] = useState<Honorario[]>([])
  const [stats, setStats] = useState<Stats>({
    totalClientes: 0,
    totalProcessos: 0,
    processosAtivos: 0,
    processosSuspensos: 0,
    processosFinalizados: 0,
    clientesSemProcesso: 0,
    faturamentoMensal: 0,
    inadimplencia: 0
  })

  // Estados de formulários
  const [showClienteForm, setShowClienteForm] = useState(false)
  const [showProcessoForm, setShowProcessoForm] = useState(false)
  const [showAtualizacaoForm, setShowAtualizacaoForm] = useState(false)
  const [showAudienciaForm, setShowAudienciaForm] = useState(false)
  const [showHonorarioForm, setShowHonorarioForm] = useState(false)
  
  const [editingCliente, setEditingCliente] = useState<Partial<Cliente>>({})
  const [editingProcesso, setEditingProcesso] = useState<Partial<Processo>>({})
  const [editingAtualizacao, setEditingAtualizacao] = useState<Partial<AtualizacaoProcesso>>({})
  const [editingAudiencia, setEditingAudiencia] = useState<Partial<Audiencia>>({})
  const [editingHonorario, setEditingHonorario] = useState<Partial<Honorario>>({})
  
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProcessoId, setSelectedProcessoId] = useState('')
  const [showPixQR, setShowPixQR] = useState(false)
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null)
  const [selectedProcesso, setSelectedProcesso] = useState<Processo | null>(null)
  const [showClienteDetails, setShowClienteDetails] = useState(false)
  const [showProcessoDetails, setShowProcessoDetails] = useState(false)
  
  // Estados para atualização em lote
  const [showBatchUpdateForm, setShowBatchUpdateForm] = useState(false)
  const [batchUpdateData, setBatchUpdateData] = useState({
    input: '',
    tipo: 'observacao' as 'observacao' | 'status' | 'fase',
    descricao: '',
    novaFase: '',
    numeroProcessos: ''
  })
  
  // Estados para novas funcionalidades
  const [emailCampaigns, setEmailCampaigns] = useState<EmailCampaign[]>([
    {
      id: '1',
      nome: 'Campanha de Boas-vindas',
      assunto: 'Bem-vindo ao nosso escritório!',
      conteudo: 'Olá! Seja bem-vindo ao nosso escritório...',
      status: 'enviada',
      destinatarios: ['cliente@exemplo.com'],
      dataCriacao: new Date().toISOString(),
      dataEnvio: new Date().toISOString()
    },
    {
      id: '2',
      nome: 'Newsletter Mensal',
      assunto: 'Atualizações jurídicas - Março 2024',
      conteudo: 'Confira as principais mudanças na legislação...',
      status: 'rascunho',
      destinatarios: ['newsletter@exemplo.com'],
      dataCriacao: new Date().toISOString()
    }
  ])
  const [diarioBordo, setDiarioBordo] = useState<DiarioBordo[]>([
    {
      id: '1',
      titulo: 'Reunião com cliente',
      descricao: 'Discussão sobre estratégia processual e próximos passos',
      categoria: 'reuniao',
      prioridade: 'alta',
      data: new Date().toISOString(),
      tags: ['estrategia', 'cliente']
    },
    {
      id: '2',
      titulo: 'Audiência Processo 123456',
      descricao: 'Audiência de conciliação no Fórum Central',
      categoria: 'audiencia',
      prioridade: 'alta',
      data: new Date().toISOString(),
      tags: ['conciliacao', 'forum-central']
    },
    {
      id: '3',
      titulo: 'Protocolo de peticao inicial',
      descricao: 'Peticao inicial protocolada no sistema PJe',
      categoria: 'documento',
      prioridade: 'media',
      data: new Date().toISOString(),
      tags: ['peticao', 'pje']
    }
  ])
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    acessosHoje: 47,
    acessosSemana: 312,
    acessosMes: 1248,
    clientesAtivos: 89,
    processosNovos: 12,
    faturamentoMes: 45000,
    topClientes: [
      { nome: 'Cliente A', acessos: 23 },
      { nome: 'Cliente B', acessos: 18 },
      { nome: 'Cliente C', acessos: 15 },
      { nome: 'Cliente D', acessos: 12 },
      { nome: 'Cliente E', acessos: 9 }
    ],
    graficoAcessos: []
  })
  
  const [showEmailCampaignForm, setShowEmailCampaignForm] = useState(false)
  const [showDiarioBordoForm, setShowDiarioBordoForm] = useState(false)
  const [editingEmailCampaign, setEditingEmailCampaign] = useState<Partial<EmailCampaign>>({})
  const [editingDiarioBordo, setEditingDiarioBordo] = useState<Partial<DiarioBordo>>({})
  
  // Estados para filtros e busca
  const [clienteSearchTerm, setClienteSearchTerm] = useState('')
  const [showClienteDropdown, setShowClienteDropdown] = useState(false)
  const [selectedClienteForProcess, setSelectedClienteForProcess] = useState<Cliente | null>(null)
  const [statusFilter, setStatusFilter] = useState<'todos' | 'ativo' | 'inativo'>('todos')
  
  // Estados para exportação
  const [showExportModal, setShowExportModal] = useState(false)
  const [exportType, setExportType] = useState<'clientes' | 'processos' | 'honorarios' | 'audiencias'>('clientes')
  const [exportFilters, setExportFilters] = useState({
    status: '',
    dataInicio: '',
    dataFim: '',
    tribunal: '',
    faseProcessual: ''
  })
  
  // Estados para log de ações
  const [systemLogs, setSystemLogs] = useState<LogAction[]>([])
  const [showLogsModal, setShowLogsModal] = useState(false)

  // Listas de opções
  const tribunais = [
    'TRT 1ª Região (RJ)',
    'TRT 2ª Região (SP)',
    'TRT 3ª Região (MG)',
    'TRT 4ª Região (RS)',
    'TRT 5ª Região (BA)',
    'TRT 6ª Região (PE)',
    'TRT 7ª Região (CE)',
    'TRT 8ª Região (PA/AP)',
    'TRT 9ª Região (PR)',
    'TRT 10ª Região (DF/TO)',
    'TRT 11ª Região (AM/RR)',
    'TRT 12ª Região (SC)',
    'TRT 13ª Região (PB)',
    'TRT 14ª Região (RO/AC)',
    'TRT 15ª Região (SP)',
    'TRT 16ª Região (MA)',
    'TRT 17ª Região (ES)',
    'TRT 18ª Região (GO)',
    'TRT 19ª Região (AL)',
    'TRT 20ª Região (SE)',
    'TRT 21ª Região (RN)',
    'TRT 22ª Região (PI)',
    'TRT 23ª Região (MT)',
    'TRT 24ª Região (MS)'
  ]

  // Etapas completas para uso administrativo interno
  const etapasJornadaPadrao: EtapaJornada[] = [
    // 🔵 FASE 1: CONHECIMENTO – 1ª INSTÂNCIA
    { 
      id: 1, 
      nome: 'Distribuição', 
      nomeExibicao: 'Distribuição do Processo',
      descricao: 'Protocolo realizado, aguardando citação. Verificação de andamento no tribunal.',
      icone: '📝', 
      concluida: false, 
      ativa: true,
      observacoes: 'Gatilho: Comprovação de citação (AR, sistema ou oficial)'
    },
    { 
      id: 2, 
      nome: 'Citação', 
      nomeExibicao: 'Citação/Notificação',
      descricao: 'Réu citado / parte notificada. Agendar prazo para contestação (15 dias úteis).',
      icone: '📬', 
      concluida: false, 
      ativa: false,
      observacoes: 'Lançar prazo no sistema com alerta'
    },
    { 
      id: 3, 
      nome: 'Contestação', 
      nomeExibicao: 'Contestação',
      descricao: 'Análise de documentos, elaboração de defesa. Documentos: Procuração, defesa, comprobatórios.',
      icone: '🛡️', 
      concluida: false, 
      ativa: false,
      observacoes: 'Status: Em elaboração / protocolada'
    },
    { 
      id: 4, 
      nome: 'Impugnação', 
      nomeExibicao: 'Impugnação à Contestação',
      descricao: 'Contra-argumentar pontos da contestação (se autor).',
      icone: '📋', 
      concluida: false, 
      ativa: false,
      observacoes: 'Gatilho: Contestação protocolada'
    },
    { 
      id: 5, 
      nome: 'Audiência', 
      nomeExibicao: 'Audiência de Conciliação/Instrução',
      descricao: 'Preparar testemunhas, treinamento do preposto, geração de ata.',
      icone: '🤝', 
      concluida: false, 
      ativa: false,
      observacoes: 'Substatus: Com acordo | Sem acordo | Redesignada'
    },
    { 
      id: 6, 
      nome: 'Razões Finais', 
      nomeExibicao: 'Razões Finais',
      descricao: 'Razões finais orais ou escritas após encerramento da instrução.',
      icone: '📄', 
      concluida: false, 
      ativa: false,
      observacoes: 'Prazo: Determinado em audiência ou via despacho'
    },
    { 
      id: 7, 
      nome: 'Sentença', 
      nomeExibicao: 'Sentença',
      descricao: 'Analisar conteúdo, consultar viabilidade de recurso, comunicação ao cliente.',
      icone: '⚖️', 
      concluida: false, 
      ativa: false,
      observacoes: 'Substatus: Total procedência | Parcial | Improcedência'
    },
    // 🔴 FASE 2: RECURSAL – 2ª INSTÂNCIA
    { 
      id: 8, 
      nome: 'Análise Recursal', 
      nomeExibicao: 'Análise Recursal',
      descricao: 'Viabilidade do recurso (prazo x custo x estratégia). Comunicação com cliente.',
      icone: '🔍', 
      concluida: false, 
      ativa: false,
      observacoes: 'Autorização do cliente necessária'
    },
    { 
      id: 9, 
      nome: 'Recurso Ordinário', 
      nomeExibicao: 'Recurso Ordinário',
      descricao: 'Interposição de RO (8 dias úteis). Documentos: Guia de preparo, peças essenciais.',
      icone: '📤', 
      concluida: false, 
      ativa: false,
      observacoes: 'Substatus: Aguardando contrarrazões'
    },
    { 
      id: 10, 
      nome: 'Contrarrazões', 
      nomeExibicao: 'Contrarrazões ao RO',
      descricao: 'Elaboração de contrarrazões no prazo legal (se for recorrido).',
      icone: '📝', 
      concluida: false, 
      ativa: false,
      observacoes: 'Substatus: Pendente / Protocolada'
    },
    { 
      id: 11, 
      nome: 'Julgamento TRT', 
      nomeExibicao: 'Julgamento no TRT',
      descricao: 'Monitorar acórdão. Status: Distribuído / Pautado / Julgado.',
      icone: '🏛️', 
      concluida: false, 
      ativa: false,
      observacoes: 'Substatus: Acórdão favorável | Desfavorável | Parcial'
    },
    { 
      id: 12, 
      nome: 'Embargos Declaração', 
      nomeExibicao: 'Embargos de Declaração',
      descricao: 'Para acórdão omisso, contraditório ou obscuro (5 dias úteis).',
      icone: '📋', 
      concluida: false, 
      ativa: false,
      observacoes: 'Interpor para sanar omissão e interromper prazo'
    },
    { 
      id: 13, 
      nome: 'Recurso Revista', 
      nomeExibicao: 'Recurso de Revista (TST)',
      descricao: 'Divergência jurisprudencial, violação direta à CF/CLT. Preparo rigoroso.',
      icone: '🏛️', 
      concluida: false, 
      ativa: false,
      observacoes: 'Status: Viável / Interposto / Admitido / Negado'
    },
    // ⚫ FASE 3: EXECUÇÃO
    { 
      id: 14, 
      nome: 'Liquidação', 
      nomeExibicao: 'Liquidação',
      descricao: 'Cálculo de valores. Tipos: Por artigos | Por contador. Conferência e impugnação.',
      icone: '💰', 
      concluida: false, 
      ativa: false,
      observacoes: 'Status: Em cálculo / Homologada'
    },
    { 
      id: 15, 
      nome: 'Impugnação Liquidação', 
      nomeExibicao: 'Impugnação à Liquidação',
      descricao: 'Apontar erro de cálculo ou extrapolação de sentença (8 dias úteis).',
      icone: '📊', 
      concluida: false, 
      ativa: false,
      observacoes: 'Prazo: 8 dias úteis'
    },
    { 
      id: 16, 
      nome: 'Execução', 
      nomeExibicao: 'Execução',
      descricao: 'Pedido de penhora, bloqueio via SISBAJUD, RENAJUD.',
      icone: '🔨', 
      concluida: false, 
      ativa: false,
      observacoes: 'Status: Iniciada / Suspensa / Ativa'
    },
    { 
      id: 17, 
      nome: 'Embargos Execução', 
      nomeExibicao: 'Embargos à Execução',
      descricao: 'Defesa do devedor contra a execução.',
      icone: '🛡️', 
      concluida: false, 
      ativa: false,
      observacoes: 'Se devedor: prazo para defender-se'
    },
    { 
      id: 18, 
      nome: 'Acordo Execução', 
      nomeExibicao: 'Acordo em Execução',
      descricao: 'Elaborar minuta, homologar em juízo.',
      icone: '🤝', 
      concluida: false, 
      ativa: false,
      observacoes: 'Status: Em negociação / Formalizado'
    },
    { 
      id: 19, 
      nome: 'Leilão', 
      nomeExibicao: 'Leilão / Adjudicação',
      descricao: 'Avaliação, publicação de edital, leilão judicial. Oposição, remição.',
      icone: '🔨', 
      concluida: false, 
      ativa: false,
      observacoes: 'Etapas: Avaliação → Edital → Leilão'
    },
    // 🟣 FASE 4: ENCERRAMENTO
    { 
      id: 20, 
      nome: 'Trânsito Julgado', 
      nomeExibicao: 'Trânsito em Julgado',
      descricao: 'Certidão de trânsito em julgado expedida.',
      icone: '📜', 
      concluida: false, 
      ativa: false,
      observacoes: 'Decisão definitiva'
    },
    { 
      id: 21, 
      nome: 'Alvarás', 
      nomeExibicao: 'Alvarás Expedidos',
      descricao: 'Alvarás expedidos e pagos.',
      icone: '💳', 
      concluida: false, 
      ativa: false,
      observacoes: 'Liberação de valores'
    },
    { 
      id: 22, 
      nome: 'Baixa Definitiva', 
      nomeExibicao: 'Baixa Definitiva',
      descricao: 'Baixa definitiva do processo.',
      icone: '📋', 
      concluida: false, 
      ativa: false,
      observacoes: 'Processo encerrado'
    },
    { 
      id: 23, 
      nome: 'Arquivamento', 
      nomeExibicao: 'Arquivamento',
      descricao: 'Arquivamento definitivo do processo.',
      icone: '📁', 
      concluida: false, 
      ativa: false,
      observacoes: 'Processo arquivado'
    }
  ]

  // Etapas simplificadas para exibição ao cliente
  const etapasClienteSimplificadas: EtapaJornada[] = [
    { id: 1, nome: 'Protocolo', nomeExibicao: 'Protocolo do Processo', descricao: 'Processo protocolado na justiça e distribuído para análise.', icone: '📝', concluida: true, ativa: false },
    { id: 2, nome: 'Citação', nomeExibicao: 'Citação das Partes', descricao: 'Notificação oficial das partes envolvidas no processo.', icone: '📬', concluida: true, ativa: false },
    { id: 3, nome: 'Conciliação', nomeExibicao: 'Tentativa de Conciliação', descricao: 'Audiência para tentativa de acordo entre as partes.', icone: '🤝', concluida: true, ativa: false },
    { id: 4, nome: 'Instrução', nomeExibicao: 'Fase de Instrução', descricao: 'Coleta de provas, depoimentos e documentos necessários.', icone: '📋', concluida: true, ativa: false },
    { id: 5, nome: 'Sentença', nomeExibicao: 'Sentença do Juiz', descricao: 'Decisão judicial sobre o processo após análise de todas as evidências.', icone: '⚖️', concluida: false, ativa: true },
    { id: 6, nome: 'Finalizado', nomeExibicao: 'Processo Finalizado', descricao: 'Processo concluído com sucesso e arquivado.', icone: '✅', concluida: false, ativa: false }
  ]

  // Carregar dados do banco de dados via API apenas após login
  useEffect(() => {
    if (isLoggedIn) {
      loadDataFromAPI()
    }
  }, [isLoggedIn])

  const loadDataFromAPI = async () => {
    try {
      console.log('🔄 Carregando dados da API...')
      
      // Carregar clientes
      const clientesResponse = await apiCall('/api/admin/clientes', {
        headers: {
          'Authorization': 'Bearer gabriela2024'
        }
      })
      if (clientesResponse.ok) {
        const clientesData = await clientesResponse.json()
        console.log('✅ Clientes carregados:', clientesData.data?.length || 0)
        
        // Converter dados do banco para o formato do frontend
        const clientesConvertidos = (clientesData.data || []).map((cliente: any) => ({
          id: cliente.id.toString(),
          nome: cliente.nome,
          cpf: cliente.cpf,
          telefone: cliente.telefone || '',
          email: cliente.email || '',
          endereco: cliente.endereco || '',
          sexo: 'M' as const, // Valor padrão
          status: 'ativo' as const,
          observacoes: '',
          dataCadastro: cliente.data_cadastro || new Date().toISOString(),
          acessos: []
        }))
        
        setClientes(clientesConvertidos)
        console.log('👥 Clientes convertidos:', clientesConvertidos.length)
      } else {
        console.warn('⚠️ Erro ao carregar clientes da API')
      }

      // Carregar processos (através dos clientes)
      const processosData: Processo[] = []
      const clientesAtuais = clientes.length > 0 ? clientes : JSON.parse(localStorage.getItem('clientes') || '[]')
      
      for (const cliente of clientesAtuais) {
        try {
          const processosResponse = await apiCall(`/api/processos/${cliente.cpf}`)
          if (processosResponse.ok) {
            const clienteProcessos = await processosResponse.json()
            if (Array.isArray(clienteProcessos) && clienteProcessos.length > 0) {
              const processosConvertidos = clienteProcessos.map((p: any) => ({
                id: p.id?.toString() || Date.now().toString(),
                clienteId: cliente.id,
                numeroProcesso: p.numero || p.numero_processo || '',
                tipoAcao: p.tipo || p.tipo_acao || 'Trabalhista',
                tribunal: p.tribunal || 'TRT',
                vara: p.vara || 'Vara do Trabalho',
                dataDistribuicao: p.data_distribuicao || p.data_inicio || new Date().toLocaleDateString('pt-BR'),
                valorCausa: p.valor || p.valor_causa || 'R$ 0,00',
                status: p.status || 'Ativo',
                faseProcessual: p.fase_processual || 'Protocolo',
                parteContraria: p.reu || p.parte_contraria || '',
                advogadoContrario: p.advogado_contrario || '',
                observacoes: p.observacoes || '',
                proximaAudiencia: p.proxima_audiencia || '',
                documentos: [],
                atualizacoes: [],
                audiencias: [],
                jornada: {
                  etapaAtual: 1,
                  etapas: [...etapasClienteSimplificadas],
                  progresso: 0
                }
              }))
              processosData.push(...processosConvertidos)
            }
          }
        } catch (error) {
          console.warn(`Erro ao carregar processos do cliente ${cliente.cpf}:`, error)
        }
      }
      
      setProcessos(processosData)
      console.log('📄 Processos carregados:', processosData.length)

      // Honorários podem ser mantidos no localStorage por enquanto
      const honorariosData = localStorage.getItem('honorarios')
      if (honorariosData) setHonorarios(JSON.parse(honorariosData))
      
    } catch (error) {
      console.error('❌ Erro ao carregar dados da API:', error)
      // Fallback para localStorage em caso de erro
      const clientesData = localStorage.getItem('clientes')
      const processosData = localStorage.getItem('processos')
      const honorariosData = localStorage.getItem('honorarios')
      
      if (clientesData) setClientes(JSON.parse(clientesData))
      if (processosData) setProcessos(JSON.parse(processosData))
      if (honorariosData) setHonorarios(JSON.parse(honorariosData))
    }
  }

  // Calcular estatísticas
  useEffect(() => {
    calculateStats()
  }, [clientes, processos, honorarios])

  // Funções de persistência
  const saveClientes = async (newClientes: Cliente[]) => {
    try {
      // Atualizar no banco de dados via API
      for (const cliente of newClientes) {
        // Verificar se é um cliente novo (não existe na lista atual)
        const isNewCliente = !clientes.find(c => c.id === cliente.id)
        
        if (isNewCliente) {
          console.log('Salvando novo cliente no banco:', cliente.nome, cliente.cpf)
          
          // Enviar dados corretos para a API
          const response = await apiCall('/api/admin/clientes', {
            method: 'POST',
            headers: {
              'Authorization': 'Bearer gabriela2024'
            },
            body: JSON.stringify({
              cpf: cliente.cpf,
              nome: cliente.nome,
              email: cliente.email,
              telefone: cliente.telefone
            })
          })
          
          if (response.ok) {
            const result = await response.json()
            console.log('Cliente salvo com sucesso:', result)
          } else {
            console.error('Erro ao salvar cliente na API:', response.status)
          }
        }
      }
      setClientes(newClientes)
      // Manter backup no localStorage
      localStorage.setItem('clientes', JSON.stringify(newClientes))
    } catch (error) {
      console.error('Erro ao salvar clientes:', error)
      // Fallback para localStorage
      localStorage.setItem('clientes', JSON.stringify(newClientes))
      setClientes(newClientes)
    }
  }

  const saveProcessos = async (newProcessos: Processo[]) => {
    try {
      console.log('saveProcessos chamado com:', newProcessos.length, 'processos')
      console.log('Processos atuais:', processos.length)
      
      // Atualizar no banco de dados via API
      for (const processo of newProcessos) {
        console.log('Processando processo:', processo.id, processo.numeroProcesso)
        const isNewProcess = processo.id && !processos.find(p => p.id === processo.id)
        console.log('É novo processo?', isNewProcess)
        
        if (isNewProcess) {
          // Novo processo
          console.log('Criando novo processo via API:', processo.numeroProcesso)
          const response = await apiCall('/api/admin/processos', {
            method: 'POST',
            headers: {
              'Authorization': 'Bearer gabriela2024'
            },
            body: JSON.stringify({
              cliente_id: processo.clienteId,
              numero_processo: processo.numeroProcesso,
              tipo_acao: processo.tipoAcao,
              tribunal: processo.tribunal,
              vara: processo.vara,
              data_distribuicao: processo.dataDistribuicao,
              valor_causa: processo.valorCausa,
              status: processo.status,
              fase_processual: processo.faseProcessual,
              parte_contraria: processo.parteContraria,
              advogado_contrario: processo.advogadoContrario,
              observacoes: processo.observacoes,
              proxima_audiencia: processo.proximaAudiencia
            })
          })
          console.log('Resposta da API para novo processo:', response.status)
          if (!response.ok) {
            const errorText = await response.text()
            console.error('Erro na API:', errorText)
            throw new Error(`Erro na API: ${response.status} - ${errorText}`)
          }
          const result = await response.json()
          console.log('Processo criado com sucesso:', result)
        } else if (processo.id && processos.find(p => p.id === processo.id)) {
          // Processo existente - atualizar
          await apiCall('/api/admin/atualizar-processo', {
            method: 'PUT',
            headers: {
              'Authorization': 'Bearer gabriela2024'
            },
            body: JSON.stringify({
              id: processo.id,
              cliente_id: processo.clienteId,
              numero_processo: processo.numeroProcesso,
              tipo_acao: processo.tipoAcao,
              tribunal: processo.tribunal,
              vara: processo.vara,
              data_distribuicao: processo.dataDistribuicao,
              valor_causa: processo.valorCausa,
              status: processo.status,
              fase_processual: processo.faseProcessual,
              parte_contraria: processo.parteContraria,
              advogado_contrario: processo.advogadoContrario,
              observacoes: processo.observacoes,
              proxima_audiencia: processo.proximaAudiencia
            })
          })
        }
      }
      setProcessos(newProcessos)
      // Manter backup no localStorage
      localStorage.setItem('processos', JSON.stringify(newProcessos))
    } catch (error) {
      console.error('Erro ao salvar processos:', error)
      // Fallback para localStorage
      localStorage.setItem('processos', JSON.stringify(newProcessos))
      setProcessos(newProcessos)
    }
  }

  const saveHonorarios = (newHonorarios: Honorario[]) => {
    localStorage.setItem('honorarios', JSON.stringify(newHonorarios))
    setHonorarios(newHonorarios)
  }

  const calculateStats = () => {
    const totalClientes = clientes.length
    const totalProcessos = processos.length
    const processosAtivos = processos.filter(p => p.status === 'Ativo').length
    const processosSuspensos = processos.filter(p => p.status === 'Suspenso').length
    const processosFinalizados = processos.filter(p => p.status === 'Finalizado').length
    
    const clientesComProcesso = new Set(processos.map(p => p.clienteId))
    const clientesSemProcesso = totalClientes - clientesComProcesso.size
    
    const faturamentoMensal = honorarios
      .filter(h => h.status === 'Pago')
      .reduce((total, h) => total + h.valorTotal, 0)
    
    const inadimplencia = honorarios
      .filter(h => h.status === 'Atrasado')
      .reduce((total, h) => total + h.valorTotal, 0)
    
    setStats({
      totalClientes,
      totalProcessos,
      processosAtivos,
      processosSuspensos,
      processosFinalizados,
      clientesSemProcesso,
      faturamentoMensal,
      inadimplencia
    })
  }

  // Funções de autenticação
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (username === 'admin' && password === 'gabriela2024') {
      setIsLoggedIn(true)
      setUsername('')
      setPassword('')
    } else {
      alert('Usuário ou senha incorretos!')
    }
  }

  // Funções de formatação
  const formatCPF = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 11) {
      return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
    }
    return value
  }

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 11) {
      if (numbers.length === 11) {
        return numbers.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
      } else if (numbers.length === 10) {
        return numbers.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
      }
    }
    return value
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)
  }

  const formatCurrencyInput = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    const amount = parseFloat(numbers) / 100
    if (isNaN(amount)) return 'R$ 0,00'
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(amount)
  }

  const formatProcessNumber = (value: string) => {
    const numbers = value.replace(/\D/g, '')
    if (numbers.length <= 20) {
      return numbers.replace(/(\d{7})(\d{2})(\d{4})(\d{1})(\d{2})(\d{4})/, '$1-$2.$3.$4.$5.$6')
    }
    return value
  }

  // Funções de inicialização de formulários
  const initNewCliente = () => {
    setEditingCliente({
      nome: '',
      cpf: '',
      telefone: '',
      email: '',
      endereco: '',
      sexo: undefined,
      status: 'ativo',
      observacoes: '',
      acessos: []
    })
    setShowClienteForm(true)
  }

  const initNewProcesso = () => {
    setEditingProcesso({
      numeroProcesso: '',
      tipoAcao: '',
      tribunal: '',
      vara: '',
      dataDistribuicao: '',
      valorCausa: '',
      status: 'Ativo',
      faseProcessual: 'Protocolo',
      parteContraria: '',
      advogadoContrario: '',
      observacoes: '',
      proximaAudiencia: '',
      documentos: [],
      atualizacoes: [],
      audiencias: [],
      jornada: {
        etapaAtual: 1,
        etapas: [...etapasClienteSimplificadas],
        progresso: 0
      }
    })
    setSelectedFiles([])
    setShowProcessoForm(true)
  }

  const initNewAtualizacao = () => {
    setEditingAtualizacao({
      tipo: 'observacao',
      descricao: '',
      usuario: 'Admin'
    })
    setShowAtualizacaoForm(true)
  }

  const initNewAudiencia = () => {
    setEditingAudiencia({
      data: '',
      hora: '',
      tipo: 'Conciliacao',
      local: '',
      resultado: '',
      observacoes: '',
      anexos: []
    })
    setShowAudienciaForm(true)
  }

  const initNewHonorario = () => {
    setEditingHonorario({
      tipo: 'Contratado',
      valorTotal: 0,
      formaPagamento: 'Boleto',
      parcelamento: [],
      status: 'Pendente',
      observacoes: ''
    })
    setShowHonorarioForm(true)
  }

  // Fechar dropdown de cliente ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showClienteDropdown && !(event.target as Element).closest('.relative')) {
        setShowClienteDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showClienteDropdown])

  // Funções de salvamento
  const handleSaveCliente = async () => {
    if (!editingCliente.nome || !editingCliente.cpf || !editingCliente.sexo) {
      alert('Nome, CPF e Sexo são obrigatórios!')
      return
    }

    // Validação de CPF duplicado - verificar no backend
    try {
      if (!editingCliente.id) {
        // Para novo cliente, verificar se CPF já existe no banco
        const checkResponse = await apiCall(`/api/admin/clientes/check-cpf/${editingCliente.cpf}`, {
          headers: {
            'Authorization': 'Bearer gabriela2024'
          }
        })
        
        if (checkResponse.ok) {
          const checkResult = await checkResponse.json()
          if (checkResult.exists) {
            alert(`Já existe um cliente cadastrado com o CPF ${editingCliente.cpf}. Cliente: ${checkResult.nome}`)
            return
          }
        }
      } else {
        // Para edição, verificar se o CPF não pertence a outro cliente
        const cpfExistente = clientes.find(c => c.cpf === editingCliente.cpf && c.id !== editingCliente.id)
        if (cpfExistente) {
          alert(`Já existe outro cliente cadastrado com o CPF ${editingCliente.cpf}. Cliente: ${cpfExistente.nome}`)
          return
        }
      }
    } catch (error) {
      console.error('Erro ao verificar CPF duplicado:', error)
      // Fallback para validação local
      const cpfExistente = clientes.find(c => c.cpf === editingCliente.cpf && (!editingCliente.id || c.id !== editingCliente.id))
      if (cpfExistente) {
        alert(`Já existe um cliente cadastrado com o CPF ${editingCliente.cpf}. Cliente: ${cpfExistente.nome}`)
        return
      }
    }

    const now = new Date().toISOString()
    
    if (editingCliente.id) {
      const updatedClientes = clientes.map(c => 
        c.id === editingCliente.id 
          ? { ...editingCliente as Cliente }
          : c
      )
      saveClientes(updatedClientes)
      logAction('Atualizar Cliente', 'cliente', editingCliente.id, `Cliente ${editingCliente.nome} atualizado`)
    } else {
      const newCliente: Cliente = {
        ...editingCliente as Cliente,
        id: Date.now().toString(),
        dataCadastro: now,
        acessos: []
      }
      saveClientes([...clientes, newCliente])
      logAction('Criar Cliente', 'cliente', newCliente.id, `Novo cliente ${newCliente.nome} cadastrado`)
    }
    
    setShowClienteForm(false)
    setEditingCliente({})
  }

  const handleSaveProcesso = () => {
    if (!editingProcesso.clienteId || !editingProcesso.numeroProcesso) {
      alert('Cliente e Número do Processo são obrigatórios!')
      return
    }

    const now = new Date().toISOString()
    
    const documentos: DocumentoProcesso[] = selectedFiles.map(file => ({
      id: Date.now().toString() + Math.random(),
      nome: file.name,
      tipo: file.type,
      tamanho: file.size,
      dataUpload: now,
      url: URL.createObjectURL(file)
    }))

    if (editingProcesso.id) {
      const updatedProcessos = processos.map(p => {
        if (p.id === editingProcesso.id) {
          // Atualizar jornada baseada na fase processual
          let jornada = p.jornada || { etapaAtual: 1, etapas: [...etapasClienteSimplificadas], progresso: 16.7 }
          
          // Encontrar a etapa correspondente à fase processual
          const faseProcessual = (editingProcesso as Processo).faseProcessual
          const etapaIndex = jornada.etapas.findIndex(e => e.nome === faseProcessual)
          
          if (etapaIndex !== -1) {
            // Marcar todas as etapas anteriores como concluídas
            jornada.etapas.forEach((etapa, index) => {
              if (index < etapaIndex) {
                etapa.concluida = true
                etapa.ativa = false
                if (!etapa.dataConclusao) {
                  etapa.dataConclusao = now.split('T')[0].split('-').reverse().join('/')
                }
              } else if (index === etapaIndex) {
                etapa.concluida = false
                etapa.ativa = true
                if (!etapa.dataInicio) {
                  etapa.dataInicio = now.split('T')[0].split('-').reverse().join('/')
                }
              } else {
                etapa.concluida = false
                etapa.ativa = false
              }
            })
            
            jornada.etapaAtual = etapaIndex + 1
            jornada.progresso = ((etapaIndex + 1) / jornada.etapas.length) * 100
          }
          
          return { 
            ...editingProcesso as Processo,
            documentos: [...(editingProcesso.documentos || []), ...documentos],
            jornada,
            atualizacoes: [
              ...(editingProcesso.atualizacoes || []),
              {
                id: Date.now().toString(),
                data: now,
                tipo: 'fase' as const,
                descricao: `Fase processual atualizada para: ${faseProcessual}`,
                usuario: 'Admin'
              }
            ]
          }
        }
        return p
      })
      saveProcessos(updatedProcessos)
      logAction('Atualizar Processo', 'processo', editingProcesso.id, `Processo ${editingProcesso.numeroProcesso} do cliente ${getClienteNome(editingProcesso.clienteId!)} atualizado`)
    } else {
      const newProcesso: Processo = {
        ...editingProcesso as Processo,
        id: Date.now().toString(),
        documentos,
        atualizacoes: [{
          id: Date.now().toString(),
          data: now,
          tipo: 'status',
          descricao: 'Processo criado',
          usuario: 'Admin'
        }],
        audiencias: [],
        jornada: {
          etapaAtual: 1,
          etapas: [...etapasClienteSimplificadas],
          progresso: 16.7
        }
      }
      saveProcessos([...processos, newProcesso])
      logAction('Criar Processo', 'processo', newProcesso.id, `Novo processo ${newProcesso.numeroProcesso} cadastrado para ${getClienteNome(editingProcesso.clienteId!)}`)
    }
    
    setShowProcessoForm(false)
    setEditingProcesso({})
    setSelectedFiles([])
    setSelectedClienteForProcess(null)
    setClienteSearchTerm('')
  }

  // Função para atualização em lote
  const handleBatchUpdate = () => {
    if (!batchUpdateData.input.trim() || !batchUpdateData.descricao.trim()) {
      alert('Campo de entrada e descrição são obrigatórios!')
      return
    }

    if (batchUpdateData.tipo === 'fase' && !batchUpdateData.novaFase) {
      alert('Nova fase é obrigatória para mudança de fase!')
      return
    }

    // Processar entrada (CPF, nome ou número de processo)
    const entradas = batchUpdateData.input.split('\n').map(linha => linha.trim()).filter(linha => linha)
    let processosEncontrados: Processo[] = []

    entradas.forEach(entrada => {
      // Buscar por CPF
      const clientePorCpf = clientes.find(c => c.cpf.replace(/\D/g, '') === entrada.replace(/\D/g, ''))
      if (clientePorCpf) {
        const processosCliente = processos.filter(p => p.clienteId === clientePorCpf.id)
        processosEncontrados.push(...processosCliente)
        return
      }

      // Buscar por nome do cliente
      const clientePorNome = clientes.find(c => c.nome.toLowerCase().includes(entrada.toLowerCase()))
      if (clientePorNome) {
        const processosCliente = processos.filter(p => p.clienteId === clientePorNome.id)
        processosEncontrados.push(...processosCliente)
        return
      }

      // Buscar por número do processo
      const processoPorNumero = processos.find(p => p.numeroProcesso.includes(entrada))
      if (processoPorNumero) {
        processosEncontrados.push(processoPorNumero)
      }
    })

    // Remover duplicatas
    processosEncontrados = processosEncontrados.filter((processo, index, self) => 
      index === self.findIndex(p => p.id === processo.id)
    )

    if (processosEncontrados.length === 0) {
      alert('Nenhum processo encontrado com os dados informados!')
      return
    }

    const confirmacao = confirm(`Foram encontrados ${processosEncontrados.length} processo(s). Deseja continuar com a atualização em lote?`)
    if (!confirmacao) return

    const now = new Date().toISOString()
    const novaAtualizacao: AtualizacaoProcesso = {
      id: Date.now().toString(),
      tipo: batchUpdateData.tipo,
      descricao: batchUpdateData.descricao,
      data: now,
      usuario: 'Admin',
      novaFase: batchUpdateData.tipo === 'fase' ? batchUpdateData.novaFase : undefined
    }

    // Aplicar atualização a todos os processos encontrados
    const updatedProcessos = processos.map(p => {
      const processoEncontrado = processosEncontrados.find(pe => pe.id === p.id)
      if (processoEncontrado) {
        const updatedProcesso = { ...p }
        updatedProcesso.atualizacoes = updatedProcesso.atualizacoes || []
        updatedProcesso.atualizacoes.push({ ...novaAtualizacao, id: `${Date.now()}-${p.id}` })

        // Atualizar status ou fase se necessário
        if (batchUpdateData.tipo === 'status' && batchUpdateData.descricao.includes('status:')) {
          const novoStatus = batchUpdateData.descricao.split('status:')[1]?.trim()
          if (novoStatus) {
            updatedProcesso.status = novoStatus as any
          }
        }

        if (batchUpdateData.tipo === 'fase' && batchUpdateData.novaFase) {
          updatedProcesso.faseProcessual = batchUpdateData.novaFase as 'Protocolo' | 'Conciliacao' | 'Instrucao' | 'Sentenca' | 'Recurso' | 'Finalizado'
          
          // Atualizar jornada se existir
          if (updatedProcesso.jornada) {
            const etapaIndex = updatedProcesso.jornada.etapas.findIndex(e => 
              e.nome.toLowerCase() === batchUpdateData.novaFase.toLowerCase()
            )
            
            if (etapaIndex !== -1) {
              updatedProcesso.jornada.etapas.forEach((etapa, index) => {
                if (index < etapaIndex) {
                  etapa.concluida = true
                  etapa.ativa = false
                  if (!etapa.dataConclusao) {
                    etapa.dataConclusao = now.split('T')[0].split('-').reverse().join('/')
                  }
                } else if (index === etapaIndex) {
                  etapa.concluida = false
                  etapa.ativa = true
                  if (!etapa.dataInicio) {
                    etapa.dataInicio = now.split('T')[0].split('-').reverse().join('/')
                  }
                } else {
                  etapa.concluida = false
                  etapa.ativa = false
                }
              })
              
              updatedProcesso.jornada.etapaAtual = etapaIndex + 1
              updatedProcesso.jornada.progresso = ((etapaIndex + 1) / updatedProcesso.jornada.etapas.length) * 100
            }
          }
        }

        return updatedProcesso
      }
      return p
    })

    saveProcessos(updatedProcessos)
    
    // Salvar atualizações no localStorage para sincronização com área do cliente
    const todasAtualizacoes = JSON.parse(localStorage.getItem('atualizacoes') || '[]')
    processosEncontrados.forEach(processo => {
      todasAtualizacoes.push({
        ...novaAtualizacao,
        id: `${Date.now()}-${processo.id}`,
        numeroProcesso: processo.numeroProcesso,
        clienteId: processo.clienteId
      })
    })
    localStorage.setItem('atualizacoes', JSON.stringify(todasAtualizacoes))

    logAction('Atualização em Lote', 'processo', 'batch', `${processosEncontrados.length} processos atualizados: ${batchUpdateData.descricao}`)
    
    alert(`Atualização aplicada com sucesso em ${processosEncontrados.length} processo(s)!`)
    setShowBatchUpdateForm(false)
    setBatchUpdateData({ input: '', tipo: 'observacao', descricao: '', novaFase: '', numeroProcessos: '' })
  }

  const handleSaveAtualizacao = () => {
    if (!selectedProcessoId || !editingAtualizacao.descricao) {
      alert('Processo e descrição são obrigatórios!')
      return
    }

    if (editingAtualizacao.tipo === 'fase' && !editingAtualizacao.novaFase) {
      alert('Nova fase é obrigatória para mudança de fase!')
      return
    }

    const now = new Date().toISOString()
    const novaAtualizacao: AtualizacaoProcesso = {
      ...editingAtualizacao as AtualizacaoProcesso,
      id: Date.now().toString(),
      data: now,
      usuario: 'Admin'
    }

    const updatedProcessos = processos.map(p => {
      if (p.id === selectedProcessoId) {
        const atualizacoes = [...(p.atualizacoes || []), novaAtualizacao]
        
        // Atualizar fase processual se necessário
        let updatedProcesso = { ...p, atualizacoes }
        if (editingAtualizacao.tipo === 'fase' && editingAtualizacao.novaFase) {
          updatedProcesso.faseProcessual = editingAtualizacao.novaFase as 'Protocolo' | 'Conciliacao' | 'Instrucao' | 'Sentenca' | 'Recurso' | 'Finalizado'
          
          // Atualizar jornada
          const novaEtapaIndex = updatedProcesso.jornada.etapas.findIndex(e => e.nome === editingAtualizacao.novaFase)
          if (novaEtapaIndex !== -1) {
            // Marcar etapas anteriores como concluídas
            updatedProcesso.jornada.etapas = updatedProcesso.jornada.etapas.map((etapa, index) => ({
              ...etapa,
              concluida: index <= novaEtapaIndex,
              ativa: index === novaEtapaIndex,
              dataConclusao: index < novaEtapaIndex ? now : undefined
            }))
            
            updatedProcesso.jornada.etapaAtual = novaEtapaIndex + 1
            updatedProcesso.jornada.progresso = ((novaEtapaIndex + 1) / updatedProcesso.jornada.etapas.length) * 100
          }
        }
        
        return updatedProcesso
      }
      return p
    })
    
    saveProcessos(updatedProcessos)
    logAction('Atualizar Processo', 'processo', selectedProcessoId, `Atualização adicionada: ${editingAtualizacao.descricao}`)
    setShowAtualizacaoForm(false)
    setEditingAtualizacao({})
    setSelectedProcessoId('')
  }

  const handleNotificarCliente = () => {
    if (!selectedProcessoId || !editingAtualizacao.descricao) {
      alert('Processo e descrição são obrigatórios para notificar o cliente!')
      return
    }

    const processo = processos.find(p => p.id === selectedProcessoId)
    const cliente = clientes.find(c => c.id === processo?.clienteId)
    
    if (!processo || !cliente) {
      alert('Processo ou cliente não encontrado!')
      return
    }

    const tratamento = cliente.sexo === 'M' ? 'Sr.' : 'Sra.'
    const evento = editingAtualizacao.tipo === 'fase' ? `mudança de fase para ${editingAtualizacao.novaFase}` : editingAtualizacao.tipo
    
    const mensagem = `${tratamento} ${cliente.nome}, informamos que houve uma atualização no seu processo ${processo.numeroProcesso}, onde ocorreu o evento: ${evento}. Descrição: ${editingAtualizacao.descricao}`
    
    const whatsappUrl = `https://wa.me/55${cliente.telefone.replace(/\D/g, '')}?text=${encodeURIComponent(mensagem)}`
    window.open(whatsappUrl, '_blank')
    
    // Log da ação
    logAction('Notificar Cliente', 'cliente', cliente.id, `Notificação enviada via WhatsApp para ${cliente.nome}`)
  }

  const handleSaveAudiencia = () => {
    if (!selectedProcessoId || !editingAudiencia.data) {
      alert('Processo e data são obrigatórios!')
      return
    }

    const novaAudiencia: Audiencia = {
      ...editingAudiencia as Audiencia,
      id: Date.now().toString(),
      anexos: []
    }

    const updatedProcessos = processos.map(p => {
      if (p.id === selectedProcessoId) {
        return {
          ...p,
          audiencias: [...(p.audiencias || []), novaAudiencia],
          atualizacoes: [
            ...(p.atualizacoes || []),
            {
              id: Date.now().toString(),
              data: new Date().toISOString(),
              tipo: 'audiencia' as const,
              descricao: `Audiência de ${editingAudiencia.tipo} agendada para ${editingAudiencia.data}`,
              usuario: 'Admin'
            }
          ]
        }
      }
      return p
    })
    
    saveProcessos(updatedProcessos)
    setShowAudienciaForm(false)
    setEditingAudiencia({})
    setSelectedProcessoId('')
  }

  const handleSaveHonorario = () => {
    if (!editingHonorario.clienteId || !editingHonorario.valorTotal) {
      alert('Cliente e valor são obrigatórios!')
      return
    }

    const now = new Date().toISOString()
    const newHonorario: Honorario = {
      ...editingHonorario as Honorario,
      id: Date.now().toString(),
      dataContratacao: now
    }
    
    saveHonorarios([...honorarios, newHonorario])
    setShowHonorarioForm(false)
    setEditingHonorario({})
  }

  // Funções para visualizar detalhes
  const handleViewCliente = (cliente: Cliente) => {
    setSelectedCliente(cliente)
    setShowClienteDetails(true)
  }

  const handleViewProcesso = (processo: Processo) => {
    setSelectedProcesso(processo)
    setShowProcessoDetails(true)
  }

  // Funções de edição e exclusão
  const handleEditCliente = (cliente: Cliente) => {
    setEditingCliente(cliente)
    setShowClienteForm(true)
  }

  const handleEditProcesso = (processo: Processo) => {
    setEditingProcesso(processo)
    setShowProcessoForm(true)
  }

  const handleDeleteCliente = (id: string) => {
    const cliente = clientes.find(c => c.id === id)
    if (confirm('Tem certeza que deseja excluir este cliente?')) {
      const updatedClientes = clientes.filter(c => c.id !== id)
      saveClientes(updatedClientes)
      
      const updatedProcessos = processos.filter(p => p.clienteId !== id)
      saveProcessos(updatedProcessos)
      
      logAction('Excluir Cliente', 'cliente', id, `Cliente ${cliente?.nome} excluído`)
    }
  }

  const handleDeleteProcesso = (id: string) => {
    const processo = processos.find(p => p.id === id)
    if (confirm('Tem certeza que deseja excluir este processo?')) {
      const updatedProcessos = processos.filter(p => p.id !== id)
      saveProcessos(updatedProcessos)
      
      logAction('Excluir Processo', 'processo', id, `Processo ${processo?.numeroProcesso} excluído`)
    }
  }

  const getClienteNome = (clienteId: string) => {
    const cliente = clientes.find(c => c.id === clienteId)
    return cliente ? cliente.nome : 'Cliente não encontrado'
  }

  // Função de exportação de dados
  const handleExportData = () => {
    let dataToExport: any[] = []
    let headers: string[] = []
    let filename = ''

    switch (exportType) {
      case 'clientes':
        headers = ['Nome', 'CPF', 'Email', 'Telefone', 'Data Cadastro']
        dataToExport = clientes.map(cliente => ([
          cliente.nome,
          cliente.cpf,
          cliente.email,
          cliente.telefone,
          new Date(cliente.dataCadastro).toLocaleDateString('pt-BR')
        ]))
        filename = 'clientes.csv'
        break
      
      case 'processos':
        headers = ['Cliente', 'Número', 'Tipo Ação', 'Tribunal', 'Status', 'Fase', 'Data Distribuição']
        dataToExport = processos
          .filter(processo => {
            if (exportFilters.status && processo.status !== exportFilters.status) return false
            if (exportFilters.tribunal && processo.tribunal !== exportFilters.tribunal) return false
            if (exportFilters.faseProcessual && processo.faseProcessual !== exportFilters.faseProcessual) return false
            if (exportFilters.dataInicio && processo.dataDistribuicao < exportFilters.dataInicio) return false
            if (exportFilters.dataFim && processo.dataDistribuicao > exportFilters.dataFim) return false
            return true
          })
          .map(processo => ([
            getClienteNome(processo.clienteId),
            processo.numeroProcesso,
            processo.tipoAcao,
            processo.tribunal,
            processo.status,
            processo.faseProcessual,
            new Date(processo.dataDistribuicao).toLocaleDateString('pt-BR')
          ]))
        filename = 'processos.csv'
        break
      
      case 'honorarios':
        headers = ['Cliente', 'Tipo', 'Valor Total', 'Status', 'Forma Pagamento']
        dataToExport = honorarios.map(honorario => ([
          getClienteNome(honorario.clienteId || ''),
          honorario.tipo,
          `R$ ${honorario.valorTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`,
          honorario.status,
          honorario.formaPagamento
        ]))
        filename = 'honorarios.csv'
        break
      
      case 'audiencias':
        headers = ['Cliente', 'Processo', 'Data', 'Tipo', 'Local', 'Resultado']
        dataToExport = processos.flatMap(processo => 
          (processo.audiencias || []).map(audiencia => ([
            getClienteNome(processo.clienteId),
            processo.numeroProcesso,
            new Date(audiencia.data).toLocaleDateString('pt-BR'),
            audiencia.tipo,
            audiencia.local,
            audiencia.resultado
          ]))
        )
        filename = 'audiencias.csv'
        break
    }

    // Criar CSV
    const csvContent = [headers, ...dataToExport]
      .map(row => row.map((field: any) => `"${field}"`).join(','))
      .join('\n')

    // Download do arquivo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', filename)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    
    setShowExportModal(false)
  }

  // Função para registrar log de ações
  const logAction = (acao: string, entidade: LogAction['entidade'], entidadeId?: string, detalhes?: string) => {
    const newLog: LogAction = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      usuario: 'Admin', // Em um sistema real, seria o usuário logado
      acao,
      entidade,
      entidadeId,
      detalhes: detalhes || '',
      ip: '127.0.0.1' // Em um sistema real, seria o IP real
    }
    
    setSystemLogs(prev => [newLog, ...prev])
    
    // Salvar no localStorage
    const savedLogs = JSON.parse(localStorage.getItem('systemLogs') || '[]')
    const updatedLogs = [newLog, ...savedLogs].slice(0, 1000) // Manter apenas os últimos 1000 logs
    localStorage.setItem('systemLogs', JSON.stringify(updatedLogs))
  }

  // Carregar logs do localStorage apenas após login
  useEffect(() => {
    if (isLoggedIn) {
      const savedLogs = JSON.parse(localStorage.getItem('systemLogs') || '[]')
      setSystemLogs(savedLogs)
    }
  }, [isLoggedIn])

  // Filtros
  const filteredClientes = clientes.filter(cliente =>
    cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.cpf.includes(searchTerm) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredProcessos = processos.filter(processo => {
    const cliente = clientes.find(c => c.id === processo.clienteId)
    const matchesSearch = (processo.numeroProcesso || '').includes(searchTerm) ||
           (processo.tipoAcao || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
           (cliente && cliente.nome.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesStatus = statusFilter === 'todos' ? true :
                         statusFilter === 'ativo' ? processo.status === 'Ativo' :
                         processo.status !== 'Ativo'
    
    return matchesSearch && matchesStatus
  })

  // Componente de Jornada do Herói
  const JornadaHeroiComponent = ({ jornada }: { jornada: JornadaHeroi }) => {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-neutral-800 flex items-center">
            <span className="mr-2">⚖️</span>
            Jornada do Processo - Tabuleiro
          </h3>
          <div className="text-sm text-neutral-600">
            Progresso: {Math.round(jornada.progresso)}%
          </div>
        </div>
        
        {/* Barra de Progresso */}
        <div className="w-full bg-gray-200 rounded-full h-3 mb-6">
          <div 
            className="bg-gradient-to-r from-primary-500 to-rose-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${jornada.progresso}%` }}
          ></div>
        </div>

        {/* Tabuleiro de Etapas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {jornada.etapas.map((etapa: EtapaJornada) => (
            <div 
              key={etapa.id}
              className={`relative p-4 rounded-lg border-2 transition-all duration-300 ${
                etapa.concluida 
                  ? 'bg-green-50 border-green-200 shadow-sm' 
                  : etapa.ativa 
                  ? 'bg-blue-50 border-blue-300 shadow-md ring-2 ring-blue-200' 
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              {/* Ícone e Status */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{etapa.icone}</span>
                <div className="flex items-center">
                  {etapa.concluida && (
                    <span className="text-green-500 text-sm">✅</span>
                  )}

           {/* Email Campaigns Tab */}
           {activeTab === 'email-campaigns' && (
             <div className="space-y-6">
               <div className="flex items-center justify-between">
                 <h2 className="text-2xl font-bold text-neutral-800">Campanhas de E-mail</h2>
                 <button
                   onClick={() => setShowEmailCampaignForm(true)}
                   className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                 >
                   + Nova Campanha
                 </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <div className="bg-white rounded-xl shadow-lg p-6">
                   <div className="flex items-center">
                     <div className="p-3 bg-blue-100 rounded-lg">
                       <span className="text-2xl">📧</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-blue-600">Total Enviadas</p>
                       <p className="text-2xl font-bold text-blue-900">{emailCampaigns.filter(c => c.status === 'enviada').length}</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6">
                   <div className="flex items-center">
                     <div className="p-3 bg-yellow-100 rounded-lg">
                       <span className="text-2xl">📝</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-yellow-600">Rascunhos</p>
                       <p className="text-2xl font-bold text-yellow-900">{emailCampaigns.filter(c => c.status === 'rascunho').length}</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6">
                   <div className="flex items-center">
                     <div className="p-3 bg-green-100 rounded-lg">
                       <span className="text-2xl">⏰</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-green-600">Agendadas</p>
                       <p className="text-2xl font-bold text-green-900">{emailCampaigns.filter(c => c.status === 'agendada').length}</p>
                     </div>
                   </div>
                 </div>
               </div>
               
               <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                 <div className="p-6 border-b border-neutral-200">
                   <h3 className="text-lg font-semibold text-neutral-800">Lista de Campanhas</h3>
                 </div>
                 <div className="overflow-x-auto">
                   <table className="min-w-full divide-y divide-neutral-200">
                     <thead className="bg-neutral-50">
                       <tr>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Nome</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Assunto</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Data</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Ações</th>
                       </tr>
                     </thead>
                     <tbody className="bg-white divide-y divide-neutral-200">
                       {emailCampaigns.map((campaign) => (
                         <tr key={campaign.id} className="hover:bg-neutral-50">
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">{campaign.nome}</td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">{campaign.assunto}</td>
                           <td className="px-6 py-4 whitespace-nowrap">
                             <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                               campaign.status === 'enviada' ? 'bg-green-100 text-green-800' :
                               campaign.status === 'agendada' ? 'bg-yellow-100 text-yellow-800' :
                               'bg-gray-100 text-gray-800'
                             }`}>
                               {campaign.status}
                             </span>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                             {new Date(campaign.dataCriacao).toLocaleDateString('pt-BR')}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                             <button className="text-blue-600 hover:text-blue-900 mr-3">Editar</button>
                             <button className="text-red-600 hover:text-red-900">Excluir</button>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
                 
                 {emailCampaigns.length === 0 && (
                   <div className="text-center py-8">
                     <p className="text-neutral-600">Nenhuma campanha criada ainda.</p>
                   </div>
                 )}
               </div>
             </div>
           )}
           
           {activeTab === 'social-media' && (
             <div className="space-y-6">
               <div className="flex items-center justify-between">
                 <h2 className="text-2xl font-bold text-neutral-800">Configuração de Redes Sociais</h2>
               </div>
               
               <SocialMediaConfig />
             </div>
           )}

           {/* Content Management Tab */}
           {activeTab === 'content-management' && (
             <div className="space-y-6">
               <ContentManagement />
             </div>
           )}

           {/* Diário de Bordo Tab */}
           {activeTab === 'diario-bordo' && (
             <div className="space-y-6">
               <div className="flex items-center justify-between">
                 <h2 className="text-2xl font-bold text-neutral-800">Diário de Bordo</h2>
                 <button
                   onClick={() => setShowDiarioBordoForm(true)}
                   className="px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                 >
                   + Nova Entrada
                 </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                 {['reuniao', 'audiencia', 'documento', 'ligacao'].map((categoria) => (
                   <div key={categoria} className="bg-white rounded-xl shadow-lg p-6">
                     <div className="flex items-center">
                       <div className="p-3 bg-purple-100 rounded-lg">
                         <span className="text-2xl">
                           {categoria === 'reuniao' ? '🤝' : categoria === 'audiencia' ? '🏛️' : categoria === 'documento' ? '📄' : '📞'}
                         </span>
                       </div>
                       <div className="ml-4">
                         <p className="text-sm font-medium text-purple-600 capitalize">{categoria}</p>
                         <p className="text-2xl font-bold text-purple-900">
                           {diarioBordo.filter(d => d.categoria === categoria).length}
                         </p>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
               
               <div className="bg-white rounded-xl shadow-lg p-6">
                 <h3 className="text-lg font-semibold text-neutral-800 mb-4">Entradas Recentes</h3>
                 <div className="space-y-4">
                   {diarioBordo.slice(-10).reverse().map((entrada) => (
                     <div key={entrada.id} className="border border-neutral-200 rounded-lg p-4">
                       <div className="flex items-start justify-between">
                         <div className="flex-1">
                           <div className="flex items-center mb-2">
                             <span className={`px-2 py-1 rounded text-xs font-medium mr-2 ${
                               entrada.categoria === 'reuniao' ? 'bg-blue-100 text-blue-800' :
                               entrada.categoria === 'audiencia' ? 'bg-purple-100 text-purple-800' :
                               entrada.categoria === 'documento' ? 'bg-green-100 text-green-800' :
                               entrada.categoria === 'ligacao' ? 'bg-yellow-100 text-yellow-800' :
                               'bg-gray-100 text-gray-800'
                             }`}>
                               {entrada.categoria}
                             </span>
                             <span className={`px-2 py-1 rounded text-xs font-medium ${
                               entrada.prioridade === 'alta' ? 'bg-red-100 text-red-800' :
                               entrada.prioridade === 'media' ? 'bg-yellow-100 text-yellow-800' :
                               'bg-green-100 text-green-800'
                             }`}>
                               {entrada.prioridade}
                             </span>
                           </div>
                           <h4 className="font-medium text-neutral-800 mb-1">{entrada.titulo}</h4>
                           <p className="text-sm text-neutral-600 mb-2">{entrada.descricao}</p>
                           {entrada.tags.length > 0 && (
                             <div className="flex flex-wrap gap-1">
                               {entrada.tags.map((tag, index) => (
                                 <span key={index} className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded">
                                   #{tag}
                                 </span>
                               ))}
                             </div>
                           )}
                         </div>
                         <div className="text-right">
                           <p className="text-sm text-neutral-500">
                             {new Date(entrada.data).toLocaleDateString('pt-BR')}
                           </p>
                         </div>
                       </div>
                     </div>
                   ))}
                 </div>
                 
                 {diarioBordo.length === 0 && (
                   <div className="text-center py-8">
                     <p className="text-neutral-600">Nenhuma entrada no diário ainda.</p>
                   </div>
                 )}
               </div>
             </div>
           )}

           {/* Analytics Tab */}
           {activeTab === 'analytics' && (
             <div className="space-y-6">
               <div className="flex items-center justify-between">
                 <h2 className="text-2xl font-bold text-neutral-800">Analytics e Relatórios</h2>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                   <div className="flex items-center">
                     <div className="p-3 bg-blue-100 rounded-lg">
                       <span className="text-2xl">👥</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-blue-600">Acessos Hoje</p>
                       <p className="text-2xl font-bold text-blue-900">{analyticsData.acessosHoje}</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                   <div className="flex items-center">
                     <div className="p-3 bg-green-100 rounded-lg">
                       <span className="text-2xl">📊</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-green-600">Acessos Semana</p>
                       <p className="text-2xl font-bold text-green-900">{analyticsData.acessosSemana}</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
                   <div className="flex items-center">
                     <div className="p-3 bg-purple-100 rounded-lg">
                       <span className="text-2xl">📈</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-purple-600">Acessos Mês</p>
                       <p className="text-2xl font-bold text-purple-900">{analyticsData.acessosMes}</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
                   <div className="flex items-center">
                     <div className="p-3 bg-orange-100 rounded-lg">
                       <span className="text-2xl">⚡</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-orange-600">Clientes Ativos</p>
                       <p className="text-2xl font-bold text-orange-900">{analyticsData.clientesAtivos}</p>
                     </div>
                   </div>
                 </div>
               </div>
               
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <div className="bg-white rounded-xl shadow-lg p-6">
                   <h3 className="text-lg font-semibold text-neutral-800 mb-4">Top Clientes por Acesso</h3>
                   <div className="space-y-3">
                     {analyticsData.topClientes.map((cliente, index) => (
                       <div key={index} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                         <div className="flex items-center">
                           <span className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                             {index + 1}
                           </span>
                           <span className="font-medium text-neutral-800">{cliente.nome}</span>
                         </div>
                         <span className="text-sm text-neutral-600">{cliente.acessos} acessos</span>
                       </div>
                     ))}
                   </div>
                   
                   {analyticsData.topClientes.length === 0 && (
                     <div className="text-center py-8">
                       <p className="text-neutral-600">Nenhum dado de acesso disponível.</p>
                     </div>
                   )}
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6">
                   <h3 className="text-lg font-semibold text-neutral-800 mb-4">Resumo do Sistema</h3>
                   <div className="space-y-4">
                     <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                       <span className="text-blue-800 font-medium">Total de Clientes</span>
                       <span className="text-blue-900 font-bold">{stats.totalClientes}</span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                       <span className="text-green-800 font-medium">Processos Ativos</span>
                       <span className="text-green-900 font-bold">{stats.processosAtivos}</span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                       <span className="text-purple-800 font-medium">Processos Novos (Mês)</span>
                       <span className="text-purple-900 font-bold">{analyticsData.processosNovos}</span>
                     </div>
                     <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                       <span className="text-yellow-800 font-medium">Faturamento Mensal</span>
                       <span className="text-yellow-900 font-bold">{formatCurrency(analyticsData.faturamentoMes)}</span>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
           )}
                  {etapa.ativa && (
                    <span className="text-blue-500 text-sm animate-pulse">🔄</span>
                  )}
                </div>
              </div>
              
              {/* Número da Etapa */}
              <div className="absolute top-2 left-2 w-6 h-6 bg-neutral-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {etapa.id}
              </div>
              
              {/* Nome da Etapa */}
              <h6 className={`font-semibold text-sm mb-2 ${
                etapa.concluida ? 'text-green-800' : etapa.ativa ? 'text-blue-800' : 'text-gray-600'
              }`}>
                {etapa.nomeExibicao || etapa.nome}
              </h6>
              
              {/* Descrição */}
              <p className={`text-xs leading-relaxed ${
                etapa.concluida ? 'text-green-700' : etapa.ativa ? 'text-blue-700' : 'text-gray-500'
              }`}>
                {etapa.descricao}
              </p>
              
              {/* Datas */}
              {(etapa.dataInicio || etapa.dataConclusao) && (
                <div className="mt-3 pt-2 border-t border-gray-200">
                  {etapa.dataInicio && (
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Início:</span> {etapa.dataInicio}
                    </div>
                  )}
                  {etapa.dataConclusao && (
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Conclusão:</span> {etapa.dataConclusao}
                    </div>
                  )}
                </div>
              )}
              
              {/* Observações */}
              {etapa.observacoes && (
                <div className="mt-2 pt-2 border-t border-gray-200">
                  <div className="text-xs text-gray-600">
                    <span className="font-medium">Obs:</span> {etapa.observacoes}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  // Tela de login
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50 to-rose-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-rose-400 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white text-2xl">⚖️</span>
              </div>
              <h2 className="text-3xl font-bold text-neutral-800">Painel Administrativo</h2>
              <p className="text-neutral-600 mt-2">Faça login para acessar o sistema</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-neutral-700 mb-2">
                  Usuário
                </label>
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-2">
                  Senha
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                  required
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary-500 to-rose-500 text-white py-3 rounded-lg font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Entrar
              </button>
            </form>
            
            <div className="mt-8 text-center">
              <Link
                to="/"
                className="text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
              >
                ← Voltar ao site
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Interface principal
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-primary-50 to-rose-50">
      {/* Header */}
      <div className="bg-white shadow-lg border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100 transition-all duration-200"
              >
                <span className="text-xl">☰</span>
              </button>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-rose-400 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm">⚖️</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-neutral-800">Sistema de Gestão Jurídica</h1>
                  <p className="text-sm text-neutral-600">Painel Administrativo</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link
                to="/area-cliente"
                className="px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Área do Cliente
              </Link>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Sair
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300 min-h-screen`}>
          <div className="p-4">
            {/* Navigation Menu */}
            <nav className="space-y-2">
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'dashboard'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">📊</span>
                {sidebarOpen && <span className="ml-3 font-medium">Dashboard</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('clientes')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'clientes'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">👥</span>
                {sidebarOpen && <span className="ml-3 font-medium">Clientes</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('processos')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'processos'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">📋</span>
                {sidebarOpen && <span className="ml-3 font-medium">Processos</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('atualizacoes')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'atualizacoes'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">🔄</span>
                {sidebarOpen && <span className="ml-3 font-medium">Atualizações</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('audiencias')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'audiencias'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">🏛️</span>
                {sidebarOpen && <span className="ml-3 font-medium">Audiências</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('financeiro')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'financeiro'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">💰</span>
                {sidebarOpen && <span className="ml-3 font-medium">Financeiro</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('email-campaigns')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'email-campaigns'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">📧</span>
                {sidebarOpen && <span className="ml-3 font-medium">Campanhas Email</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('diario-bordo')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'diario-bordo'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">📖</span>
                {sidebarOpen && <span className="ml-3 font-medium">Diário de Bordo</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('analytics')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'analytics'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">📊</span>
                {sidebarOpen && <span className="ml-3 font-medium">Analytics</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('social-media')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'social-media'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">📱</span>
                {sidebarOpen && <span className="ml-3 font-medium">Redes Sociais</span>}
              </button>
              
              <button
                onClick={() => setActiveTab('content-management')}
                className={`w-full flex items-center px-3 py-2 rounded-lg text-left transition-all duration-200 ${
                  activeTab === 'content-management'
                    ? 'bg-gradient-to-r from-primary-500 to-rose-500 text-white'
                    : 'text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100'
                }`}
              >
                <span className="text-lg">📝</span>
                {sidebarOpen && <span className="ml-3 font-medium">Gerenciar Conteúdos</span>}
              </button>
            </nav>
            
            {/* Ações Rápidas */}
            {sidebarOpen && (
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                  Ações Rápidas
                </h3>
                <div className="space-y-2">
                  <button
                    onClick={initNewCliente}
                    className="w-full flex items-center px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all duration-200"
                  >
                    <span className="text-lg">👤</span>
                    <span className="ml-3 text-sm font-medium">Cadastrar Novo Cliente</span>
                  </button>
                  
                  <button
                    onClick={initNewProcesso}
                    className="w-full flex items-center px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-200"
                  >
                    <span className="text-lg">📄</span>
                    <span className="ml-3 text-sm font-medium">Cadastrar Novo Processo</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-neutral-800">Dashboard</h2>
                <div className="text-sm text-neutral-600">
                  Última atualização: {new Date().toLocaleString('pt-BR')}
                </div>
              </div>
              
              {/* Statistics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500 cursor-pointer hover:shadow-xl transition-shadow" onClick={() => setActiveTab('clientes')}>
                  <div className="flex items-center">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <span className="text-2xl">👥</span>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-blue-600">Total Clientes</p>
                      <p className="text-2xl font-bold text-blue-900">{stats.totalClientes}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500 cursor-pointer hover:shadow-xl transition-shadow" onClick={() => setActiveTab('processos')}>
                  <div className="flex items-center">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <span className="text-2xl">📋</span>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-green-600">Total Processos</p>
                      <p className="text-2xl font-bold text-green-900">{stats.totalProcessos}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500 cursor-pointer hover:shadow-xl transition-shadow" onClick={() => setActiveTab('processos')}>
                  <div className="flex items-center">
                    <div className="p-3 bg-yellow-100 rounded-lg">
                      <span className="text-2xl">⚡</span>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-yellow-600">Processos Ativos</p>
                      <p className="text-2xl font-bold text-yellow-900">{stats.processosAtivos}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500 cursor-pointer hover:shadow-xl transition-shadow" onClick={() => setActiveTab('financeiro')}>
                  <div className="flex items-center">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <span className="text-2xl">💰</span>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-purple-600">Faturamento Mensal</p>
                      <p className="text-2xl font-bold text-purple-900">{formatCurrency(stats.faturamentoMensal)}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Análise por Fases */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-neutral-800 mb-4">Processos por Fase</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {etapasJornadaPadrao.map(etapa => {
                    const count = processos.filter(p => p.faseProcessual === etapa.nome).length
                    return (
                      <div key={etapa.id} className="text-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer" onClick={() => {
                        setActiveTab('processos')
                        setSearchTerm(etapa.nome)
                      }}>
                        <div className="text-2xl mb-2">{etapa.icone}</div>
                        <div className="text-lg font-bold text-neutral-800">{count}</div>
                        <div className="text-sm text-neutral-600">{etapa.nome}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
              
              {/* Clientes sem Processo */}
              {stats.clientesSemProcesso > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
                  <div className="flex items-center">
                    <div className="p-3 bg-yellow-100 rounded-lg">
                      <span className="text-2xl">⚠️</span>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-semibold text-yellow-800">Atenção</h3>
                      <p className="text-yellow-700">
                        {stats.clientesSemProcesso} cliente(s) cadastrado(s) sem processo ativo
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Clientes Tab */}
          {activeTab === 'clientes' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-neutral-800">Gestão de Clientes</h2>
                <button
                  onClick={initNewCliente}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  + Novo Cliente
                </button>
              </div>
              
              {/* Busca */}
              <div className="bg-white rounded-xl shadow-lg p-4">
                <input
                  type="text"
                  placeholder="Buscar por nome, CPF ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              {/* Lista de Clientes */}
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-neutral-200">
                    <thead className="bg-neutral-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Cliente</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">CPF</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Contato</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Acessos</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-neutral-200">
                      {filteredClientes.map((cliente) => (
                        <tr key={cliente.id} className="hover:bg-neutral-50 cursor-pointer" onClick={() => handleViewCliente(cliente)}>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-neutral-900">{cliente.nome}</div>
                              <div className="text-sm text-neutral-500">{cliente.email}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                            {cliente.cpf}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                            {cliente.telefone}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              cliente.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {cliente.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                            {cliente.acessos?.length || 0}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2" onClick={(e) => e.stopPropagation()}>
                            <button
                              onClick={() => handleEditCliente(cliente)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => handleDeleteCliente(cliente.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Excluir
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                {filteredClientes.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-neutral-600">Nenhum cliente encontrado.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Processos Tab */}
          {activeTab === 'processos' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-neutral-800">Gestão de Processos</h2>
                <button
                  onClick={initNewProcesso}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  + Novo Processo
                </button>
              </div>
              
              {/* Busca e Filtros */}
              <div className="bg-white rounded-xl shadow-lg p-4 space-y-4">
                <input
                  type="text"
                  placeholder="Buscar por número do processo, tipo de ação ou cliente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                
                {/* Filtros de Status */}
                <div className="flex flex-wrap gap-2">
                  <span className="text-sm font-medium text-neutral-700 self-center">Filtrar por status:</span>
                  <button
                    onClick={() => setStatusFilter('todos')}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      statusFilter === 'todos'
                        ? 'bg-blue-500 text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    Todos ({processos.length})
                  </button>
                  <button
                    onClick={() => setStatusFilter('ativo')}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      statusFilter === 'ativo'
                        ? 'bg-green-500 text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    Ativos ({processos.filter(p => p.status === 'Ativo').length})
                  </button>
                  <button
                    onClick={() => setStatusFilter('inativo')}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      statusFilter === 'inativo'
                        ? 'bg-red-500 text-white'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    Inativos ({processos.filter(p => p.status !== 'Ativo').length})
                  </button>
                </div>
              </div>
              
              {/* Lista de Processos */}
              <div className="space-y-4">
                {filteredProcessos.map((processo) => (
                  <div key={processo.id} className="bg-white rounded-xl shadow-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="cursor-pointer" onClick={() => handleViewProcesso(processo)}>
                        <h3 className="text-lg font-semibold text-neutral-800">{processo.numeroProcesso}</h3>
                        <p className="text-neutral-600">{getClienteNome(processo.clienteId)} - {processo.tipoAcao}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          processo.status === 'Ativo' ? 'bg-green-100 text-green-800' :
                          processo.status === 'Suspenso' ? 'bg-yellow-100 text-yellow-800' :
                          processo.status === 'Finalizado' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {processo.status}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEditProcesso(processo)
                          }}
                          className="text-blue-600 hover:text-blue-900 font-medium"
                        >
                          Editar
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeleteProcesso(processo.id)
                          }}
                          className="text-red-600 hover:text-red-900 font-medium"
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                    
                    {/* Detalhes do Processo - Layout Compacto */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm mb-4">
                      <div className="bg-gray-50 p-2 rounded">
                        <span className="font-medium text-neutral-700 block">Tribunal:</span>
                        <span className="text-neutral-600 text-xs">{processo.tribunal}</span>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <span className="font-medium text-neutral-700 block">Vara:</span>
                        <span className="text-neutral-600 text-xs">{processo.vara}</span>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <span className="font-medium text-neutral-700 block">Valor:</span>
                        <span className="text-neutral-600 text-xs">{processo.valorCausa}</span>
                      </div>
                      <div className="bg-gray-50 p-2 rounded">
                        <span className="font-medium text-neutral-700 block">Fase:</span>
                        <span className="text-neutral-600 text-xs font-medium">{processo.faseProcessual}</span>
                      </div>
                    </div>
                    
                    {/* Jornada Simplificada */}
                    {processo.jornada && (
                      <div className="bg-gray-50 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-neutral-700">Progresso do Processo</span>
                          <span className="text-xs text-neutral-600">{Math.round(processo.jornada.progresso)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${processo.jornada.progresso}%` }}
                          ></div>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {processo.jornada.etapas.slice(0, 6).map((etapa: EtapaJornada) => (
                            <div 
                              key={etapa.id}
                              className={`px-2 py-1 rounded text-xs ${
                                etapa.concluida 
                                  ? 'bg-green-100 text-green-800' 
                                  : etapa.ativa 
                                  ? 'bg-blue-100 text-blue-800' 
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {etapa.icone} {etapa.nome}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
                
                {filteredProcessos.length === 0 && (
                  <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                    <p className="text-neutral-600">Nenhum processo encontrado.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Atualizações Tab */}
          {activeTab === 'atualizacoes' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-neutral-800">Atualizações de Processos</h2>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowBatchUpdateForm(true)}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    📋 Atualização em Lote
                  </button>
                  <button
                    onClick={initNewAtualizacao}
                    className="px-4 py-2 bg-purple-500 text-white rounded-lg font-medium hover:bg-purple-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    + Nova Atualização
                  </button>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-neutral-800 mb-4">Histórico de Atualizações</h3>
                
                <div className="space-y-4">
                  {processos.flatMap(processo => 
                    (processo.atualizacoes || []).map(atualizacao => ({
                      ...atualizacao,
                      processo: processo.numeroProcesso,
                      cliente: getClienteNome(processo.clienteId)
                    }))
                  )
                  .sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime())
                  .slice(0, 20)
                  .map((atualizacao, index) => (
                    <div key={index} className="border-l-4 border-primary-500 pl-4 py-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-neutral-800">{atualizacao.descricao}</p>
                          <p className="text-sm text-neutral-600">
                            {atualizacao.processo} - {atualizacao.cliente}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-neutral-500">
                            {new Date(atualizacao.data).toLocaleString('pt-BR')}
                          </p>
                          <p className="text-xs text-neutral-400">{atualizacao.usuario}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {processos.every(p => !p.atualizacoes || p.atualizacoes.length === 0) && (
                  <div className="text-center py-8">
                    <p className="text-neutral-600">Nenhuma atualização encontrada.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Audiências Tab */}
          {activeTab === 'audiencias' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-neutral-800">Gestão de Audiências</h2>
                <button
                  onClick={initNewAudiencia}
                  className="px-4 py-2 bg-indigo-500 text-white rounded-lg font-medium hover:bg-indigo-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  + Nova Audiência
                </button>
              </div>
              
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-neutral-800 mb-4">Próximas Audiências</h3>
                
                <div className="space-y-4">
                  {processos.flatMap(processo => 
                    (processo.audiencias || []).map(audiencia => ({
                      ...audiencia,
                      processo: processo.numeroProcesso,
                      cliente: getClienteNome(processo.clienteId)
                    }))
                  )
                  .sort((a, b) => new Date(a.data).getTime() - new Date(b.data).getTime())
                  .map((audiencia, index) => (
                    <div key={index} className="border border-neutral-200 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-neutral-800">
                            {audiencia.tipo} - {audiencia.processo}
                          </h4>
                          <p className="text-sm text-neutral-600">{audiencia.cliente}</p>
                          <p className="text-sm text-neutral-500">
                            📅 {new Date(audiencia.data).toLocaleDateString('pt-BR')} às {audiencia.hora}
                          </p>
                          <p className="text-sm text-neutral-500">📍 {audiencia.local}</p>
                        </div>
                        <div className="text-right">
                          {audiencia.resultado && (
                             <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                               {audiencia.resultado}
                             </span>
                           )}
                         </div>
                       </div>
                       {audiencia.observacoes && (
                         <div className="mt-2">
                           <p className="text-sm text-neutral-600">{audiencia.observacoes}</p>
                         </div>
                       )}
                     </div>
                   ))}
                 </div>
                 
                 {processos.every(p => !p.audiencias || p.audiencias.length === 0) && (
                   <div className="text-center py-8">
                     <p className="text-neutral-600">Nenhuma audiência encontrada.</p>
                   </div>
                 )}
               </div>
             </div>
           )}

           {/* Financeiro Tab */}
           {activeTab === 'financeiro' && (
             <div className="space-y-6">
               <div className="flex items-center justify-between">
                 <h2 className="text-2xl font-bold text-neutral-800">Módulo Financeiro</h2>
                 <button
                   onClick={initNewHonorario}
                   className="px-4 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                 >
                   + Novo Honorário
                 </button>
               </div>
               
               {/* Cards Financeiros */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-emerald-500">
                   <div className="flex items-center">
                     <div className="p-3 bg-emerald-100 rounded-lg">
                       <span className="text-2xl">💰</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-emerald-600">Faturamento Total</p>
                       <p className="text-2xl font-bold text-emerald-900">{formatCurrency(stats.faturamentoMensal)}</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
                   <div className="flex items-center">
                     <div className="p-3 bg-red-100 rounded-lg">
                       <span className="text-2xl">⚠️</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-red-600">Inadimplência</p>
                       <p className="text-2xl font-bold text-red-900">{formatCurrency(stats.inadimplencia)}</p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                   <div className="flex items-center">
                     <div className="p-3 bg-blue-100 rounded-lg">
                       <span className="text-2xl">📊</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-blue-600">Honorários Pendentes</p>
                       <p className="text-2xl font-bold text-blue-900">
                         {honorarios.filter(h => h.status === 'Pendente').length}
                       </p>
                     </div>
                   </div>
                 </div>
                 
                 <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
                   <div className="flex items-center">
                     <div className="p-3 bg-purple-100 rounded-lg">
                       <span className="text-2xl">✅</span>
                     </div>
                     <div className="ml-4">
                       <p className="text-sm font-medium text-purple-600">Honorários Pagos</p>
                       <p className="text-2xl font-bold text-purple-900">
                         {honorarios.filter(h => h.status === 'Pago').length}
                       </p>
                     </div>
                   </div>
                 </div>
               </div>
               
               {/* Lista de Honorários */}
               <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                 <div className="p-6 border-b border-neutral-200">
                   <h3 className="text-lg font-semibold text-neutral-800">Gestão de Honorários</h3>
                 </div>
                 <div className="overflow-x-auto">
                   <table className="min-w-full divide-y divide-neutral-200">
                     <thead className="bg-neutral-50">
                       <tr>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Cliente</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Tipo</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Valor</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Data</th>
                         <th className="px-6 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider">Ações</th>
                       </tr>
                     </thead>
                     <tbody className="bg-white divide-y divide-neutral-200">
                       {honorarios.map((honorario) => (
                         <tr key={honorario.id} className="hover:bg-neutral-50">
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                             {getClienteNome(honorario.clienteId)}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                             {honorario.tipo}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                             {formatCurrency(honorario.valorTotal)}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap">
                             <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                               honorario.status === 'Pago' ? 'bg-green-100 text-green-800' :
                               honorario.status === 'Pendente' ? 'bg-yellow-100 text-yellow-800' :
                               honorario.status === 'Atrasado' ? 'bg-red-100 text-red-800' :
                               'bg-gray-100 text-gray-800'
                             }`}>
                               {honorario.status}
                             </span>
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-neutral-900">
                             {new Date(honorario.dataContratacao).toLocaleDateString('pt-BR')}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                             <button className="text-blue-600 hover:text-blue-900 mr-3">
                               Editar
                             </button>
                             <button className="text-red-600 hover:text-red-900">
                               Excluir
                             </button>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
                 
                 {honorarios.length === 0 && (
                   <div className="text-center py-8">
                     <p className="text-neutral-600">Nenhum honorário cadastrado.</p>
                   </div>
                 )}
               </div>
             </div>
           )}
         </div>
       </div>

       {/* Modal de Cliente */}
       {showClienteForm && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
           <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
             <div className="p-6">
               <div className="flex items-center justify-between mb-6">
                 <h3 className="text-2xl font-bold text-neutral-800">
                   {editingCliente.id ? 'Editar Cliente' : 'Novo Cliente'}
                 </h3>
                 <button
                   onClick={() => {
                     setShowClienteForm(false)
                     setEditingCliente({})
                   }}
                   className="text-neutral-500 hover:text-neutral-700 text-2xl"
                 >
                   ×
                 </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Nome Completo *
                   </label>
                   <input
                     type="text"
                     value={editingCliente.nome || ''}
                     onChange={(e) => setEditingCliente({...editingCliente, nome: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     maxLength={100}
                     required
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     CPF *
                   </label>
                   <input
                     type="text"
                     value={editingCliente.cpf || ''}
                     onChange={(e) => setEditingCliente({...editingCliente, cpf: formatCPF(e.target.value)})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     maxLength={14}
                     required
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Telefone
                   </label>
                   <input
                     type="text"
                     value={editingCliente.telefone || ''}
                     onChange={(e) => setEditingCliente({...editingCliente, telefone: formatPhone(e.target.value)})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     maxLength={15}
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Sexo *
                   </label>
                   <select
                     value={editingCliente.sexo || ''}
                     onChange={(e) => setEditingCliente({...editingCliente, sexo: e.target.value as 'M' | 'F'})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     required
                   >
                     <option value="">Selecione o sexo</option>
                     <option value="M">Masculino</option>
                     <option value="F">Feminino</option>
                   </select>
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Email
                   </label>
                   <input
                     type="email"
                     value={editingCliente.email || ''}
                     onChange={(e) => setEditingCliente({...editingCliente, email: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     maxLength={100}
                   />
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Endereço
                   </label>
                   <input
                     type="text"
                     value={editingCliente.endereco || ''}
                     onChange={(e) => setEditingCliente({...editingCliente, endereco: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     maxLength={200}
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Status
                   </label>
                   <select
                     value={editingCliente.status || 'ativo'}
                     onChange={(e) => setEditingCliente({...editingCliente, status: e.target.value as 'ativo' | 'inativo'})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="ativo">Ativo</option>
                     <option value="inativo">Inativo</option>
                   </select>
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Observações
                   </label>
                   <textarea
                     value={editingCliente.observacoes || ''}
                     onChange={(e) => setEditingCliente({...editingCliente, observacoes: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     rows={3}
                     maxLength={500}
                   />
                 </div>
               </div>
               
               <div className="flex justify-end space-x-4 mt-6">
                 <button
                   onClick={() => {
                     setShowClienteForm(false)
                     setEditingCliente({})
                   }}
                   className="px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
                 >
                   Cancelar
                 </button>
                 <button
                   onClick={handleSaveCliente}
                   className="px-6 py-3 bg-gradient-to-r from-primary-500 to-rose-500 text-white rounded-lg font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg"
                 >
                   {editingCliente.id ? 'Atualizar' : 'Salvar'}
                 </button>
               </div>
             </div>
           </div>
         </div>
       )}

       {/* Modal de Processo */}
       {showProcessoForm && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
           <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
             <div className="p-6">
               <div className="flex items-center justify-between mb-6">
                 <h3 className="text-2xl font-bold text-neutral-800">
                   {editingProcesso.id ? 'Editar Processo' : 'Novo Processo'}
                 </h3>
                 <button
                   onClick={() => {
                     setShowProcessoForm(false)
                     setEditingProcesso({})
                     setSelectedFiles([])
                   }}
                   className="text-neutral-500 hover:text-neutral-700 text-2xl"
                 >
                   ×
                 </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="relative">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Cliente *
                   </label>
                   <div className="relative">
                     <input
                       type="text"
                       value={selectedClienteForProcess ? `${selectedClienteForProcess.nome} - ${selectedClienteForProcess.cpf}` : clienteSearchTerm}
                       onChange={(e) => {
                         setClienteSearchTerm(e.target.value)
                         setShowClienteDropdown(true)
                         setSelectedClienteForProcess(null)
                         setEditingProcesso({...editingProcesso, clienteId: ''})
                       }}
                       onFocus={() => setShowClienteDropdown(true)}
                       className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                       placeholder="Buscar por nome ou CPF..."
                       required
                     />
                     <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                       <span className="text-neutral-400">🔍</span>
                     </div>
                   </div>
                   
                   {showClienteDropdown && (
                     <div className="absolute z-50 w-full mt-1 bg-white border border-neutral-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                       {clientes
                         .filter(cliente => 
                           cliente.nome.toLowerCase().includes(clienteSearchTerm.toLowerCase()) ||
                           cliente.cpf.includes(clienteSearchTerm) ||
                           cliente.email.toLowerCase().includes(clienteSearchTerm.toLowerCase())
                         )
                         .map(cliente => (
                           <div
                             key={cliente.id}
                             onClick={() => {
                               setSelectedClienteForProcess(cliente)
                               setEditingProcesso({...editingProcesso, clienteId: cliente.id})
                               setShowClienteDropdown(false)
                               setClienteSearchTerm('')
                             }}
                             className="px-4 py-3 hover:bg-neutral-50 cursor-pointer border-b border-neutral-100 last:border-b-0"
                           >
                             <div className="font-medium text-neutral-800">{cliente.nome}</div>
                             <div className="text-sm text-neutral-600">{cliente.cpf} • {cliente.email}</div>
                           </div>
                         ))
                       }
                       {clientes.filter(cliente => 
                         cliente.nome.toLowerCase().includes(clienteSearchTerm.toLowerCase()) ||
                         cliente.cpf.includes(clienteSearchTerm) ||
                         cliente.email.toLowerCase().includes(clienteSearchTerm.toLowerCase())
                       ).length === 0 && (
                         <div className="px-4 py-3 text-neutral-500 text-center">
                           Nenhum cliente encontrado
                         </div>
                       )}
                     </div>
                   )}
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Número do Processo *
                   </label>
                   <input
                     type="text"
                     value={editingProcesso.numeroProcesso || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, numeroProcesso: formatProcessNumber(e.target.value)})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="0000000-00.0000.0.00.0000"
                     maxLength={25}
                     required
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Tipo de Ação
                   </label>
                   <input
                     type="text"
                     value={editingProcesso.tipoAcao || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, tipoAcao: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="Ex: Rescisão de Contrato, Horas Extras"
                     maxLength={100}
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Tribunal
                   </label>
                   <select
                     value={editingProcesso.tribunal || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, tribunal: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="">Selecione um tribunal</option>
                     {tribunais.map(tribunal => (
                       <option key={tribunal} value={tribunal}>
                         {tribunal}
                       </option>
                     ))}
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Vara
                   </label>
                   <input
                     type="text"
                     value={editingProcesso.vara || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, vara: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="Ex: 1ª Vara do Trabalho de São Paulo"
                     maxLength={100}
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Data de Distribuição
                   </label>
                   <input
                     type="date"
                     value={editingProcesso.dataDistribuicao || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, dataDistribuicao: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Valor da Causa
                   </label>
                   <input
                     type="text"
                     value={editingProcesso.valorCausa || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, valorCausa: formatCurrencyInput(e.target.value)})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="R$ 0,00"
                     maxLength={20}
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Status
                   </label>
                   <select
                     value={editingProcesso.status || 'Ativo'}
                     onChange={(e) => setEditingProcesso({...editingProcesso, status: e.target.value as any})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="Ativo">Ativo</option>
                     <option value="Suspenso">Suspenso</option>
                     <option value="Arquivado">Arquivado</option>
                     <option value="Finalizado">Finalizado</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Fase Processual
                   </label>
                   <select
                     value={editingProcesso.faseProcessual || 'Protocolo'}
                     onChange={(e) => setEditingProcesso({...editingProcesso, faseProcessual: e.target.value as any})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="Protocolo">Protocolo</option>
                     <option value="Conciliação">Conciliação</option>
                     <option value="Instrução">Instrução</option>
                     <option value="Sentença">Sentença</option>
                     <option value="Recurso">Recurso</option>
                     <option value="Finalizado">Finalizado</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Parte Contrária
                   </label>
                   <input
                     type="text"
                     value={editingProcesso.parteContraria || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, parteContraria: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="Nome da empresa/pessoa"
                     maxLength={100}
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Advogado Contrário
                   </label>
                   <input
                     type="text"
                     value={editingProcesso.advogadoContrario || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, advogadoContrario: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="Nome do advogado"
                     maxLength={100}
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Próxima Audiência
                   </label>
                   <input
                     type="datetime-local"
                     value={editingProcesso.proximaAudiencia || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, proximaAudiencia: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   />
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Observações
                   </label>
                   <textarea
                     value={editingProcesso.observacoes || ''}
                     onChange={(e) => setEditingProcesso({...editingProcesso, observacoes: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     rows={3}
                     placeholder="Observações sobre o processo"
                     maxLength={1000}
                   />
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Documentos
                   </label>
                   <input
                     type="file"
                     multiple
                     onChange={(e) => setSelectedFiles(Array.from(e.target.files || []))}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                   />
                   {selectedFiles.length > 0 && (
                     <div className="mt-2">
                       <p className="text-sm text-neutral-600">Arquivos selecionados:</p>
                       <ul className="text-sm text-neutral-700">
                         {selectedFiles.map((file, index) => (
                           <li key={index}>• {file.name}</li>
                         ))}
                       </ul>
                     </div>
                   )}
                 </div>
               </div>
               
               <div className="flex justify-end space-x-4 mt-6">
                 <button
                   onClick={() => {
                     setShowProcessoForm(false)
                     setEditingProcesso({})
                     setSelectedFiles([])
                   }}
                   className="px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
                 >
                   Cancelar
                 </button>
                 <button
                   onClick={handleSaveProcesso}
                   className="px-6 py-3 bg-gradient-to-r from-primary-500 to-rose-500 text-white rounded-lg font-medium hover:from-primary-600 hover:to-rose-600 transition-all duration-200 shadow-lg"
                 >
                   {editingProcesso.id ? 'Atualizar' : 'Salvar'}
                 </button>
               </div>
             </div>
           </div>
         </div>
       )}

       {/* Modal de Atualização */}
       {showAtualizacaoForm && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
           <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
             <div className="p-6">
               <div className="flex items-center justify-between mb-6">
                 <h3 className="text-2xl font-bold text-neutral-800">Nova Atualização</h3>
                 <button
                   onClick={() => {
                     setShowAtualizacaoForm(false)
                     setEditingAtualizacao({})
                     setSelectedProcessoId('')
                   }}
                   className="text-neutral-500 hover:text-neutral-700 text-2xl"
                 >
                   ×
                 </button>
               </div>
               
               <div className="space-y-4">
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Processo *
                   </label>
                   <select
                     value={selectedProcessoId}
                     onChange={(e) => setSelectedProcessoId(e.target.value)}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     required
                   >
                     <option value="">Selecione um processo</option>
                     {processos.map(processo => (
                       <option key={processo.id} value={processo.id}>
                         {processo.numeroProcesso} - {getClienteNome(processo.clienteId)}
                       </option>
                     ))}
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Tipo de Atualização
                   </label>
                   <select
                     value={editingAtualizacao.tipo || 'observacao'}
                     onChange={(e) => setEditingAtualizacao({...editingAtualizacao, tipo: e.target.value as any})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="observacao">Observação</option>
                     <option value="status">Mudança de Status</option>
                     <option value="fase">Mudança de Fase</option>
                     <option value="documento">Novo Documento</option>
                     <option value="audiencia">Audiência</option>
                   </select>
                 </div>
                 
                 {editingAtualizacao.tipo === 'fase' && (
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-2">
                       Nova Fase *
                     </label>
                     <select
                       value={editingAtualizacao.novaFase || ''}
                       onChange={(e) => setEditingAtualizacao({...editingAtualizacao, novaFase: e.target.value})}
                       className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                       required
                     >
                       <option value="">Selecione a nova fase</option>
                       {etapasJornadaPadrao.map(etapa => (
                         <option key={etapa.id} value={etapa.nome}>
                           {etapa.icone} {etapa.nomeExibicao}
                         </option>
                       ))}
                     </select>
                   </div>
                 )}
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Descrição *
                   </label>
                   <textarea
                     value={editingAtualizacao.descricao || ''}
                     onChange={(e) => setEditingAtualizacao({...editingAtualizacao, descricao: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     rows={4}
                     placeholder="Descreva a atualização do processo..."
                     maxLength={1000}
                     required
                   />
                 </div>
               </div>
               
               <div className="flex justify-between items-center mt-6">
                 <button
                   onClick={handleNotificarCliente}
                   className="px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-all duration-200 shadow-lg flex items-center"
                 >
                   <span className="mr-2">📱</span>
                   Notificar Cliente
                 </button>
                 
                 <div className="flex space-x-4">
                   <button
                     onClick={() => {
                       setShowAtualizacaoForm(false)
                       setEditingAtualizacao({})
                       setSelectedProcessoId('')
                     }}
                     className="px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
                   >
                     Cancelar
                   </button>
                   <button
                     onClick={handleSaveAtualizacao}
                     className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg font-medium hover:from-purple-600 hover:to-indigo-600 transition-all duration-200 shadow-lg"
                   >
                     Salvar Atualização
                   </button>
                 </div>
               </div>
             </div>
           </div>
         </div>
       )}

       {/* Modal de Audiência */}
       {showAudienciaForm && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
           <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
             <div className="p-6">
               <div className="flex items-center justify-between mb-6">
                 <h3 className="text-2xl font-bold text-neutral-800">Nova Audiência</h3>
                 <button
                   onClick={() => {
                     setShowAudienciaForm(false)
                     setEditingAudiencia({})
                     setSelectedProcessoId('')
                   }}
                   className="text-neutral-500 hover:text-neutral-700 text-2xl"
                 >
                   ×
                 </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Processo *
                   </label>
                   <select
                     value={selectedProcessoId}
                     onChange={(e) => setSelectedProcessoId(e.target.value)}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     required
                   >
                     <option value="">Selecione um processo</option>
                     {processos.map(processo => (
                       <option key={processo.id} value={processo.id}>
                         {processo.numeroProcesso} - {getClienteNome(processo.clienteId)}
                       </option>
                     ))}
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Data *
                   </label>
                   <input
                     type="date"
                     value={editingAudiencia.data || ''}
                     onChange={(e) => setEditingAudiencia({...editingAudiencia, data: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Hora
                   </label>
                   <input
                     type="time"
                     value={editingAudiencia.hora || ''}
                     onChange={(e) => setEditingAudiencia({...editingAudiencia, hora: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Tipo de Audiência
                   </label>
                   <select
                     value={editingAudiencia.tipo || 'Conciliação'}
                     onChange={(e) => setEditingAudiencia({...editingAudiencia, tipo: e.target.value as any})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="Conciliação">Conciliação</option>
                     <option value="Instrução">Instrução</option>
                     <option value="Julgamento">Julgamento</option>
                     <option value="Outras">Outras</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Local
                   </label>
                   <input
                     type="text"
                     value={editingAudiencia.local || ''}
                     onChange={(e) => setEditingAudiencia({...editingAudiencia, local: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="Local da audiência"
                     maxLength={200}
                   />
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Resultado
                   </label>
                   <input
                     type="text"
                     value={editingAudiencia.resultado || ''}
                     onChange={(e) => setEditingAudiencia({...editingAudiencia, resultado: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="Resultado da audiência"
                     maxLength={200}
                   />
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Proposta (se houver)
                   </label>
                   <input
                     type="text"
                     value={editingAudiencia.proposta || ''}
                     onChange={(e) => setEditingAudiencia({...editingAudiencia, proposta: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="Descrição da proposta"
                     maxLength={500}
                   />
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Valor da Proposta
                   </label>
                   <input
                     type="text"
                     value={editingAudiencia.valorProposta || ''}
                     onChange={(e) => setEditingAudiencia({...editingAudiencia, valorProposta: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="R$ 0,00"
                     maxLength={20}
                   />
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Observações
                   </label>
                   <textarea
                     value={editingAudiencia.observacoes || ''}
                     onChange={(e) => setEditingAudiencia({...editingAudiencia, observacoes: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     rows={3}
                     placeholder="Observações sobre a audiência"
                     maxLength={1000}
                   />
                 </div>
               </div>
               
               <div className="flex justify-end space-x-4 mt-6">
                 <button
                   onClick={() => {
                     setShowAudienciaForm(false)
                     setEditingAudiencia({})
                     setSelectedProcessoId('')
                   }}
                   className="px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
                 >
                   Cancelar
                 </button>
                 <button
                   onClick={handleSaveAudiencia}
                   className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg font-medium hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 shadow-lg"
                 >
                   Salvar Audiência
                 </button>
               </div>
             </div>
           </div>
         </div>
       )}

       {/* Modal de Honorário */}
       {showHonorarioForm && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
           <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
             <div className="p-6">
               <div className="flex items-center justify-between mb-6">
                 <h3 className="text-2xl font-bold text-neutral-800">Novo Honorário</h3>
                 <button
                   onClick={() => {
                     setShowHonorarioForm(false)
                     setEditingHonorario({})
                   }}
                   className="text-neutral-500 hover:text-neutral-700 text-2xl"
                 >
                   ×
                 </button>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Cliente *
                   </label>
                   <select
                     value={editingHonorario.clienteId || ''}
                     onChange={(e) => setEditingHonorario({...editingHonorario, clienteId: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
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
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Processo (Opcional)
                   </label>
                   <select
                     value={editingHonorario.processoId || ''}
                     onChange={(e) => setEditingHonorario({...editingHonorario, processoId: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="">Selecione um processo</option>
                     {processos
                       .filter(p => p.clienteId === editingHonorario.clienteId)
                       .map(processo => (
                         <option key={processo.id} value={processo.id}>
                           {processo.numeroProcesso}
                         </option>
                       ))}
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Tipo de Honorário
                   </label>
                   <select
                     value={editingHonorario.tipo || 'Contratado'}
                     onChange={(e) => setEditingHonorario({...editingHonorario, tipo: e.target.value as any})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="Contratado">Contratado</option>
                     <option value="Sucumbencial">Sucumbencial</option>
                     <option value="Êxito">Êxito</option>
                     <option value="Pro labore">Pro labore</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Valor Total *
                   </label>
                   <input
                     type="number"
                     step="0.01"
                     min="0"
                     value={editingHonorario.valorTotal || ''}
                     onChange={(e) => setEditingHonorario({...editingHonorario, valorTotal: parseFloat(e.target.value) || 0})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     placeholder="0.00"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Forma de Pagamento
                   </label>
                   <select
                     value={editingHonorario.formaPagamento || 'Boleto'}
                     onChange={(e) => setEditingHonorario({...editingHonorario, formaPagamento: e.target.value as any})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="Boleto">Boleto</option>
                     <option value="Pix">Pix</option>
                     <option value="Cartão">Cartão</option>
                     <option value="Transferência">Transferência</option>
                     <option value="Espécie">Espécie</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Status
                   </label>
                   <select
                     value={editingHonorario.status || 'Pendente'}
                     onChange={(e) => setEditingHonorario({...editingHonorario, status: e.target.value as any})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                   >
                     <option value="Pendente">Pendente</option>
                     <option value="Pago">Pago</option>
                     <option value="Atrasado">Atrasado</option>
                     <option value="Isento">Isento</option>
                   </select>
                 </div>
                 
                 <div className="md:col-span-2">
                   <label className="block text-sm font-medium text-neutral-700 mb-2">
                     Observações
                   </label>
                   <textarea
                     value={editingHonorario.observacoes || ''}
                     onChange={(e) => setEditingHonorario({...editingHonorario, observacoes: e.target.value})}
                     className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                     rows={3}
                     placeholder="Observações sobre o honorário"
                     maxLength={500}
                   />
                 </div>
               </div>
               
               <div className="flex justify-end space-x-4 mt-6">
                 <button
                   onClick={() => {
                     setShowHonorarioForm(false)
                     setEditingHonorario({})
                   }}
                   className="px-6 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
                 >
                   Cancelar
                 </button>
                 <button
                   onClick={handleSaveHonorario}
                   className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-lg font-medium hover:from-emerald-600 hover:to-green-600 transition-all duration-200 shadow-lg"
                 >
                   Salvar Honorário
                 </button>
               </div>
             </div>
           </div>
         </div>
       )}

       {/* Modal de Detalhes do Cliente */}
       {showClienteDetails && selectedCliente && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
           <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
             <div className="p-6">
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-bold text-neutral-800">Detalhes do Cliente</h2>
                 <button
                   onClick={() => setShowClienteDetails(false)}
                   className="text-neutral-500 hover:text-neutral-700"
                 >
                   ✕
                 </button>
               </div>
               
               <div className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Nome</label>
                     <p className="text-neutral-900">{selectedCliente.nome}</p>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">CPF</label>
                     <p className="text-neutral-900">{selectedCliente.cpf}</p>
                   </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Telefone</label>
                     <p className="text-neutral-900">{selectedCliente.telefone}</p>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Email</label>
                     <p className="text-neutral-900">{selectedCliente.email}</p>
                   </div>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-neutral-700 mb-1">Endereço</label>
                   <p className="text-neutral-900">{selectedCliente.endereco}</p>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Status</label>
                     <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                       selectedCliente.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                     }`}>
                       {selectedCliente.status === 'ativo' ? 'Ativo' : 'Inativo'}
                     </span>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Data de Cadastro</label>
                     <p className="text-neutral-900">{new Date(selectedCliente.dataCadastro).toLocaleDateString('pt-BR')}</p>
                   </div>
                 </div>
                 
                 {selectedCliente.observacoes && (
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Observações</label>
                     <p className="text-neutral-900">{selectedCliente.observacoes}</p>
                   </div>
                 )}
                 
                 {selectedCliente.acessos && selectedCliente.acessos.length > 0 && (
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-2">Histórico de Acessos</label>
                     <div className="bg-neutral-50 rounded-lg p-4 max-h-40 overflow-y-auto">
                       {selectedCliente.acessos.map((acesso) => (
                         <div key={acesso.id} className="flex justify-between items-center py-2 border-b border-neutral-200 last:border-b-0">
                           <span className="text-sm text-neutral-600">
                             {new Date(acesso.data).toLocaleString('pt-BR')}
                           </span>
                           <span className="text-sm text-neutral-500">
                             {acesso.ip} - {acesso.dispositivo}
                           </span>
                         </div>
                       ))}
                     </div>
                   </div>
                 )}
               </div>
               
               <div className="flex justify-end mt-6">
                 <button
                   onClick={() => setShowClienteDetails(false)}
                   className="px-6 py-3 bg-neutral-500 text-white rounded-lg hover:bg-neutral-600 transition-colors"
                 >
                   Fechar
                 </button>
               </div>
             </div>
           </div>
         </div>
       )}

       {/* Modal de Detalhes do Processo */}
       {showProcessoDetails && selectedProcesso && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
           <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
             <div className="p-6">
               <div className="flex justify-between items-center mb-6">
                 <h2 className="text-2xl font-bold text-neutral-800">Detalhes do Processo</h2>
                 <button
                   onClick={() => setShowProcessoDetails(false)}
                   className="text-neutral-500 hover:text-neutral-700"
                 >
                   ✕
                 </button>
               </div>
               
               <div className="space-y-6">
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Número do Processo</label>
                     <p className="text-neutral-900 font-mono">{selectedProcesso.numeroProcesso}</p>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Cliente</label>
                     <p className="text-neutral-900">{getClienteNome(selectedProcesso.clienteId)}</p>
                   </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Tipo de Ação</label>
                     <p className="text-neutral-900">{selectedProcesso.tipoAcao}</p>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Tribunal</label>
                     <p className="text-neutral-900">{selectedProcesso.tribunal}</p>
                   </div>
                 </div>
                 
                 <div className="grid grid-cols-3 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Vara</label>
                     <p className="text-neutral-900">{selectedProcesso.vara}</p>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Status</label>
                     <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                       selectedProcesso.status === 'Ativo' ? 'bg-green-100 text-green-800' :
                       selectedProcesso.status === 'Suspenso' ? 'bg-yellow-100 text-yellow-800' :
                       selectedProcesso.status === 'Finalizado' ? 'bg-blue-100 text-blue-800' :
                       'bg-gray-100 text-gray-800'
                     }`}>
                       {selectedProcesso.status}
                     </span>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Fase Processual</label>
                     <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                       {selectedProcesso.faseProcessual}
                     </span>
                   </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Data de Distribuição</label>
                     <p className="text-neutral-900">{new Date(selectedProcesso.dataDistribuicao).toLocaleDateString('pt-BR')}</p>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Valor da Causa</label>
                     <p className="text-neutral-900">{selectedProcesso.valorCausa}</p>
                   </div>
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Parte Contrária</label>
                     <p className="text-neutral-900">{selectedProcesso.parteContraria}</p>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Advogado Contrário</label>
                     <p className="text-neutral-900">{selectedProcesso.advogadoContrario}</p>
                   </div>
                 </div>
                 
                 {selectedProcesso.proximaAudiencia && (
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Próxima Audiência</label>
                     <p className="text-neutral-900">{new Date(selectedProcesso.proximaAudiencia).toLocaleDateString('pt-BR')}</p>
                   </div>
                 )}
                 
                 {selectedProcesso.observacoes && (
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-1">Observações</label>
                     <p className="text-neutral-900">{selectedProcesso.observacoes}</p>
                   </div>
                 )}
                 
                 {selectedProcesso.atualizacoes && selectedProcesso.atualizacoes.length > 0 && (
                   <div>
                     <label className="block text-sm font-medium text-neutral-700 mb-2">Últimas Atualizações</label>
                     <div className="bg-neutral-50 rounded-lg p-4 max-h-40 overflow-y-auto">
                       {selectedProcesso.atualizacoes.slice(-5).reverse().map((atualizacao) => (
                         <div key={atualizacao.id} className="py-2 border-b border-neutral-200 last:border-b-0">
                           <div className="flex justify-between items-start">
                             <div>
                               <span className={`px-2 py-1 rounded text-xs font-medium ${
                                 atualizacao.tipo === 'status' ? 'bg-blue-100 text-blue-800' :
                                 atualizacao.tipo === 'fase' ? 'bg-purple-100 text-purple-800' :
                                 atualizacao.tipo === 'observacao' ? 'bg-gray-100 text-gray-800' :
                                 atualizacao.tipo === 'documento' ? 'bg-green-100 text-green-800' :
                                 'bg-yellow-100 text-yellow-800'
                               }`}>
                                 {atualizacao.tipo}
                               </span>
                               <p className="text-sm text-neutral-900 mt-1">{atualizacao.descricao}</p>
                             </div>
                             <span className="text-xs text-neutral-500">
                               {new Date(atualizacao.data).toLocaleDateString('pt-BR')}
                             </span>
                           </div>
                         </div>
                       ))}
                     </div>
                   </div>
                 )}
               </div>
               
               <div className="flex justify-end mt-6">
                 <button
                   onClick={() => setShowProcessoDetails(false)}
                   className="px-6 py-3 bg-neutral-500 text-white rounded-lg hover:bg-neutral-600 transition-colors"
                 >
                   Fechar
                 </button>
               </div>
             </div>
           </div>
         </div>
       )}

      {/* Modal de Atualização em Lote */}
      {showBatchUpdateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-neutral-900">Atualização em Lote</h3>
              <button
                onClick={() => setShowBatchUpdateForm(false)}
                className="text-neutral-400 hover:text-neutral-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleBatchUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Números dos Processos *
                </label>
                <textarea
                  value={batchUpdateData.numeroProcessos}
                  onChange={(e) => setBatchUpdateData({...batchUpdateData, numeroProcessos: e.target.value})}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Digite os números dos processos separados por vírgula ou quebra de linha"
                  rows={4}
                  required
                />
                <p className="text-xs text-neutral-500 mt-1">
                  Exemplo: 1234567-89.2023.5.01.0001, 9876543-21.2023.5.01.0002
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Tipo de Atualização *
                </label>
                <select
                  value={batchUpdateData.tipo}
                  onChange={(e) => setBatchUpdateData({...batchUpdateData, tipo: e.target.value as any})}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Selecione o tipo</option>
                  <option value="status">Status</option>
                  <option value="fase">Fase Processual</option>
                  <option value="observacao">Observação</option>
                  <option value="documento">Documento</option>
                  <option value="audiencia">Audiência</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Descrição *
                </label>
                <textarea
                  value={batchUpdateData.descricao}
                  onChange={(e) => setBatchUpdateData({...batchUpdateData, descricao: e.target.value})}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Descreva a atualização que será aplicada"
                  rows={3}
                  required
                />
              </div>

              <div className="flex justify-end space-x-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowBatchUpdateForm(false)}
                  className="px-4 py-2 text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Aplicar Atualização
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminArea;