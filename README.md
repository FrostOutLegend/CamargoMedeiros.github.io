# 🚀 Medeiros Camargo Advogadas Associadas - Sistema Completo

Sistema moderno de gestão de advocacia construído com **Cloudflare Workers** e **Cloudflare Pages**.

## 🏗️ Arquitetura

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Cloudflare Workers (API serverless)
- **Banco de Dados**: Cloudflare D1 (SQLite serverless)
- **Deploy**: Cloudflare Pages + Workers
- **Domínio**: medeiroscamargo.adv.br

## 🚀 Deploy Automático

O projeto usa **GitHub Actions** para deploy automático no Cloudflare Pages.

### URLs de Produção:
- **Frontend**: https://medeiroscamargo.adv.br
- **API**: https://mc-api.medeiroscamargo.workers.dev

## 🛠️ Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Desenvolver frontend
npm run dev

# Desenvolver API (Worker)
npm run worker:dev

# Build e deploy
npm run build
npm run cf:deploy
```

## 📁 Estrutura do Projeto

```
MedeirosCamargo/
├── src/                    # Frontend React
├── worker/                 # API Cloudflare Workers
├── public/                 # Arquivos estáticos
├── .github/workflows/      # GitHub Actions
└── scripts/                # Scripts de setup
```

## 🔧 Configuração

1. Configure as variáveis de ambiente em `env.development` e `env.production`
2. Execute `npm run cloudflare:setup` para configurar o Worker
3. Faça deploy com `npm run cf:deploy`

## 📊 Funcionalidades

- ✅ Área do cliente (consulta de processos)
- ✅ Área administrativa
- ✅ Gestão de clientes e processos
- ✅ Integração com API CNJ
- ✅ Sistema de logs e analytics
- ✅ Interface responsiva

## 🌐 Tecnologias

- **Frontend**: React 19, Vite, Tailwind CSS
- **Backend**: Cloudflare Workers, D1 Database
- **Deploy**: Cloudflare Pages, GitHub Actions
- **Linguagem**: JavaScript/TypeScript

---

**Status**: ✅ **PRODUÇÃO** - Sistema completo funcionando no Cloudflare 