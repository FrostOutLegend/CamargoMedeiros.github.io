/**
 * EmailService para Cloudflare Workers
 * Serviço para envio de emails usando EmailJS ou APIs externas
 */

export class EmailService {
  constructor(env) {
    this.env = env;
    this.emailjsServiceId = env?.EMAILJS_SERVICE_ID || 'default_service';
    this.emailjsTemplateId = env?.EMAILJS_TEMPLATE_ID || 'default_template';
    this.emailjsUserId = env?.EMAILJS_USER_ID || 'default_user';
    this.fromEmail = env?.FROM_EMAIL || 'noreply@gabrielaschiavi.adv.br';
    this.fromName = env?.FROM_NAME || 'Gabriela Schiavi Advocacia';
  }

  // Enviar email de notificação de processo
  async sendProcessNotification(clienteEmail, clienteNome, processoInfo) {
    try {
      const templateParams = {
        to_email: clienteEmail,
        to_name: clienteNome,
        from_name: this.fromName,
        subject: `Atualização no Processo ${processoInfo.numero_processo}`,
        processo_numero: processoInfo.numero_processo,
        processo_status: processoInfo.status,
        processo_fase: processoInfo.fase_processual,
        data_atualizacao: new Date().toLocaleDateString('pt-BR'),
        observacoes: processoInfo.observacoes || 'Sem observações adicionais'
      };

      return await this.sendEmailViaEmailJS(templateParams);
    } catch (error) {
      console.error('Erro ao enviar notificação de processo:', error);
      throw new Error(`Falha ao enviar email: ${error.message}`);
    }
  }

  // Enviar email de boas-vindas
  async sendWelcomeEmail(clienteEmail, clienteNome) {
    try {
      const templateParams = {
        to_email: clienteEmail,
        to_name: clienteNome,
        from_name: this.fromName,
        subject: 'Bem-vindo ao Portal do Cliente - Gabriela Schiavi Advocacia',
        message: `Olá ${clienteNome},\n\nSeja bem-vindo ao nosso portal do cliente! Agora você pode acompanhar seus processos de forma fácil e rápida.\n\nPara acessar, utilize seu CPF no portal: https://gabrielaschiavi.adv.br\n\nEm caso de dúvidas, entre em contato conosco.\n\nAtenciosamente,\nGabriela Schiavi Advocacia`
      };

      return await this.sendEmailViaEmailJS(templateParams);
    } catch (error) {
      console.error('Erro ao enviar email de boas-vindas:', error);
      throw new Error(`Falha ao enviar email: ${error.message}`);
    }
  }

  // Enviar email de lembrete de audiência
  async sendAudienciaReminder(clienteEmail, clienteNome, audienciaInfo) {
    try {
      const templateParams = {
        to_email: clienteEmail,
        to_name: clienteNome,
        from_name: this.fromName,
        subject: `Lembrete: Audiência Agendada - ${audienciaInfo.titulo}`,
        audiencia_titulo: audienciaInfo.titulo,
        audiencia_data: audienciaInfo.data_audiencia,
        audiencia_hora: audienciaInfo.hora_audiencia,
        audiencia_local: audienciaInfo.local,
        audiencia_tipo: audienciaInfo.tipo,
        observacoes: audienciaInfo.observacoes || 'Compareça com antecedência e traga os documentos necessários.'
      };

      return await this.sendEmailViaEmailJS(templateParams);
    } catch (error) {
      console.error('Erro ao enviar lembrete de audiência:', error);
      throw new Error(`Falha ao enviar email: ${error.message}`);
    }
  }

  // Enviar relatório administrativo
  async sendAdminReport(adminEmail, reportData) {
    try {
      const templateParams = {
        to_email: adminEmail,
        to_name: 'Administrador',
        from_name: this.fromName,
        subject: `Relatório do Sistema - ${new Date().toLocaleDateString('pt-BR')}`,
        total_clientes: reportData.totalClientes,
        total_processos: reportData.totalProcessos,
        acessos_hoje: reportData.acessosHoje,
        processos_ativos: reportData.processosAtivos,
        data_relatorio: new Date().toLocaleDateString('pt-BR'),
        hora_relatorio: new Date().toLocaleTimeString('pt-BR')
      };

      return await this.sendEmailViaEmailJS(templateParams);
    } catch (error) {
      console.error('Erro ao enviar relatório administrativo:', error);
      throw new Error(`Falha ao enviar email: ${error.message}`);
    }
  }

