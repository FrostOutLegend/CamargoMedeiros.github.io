/**
 * DatabaseService para Cloudflare D1
 * Adaptado do serviço MySQL original
 */

export class DatabaseService {
  constructor(db) {
    this.db = db;
  }

  // Funções de sanitização de dados
  sanitizeCPF(cpf) {
    const cleaned = cpf ? cpf.replace(/\D/g, '') : '';
    if (cleaned.length !== 11) {
      throw new Error('CPF deve conter exatamente 11 dígitos');
    }
    return cleaned;
  }

  sanitizePhone(phone) {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length > 0 && (cleaned.length < 10 || cleaned.length > 11)) {
      throw new Error('Telefone deve conter 10 ou 11 dígitos');
    }
    return cleaned;
  }

  sanitizeCurrency(value) {
    if (!value) return '0';
    const cleaned = value.replace(/[^\d,.-]/g, '').replace(',', '.');
    const numValue = parseFloat(cleaned);
    if (isNaN(numValue)) {
      throw new Error('Valor monetário inválido');
    }
    return cleaned;
  }

  sanitizeProcessNumber(number) {
    if (!number) return '';
    const cleaned = number.replace(/\D/g, '');
    if (cleaned.length > 0 && cleaned.length < 10) {
      throw new Error('Número do processo deve ter pelo menos 10 dígitos');
    }
    return cleaned;
  }

  // Inicializar banco
  async initialize() {
    try {
      // Verificar se as tabelas existem
      await this.initializeTables();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Inicializar tabelas
  async initializeTables() {
    try {
      // Tabela de clientes
      await this.db.prepare(`
        CREATE TABLE IF NOT EXISTS clientes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          cpf TEXT UNIQUE NOT NULL,
          nome TEXT NOT NULL,
          email TEXT,
          telefone TEXT,
          endereco TEXT,
          data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
          data_atualizacao DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `).run();

      // Tabela de processos
      await this.db.prepare(`
        CREATE TABLE IF NOT EXISTS processos (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          cliente_id INTEGER NOT NULL,
          numero_processo TEXT NOT NULL,
          tipo_acao TEXT DEFAULT 'Cível',
          tribunal TEXT,
          vara TEXT,
          data_distribuicao DATE,
          valor_causa DECIMAL(15,2) DEFAULT 0,
          status TEXT DEFAULT 'Em andamento',
          fase_processual TEXT DEFAULT 'Inicial',
          parte_contraria TEXT,
          advogado_contrario TEXT,
          observacoes TEXT,
          proxima_audiencia DATE,
          data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
          data_atualizacao DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (cliente_id) REFERENCES clientes(id)
        )
      `).run();

      // Tabela de logs de acesso
      await this.db.prepare(`
        CREATE TABLE IF NOT EXISTS logs_acesso (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          cpf TEXT NOT NULL,
          ip TEXT,
          user_agent TEXT,
          pagina TEXT,
          data_acesso DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `).run();

      // Tabela de logs de atualização
      await this.db.prepare(`
        CREATE TABLE IF NOT EXISTS logs_atualizacao (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          tabela TEXT NOT NULL,
          registro_id INTEGER NOT NULL,
          acao TEXT NOT NULL,
          descricao TEXT,
          data_execucao DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `).run();

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Executar query SQL
  async executeQuery(sql, params = []) {
    try {
      const stmt = this.db.prepare(sql);
      const result = await stmt.all(...params);
      return { success: true, data: result.results || [] };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Buscar cliente por CPF
  async getClienteByCPF(cpf) {
    try {
      const cleanedCPF = this.sanitizeCPF(cpf);
      const result = await this.db.prepare(
        'SELECT * FROM clientes WHERE cpf = ?'
      ).get(cleanedCPF);
      
      return result || null;
    } catch (error) {
      console.error('Erro ao buscar cliente por CPF:', error);
      return null;
    }
  }

  // Buscar cliente por ID
  async getClienteById(id) {
    try {
      const result = await this.db.prepare(
        'SELECT * FROM clientes WHERE id = ?'
      ).get(id);
      
      return result || null;
    } catch (error) {
      console.error('Erro ao buscar cliente por ID:', error);
      return null;
    }
  }

  // Buscar processos por CPF
  async getProcessosByCPF(cpf) {
    try {
      const cleanedCPF = this.sanitizeCPF(cpf);
      const result = await this.db.prepare(`
        SELECT p.*, c.nome as cliente_nome, c.cpf as cliente_cpf, c.telefone as cliente_telefone, c.email as cliente_email, c.endereco as cliente_endereco
        FROM processos p 
        LEFT JOIN clientes c ON p.cliente_id = c.id 
        WHERE c.cpf = ?
        ORDER BY p.data_cadastro DESC
      `).all(cleanedCPF);
      
      return result.results || [];
    } catch (error) {
      console.error('Erro ao buscar processos por CPF:', error);
      return [];
    }
  }

  // Adicionar cliente
  async addCliente(cpf, nome, email = null, telefone = null) {
    try {
      const cleanedCPF = this.sanitizeCPF(cpf);
      const cleanedPhone = telefone ? this.sanitizePhone(telefone) : null;
      
      const result = await this.db.prepare(`
        INSERT INTO clientes (cpf, nome, email, telefone) 
        VALUES (?, ?, ?, ?)
      `).run(cleanedCPF, nome, email, cleanedPhone);
      
      return result.meta.last_row_id;
    } catch (error) {
      console.error('Erro ao adicionar cliente:', error);
      throw error;
    }
  }

  // Atualizar cliente
  async updateCliente(id, dados) {
    try {
      const updates = [];
      const values = [];
      
      if (dados.nome) {
        updates.push('nome = ?');
        values.push(dados.nome);
      }
      if (dados.email) {
        updates.push('email = ?');
        values.push(dados.email);
      }
      if (dados.telefone) {
        updates.push('telefone = ?');
        values.push(this.sanitizePhone(dados.telefone));
      }
      
      if (updates.length === 0) return;
      
      updates.push('data_atualizacao = CURRENT_TIMESTAMP');
      values.push(id);
      
      const sql = `UPDATE clientes SET ${updates.join(', ')} WHERE id = ?`;
      await this.db.prepare(sql).run(...values);
    } catch (error) {
      console.error('Erro ao atualizar cliente:', error);
      throw error;
    }
  }

  // Adicionar processo manual
  async addProcessoManual(cpf, processoData) {
    try {
      const cleanedCPF = this.sanitizeCPF(cpf);
      const cleanedNumber = this.sanitizeProcessNumber(processoData.numero);
      const cleanedValue = this.sanitizeCurrency(processoData.valor_causa || '0');
      
      // Primeiro, buscar ou criar o cliente
      let cliente = await this.getClienteByCPF(cleanedCPF);
      let clienteId;
      
      if (!cliente) {
        // Criar cliente básico se não existir
        clienteId = await this.addCliente(cleanedCPF, 'Cliente não cadastrado');
      } else {
        clienteId = cliente.id;
      }
      
      // Adicionar processo
      const result = await this.db.prepare(`
        INSERT INTO processos (
          cliente_id, numero_processo, tipo_acao, tribunal, vara, 
          data_distribuicao, valor_causa, status, fase_processual, 
          parte_contraria, advogado_contrario, observacoes, proxima_audiencia
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        clienteId,
        cleanedNumber,
        processoData.tipo || 'Cível',
        processoData.tribunal || '',
        processoData.vara || '',
        processoData.data_inicio || null,
        parseFloat(cleanedValue),
        processoData.status || 'Em andamento',
        processoData.fase_processual || 'Inicial',
        processoData.parte_contraria || '',
        processoData.advogado_contrario || '',
        processoData.observacoes || '',
        processoData.proxima_audiencia || null
      );
      
      return result.meta.last_row_id;
    } catch (error) {
      console.error('Erro ao adicionar processo manual:', error);
      throw error;
    }
  }

  // Listar todos os clientes
  async getAllClientes() {
    try {
      const result = await this.db.prepare(
        'SELECT * FROM clientes ORDER BY nome'
      ).all();
      
      return result.results || [];
    } catch (error) {
      console.error('Erro ao listar clientes:', error);
      return [];
    }
  }

  // Registrar acesso
  async logAccess(cpf, ip = null, userAgent = null, pagina = null) {
    try {
      await this.db.prepare(`
        INSERT INTO logs_acesso (cpf, ip, user_agent, pagina) 
        VALUES (?, ?, ?, ?)
      `).run(cpf, ip, userAgent, pagina);
    } catch (error) {
      console.error('Erro ao registrar acesso:', error);
    }
  }

  // Log de atualização
  async logUpdate(tabela, id, acao, descricao) {
    try {
      await this.db.prepare(`
        INSERT INTO logs_atualizacao (tabela, registro_id, acao, descricao) 
        VALUES (?, ?, ?, ?)
      `).run(tabela, id, acao, descricao);
    } catch (error) {
      console.error('Erro ao registrar log de atualização:', error);
    }
  }

  // Atualizar processo
  async updateProcess(id, data) {
    try {
      const updates = [];
      const values = [];
      
      if (data.numero_processo) {
        updates.push('numero_processo = ?');
        values.push(this.sanitizeProcessNumber(data.numero_processo));
      }
      if (data.tipo_acao) {
        updates.push('tipo_acao = ?');
        values.push(data.tipo_acao);
      }
      if (data.tribunal) {
        updates.push('tribunal = ?');
        values.push(data.tribunal);
      }
      if (data.vara) {
        updates.push('vara = ?');
        values.push(data.vara);
      }
      if (data.data_distribuicao) {
        updates.push('data_distribuicao = ?');
        values.push(data.data_distribuicao);
      }
      if (data.valor_causa !== undefined) {
        updates.push('valor_causa = ?');
        values.push(parseFloat(this.sanitizeCurrency(data.valor_causa.toString())));
      }
      if (data.status) {
        updates.push('status = ?');
        values.push(data.status);
      }
      if (data.fase_processual) {
        updates.push('fase_processual = ?');
        values.push(data.fase_processual);
      }
      if (data.parte_contraria !== undefined) {
        updates.push('parte_contraria = ?');
        values.push(data.parte_contraria);
      }
      if (data.advogado_contrario !== undefined) {
        updates.push('advogado_contrario = ?');
        values.push(data.advogado_contrario);
      }
      if (data.observacoes !== undefined) {
        updates.push('observacoes = ?');
        values.push(data.observacoes);
      }
      if (data.proxima_audiencia !== undefined) {
        updates.push('proxima_audiencia = ?');
        values.push(data.proxima_audiencia);
      }
      
      if (updates.length === 0) {
        return { success: true };
      }
      
      updates.push('data_atualizacao = CURRENT_TIMESTAMP');
      values.push(id);
      
      const sql = `UPDATE processos SET ${updates.join(', ')} WHERE id = ?`;
      await this.db.prepare(sql).run(...values);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Atualizar registro genérico
  async update(table, data, where) {
    try {
      const updates = [];
      const values = [];
      
      for (const [key, value] of Object.entries(data)) {
        if (key !== 'id') {
          updates.push(`${key} = ?`);
          values.push(value);
        }
      }
      
      if (updates.length === 0) {
        return { success: true };
      }
      
      const whereClause = Object.keys(where).map(key => `${key} = ?`).join(' AND ');
      values.push(...Object.values(where));
      
      const sql = `UPDATE ${table} SET ${updates.join(', ')} WHERE ${whereClause}`;
      await this.db.prepare(sql).run(...values);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Deletar registro
  async delete(table, where) {
    try {
      const whereClause = Object.keys(where).map(key => `${key} = ?`).join(' AND ');
      const values = Object.values(where);
      
      const sql = `DELETE FROM ${table} WHERE ${whereClause}`;
      await this.db.prepare(sql).run(...values);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Estatísticas do sistema
  async getStats() {
    try {
      const clientesResult = await this.db.prepare('SELECT COUNT(*) as total FROM clientes').get();
      const processosResult = await this.db.prepare('SELECT COUNT(*) as total FROM processos').get();
      const acessosResult = await this.db.prepare('SELECT COUNT(*) as total FROM logs_acesso').get();
      
      return {
        success: true,
        data: {
          totalClientes: clientesResult.total || 0,
          totalProcessos: processosResult.total || 0,
          totalAcessos: acessosResult.total || 0
        }
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  // Atividade recente
  async getRecentActivity(limit = 10) {
    try {
      const result = await this.db.prepare(`
        SELECT 'cliente' as tipo, c.nome, c.data_cadastro as data, 'Novo cliente cadastrado' as descricao
        FROM clientes c
        UNION ALL
        SELECT 'processo' as tipo, c.nome, p.data_cadastro as data, 'Novo processo cadastrado' as descricao
        FROM processos p
        LEFT JOIN clientes c ON p.cliente_id = c.id
        ORDER BY data DESC
        LIMIT ?
      `).all(limit);
      
      return result.results || [];
    } catch (error) {
      console.error('Erro ao buscar atividade recente:', error);
      return [];
    }
  }
}