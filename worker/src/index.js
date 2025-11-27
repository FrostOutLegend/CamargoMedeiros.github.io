/**
 * Cloudflare Worker - API Completa Gabriela Schiavi Advocacia
 * Migração completa do backend Express.js para Workers
 */

import { DatabaseService } from './database.js';
import { AuthService } from './auth.js';
import { CNJService } from './cnj.js';
import { EmailService } from './email.js';
import { Logger } from './logger.js';

// CORS headers para permitir requisições de múltiplos domínios
const corsHeaders = {
  'Access-Control-Allow-Origin': '*', // Permitir todos os domínios temporariamente
  'Access-Control-Allow-Methods': 'GET,HEAD,POST,PUT,DELETE,OPTIONS,PATCH',
  'Access-Control-Max-Age': '86400',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With, Accept, Origin, Access-Control-Request-Method, Access-Control-Request-Headers, Cache-Control, Pragma, Expires, If-Modified-Since, If-None-Match',
  'Access-Control-Expose-Headers': 'Content-Length, X-Requested-With',
  'Access-Control-Allow-Credentials': 'true'
};

// Função para lidar com requisições OPTIONS (preflight CORS)
function handleOptions(request) {
  // Aceitar requisições de qualquer origem para evitar erro 522
  return new Response(null, { 
    headers: corsHeaders,
    status: 200
  });
}

// Função para adicionar headers CORS
function addCorsHeaders(response) {
  for (const [key, value] of Object.entries(corsHeaders)) {
    response.headers.set(key, value);
  }
  return response;
}

// Função para criar resposta JSON com CORS
function jsonResponse(data, status = 200) {
  const response = new Response(JSON.stringify(data), { 
    status,
    headers: { 'Content-Type': 'application/json' }
  });
  return addCorsHeaders(response);
}

// Função para criar resposta de erro com CORS
function errorResponse(message, status = 500, error = null) {
  const data = { 
    success: false, 
    message,
    ...(error && { error: error instanceof Error ? error.message : 'Erro desconhecido' })
  };
  return jsonResponse(data, status);
}

