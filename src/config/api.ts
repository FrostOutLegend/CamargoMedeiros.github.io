// Configuração da API baseada no ambiente

// Determinar a URL base da API dinamicamente
const getApiBaseUrl = (): string => {
  // Se não estiver no browser, usar produção por padrão
  if (typeof window === 'undefined') {
    return 'https://gabs-api.gabrielaschi.workers.dev';
  }

  const hostname = window.location.hostname;
  
  // Apenas em desenvolvimento local usar localhost
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:8787';
  }
  
  // TODAS as outras situações usam o Worker do Cloudflare
  return 'https://gabs-api.gabrielaschi.workers.dev';
}

// URL base da API baseada no ambiente
export const API_BASE_URL = getApiBaseUrl()

// Helper para construir URLs da API
export const apiUrl = (endpoint: string): string => {
  // Remove barra inicial se existir
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint
  return `${API_BASE_URL}/${cleanEndpoint}`
}

// Configurações de fetch padrão
export const defaultFetchOptions: RequestInit = {
  headers: {
    'Content-Type': 'application/json',
    // Headers para desabilitar cache e forçar revalidação
    'Cache-Control': 'no-cache, no-store, must-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
  },
}

// Helper para fazer chamadas de API
export const apiCall = async (endpoint: string, options: RequestInit = {}): Promise<Response> => {
  const url = apiUrl(endpoint)
  const mergedOptions = {
    ...defaultFetchOptions,
    ...options,
    headers: {
      ...defaultFetchOptions.headers,
      ...options.headers,
    },
  }
  
  console.log(`API Call: ${options.method || 'GET'} ${url}`)
  return fetch(url, mergedOptions)
}