import fs from 'fs'
import path from 'path'

export enum LogLevel {
  ERROR = 'ERROR',
  WARN = 'WARN',
  INFO = 'INFO',
  DEBUG = 'DEBUG'
}

export enum LogCategory {
  SYSTEM = 'SYSTEM',
  DATABASE = 'DATABASE',
  API = 'API',
  CLIENT = 'CLIENT',
  ADMIN = 'ADMIN',
  SECURITY = 'SECURITY',
  EMAIL = 'EMAIL',
  PAYMENT = 'PAYMENT'
}

interface LogEntry {
  timestamp: string
  level: LogLevel
  category: LogCategory
  message: string
  details?: any
  userId?: string
  ip?: string
  userAgent?: string
  requestId?: string
  stack?: string
}

class Logger {
  private logDir: string
  private maxLogSize: number = 10 * 1024 * 1024 // 10MB
  private maxLogFiles: number = 5

  constructor() {
    this.logDir = path.join(process.cwd(), 'logs')
    this.ensureLogDirectory()
  }

  private ensureLogDirectory(): void {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true })
    }
  }

  private getLogFileName(category: LogCategory): string {
    const date = new Date().toISOString().split('T')[0]
    return `${category.toLowerCase()}-${date}.log`
  }

  private async writeLog(entry: LogEntry): Promise<void> {
    const logFile = path.join(this.logDir, this.getLogFileName(entry.category))
    const logLine = JSON.stringify(entry) + '\n'

    try {
      await fs.promises.appendFile(logFile, logLine)
      
      // Verificar tamanho do arquivo e fazer rotação se necessário
      const stats = await fs.promises.stat(logFile)
      if (stats.size > this.maxLogSize) {
        await this.rotateLogFile(logFile)
      }
    } catch (error) {
      console.error('Erro ao escrever log:', error)
    }
  }

  private async rotateLogFile(logFile: string): Promise<void> {
    try {
      const dir = path.dirname(logFile)
      const baseName = path.basename(logFile, '.log')
      
      // Remover arquivo mais antigo se exceder o limite
      for (let i = this.maxLogFiles - 1; i >= 0; i--) {
        const oldFile = path.join(dir, `${baseName}.${i}.log`)
        if (i === this.maxLogFiles - 1 && fs.existsSync(oldFile)) {
          await fs.promises.unlink(oldFile)
        } else if (i < this.maxLogFiles - 1) {
          const currentFile = path.join(dir, `${baseName}.${i}.log`)
          const nextFile = path.join(dir, `${baseName}.${i + 1}.log`)
          if (fs.existsSync(currentFile)) {
            await fs.promises.rename(currentFile, nextFile)
          }
        }
      }
      
      // Renomear arquivo atual
      const newFile = path.join(dir, `${baseName}.0.log`)
      await fs.promises.rename(logFile, newFile)
    } catch (error) {
      console.error('Erro ao rotacionar arquivo de log:', error)
    }
  }

  private createLogEntry(
    level: LogLevel,
    category: LogCategory,
    message: string,
    details?: any,
    context?: {
      userId?: string
      ip?: string
      userAgent?: string
      requestId?: string
    }
  ): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      category,
      message,
      details,
      userId: context?.userId,
      ip: context?.ip,
      userAgent: context?.userAgent,
      requestId: context?.requestId,
      stack: level === LogLevel.ERROR ? new Error().stack : undefined
    }
  }

  async error(
    category: LogCategory,
    message: string,
    details?: any,
    context?: { userId?: string; ip?: string; userAgent?: string; requestId?: string }
  ): Promise<void> {
    const entry = this.createLogEntry(LogLevel.ERROR, category, message, details, context)
    await this.writeLog(entry)
    console.error(`[${category}] ${message}`, details || '')
  }

  async warn(
    category: LogCategory,
    message: string,
    details?: any,
    context?: { userId?: string; ip?: string; userAgent?: string; requestId?: string }
  ): Promise<void> {
    const entry = this.createLogEntry(LogLevel.WARN, category, message, details, context)
    await this.writeLog(entry)
    console.warn(`[${category}] ${message}`, details || '')
  }

  async info(
    category: LogCategory,
    message: string,
    details?: any,
    context?: { userId?: string; ip?: string; userAgent?: string; requestId?: string }
  ): Promise<void> {
    const entry = this.createLogEntry(LogLevel.INFO, category, message, details, context)
    await this.writeLog(entry)
    console.info(`[${category}] ${message}`, details || '')
  }

  async debug(
    category: LogCategory,
    message: string,
    details?: any,
    context?: { userId?: string; ip?: string; userAgent?: string; requestId?: string }
  ): Promise<void> {
    if (process.env.NODE_ENV === 'development') {
      const entry = this.createLogEntry(LogLevel.DEBUG, category, message, details, context)
      await this.writeLog(entry)
      console.debug(`[${category}] ${message}`, details || '')
    }
  }

  // Métodos específicos para diferentes categorias
  async logDatabase(level: LogLevel, message: string, details?: any, context?: any): Promise<void> {
    const method = level.toLowerCase() as 'error' | 'warn' | 'info' | 'debug'
    await this[method](LogCategory.DATABASE, message, details, context)
  }

  async logAPI(level: LogLevel, message: string, details?: any, context?: any): Promise<void> {
    const method = level.toLowerCase() as 'error' | 'warn' | 'info' | 'debug'
    await this[method](LogCategory.API, message, details, context)
  }

  async logClient(level: LogLevel, message: string, details?: any, context?: any): Promise<void> {
    const method = level.toLowerCase() as 'error' | 'warn' | 'info' | 'debug'
    await this[method](LogCategory.CLIENT, message, details, context)
  }

  async logAdmin(level: LogLevel, message: string, details?: any, context?: any): Promise<void> {
    const method = level.toLowerCase() as 'error' | 'warn' | 'info' | 'debug'
    await this[method](LogCategory.ADMIN, message, details, context)
  }

  async logSecurity(level: LogLevel, message: string, details?: any, context?: any): Promise<void> {
    const method = level.toLowerCase() as 'error' | 'warn' | 'info' | 'debug'
    await this[method](LogCategory.SECURITY, message, details, context)
  }

  // Método para buscar logs
  async getLogs(
    category?: LogCategory,
    level?: LogLevel,
    startDate?: string,
    endDate?: string,
    limit: number = 100
  ): Promise<LogEntry[]> {
    try {
      const logs: LogEntry[] = []
      const files = await fs.promises.readdir(this.logDir)
      
      for (const file of files) {
        if (!file.endsWith('.log')) continue
        
        const filePath = path.join(this.logDir, file)
        const content = await fs.promises.readFile(filePath, 'utf-8')
        
        const lines = content.trim().split('\n')
        for (const line of lines) {
          if (!line) continue
          
          try {
            const entry: LogEntry = JSON.parse(line)
            
            // Filtrar por categoria
            if (category && entry.category !== category) continue
            
            // Filtrar por nível
            if (level && entry.level !== level) continue
            
            // Filtrar por data
            if (startDate && entry.timestamp < startDate) continue
            if (endDate && entry.timestamp > endDate) continue
            
            logs.push(entry)
          } catch (error) {
            console.error('Erro ao parsear linha do log:', error)
          }
        }
      }
      
      // Ordenar por timestamp e limitar
      return logs
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        .slice(0, limit)
    } catch (error) {
      console.error('Erro ao buscar logs:', error)
      return []
    }
  }

  // Método para limpar logs antigos
  async cleanOldLogs(daysToKeep: number = 30): Promise<void> {
    try {
      const files = await fs.promises.readdir(this.logDir)
      const cutoffDate = new Date()
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep)
      
      for (const file of files) {
        if (!file.endsWith('.log')) continue
        
        const filePath = path.join(this.logDir, file)
        const stats = await fs.promises.stat(filePath)
        
        if (stats.mtime < cutoffDate) {
          await fs.promises.unlink(filePath)
          console.log(`Log antigo removido: ${file}`)
        }
      }
    } catch (error) {
      console.error('Erro ao limpar logs antigos:', error)
    }
  }
}

export const logger = new Logger()
export default logger 