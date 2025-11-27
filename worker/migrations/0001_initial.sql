-- Migração inicial do MySQL para Cloudflare D1 (SQLite)
-- Schema adaptado para SQLite com todas as funcionalidades

-- Tabela de clientes
CREATE TABLE IF NOT EXISTS clientes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    cpf TEXT UNIQUE NOT NULL,
    telefone TEXT,
    email TEXT,
    endereco TEXT,
    sexo TEXT CHECK(sexo IN ('M', 'F')),
    status TEXT DEFAULT 'ativo' CHECK(status IN ('ativo', 'inativo')),
    observacoes TEXT,
    data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Índices para clientes
CREATE INDEX IF NOT EXISTS idx_clientes_cpf ON clientes(cpf);
CREATE INDEX IF NOT EXISTS idx_clientes_status ON clientes(status);
CREATE INDEX IF NOT EXISTS idx_clientes_data_cadastro ON clientes(data_cadastro);

-- Tabela de processos
CREATE TABLE IF NOT EXISTS processos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_id INTEGER NOT NULL,
    numero_processo TEXT UNIQUE NOT NULL,
    tipo_acao TEXT,
    tribunal TEXT,
    vara TEXT,
    data_distribuicao DATE,
    valor_causa REAL,
    status TEXT DEFAULT 'Ativo' CHECK(status IN ('Ativo', 'Suspenso', 'Finalizado', 'Arquivado')),
    fase_processual TEXT DEFAULT 'Protocolo' CHECK(fase_processual IN ('Protocolo', 'Citação', 'Conciliação', 'Instrução', 'Sentença', 'Recurso', 'Finalizado')),
    parte_contraria TEXT,
    advogado_contrario TEXT,
    observacoes TEXT,
    proxima_audiencia DATETIME,
    data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_atualizacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
);

-- Índices para processos
CREATE INDEX IF NOT EXISTS idx_processos_cliente_id ON processos(cliente_id);
CREATE INDEX IF NOT EXISTS idx_processos_numero ON processos(numero_processo);
CREATE INDEX IF NOT EXISTS idx_processos_status ON processos(status);
CREATE INDEX IF NOT EXISTS idx_processos_fase ON processos(fase_processual);
CREATE INDEX IF NOT EXISTS idx_processos_data_cadastro ON processos(data_cadastro);

-- Tabela de acessos (logs de usuário)
CREATE TABLE IF NOT EXISTS acessos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cpf TEXT NOT NULL,
    ip TEXT,
    user_agent TEXT,
    pagina TEXT,
    resultado TEXT,
    data_acesso DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Índices para acessos
CREATE INDEX IF NOT EXISTS idx_acessos_cpf ON acessos(cpf);
CREATE INDEX IF NOT EXISTS idx_acessos_data ON acessos(data_acesso);

-- Tabela de logs de atualização
CREATE TABLE IF NOT EXISTS update_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    data_execucao DATETIME DEFAULT CURRENT_TIMESTAMP,
    tipo TEXT CHECK(tipo IN ('automatica', 'manual')),
    clientes_processados INTEGER DEFAULT 0,
    processos_atualizados INTEGER DEFAULT 0,
    processos_novos INTEGER DEFAULT 0,
    erros INTEGER DEFAULT 0,
    detalhes TEXT,
    duracao INTEGER DEFAULT 0
);

-- Índices para update_logs
CREATE INDEX IF NOT EXISTS idx_update_logs_data ON update_logs(data_execucao);
CREATE INDEX IF NOT EXISTS idx_update_logs_tipo ON update_logs(tipo);

-- Tabela de casos manuais
CREATE TABLE IF NOT EXISTS casos_manuais (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_id INTEGER NOT NULL,
    titulo TEXT NOT NULL,
    descricao TEXT,
    status TEXT DEFAULT 'pendente',
    prioridade TEXT DEFAULT 'media',
    data_vencimento DATE,
    responsavel TEXT,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
);

