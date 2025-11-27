import mysql from 'mysql2/promise'
import { logger, LogLevel, LogCategory } from '../utils/logger'

export interface DatabaseConfig {
  host: string
  user: string
  password: string
  database: string
  port: number
  connectionLimit: number
  acquireTimeout: number
  timeout: number
  reconnect: boolean
}

export interface QueryResult<T = any> {
  success: boolean
  data?: T
  error?: string
  affectedRows?: number
  insertId?: number
}

class DatabaseService {
  private pool: mysql.Pool | null = null
  private config: DatabaseConfig
  private isInitialized = false

  constructor() {
    this.config = {
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'schiavibd',
      port: parseInt(process.env.DB_PORT || '3306'),
      connectionLimit: 10,
      acquireTimeout: 60000,
      timeout: 60000,
      reconnect: true
    }
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return

    try {
      await logger.info(LogCategory.DATABASE, 'Inicializando pool de conexões do banco de dados', {
        host: this.config.host,
        database: this.config.database,
        port: this.config.port
      })

      this.pool = mysql.createPool({
        ...this.config,
        waitForConnections: true,
        queueLimit: 0,
        enableKeepAlive: true,
        keepAliveInitialDelay: 0
      })

      // Testar conexão
      const connection = await this.pool.getConnection()
      await connection.ping()
      connection.release()

      this.isInitialized = true
      await logger.info(LogCategory.DATABASE, 'Pool de conexões inicializado com sucesso')
    } catch (error) {
      await logger.error(LogCategory.DATABASE, 'Erro ao inicializar pool de conexões', error)
      throw error
    }
  }

  async getConnection(): Promise<mysql.PoolConnection> {
    if (!this.isInitialized) {
      await this.initialize()
    }

    if (!this.pool) {
      throw new Error('Pool de conexões não inicializado')
    }

    try {
      const connection = await this.pool.getConnection()
      await logger.debug(LogCategory.DATABASE, 'Conexão obtida do pool')
      return connection
    } catch (error) {
      await logger.error(LogCategory.DATABASE, 'Erro ao obter conexão do pool', error)
      throw error
    }
  }

