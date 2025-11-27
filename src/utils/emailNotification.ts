// Sistema de Notificação por Email - Gabriela Schiavi Advocacia

export interface EmailData {
  to: string;
  subject: string;
  body: string;
  clientName: string;
  processCount: number;
  uploadDate: string;
}

export interface ProcessData {
  cpf: string;
  nome: string;
  processos: Array<{
    numero: string;
    tipo: string;
    status: string;
    faseProcessual: string;
  }>;
}

// Simulação de envio de email (frontend)
export const sendEmailNotification = async (emailData: EmailData): Promise<boolean> => {
  try {
    console.log('📧 Simulando envio de email...');
    console.log('Para:', emailData.to);
    console.log('Assunto:', emailData.subject);
    console.log('Cliente:', emailData.clientName);
    console.log('Processos:', emailData.processCount);
    
    // Simular delay de envio
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simular sucesso
    console.log('✅ Email enviado com sucesso!');
    
    // Salvar log de envio no localStorage
    const emailLogs = JSON.parse(localStorage.getItem('emailLogs') || '[]');
    emailLogs.push({
      ...emailData,
      sentAt: new Date().toISOString(),
      status: 'success'
    });
    localStorage.setItem('emailLogs', JSON.stringify(emailLogs));
    
    return true;
  } catch (error) {
    console.error('❌ Erro ao enviar email:', error);
    return false;
  }
};

// Gerar dados do email baseado nos processos importados
export const generateEmailData = (clientes: ProcessData[]): EmailData[] => {
  const emailData: EmailData[] = [];
  
  clientes.forEach(cliente => {
    // Email fixo para testes - by_camargo@hotmail.com
    const email = 'by_camargo@hotmail.com';
    
    const subject = `Atualização de Processos - Gabriela Schiavi Advocacia`;
    const body = `
Olá ${cliente.nome},

Seus processos trabalhistas foram atualizados em nosso sistema.

📋 Resumo dos seus processos:
${cliente.processos.map(p => `• ${p.tipo}: ${p.faseProcessual}`).join('\n')}

📞 Para mais informações, entre em contato:
WhatsApp: (11) 99116-3529
Email: gabriela.schiavi@advocacia.com

Atenciosamente,
Gabriela Schiavi
Advocacia Trabalhista
OAB/SP 521.878
    `.trim();
    
    emailData.push({
      to: email,
      subject,
      body,
      clientName: cliente.nome,
      processCount: cliente.processos.length,
      uploadDate: new Date().toLocaleDateString('pt-BR')
    });
  });
  
  return emailData;
};

// Enviar notificações para todos os clientes
export const sendBulkEmailNotifications = async (clientes: ProcessData[]): Promise<{
  success: number;
  failed: number;
  total: number;
}> => {
  const emailData = generateEmailData(clientes);
  let success = 0;
  let failed = 0;
  
  console.log(`📧 Enviando ${emailData.length} notificações por email...`);
  
  for (const email of emailData) {
    const result = await sendEmailNotification(email);
    if (result) {
      success++;
    } else {
      failed++;
    }
    
    // Pequeno delay entre envios
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  
  return {
    success,
    failed,
    total: emailData.length
  };
};

// Obter logs de email
export const getEmailLogs = (): Array<EmailData & { sentAt: string; status: string }> => {
  return JSON.parse(localStorage.getItem('emailLogs') || '[]');
};

// Limpar logs de email
export const clearEmailLogs = (): void => {
  localStorage.removeItem('emailLogs');
};

// Verificar se há emails pendentes
export const hasPendingEmails = (): boolean => {
  const logs = getEmailLogs();
  const today = new Date().toDateString();
  return logs.some(log => new Date(log.sentAt).toDateString() === today);
};