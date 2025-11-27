// Utilitário para converter dados do Excel para JSON da área do cliente

export interface ExcelRow {
  cpf: string
  nome: string
  numero_processo: string
  tipo_processo: string
  status: string
  fase_processual: string
  data_inicio: string
  ultima_atualizacao: string
  vara: string
  valor: string
  proxima_audiencia: string
  observacoes: string
}

export interface Processo {
  id: string
  numero: string
  tipo: string
  status: string
  dataInicio: string
  ultimaAtualizacao: string
  vara: string
  valor: string
  proximaAudiencia: string
  observacoes: string
  faseProcessual: string
}

export interface Cliente {
  cpf: string
  nome: string
  processos: Processo[]
}

export const convertExcelToJSON = (excelData: any[]): Cliente[] => {
  const clientesMap = new Map<string, Cliente>()

  excelData.forEach((row: any, index: number) => {
    try {
      // Normalizar dados do Excel
      const cpf = formatCPF(row.cpf || row.CPF || '')
      const nome = row.nome || row.NOME || row.Nome || ''
      
      if (!cpf || !nome) {
        console.warn(`Linha ${index + 1}: CPF ou nome ausente, pulando...`)
        return
      }

      // Criar ou obter cliente
      if (!clientesMap.has(cpf)) {
        clientesMap.set(cpf, {
          cpf,
          nome,
          processos: []
        })
      }

      const cliente = clientesMap.get(cpf)!

      // Criar processo
      const processo: Processo = {
        id: `proc_${Date.now()}_${index}`,
        numero: row.numero_processo || row.NUMERO_PROCESSO || row['Número do Processo'] || '',
        tipo: row.tipo_processo || row.TIPO_PROCESSO || row['Tipo do Processo'] || 'Processo Trabalhista',
        status: row.status || row.STATUS || row.Status || 'Em Andamento',
        faseProcessual: row.fase_processual || row.FASE_PROCESSUAL || row['Fase Processual'] || 'Conciliação',
        dataInicio: formatDate(row.data_inicio || row.DATA_INICIO || row['Data de Início'] || ''),
        ultimaAtualizacao: formatDate(row.ultima_atualizacao || row.ULTIMA_ATUALIZACAO || row['Última Atualização'] || ''),
        vara: row.vara || row.VARA || row.Vara || 'Vara do Trabalho',
        valor: formatCurrency(row.valor || row.VALOR || row.Valor || '0'),
        proximaAudiencia: row.proxima_audiencia || row.PROXIMA_AUDIENCIA || row['Próxima Audiência'] || 'Não agendada',
        observacoes: row.observacoes || row.OBSERVACOES || row.Observações || 'Processo em andamento.'
      }

      cliente.processos.push(processo)
    } catch (error) {
      console.error(`Erro ao processar linha ${index + 1}:`, error)
    }
  })

  return Array.from(clientesMap.values())
}

export const formatCPF = (cpf: string): string => {
  // Remove tudo que não é número
  const numbers = cpf.replace(/\D/g, '')
  
  // Verifica se tem 11 dígitos
  if (numbers.length !== 11) {
    return ''
  }
  
  // Formata CPF
  return numbers.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
}

export const formatDate = (date: string): string => {
  if (!date) return ''
  
  try {
    // Tenta diferentes formatos de data
    const dateObj = new Date(date)
    if (isNaN(dateObj.getTime())) {
      return date // Retorna como está se não conseguir converter
    }
    
    return dateObj.toLocaleDateString('pt-BR')
  } catch {
    return date
  }
}

export const formatCurrency = (value: string): string => {
  if (!value) return 'R$ 0,00'
  
  // Remove tudo que não é número
  const numbers = value.replace(/\D/g, '')
  
  if (numbers === '0' || numbers === '') {
    return 'R$ 0,00'
  }
  
  // Converte para centavos
  const centavos = parseInt(numbers)
  const reais = centavos / 100
  
  return `R$ ${reais.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export const generateExcelTemplate = (): string => {
  const template = [
    {
      cpf: '000.000.000-00',
      nome: 'Nome do Cliente',
      numero_processo: '0000000-00.0000.0.00.0000',
      tipo_processo: 'Tipo do Processo',
      status: 'Status',
      fase_processual: 'Fase Processual',
      data_inicio: 'DD/MM/AAAA',
      ultima_atualizacao: 'DD/MM/AAAA',
      vara: 'Vara Responsável',
      valor: '0',
      proxima_audiencia: 'DD/MM/AAAA às HH:MMh',
      observacoes: 'Observações do processo'
    }
  ]
  
  return JSON.stringify(template, null, 2)
}

export const validateExcelData = (data: any[]): { valid: boolean; errors: string[] } => {
  const errors: string[] = []
  
  data.forEach((row, index) => {
    const lineNumber = index + 1
    
    if (!row.cpf && !row.CPF) {
      errors.push(`Linha ${lineNumber}: CPF é obrigatório`)
    }
    
    if (!row.nome && !row.NOME && !row.Nome) {
      errors.push(`Linha ${lineNumber}: Nome é obrigatório`)
    }
    
    if (!row.numero_processo && !row.NUMERO_PROCESSO && !row['Número do Processo']) {
      errors.push(`Linha ${lineNumber}: Número do processo é obrigatório`)
    }
  })
  
  return {
    valid: errors.length === 0,
    errors
  }
}