  async query<T = any>(sql: string, params: any[] = []): Promise<QueryResult<T>> {
    const connection = await this.getConnection()
    
    try {
      await logger.debug(LogCategory.DATABASE, 'Executando query', { sql, params })
      
      const [rows, fields] = await connection.execute(sql, params)
      
      await logger.debug(LogCategory.DATABASE, 'Query executada com sucesso', {
        rowsAffected: Array.isArray(rows) ? rows.length : (rows as any).affectedRows
      })

      return {
        success: true,
        data: rows as T
      }
    } catch (error) {
      await logger.error(LogCategory.DATABASE, 'Erro ao executar query', {
        sql,
        params,
        error: error instanceof Error ? error.message : error
      })
      
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro desconhecido'
      }
    } finally {
      connection.release()
    }
  }

  async insert(table: string, data: Record<string, any>): Promise<QueryResult> {
    const columns = Object.keys(data)
    const values = Object.values(data)
    const placeholders = columns.map(() => '?').join(', ')
    
    const sql = `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`
    
    const result = await this.query(sql, values)
    
    if (result.success && result.data) {
      const insertResult = result.data as any
      return {
        success: true,
        insertId: insertResult.insertId,
        affectedRows: insertResult.affectedRows
      }
    }
    
    return result
  }

  async update(table: string, data: Record<string, any>, where: Record<string, any>): Promise<QueryResult> {
    const setColumns = Object.keys(data)
    const setValues = Object.values(data)
    const whereColumns = Object.keys(where)
    const whereValues = Object.values(where)
    
    const setClause = setColumns.map(col => `${col} = ?`).join(', ')
    const whereClause = whereColumns.map(col => `${col} = ?`).join(' AND ')
    
    const sql = `UPDATE ${table} SET ${setClause} WHERE ${whereClause}`
    const params = [...setValues, ...whereValues]
    
    const result = await this.query(sql, params)
    
    if (result.success && result.data) {
      const updateResult = result.data as any
      return {
        success: true,
        affectedRows: updateResult.affectedRows
      }
    }
    
    return result
  }

  async delete(table: string, where: Record<string, any>): Promise<QueryResult> {
    const whereColumns = Object.keys(where)
    const whereValues = Object.values(where)
    
    const whereClause = whereColumns.map(col => `${col} = ?`).join(' AND ')
    const sql = `DELETE FROM ${table} WHERE ${whereClause}`
    
    const result = await this.query(sql, whereValues)
    
    if (result.success && result.data) {
      const deleteResult = result.data as any
      return {
        success: true,
        affectedRows: deleteResult.affectedRows
      }
    }
    
    return result
  }

  async findOne<T = any>(table: string, where: Record<string, any>): Promise<QueryResult<T>> {
    const whereColumns = Object.keys(where)
    const whereValues = Object.values(where)
    
    const whereClause = whereColumns.map(col => `${col} = ?`).join(' AND ')
    const sql = `SELECT * FROM ${table} WHERE ${whereClause} LIMIT 1`
    
    const result = await this.query<T[]>(sql, whereValues)
    
    if (result.success && result.data && Array.isArray(result.data) && result.data.length > 0) {
      return {
        success: true,
        data: result.data[0] as T
      }
    }
    
    return {
      success: false,
      error: 'Registro não encontrado'
    }
  }

  async findMany<T = any>(
    table: string, 
    where?: Record<string, any>, 
    orderBy?: string, 
    limit?: number
  ): Promise<QueryResult<T[]>> {
    let sql = `SELECT * FROM ${table}`
    const params: any[] = []
    
    if (where && Object.keys(where).length > 0) {
      const whereColumns = Object.keys(where)
      const whereValues = Object.values(where)
      const whereClause = whereColumns.map(col => `${col} = ?`).join(' AND ')
      sql += ` WHERE ${whereClause}`
      params.push(...whereValues)
    }
    
    if (orderBy) {
      sql += ` ORDER BY ${orderBy}`
    }
    
    if (limit) {
      sql += ` LIMIT ${limit}`
    }
    
    return await this.query<T[]>(sql, params)
  }

  async transaction<T>(callback: (connection: mysql.PoolConnection) => Promise<T>): Promise<T> {
    const connection = await this.getConnection()
    
    try {
      await connection.beginTransaction()
      await logger.debug(LogCategory.DATABASE, 'Transação iniciada')
      
      const result = await callback(connection)
      
      await connection.commit()
      await logger.debug(LogCategory.DATABASE, 'Transação commitada com sucesso')
      
      return result
    } catch (error) {
      await connection.rollback()
      await logger.error(LogCategory.DATABASE, 'Transação revertida devido a erro', error)
      throw error
    } finally {
      connection.release()
    }
  }

  async close(): Promise<void> {
    if (this.pool) {
      await this.pool.end()
      this.pool = null
      this.isInitialized = false
      await logger.info(LogCategory.DATABASE, 'Pool de conexões fechado')
    }
  }

  // Métodos específicos para o sistema
  async getClientByCPF(cpf: string): Promise<QueryResult> {
    return await this.findOne('clientes', { cpf })
  }

  async getProcessesByClientId(clientId: string): Promise<QueryResult> {
    return await this.findMany('processos', { cliente_id: clientId }, 'data_cadastro DESC')
  }

  async getProcessesByCPF(cpf: string): Promise<QueryResult> {
    try {
      // Tentar query com endereco primeiro
      const sql = `
        SELECT p.*, c.nome as cliente_nome, c.cpf as cliente_cpf, 
               c.telefone as cliente_telefone, c.email as cliente_email,
               c.endereco as cliente_endereco
        FROM processos p 
        LEFT JOIN clientes c ON p.cliente_id = c.id 
        WHERE c.cpf = ?
        ORDER BY p.data_cadastro DESC
      `
      return await this.query(sql, [cpf])
    } catch (error: any) {
      // Se falhar (coluna endereco não existe), usar query sem endereco
      if (error.message && error.message.includes('endereco')) {
        const sql = `
          SELECT p.*, c.nome as cliente_nome, c.cpf as cliente_cpf, 
                 c.telefone as cliente_telefone, c.email as cliente_email,
                 '' as cliente_endereco
          FROM processos p 
          LEFT JOIN clientes c ON p.cliente_id = c.id 
          WHERE c.cpf = ?
          ORDER BY p.data_cadastro DESC
        `
        return await this.query(sql, [cpf])
      }
      throw error
    }
  }

  async createClient(clientData: {
    nome: string
    cpf: string
    telefone: string
    email: string
    endereco: string
    sexo?: 'M' | 'F'
    observacoes?: string
  }): Promise<QueryResult> {
    return await this.insert('clientes', {
      ...clientData,
      status: 'ativo',
      data_cadastro: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
  }

  async createProcess(processData: {
    cliente_id: string
    numero_processo: string
    tipo_acao?: string
    tribunal?: string
    vara?: string
    data_distribuicao?: string
    valor_causa?: string
    status?: string
    fase_processual?: string
    parte_contraria?: string
    advogado_contrario?: string
    observacoes?: string
    proxima_audiencia?: string
  }): Promise<QueryResult> {
    return await this.insert('processos', {
      ...processData,
      data_cadastro: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
  }

  async updateProcess(id: string, processData: Partial<{
    cliente_id: string
    numero_processo: string
    tipo_acao: string
    tribunal: string
    vara: string
    data_distribuicao: string
    valor_causa: string
    status: string
    fase_processual: string
    parte_contraria: string
    advogado_contrario: string
    observacoes: string
    proxima_audiencia: string
  }>): Promise<QueryResult> {
    return await this.update('processos', processData, { id })
  }

  async logAccess(cpf: string, ip: string, userAgent: string, page: string): Promise<QueryResult> {
    return await this.insert('access_logs', {
      cpf,
      ip,
      user_agent: userAgent,
      pagina: page,
      data_acesso: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
  }

  async logUpdate(
    entityType: 'cliente' | 'processo',
    entityId: string,
    action: 'create' | 'update' | 'delete',
    details: string,
    userId?: string
  ): Promise<QueryResult> {
    return await this.insert('update_logs', {
      tipo_entidade: entityType,
      id_entidade: entityId,
      acao: action,
      detalhes: details,
      usuario: userId || 'system',
      data_atualizacao: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
  }

  // Métodos para estatísticas
  async getStats(): Promise<QueryResult> {
    const stats = await this.transaction(async (connection) => {
      const [totalClientes] = await connection.execute('SELECT COUNT(*) as total FROM clientes')
      const [totalProcessos] = await connection.execute('SELECT COUNT(*) as total FROM processos')
      const [processosAtivos] = await connection.execute("SELECT COUNT(*) as total FROM processos WHERE status = 'Ativo'")
      const [processosFinalizados] = await connection.execute("SELECT COUNT(*) as total FROM processos WHERE status = 'Finalizado'")
      
      return {
        totalClientes: (totalClientes as any)[0].total,
        totalProcessos: (totalProcessos as any)[0].total,
        processosAtivos: (processosAtivos as any)[0].total,
        processosFinalizados: (processosFinalizados as any)[0].total
      }
    })

    return { success: true, data: stats }
  }

  async getRecentActivity(limit: number = 10): Promise<QueryResult> {
    const sql = `
      SELECT 'cliente' as tipo, c.nome, c.cpf, c.data_cadastro as data
      FROM clientes c
      UNION ALL
      SELECT 'processo' as tipo, CONCAT('Processo ', p.numero_processo) as nome, 
             (SELECT cpf FROM clientes WHERE id = p.cliente_id) as cpf, 
             p.data_cadastro as data
      FROM processos p
      ORDER BY data DESC
      LIMIT ?
    `
    return await this.query(sql, [limit])
  }
}

export const databaseService = new DatabaseService()
export default databaseService