  // Enviar via EmailJS
  async sendEmailViaEmailJS(templateParams) {
    try {
      const emailjsUrl = 'https://api.emailjs.com/api/v1.0/email/send';
      
      const payload = {
        service_id: this.emailjsServiceId,
        template_id: this.emailjsTemplateId,
        user_id: this.emailjsUserId,
        template_params: templateParams
      };

      const response = await fetch(emailjsUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`EmailJS API error: ${response.status} - ${errorText}`);
      }

      return {
        success: true,
        message: 'Email enviado com sucesso',
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Erro no EmailJS:', error);
      throw error;
    }
  }

  // Enviar email simples via Fetch API (alternativa)
  async sendSimpleEmail(to, subject, message) {
    try {
      // Esta é uma implementação mock para desenvolvimento
      // Em produção, você usaria um serviço como SendGrid, Mailgun, etc.
      
      console.log('MOCK EMAIL SENT:', {
        to,
        subject,
        message,
        from: this.fromEmail,
        timestamp: new Date().toISOString()
      });

      return {
        success: true,
        message: 'Email enviado (mock)',
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Erro ao enviar email simples:', error);
      throw error;
    }
  }

  // Validar endereço de email
  isValidEmail(email) {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Sanitizar conteúdo do email
  sanitizeEmailContent(content) {
    if (typeof content !== 'string') return content;
    
    return content
      .replace(/[<>]/g, '') // Remove HTML tags básicos
      .replace(/javascript:/gi, '') // Remove javascript:
      .replace(/on\w+=/gi, '') // Remove event handlers
      .trim();
  }

  // Criar template de email HTML
  createHTMLTemplate(title, content, footer = null) {
    const defaultFooter = `
      <hr>
      <p style="font-size: 12px; color: #666;">
        Este é um email automático do sistema Gabriela Schiavi Advocacia.<br>
        Não responda a este email.
      </p>
    `;

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${title}</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #2c3e50; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background-color: #f9f9f9; }
          .footer { padding: 10px; text-align: center; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Gabriela Schiavi Advocacia</h1>
          </div>
          <div class="content">
            ${content}
          </div>
          <div class="footer">
            ${footer || defaultFooter}
          </div>
        </div>
      </body>
      </html>
    `;
  }

  // Enviar email em lote
  async sendBulkEmails(emailList) {
    const results = [];
    const batchSize = 5; // Processar 5 emails por vez
    
    for (let i = 0; i < emailList.length; i += batchSize) {
      const batch = emailList.slice(i, i + batchSize);
      
      const batchPromises = batch.map(async (emailData) => {
        try {
          const result = await this.sendEmailViaEmailJS(emailData.templateParams);
          return {
            email: emailData.to,
            success: true,
            result
          };
        } catch (error) {
          return {
            email: emailData.to,
            success: false,
            error: error.message
          };
        }
      });
      
      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);
      
      // Aguardar um pouco entre lotes para evitar rate limiting
      if (i + batchSize < emailList.length) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
    
    return {
      total: emailList.length,
      successful: results.filter(r => r.success).length,
      failed: results.filter(r => !r.success).length,
      results
    };
  }

  // Obter estatísticas de email
  getEmailStats(results) {
    const total = results.length;
    const successful = results.filter(r => r.success).length;
    const failed = total - successful;
    
    return {
      total,
      successful,
      failed,
      successRate: total > 0 ? (successful / total * 100).toFixed(2) : 0
    };
  }

  // Log de atividade de email
  logEmailActivity(action, details) {
    console.log('EMAIL_ACTIVITY:', {
      action,
      timestamp: new Date().toISOString(),
      ...details
    });
  }
}