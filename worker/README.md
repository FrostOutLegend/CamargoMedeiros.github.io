# Gabriela Schiavi API - Cloudflare Worker

Este é o Worker da API do sistema de advocacia da Gabriela Schiavi, desenvolvido para rodar no Cloudflare Workers com banco de dados D1.

## 🚀 Tecnologias

- **Cloudflare Workers**: Plataforma serverless para execução da API
- **Cloudflare D1**: Banco de dados SQLite distribuído
- **Wrangler**: CLI para desenvolvimento e deploy
- **Node.js**: Runtime JavaScript

## 📁 Estrutura do Projeto

```
worker/
├── src/
│   ├── index.js          # Ponto de entrada principal
│   ├── database.js       # Serviço de banco de dados D1
│   ├── auth.js          # Serviço de autenticação
│   ├── cnj.js           # Serviço de consulta CNJ
│   ├── email.js         # Serviço de email
│   └── logger.js        # Sistema de logging
├── migrations/
│   └── 0001_initial.sql # Schema inicial do banco
├── package.json         # Dependências e scripts
├── wrangler.toml       # Configuração do Wrangler
└── README.md           # Este arquivo
```

## 🛠️ Configuração Inicial

### 1. Instalar Dependências

```bash
cd worker
npm install
```

### 2. Configurar Wrangler

```bash
# Fazer login no Cloudflare
npx wrangler login

# Verificar autenticação
npx wrangler whoami
```

### 3. Criar Banco de Dados D1

```bash
# Criar o banco
npm run db:create

# Executar migrações localmente
npm run db:migrate:local

# Executar migrações em produção
npm run db:migrate
```

## 🔧 Desenvolvimento

### Executar Localmente

```bash
# Desenvolvimento com hot reload
npm run dev

# Desenvolvimento com banco remoto
npm run dev:remote
```

O Worker estará disponível em `http://localhost:8787`

### Scripts Disponíveis

- `npm run dev` - Desenvolvimento local
- `npm run dev:remote` - Desenvolvimento com banco remoto
- `npm run deploy` - Deploy para produção
- `npm run deploy:staging` - Deploy para staging
- `npm run tail` - Visualizar logs em tempo real
- `npm run db:create` - Criar banco D1
- `npm run db:migrate` - Executar migrações em produção
- `npm run db:migrate:local` - Executar migrações localmente
- `npm run db:backup` - Fazer backup do banco
- `npm run db:list` - Listar bancos D1

## 📊 Endpoints da API

### Públicos

- `GET /health` - Status da API
- `GET /test-db` - Teste de conexão com banco
- `POST /consultar-cliente` - Consultar cliente por CPF
- `POST /atualizar-cliente` - Atualizar dados do cliente
- `POST /analytics` - Registrar analytics de usuário

### Administrativos (requer autenticação)

- `GET /admin/clientes` - Listar todos os clientes
- `POST /admin/clientes` - Criar novo cliente
- `PUT /admin/clientes/:id` - Atualizar cliente
- `DELETE /admin/clientes/:id` - Deletar cliente
- `GET /admin/processos` - Listar processos
- `POST /admin/processos` - Criar processo
- `PUT /admin/processos/:id` - Atualizar processo
- `DELETE /admin/processos/:id` - Deletar processo
- `GET /admin/stats` - Estatísticas do sistema
- `GET /admin/logs` - Logs do sistema

## 🔐 Autenticação

A API utiliza autenticação baseada em token para rotas administrativas:

```javascript
// Header de autenticação
Authorization: Bearer SEU_ADMIN_TOKEN
```

## 🗄️ Banco de Dados

### Estrutura Principal

- **clientes**: Dados dos clientes
- **processos**: Processos judiciais
- **acessos**: Log de acessos
- **update_logs**: Log de atualizações
- **casos_manuais**: Casos inseridos manualmente
- **audiencias**: Audiências agendadas
- **diario_entries**: Entradas do diário oficial
- **user_analytics**: Analytics de usuário
- **system_config**: Configurações do sistema

### Migrações

As migrações são executadas automaticamente durante o deploy. Para executar manualmente:

```bash
# Local
npx wrangler d1 execute gabs-database --local --file=./migrations/0001_initial.sql

# Produção
npx wrangler d1 execute gabs-database --file=./migrations/0001_initial.sql
```

## 🚀 Deploy

### Deploy Automático

```bash
# Deploy completo
npm run deploy
```

### Deploy Manual

```bash
# 1. Executar migrações
npm run db:migrate

# 2. Deploy do Worker
npx wrangler deploy
```

### Configurar Domínio Personalizado

1. No dashboard do Cloudflare Workers:
   - Vá para o Worker `gabs-api`
   - Clique em "Triggers"
   - Adicione rota personalizada: `api.gabrielaschiavi.adv.br/*`

2. Configure DNS:
   ```
   CNAME api gabs-api.gabrielaschiavi.workers.dev
   ```

## 📝 Variáveis de Ambiente

Configure no `wrangler.toml` ou via dashboard:

```toml
[vars]
LOG_LEVEL = "info"
ENABLE_CONSOLE_LOG = "true"
FROM_EMAIL = "noreply@gabrielaschiavi.adv.br"
FROM_NAME = "Gabriela Schiavi Advocacia"
EMAILJS_SERVICE_ID = "seu_service_id"
EMAILJS_TEMPLATE_ID = "seu_template_id"
EMAILJS_USER_ID = "seu_user_id"
EMAILJS_PRIVATE_KEY = "sua_private_key"
```

## 🔍 Monitoramento

### Logs em Tempo Real

```bash
npm run tail
```

### Métricas

Acesse o dashboard do Cloudflare Workers para visualizar:
- Requisições por minuto
- Tempo de resposta
- Taxa de erro
- Uso de CPU e memória

## 🐛 Troubleshooting

### Problemas Comuns

1. **Erro de autenticação**:
   ```bash
   npx wrangler login
   ```

2. **Banco não encontrado**:
   ```bash
   npm run db:create
   npm run db:migrate:local
   ```

3. **Variáveis de ambiente**:
   - Verifique `wrangler.toml`
   - Use `npx wrangler secret put NOME_VARIAVEL`

4. **CORS issues**:
   - Verifique configuração de CORS no `index.js`
   - Adicione domínios permitidos

### Debug Local

```bash
# Executar com logs detalhados
LOG_LEVEL=debug npm run dev

# Testar endpoints
curl http://localhost:8787/health
```

## 📚 Recursos Úteis

- [Documentação Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Documentação D1](https://developers.cloudflare.com/d1/)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/)
- [Limites e Pricing](https://developers.cloudflare.com/workers/platform/limits/)

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto é propriedade de Gabriela Schiavi Advocacia.