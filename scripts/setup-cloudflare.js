#!/usr/bin/env node

/**
 * Script para configurar o ambiente Cloudflare completo
 * - Criar banco D1
 * - Executar migrações
 * - Deploy do Worker
 * - Configurar domínio personalizado
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Configurações do Cloudflare
const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID || 'bfb5d6df1428839188c3eb859e88e51a';
const API_TOKEN = process.env.CLOUDFLARE_API_TOKEN;
const ZONE_ID = process.env.CLOUDFLARE_ZONE_ID || '624ce4e172f63e67a3ba1e9235f519a4';

// Obter __dirname em ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class CloudflareSetup {
  constructor() {
    this.projectRoot = path.resolve(__dirname, '..');
    this.workerDir = path.join(this.projectRoot, 'worker');
    this.wranglerToml = path.join(this.workerDir, 'wrangler.toml');
  }

  log(message, type = 'info') {
    const timestamp = new Date().toISOString();
    const prefix = {
      info: '✅',
      warn: '⚠️',
      error: '❌',
      success: '🎉'
    }[type] || 'ℹ️';
    
    console.log(`${prefix} [${timestamp}] ${message}`);
  }

  exec(command, options = {}) {
    this.log(`Executando: ${command}`);
    try {
      const result = execSync(command, {
        cwd: this.workerDir,
        stdio: 'pipe',
        encoding: 'utf8',
        ...options
      });
      return result.trim();
    } catch (error) {
      this.log(`Erro ao executar comando: ${error.message}`, 'error');
      throw error;
    }
  }

  async checkPrerequisites() {
    this.log('Verificando pré-requisitos...');
    
    try {
      // Verificar se wrangler está instalado
      this.exec('npx wrangler --version');
      this.log('Wrangler CLI encontrado');
    } catch (error) {
      this.log('Wrangler CLI não encontrado. Instalando...', 'warn');
      this.exec('npm install -g wrangler');
    }

    // Verificar se está logado no Cloudflare
    try {
      const whoami = this.exec('npx wrangler whoami');
      this.log(`Logado como: ${whoami}`);
    } catch (error) {
      this.log('Não está logado no Cloudflare. Execute: npx wrangler login', 'error');
      throw new Error('Autenticação necessária');
    }

    // Verificar se o diretório worker existe
    if (!fs.existsSync(this.workerDir)) {
      throw new Error('Diretório worker não encontrado');
    }

    this.log('Pré-requisitos verificados com sucesso', 'success');
  }

  async createD1Database() {
    this.log('Criando banco de dados D1...');
    
    try {
      // Verificar se o banco já existe
      const databases = this.exec('npx wrangler d1 list');
      if (databases.includes('medeiros-camargo-db')) {
        this.log('Banco D1 já existe');
        return;
      }

      // Criar novo banco D1
      const createResult = this.exec('npx wrangler d1 create medeiros-camargo-db');
      this.log('Banco D1 criado com sucesso');
      
      // Extrair database_id do resultado
      const databaseIdMatch = createResult.match(/database_id = "([^"]+)"/);
      if (databaseIdMatch) {
        const databaseId = databaseIdMatch[1];
        this.updateWranglerToml(databaseId);
        this.log(`Database ID: ${databaseId}`);
      }
      
    } catch (error) {
      this.log(`Erro ao criar banco D1: ${error.message}`, 'error');
      throw error;
    }
  }

  updateWranglerToml(databaseId) {
    this.log('Atualizando wrangler.toml com database_id...');
    
    try {
      let content = fs.readFileSync(this.wranglerToml, 'utf8');
      content = content.replace(
        /database_id = "".*# Será preenchido após criar o banco/,
        `database_id = "${databaseId}"`
      );
      fs.writeFileSync(this.wranglerToml, content);
      this.log('wrangler.toml atualizado');
    } catch (error) {
      this.log(`Erro ao atualizar wrangler.toml: ${error.message}`, 'error');
    }
  }

  async runMigrations() {
    this.log('Executando migrações do banco D1...');
    
    try {
      const migrationFile = path.join(this.workerDir, 'migrations', '0001_initial.sql');
      
      if (!fs.existsSync(migrationFile)) {
        this.log('Arquivo de migração não encontrado', 'warn');
        return;
      }

      // Executar migração local
      this.exec(`npx wrangler d1 execute gabs-database --local --file=${migrationFile}`);
      this.log('Migração local executada');

      // Executar migração em produção
      this.exec(`npx wrangler d1 execute gabs-database --file=${migrationFile}`);
      this.log('Migração de produção executada');
      
    } catch (error) {
      this.log(`Erro ao executar migrações: ${error.message}`, 'error');
      throw error;
    }
  }

  async deployWorker() {
    this.log('Fazendo deploy do Worker...');
    
    try {
      // Instalar dependências se necessário
      const packageJson = path.join(this.workerDir, 'package.json');
      if (fs.existsSync(packageJson)) {
        this.exec('npm install');
      }

      // Deploy do Worker
      const deployResult = this.exec('npx wrangler deploy');
      this.log('Worker deployado com sucesso', 'success');
      
      // Extrair URL do Worker
      const urlMatch = deployResult.match(/https:\/\/[^\s]+/);
      if (urlMatch) {
        this.log(`Worker URL: ${urlMatch[0]}`);
      }
      
    } catch (error) {
      this.log(`Erro ao fazer deploy do Worker: ${error.message}`, 'error');
      throw error;
    }
  }

  async testWorker() {
    this.log('Testando Worker...');
    
    try {
      // Testar endpoint de saúde
      const workerUrl = 'https://gabs-api.gabrielaschiavi.workers.dev';
      
      this.log(`Testando: ${workerUrl}/api/health`);
      
      // Em um ambiente real, você faria uma requisição HTTP aqui
      // Por enquanto, apenas logamos que o teste seria executado
      this.log('Teste do Worker seria executado aqui');
      
    } catch (error) {
      this.log(`Erro ao testar Worker: ${error.message}`, 'error');
    }
  }

  async setupCustomDomain() {
    this.log('Configuração de domínio personalizado...');
    
    try {
      // Listar domínios disponíveis
      const domains = this.exec('npx wrangler pages project list');
      this.log('Domínios disponíveis listados');
      
      // Instruções para configuração manual
      this.log('Para configurar domínio personalizado:', 'info');
      this.log('1. Acesse o Cloudflare Dashboard');
      this.log('2. Vá para Workers & Pages > gabs-api');
      this.log('3. Clique em "Custom domains"');
      this.log('4. Adicione: api.gabrielaschiavi.adv.br');
      
    } catch (error) {
      this.log(`Informações sobre domínio: ${error.message}`, 'warn');
    }
  }

  async run() {
    try {
      this.log('🚀 Iniciando configuração do Cloudflare...', 'info');
      
      await this.checkPrerequisites();
      await this.createD1Database();
      await this.runMigrations();
      await this.deployWorker();
      await this.testWorker();
      await this.setupCustomDomain();
      
      this.log('🎉 Configuração do Cloudflare concluída com sucesso!', 'success');
      this.log('');
      this.log('Próximos passos:');
      this.log('1. Configure o domínio personalizado no Dashboard');
      this.log('2. Teste a API em: https://gabs-api.gabrielaschiavi.workers.dev');
      this.log('3. Atualize as variáveis de ambiente se necessário');
      this.log('4. Configure o frontend para usar a nova API');
      
    } catch (error) {
      this.log(`❌ Erro na configuração: ${error.message}`, 'error');
      process.exit(1);
    }
  }
}

// Executar se chamado diretamente
const setup = new CloudflareSetup();
setup.run();

export default CloudflareSetup;
