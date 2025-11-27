/**
 * Logger Service para Cloudflare Workers
 * Sistema de logging estruturado com diferentes níveis
 */

export class Logger {
  constructor(env) {
    this.env = env;
    this.logLevel = env?.LOG_LEVEL || 'info';
    this.enableConsole = env?.ENABLE_CONSOLE_LOG !== 'false';
    this.enableRemote = env?.ENABLE_REMOTE_LOG === 'true';
    this.remoteLogUrl = env?.REMOTE_LOG_URL;
    
    this.levels = {
      error: 0,
      warn: 1,
      info: 2,
      debug: 3,
      trace: 4
    };
    
    this.currentLevel = this.levels[this.logLevel] || this.levels.info;
  }

  // Método principal de log
  async log(level, message, meta = {}) {
    const levelNum = this.levels[level];
    
    if (levelNum > this.currentLevel) {
      return; // Não logar se o nível for menor que o configurado
    }
    
    const logEntry = this.createLogEntry(level, message, meta);
    
    // Log no console
    if (this.enableConsole) {
      this.logToConsole(logEntry);
    }
    
    // Log remoto (se configurado)
    if (this.enableRemote && this.remoteLogUrl) {
      await this.logToRemote(logEntry);
    }
    
    return logEntry;
  }

  // Criar entrada de log estruturada
  createLogEntry(level, message, meta = {}) {
    return {
      timestamp: new Date().toISOString(),
      level: level.toUpperCase(),
      message,
      meta,
      service: 'mc-api',
      version: '1.0.0',
      environment: this.env?.NODE_ENV || 'development'
    };
  }

  // Log para console
  logToConsole(logEntry) {
    const { level, timestamp, message, meta } = logEntry;
    const metaStr = Object.keys(meta).length > 0 ? JSON.stringify(meta, null, 2) : '';
    
    const logMessage = `[${timestamp}] ${level}: ${message}${metaStr ? '\n' + metaStr : ''}`;
    
    switch (level) {
      case 'ERROR':
        console.error(logMessage);
        break;
      case 'WARN':
        console.warn(logMessage);
        break;
      case 'DEBUG':
        console.debug(logMessage);
        break;
      default:
        console.log(logMessage);
    }
  }