// Função principal do Worker
async function handleRequest(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const method = request.method;
  
  // Inicializar serviços
  const databaseService = new DatabaseService(env.DB);
  const logger = new Logger();
  const authService = new AuthService(env);
  
  try {
    // Log da requisição
    await logger.info('API', 'Requisição recebida', {
      method,
      url: request.url,
      ip: request.headers.get('CF-Connecting-IP') || 'unknown',
      userAgent: request.headers.get('User-Agent') || 'unknown'
    });

    // Rota de saúde da API
    if (path === '/api/health' && method === 'GET') {
      return jsonResponse({ 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        environment: 'production',
        message: 'API funcionando no Cloudflare Workers!',
        version: '3.0.0'
      });
    }

    // Rota de teste do banco
    if (path === '/api/test-db' && method === 'GET') {
      try {
        await databaseService.initialize();
        await logger.info('DATABASE', 'Teste de conexão com banco solicitado');
        
        return jsonResponse({ 
          success: true, 
          message: 'Conexão com banco testada com sucesso',
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        await logger.error('DATABASE', 'Erro no teste de conexão com banco', error);
        return errorResponse('Erro na conexão com banco', 500, error);
      }
    }

    // === ROTAS PARA ÁREA DO CLIENTE ===

    // Buscar processos por CPF
    if (path.match(/^\/api\/processos\/([^\/]+)$/) && method === 'GET') {
      try {
        const cpf = path.split('/')[3];
        const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
        const userAgent = request.headers.get('User-Agent') || 'unknown';

        await logger.info('CLIENT', 'Consulta de processos por CPF', {
          cpf,
          ip,
          userAgent
        });

        // Registrar acesso
        await databaseService.logAccess(cpf, ip, userAgent, 'area-cliente');

        // Primeiro, verificar se o cliente existe
        const cliente = await databaseService.getClienteByCPF(cpf);
        
        if (!cliente) {
          await logger.info('CLIENT', 'CPF não encontrado', { cpf });
          return jsonResponse({ 
            success: false, 
            message: 'CPF não encontrado em nossa base de dados',
            data: []
          });
        }

        // Buscar processos do cliente
        const processos = await databaseService.getProcessosByCPF(cpf);
        
        // Se não há processos, retornar dados do cliente mesmo assim
        if (!processos || processos.length === 0) {
          await logger.info('CLIENT', 'Cliente encontrado sem processos', { cpf });
          return jsonResponse({ 
            success: true, 
            message: 'Cliente encontrado, mas sem processos cadastrados',
            data: [{
              cliente_nome: cliente.nome,
              cliente_cpf: cliente.cpf,
              cliente_telefone: cliente.telefone,
              cliente_email: cliente.email,
              cliente_endereco: cliente.endereco || ''
            }]
          });
        }

        await logger.info('CLIENT', 'Cliente e processos encontrados', { cpf, count: processos.length });
        return jsonResponse({ 
          success: true, 
          message: 'Cliente e processos encontrados',
          data: processos 
        });
      } catch (error) {
        await logger.error('CLIENT', 'Erro ao consultar processos por CPF', error);
        return errorResponse('Erro interno do servidor', 500, error);
      }
    }

    // Atualizar dados do cliente (sincronização)
    if (path === '/api/atualizar-cliente' && method === 'POST') {
      try {
        const body = await request.json();
        const { cpf } = body;
        const ip = request.headers.get('CF-Connecting-IP') || 'unknown';

        await logger.info('CLIENT', 'Sincronização de dados solicitada', { cpf, ip });

        // Aqui você pode implementar lógica de sincronização com tribunais
        // Por enquanto, apenas registramos a solicitação
        
        return jsonResponse({ 
          success: true, 
          message: 'Sincronização solicitada',
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        await logger.error('CLIENT', 'Erro na sincronização', error);
        return errorResponse('Erro na sincronização', 500, error);
      }
    }

    // === ROTAS PARA ÁREA ADMIN ===

    // Middleware de autenticação para rotas admin
    const isAdminRoute = path.startsWith('/api/admin/');
    if (isAdminRoute) {
      const adminPassword = request.headers.get('authorization')?.replace('Bearer ', '');
      
      if (adminPassword !== env.ADMIN_PASSWORD) {
        await logger.warn('SECURITY', 'Tentativa de acesso não autorizado à área admin', {
          ip: request.headers.get('CF-Connecting-IP'),
          userAgent: request.headers.get('User-Agent')
        });
        return errorResponse('Acesso não autorizado', 401);
      }
    }

    // Listar todos os clientes (admin)
    if (path === '/api/admin/clientes' && method === 'GET') {
      try {
        await logger.info('ADMIN', 'Listagem de clientes solicitada');
        
        const clientes = await databaseService.getAllClientes();
        
        return jsonResponse({ success: true, data: clientes });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao listar clientes', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Criar novo cliente (admin)
    if (path === '/api/admin/clientes' && method === 'POST') {
      try {
        const clientData = await request.json();
        await logger.info('ADMIN', 'Criação de cliente solicitada', { nome: clientData.nome, cpf: clientData.cpf });

        const clienteId = await databaseService.addCliente(
          clientData.cpf,
          clientData.nome,
          clientData.email,
          clientData.telefone
        );

        await logger.info('ADMIN', 'Cliente criado com sucesso', { id: clienteId, nome: clientData.nome });
        return jsonResponse({ success: true, message: 'Cliente criado com sucesso', id: clienteId }, 201);
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao criar cliente', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Verificar se CPF já existe (admin)
    if (path.match(/^\/api\/admin\/clientes\/check-cpf\/([^\/]+)$/) && method === 'GET') {
      try {
        const cpf = path.split('/')[4];
        await logger.info('ADMIN', 'Verificação de CPF duplicado solicitada', { cpf });

        const cliente = await databaseService.getClienteByCPF(cpf);
        
        if (cliente) {
          return jsonResponse({ exists: true, nome: cliente.nome });
        } else {
          return jsonResponse({ exists: false });
        }
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao verificar CPF duplicado', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Atualizar cliente (admin)
    if (path.match(/^\/api\/admin\/clientes\/(\d+)$/) && method === 'PUT') {
      try {
        const id = parseInt(path.split('/')[4]);
        const updateData = await request.json();
        
        await logger.info('ADMIN', 'Atualização de cliente solicitada', { id, nome: updateData.nome });

        const result = await databaseService.update('clientes', updateData, { id });
        
        if (!result.success) {
          await logger.error('ADMIN', 'Erro ao atualizar cliente', result.error);
          return errorResponse('Erro ao atualizar cliente', 500);
        }

        await logger.info('ADMIN', 'Cliente atualizado com sucesso', { id });
        return jsonResponse({ success: true, message: 'Cliente atualizado com sucesso' });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao atualizar cliente', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Deletar cliente (admin)
    if (path.match(/^\/api\/admin\/clientes\/(\d+)$/) && method === 'DELETE') {
      try {
        const id = parseInt(path.split('/')[4]);
        
        await logger.info('ADMIN', 'Exclusão de cliente solicitada', { id });

        const result = await databaseService.delete('clientes', { id });
        
        if (!result.success) {
          await logger.error('ADMIN', 'Erro ao deletar cliente', result.error);
          return errorResponse('Erro ao deletar cliente', 500);
        }

        await logger.info('ADMIN', 'Cliente deletado com sucesso', { id });
        return jsonResponse({ success: true, message: 'Cliente deletado com sucesso' });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao deletar cliente', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Listar todos os processos (admin)
    if (path === '/api/admin/processos' && method === 'GET') {
      try {
        await logger.info('ADMIN', 'Listagem de processos solicitada');
        
        const sql = `
          SELECT p.*, c.nome as cliente_nome, c.cpf as cliente_cpf 
          FROM processos p 
          LEFT JOIN clientes c ON p.cliente_id = c.id 
          ORDER BY p.data_cadastro DESC
        `;
        const result = await databaseService.executeQuery(sql);
        
        if (!result.success) {
          await logger.error('ADMIN', 'Erro ao listar processos', result.error);
          return errorResponse('Erro ao listar processos', 500);
        }

        return jsonResponse({ success: true, data: result.data });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao listar processos', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Criar novo processo (admin)
    if (path === '/api/admin/processos' && method === 'POST') {
      try {
        const processData = await request.json();
        await logger.info('ADMIN', 'Criação de processo solicitada', { 
          numero: processData.numero_processo,
          cliente_id: processData.cliente_id 
        });

        // Buscar CPF do cliente pelo ID
        const cliente = await databaseService.getClienteById(processData.cliente_id);
        if (!cliente) {
          await logger.error('ADMIN', 'Cliente não encontrado', { cliente_id: processData.cliente_id });
          return errorResponse('Cliente não encontrado', 400);
        }

        const processoId = await databaseService.addProcessoManual(cliente.cpf, {
          numero: processData.numero_processo,
          tipo: processData.tipo || 'Cível',
          status: processData.status || 'Em andamento',
          data_inicio: processData.data_inicio || new Date().toISOString().split('T')[0],
          vara: processData.vara || '',
          valor_causa: processData.valor_causa || 0,
          observacoes: processData.observacoes || '',
          fase_processual: processData.fase_processual || 'Inicial'
        });

        await logger.info('ADMIN', 'Processo criado com sucesso', { id: processoId, numero: processData.numero_processo });
        return jsonResponse({ success: true, message: 'Processo criado com sucesso', id: processoId }, 201);
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao criar processo', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Atualizar processo (admin)
    if (path.match(/^\/api\/admin\/processos\/(\d+)$/) && method === 'PUT') {
      try {
        const id = parseInt(path.split('/')[4]);
        const updateData = await request.json();
        
        await logger.info('ADMIN', 'Atualização de processo solicitada', { id, numero: updateData.numero_processo });

        const result = await databaseService.updateProcess(parseInt(id), updateData);
        
        if (!result.success) {
          await logger.error('ADMIN', 'Erro ao atualizar processo', result.error);
          return errorResponse('Erro ao atualizar processo', 500);
        }

        // Log da atualização
        await databaseService.logUpdate('processo', parseInt(id), 'update', `Processo ${updateData.numero_processo} atualizado`);

        await logger.info('ADMIN', 'Processo atualizado com sucesso', { id });
        return jsonResponse({ success: true, message: 'Processo atualizado com sucesso' });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao atualizar processo', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Deletar processo (admin)
    if (path.match(/^\/api\/admin\/processos\/(\d+)$/) && method === 'DELETE') {
      try {
        const id = parseInt(path.split('/')[4]);
        
        await logger.info('ADMIN', 'Exclusão de processo solicitada', { id });

        const result = await databaseService.delete('processos', { id });
        
        if (!result.success) {
          await logger.error('ADMIN', 'Erro ao deletar processo', result.error);
          return errorResponse('Erro ao deletar processo', 500);
        }

        // Log da exclusão
        await databaseService.logUpdate('processo', parseInt(id), 'delete', 'Processo excluído');

        await logger.info('ADMIN', 'Processo deletado com sucesso', { id });
        return jsonResponse({ success: true, message: 'Processo deletado com sucesso' });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao deletar processo', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Buscar processo por número (admin)
    if (path.match(/^\/api\/admin\/processos\/buscar\/([^\/]+)$/) && method === 'GET') {
      try {
        const numero = path.split('/')[4];
        
        await logger.info('ADMIN', 'Busca de processo por número', { numero });

        const sql = `
          SELECT p.*, c.nome as cliente_nome, c.cpf as cliente_cpf 
          FROM processos p 
          LEFT JOIN clientes c ON p.cliente_id = c.id 
          WHERE p.numero_processo LIKE ?
          ORDER BY p.data_cadastro DESC
        `;
        const result = await databaseService.executeQuery(sql, [`%${numero}%`]);
        
        if (!result.success) {
          await logger.error('ADMIN', 'Erro ao buscar processo', result.error);
          return errorResponse('Erro ao listar processos', 500);
        }

        return jsonResponse({ success: true, data: result.data });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao buscar processo', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Estatísticas do sistema (admin)
    if (path === '/api/admin/stats' && method === 'GET') {
      try {
        await logger.info('ADMIN', 'Estatísticas do sistema solicitadas');
        
        const statsResult = await databaseService.getStats();
        const activityResult = await databaseService.getRecentActivity(10);
        
        if (!statsResult.success) {
          await logger.error('ADMIN', 'Erro ao buscar estatísticas', statsResult.error);
          return errorResponse('Erro ao buscar estatísticas', 500);
        }

        return jsonResponse({ 
          success: true, 
          stats: statsResult.data,
          recentActivity: activityResult
        });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao buscar estatísticas', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // Logs do sistema (admin)
    if (path === '/api/admin/logs' && method === 'GET') {
      try {
        const urlParams = new URLSearchParams(url.search);
        const category = urlParams.get('category');
        const level = urlParams.get('level');
        const startDate = urlParams.get('startDate');
        const endDate = urlParams.get('endDate');
        const limit = parseInt(urlParams.get('limit') || '100');
        
        await logger.info('ADMIN', 'Logs do sistema solicitados');
        
        const logs = await logger.getLogs(
          category,
          level,
          startDate,
          endDate,
          limit
        );

        return jsonResponse({ success: true, data: logs });
      } catch (error) {
        await logger.error('ADMIN', 'Erro ao buscar logs', error);
        return errorResponse('Erro interno do servidor', 500);
      }
    }

    // === ROTAS PARA ANALYTICS ===

    // Registrar acesso de usuário
    if (path.match(/^\/api\/analytics\/usuario\/([^\/]+)$/) && method === 'POST') {
      try {
        const cpf = path.split('/')[4];
        const { ip, pagina } = await request.json();
        const userAgent = request.headers.get('User-Agent') || 'unknown';

        await logger.debug('CLIENT', 'Registro de acesso de usuário', { cpf, ip, pagina });

        await databaseService.logAccess(cpf, ip, userAgent, pagina);

        return jsonResponse({ success: true, message: 'Acesso registrado' });
      } catch (error) {
        await logger.error('CLIENT', 'Erro ao registrar acesso', error);
        return errorResponse('Erro ao registrar acesso', 500);
      }
    }

    // Rota não encontrada
    return errorResponse('Rota não encontrada', 404);

  } catch (error) {
    await logger.error('SYSTEM', 'Erro não tratado', {
      error: error.message,
      stack: error.stack,
      url: request.url,
      method: request.method,
      ip: request.headers.get('CF-Connecting-IP')
    });

    return errorResponse('Erro interno do servidor', 500, error);
  }
}

// Exportar função principal do Worker
export default {
  async fetch(request, env, ctx) {
    // Lidar com requisições OPTIONS (CORS preflight)
    if (request.method === 'OPTIONS') {
      return handleOptions(request);
    }

    // Processar requisição
    return handleRequest(request, env);
  }
};