/**
 * AuthService para Cloudflare Worker
 * Gerencia autenticação e autorização
 */

export class AuthService {
  constructor(env) {
    this.env = env;
  }

  // Verificar se é admin
  isAdmin(authHeader) {
    if (!authHeader) return false;
    
    const token = authHeader.replace('Bearer ', '');
    return token === this.env.ADMIN_PASSWORD;
  }

  // Gerar token JWT (para futuras implementações)
  generateToken(payload) {
    // Implementação básica - pode ser expandida com JWT real
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payloadEncoded = btoa(JSON.stringify(payload));
    const signature = btoa('signature-placeholder');
    
    return `${header}.${payloadEncoded}.${signature}`;
  }

  // Verificar token JWT
  verifyToken(token) {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      
      const payload = JSON.parse(atob(parts[1]));
      return payload;
    } catch (error) {
      return null;
    }
  }

  // Middleware de autenticação
  requireAuth(request) {
    const authHeader = request.headers.get('authorization');
    
    if (!this.isAdmin(authHeader)) {
      return {
        authorized: false,
        error: 'Acesso não autorizado'
      };
    }
    
    return { authorized: true };
  }
}