  // Log remoto (webhook, serviço externo)
  async logToRemote(logEntry) {
    try {
      await fetch(this.remoteLogUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'User-Agent': 'mc-api-logger/1.0'
        },
        body: JSON.stringify(logEntry)
      });
    } catch (error) {
      // Não quebrar a aplicação se o log remoto falhar
      console.error('Falha ao enviar log remoto:', error.message);
    }
  }

  // Métodos de conveniência
  async error(message, meta = {}) {
    return await this.log('error', message, meta);
  }

  async warn(message, meta = {}) {
    return await this.log('warn', message, meta);
  }

  async info(message, meta = {}) {
    return await this.log('info', message, meta);
  }

  async debug(message, meta = {}) {
    return await this.log('debug', message, meta);
  }

  async trace(message, meta = {}) {
    return await this.log('trace', message, meta);
  }

  // Log de requisição HTTP
  async logRequest(request, response = null, duration = null) {
    const meta = {
      method: request.method,
      url: request.url,
      headers: Object.fromEntries(request.headers.entries()),
      userAgent: request.headers.get('User-Agent'),
      ip: request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For'),
      country: request.headers.get('CF-IPCountry'),
      duration: duration ? `${duration}ms` : null
    };
    
    if (response) {
      meta.status = response.status;
      meta.statusText = response.statusText;
    }
    
    const level = response && response.status >= 400 ? 'warn' : 'info';
    await this.log(level, `HTTP ${request.method} ${new URL(request.url).pathname}`, meta);
  }

  // Log de erro de aplicação
  async logError(error, context = {}) {
    const meta = {
      error: {
        name: error.name,
        message: error.message,
        stack: error.stack
      },
      context
    };
    
    await this.error('Application Error', meta);
  }

  // Log de operação de banco de dados
  async logDatabaseOperation(operation, table, data = {}) {
    const meta = {
      operation,
      table,
      data: this.sanitizeData(data)
    };
    
    await this.debug(`Database ${operation} on ${table}`, meta);
  }

  // Log de autenticação
  async logAuth(action, user, success, details = {}) {
    const meta = {
      action,
      user: this.sanitizeUser(user),
      success,
      ...details
    };
    
    const level = success ? 'info' : 'warn';
    await this.log(level, `Auth ${action}`, meta);
  }

  // Log de performance
  async logPerformance(operation, duration, details = {}) {
    const meta = {
      operation,
      duration: `${duration}ms`,
      ...details
    };
    
    const level = duration > 5000 ? 'warn' : 'info'; // Warn se > 5s
    await this.log(level, `Performance: ${operation}`, meta);
  }

  // Log de segurança
  async logSecurity(event, severity, details = {}) {
    const meta = {
      event,
      severity,
      timestamp: new Date().toISOString(),
      ...details
    };
    
    const level = severity === 'high' ? 'error' : 'warn';
    await this.log(level, `Security Event: ${event}`, meta);
  }

  // Sanitizar dados sensíveis
  sanitizeData(data) {
    if (!data || typeof data !== 'object') return data;
    
    const sensitiveFields = ['password', 'token', 'cpf', 'email', 'telefone'];
    const sanitized = { ...data };
    
    for (const field of sensitiveFields) {
      if (sanitized[field]) {
        if (field === 'cpf') {
          sanitized[field] = this.maskCPF(sanitized[field]);
        } else if (field === 'email') {
          sanitized[field] = this.maskEmail(sanitized[field]);
        } else {
          sanitized[field] = '[REDACTED]';
        }
      }
    }
    
    return sanitized;
  }

  // Sanitizar dados do usuário
  sanitizeUser(user) {
    if (!user) return null;
    
    return {
      id: user.id,
      cpf: user.cpf ? this.maskCPF(user.cpf) : null,
      role: user.role
    };
  }

  // Mascarar CPF
  maskCPF(cpf) {
    if (!cpf) return cpf;
    const clean = cpf.replace(/\D/g, '');
    if (clean.length !== 11) return cpf;
    return `${clean.substring(0, 3)}.***.***-${clean.substring(9)}`;
  }

  // Mascarar email
  maskEmail(email) {
    if (!email) return email;
    const [local, domain] = email.split('@');
    if (!local || !domain) return email;
    
    const maskedLocal = local.length > 2 
      ? `${local[0]}${'*'.repeat(local.length - 2)}${local[local.length - 1]}`
      : local;
    
    return `${maskedLocal}@${domain}`;
  }

  // Middleware para timing de operações
  createTimer(operation) {
    const start = Date.now();
    
    return {
      end: async (details = {}) => {
        const duration = Date.now() - start;
        await this.logPerformance(operation, duration, details);
        return duration;
      }
    };
  }

  // Wrapper para funções com logging automático
  withLogging(fn, operation) {
    return async (...args) => {
      const timer = this.createTimer(operation);
      
      try {
        await this.debug(`Starting ${operation}`);
        const result = await fn(...args);
        await timer.end({ success: true });
        return result;
      } catch (error) {
        await timer.end({ success: false, error: error.message });
        await this.logError(error, { operation, args: this.sanitizeData(args) });
        throw error;
      }
    };
  }

  // Criar contexto de log para uma requisição
  createRequestContext(request) {
    const requestId = crypto.randomUUID();
    
    return {
      requestId,
      method: request.method,
      url: request.url,
      ip: request.headers.get('CF-Connecting-IP'),
      userAgent: request.headers.get('User-Agent'),
      
      log: async (level, message, meta = {}) => {
        return await this.log(level, message, {
          requestId,
          ...meta
        });
      },
      
      error: async (message, meta = {}) => {
        return await this.error(message, { requestId, ...meta });
      },
      
      info: async (message, meta = {}) => {
        return await this.info(message, { requestId, ...meta });
      },
      
      debug: async (message, meta = {}) => {
        return await this.debug(message, { requestId, ...meta });
      }
    };
  }

  // Estatísticas de log
  getLogStats() {
    return {
      level: this.logLevel,
      consoleEnabled: this.enableConsole,
      remoteEnabled: this.enableRemote,
      environment: this.env?.NODE_ENV || 'development'
    };
  }
}