-- Índices para casos_manuais
CREATE INDEX IF NOT EXISTS idx_casos_cliente_id ON casos_manuais(cliente_id);
CREATE INDEX IF NOT EXISTS idx_casos_status ON casos_manuais(status);
CREATE INDEX IF NOT EXISTS idx_casos_prioridade ON casos_manuais(prioridade);

-- Tabela de audiências
CREATE TABLE IF NOT EXISTS audiencias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_id INTEGER NOT NULL,
    titulo TEXT NOT NULL,
    descricao TEXT,
    data_audiencia DATE NOT NULL,
    hora_audiencia TIME NOT NULL,
    local TEXT,
    tipo TEXT,
    status TEXT DEFAULT 'agendada',
    observacoes TEXT,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
);

-- Índices para audiências
CREATE INDEX IF NOT EXISTS idx_audiencias_cliente_id ON audiencias(cliente_id);
CREATE INDEX IF NOT EXISTS idx_audiencias_data ON audiencias(data_audiencia);
CREATE INDEX IF NOT EXISTS idx_audiencias_status ON audiencias(status);

-- Tabela de diário (entradas)
CREATE TABLE IF NOT EXISTS diario_entradas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    conteudo TEXT NOT NULL,
    categoria TEXT,
    data_entrada DATE DEFAULT (date('now')),
    tags TEXT,
    anexos TEXT,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    criado_por TEXT
);

-- Índices para diário
CREATE INDEX IF NOT EXISTS idx_diario_data ON diario_entradas(data_entrada);
CREATE INDEX IF NOT EXISTS idx_diario_categoria ON diario_entradas(categoria);
CREATE INDEX IF NOT EXISTS idx_diario_criado_por ON diario_entradas(criado_por);

-- Tabela de analytics de usuário
CREATE TABLE IF NOT EXISTS analytics_usuario (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cpf TEXT NOT NULL,
    ip TEXT,
    pagina TEXT,
    data_acesso DATETIME DEFAULT CURRENT_TIMESTAMP,
    sessao_id TEXT,
    tempo_permanencia INTEGER
);

-- Índices para analytics
CREATE INDEX IF NOT EXISTS idx_analytics_cpf ON analytics_usuario(cpf);
CREATE INDEX IF NOT EXISTS idx_analytics_data ON analytics_usuario(data_acesso);
CREATE INDEX IF NOT EXISTS idx_analytics_pagina ON analytics_usuario(pagina);

-- Tabela de configurações do sistema
CREATE TABLE IF NOT EXISTS configuracoes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    chave TEXT UNIQUE NOT NULL,
    valor TEXT,
    descricao TEXT,
    tipo TEXT DEFAULT 'string',
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Inserir configurações padrão
INSERT OR IGNORE INTO configuracoes (chave, valor, descricao, tipo) VALUES
('admin_password_hash', '', 'Hash da senha do administrador', 'string'),
('jwt_secret', '', 'Chave secreta para JWT', 'string'),
('email_api_key', '', 'Chave da API de email', 'string'),
('cnj_api_enabled', 'true', 'Habilitar integração com CNJ', 'boolean'),
('auto_update_interval', '24', 'Intervalo de atualização automática (horas)', 'number'),
('max_login_attempts', '5', 'Máximo de tentativas de login', 'number'),
('session_timeout', '3600', 'Timeout da sessão (segundos)', 'number');

-- Triggers para atualizar data_atualizacao automaticamente
CREATE TRIGGER IF NOT EXISTS update_clientes_timestamp 
    AFTER UPDATE ON clientes
    BEGIN
        UPDATE clientes SET data_atualizacao = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_processos_timestamp 
    AFTER UPDATE ON processos
    BEGIN
        UPDATE processos SET data_atualizacao = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_casos_timestamp 
    AFTER UPDATE ON casos_manuais
    BEGIN
        UPDATE casos_manuais SET atualizado_em = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;

CREATE TRIGGER IF NOT EXISTS update_audiencias_timestamp 
    AFTER UPDATE ON audiencias
    BEGIN
        UPDATE audiencias SET atualizado_em = CURRENT_TIMESTAMP WHERE id = NEW.id;
    END;