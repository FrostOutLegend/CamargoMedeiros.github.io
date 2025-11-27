import React, { useState, useEffect } from 'react';
import { FaInstagram, FaLinkedin, FaSave, FaCheck, FaTimes, FaEye, FaEyeSlash, FaCog } from 'react-icons/fa';
import { socialMediaService, configureSocialMedia } from '../../services/socialMediaService';

interface SocialConfig {
  instagram: {
    accessToken: string;
    userId: string;
    configured: boolean;
  };
  linkedin: {
    accessToken: string;
    personId: string;
    configured: boolean;
  };
}

const SocialMediaConfig: React.FC = () => {
  const [config, setConfig] = useState<SocialConfig>({
    instagram: {
      accessToken: '',
      userId: '',
      configured: false
    },
    linkedin: {
      accessToken: '',
      personId: '',
      configured: false
    }
  });

  const [showTokens, setShowTokens] = useState({
    instagram: false,
    linkedin: false
  });

  const [stats, setStats] = useState({
    instagram: null as any,
    linkedin: null as any
  });

  const [loading, setLoading] = useState({
    instagram: false,
    linkedin: false,
    stats: false
  });

  const [messages, setMessages] = useState({
    instagram: '',
    linkedin: ''
  });

  // Carregar configurações salvas
  useEffect(() => {
    const savedConfig = localStorage.getItem('socialMediaConfig');
    if (savedConfig) {
      const parsed = JSON.parse(savedConfig);
      setConfig(parsed);
      
      // Configurar serviços se já estiverem salvos
      if (parsed.instagram.configured) {
        configureSocialMedia.instagram(parsed.instagram.accessToken, parsed.instagram.userId);
      }
      if (parsed.linkedin.configured) {
        configureSocialMedia.linkedin(parsed.linkedin.accessToken, parsed.linkedin.personId);
      }
    }
  }, []);

  // Salvar configuração do Instagram
  const saveInstagramConfig = async () => {
    if (!config.instagram.accessToken || !config.instagram.userId) {
      setMessages({ ...messages, instagram: 'Preencha todos os campos obrigatórios' });
      return;
    }

    setLoading({ ...loading, instagram: true });
    
    try {
      // Configurar o serviço
      configureSocialMedia.instagram(config.instagram.accessToken, config.instagram.userId);
      
      // Testar a configuração
      await socialMediaService.getInstagramStats();
      
      const newConfig = {
        ...config,
        instagram: { ...config.instagram, configured: true }
      };
      
      setConfig(newConfig);
      localStorage.setItem('socialMediaConfig', JSON.stringify(newConfig));
      setMessages({ ...messages, instagram: 'Instagram configurado com sucesso!' });
      
      // Limpar mensagem após 3 segundos
      setTimeout(() => {
        setMessages({ ...messages, instagram: '' });
      }, 3000);
      
    } catch (error) {
      setMessages({ ...messages, instagram: 'Erro ao configurar Instagram. Verifique as credenciais.' });
    } finally {
      setLoading({ ...loading, instagram: false });
    }
  };

  // Salvar configuração do LinkedIn
  const saveLinkedInConfig = async () => {
    if (!config.linkedin.accessToken || !config.linkedin.personId) {
      setMessages({ ...messages, linkedin: 'Preencha todos os campos obrigatórios' });
      return;
    }

    setLoading({ ...loading, linkedin: true });
    
    try {
      // Configurar o serviço
      configureSocialMedia.linkedin(config.linkedin.accessToken, config.linkedin.personId);
      
      // Testar a configuração
      await socialMediaService.getLinkedInStats();
      
      const newConfig = {
        ...config,
        linkedin: { ...config.linkedin, configured: true }
      };
      
      setConfig(newConfig);
      localStorage.setItem('socialMediaConfig', JSON.stringify(newConfig));
      setMessages({ ...messages, linkedin: 'LinkedIn configurado com sucesso!' });
      
      // Limpar mensagem após 3 segundos
      setTimeout(() => {
        setMessages({ ...messages, linkedin: '' });
      }, 3000);
      
    } catch (error) {
      setMessages({ ...messages, linkedin: 'Erro ao configurar LinkedIn. Verifique as credenciais.' });
    } finally {
      setLoading({ ...loading, linkedin: false });
    }
  };

  // Carregar estatísticas
  const loadStats = async () => {
    setLoading({ ...loading, stats: true });
    
    try {
      const [instagramStats, linkedinStats] = await Promise.allSettled([
        config.instagram.configured ? socialMediaService.getInstagramStats() : Promise.resolve(null),
        config.linkedin.configured ? socialMediaService.getLinkedInStats() : Promise.resolve(null)
      ]);
      
      setStats({
        instagram: instagramStats.status === 'fulfilled' ? instagramStats.value : null,
        linkedin: linkedinStats.status === 'fulfilled' ? linkedinStats.value : null
      });
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    } finally {
      setLoading({ ...loading, stats: false });
    }
  };

  // Desconectar plataforma
  const disconnectPlatform = (platform: 'instagram' | 'linkedin') => {
    const newConfig = {
      ...config,
      [platform]: {
        accessToken: '',
        userId: platform === 'instagram' ? '' : config.linkedin.personId,
        personId: platform === 'linkedin' ? '' : config.instagram.userId,
        configured: false
      }
    };
    
    setConfig(newConfig);
    localStorage.setItem('socialMediaConfig', JSON.stringify(newConfig));
    setMessages({ ...messages, [platform]: `${platform} desconectado` });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center gap-3 mb-6">
        <FaCog className="text-2xl text-gray-600" />
        <h2 className="text-2xl font-bold text-gray-900">Configurações de Redes Sociais</h2>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Instagram Configuration */}
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <FaInstagram className="text-2xl text-pink-500" />
            <h3 className="text-xl font-semibold text-gray-900">Instagram</h3>
            {config.instagram.configured && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                <FaCheck className="text-xs" /> Conectado
              </span>
            )}
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Token *
              </label>
              <div className="relative">
                <input
                  type={showTokens.instagram ? 'text' : 'password'}
                  value={config.instagram.accessToken}
                  onChange={(e) => setConfig({
                    ...config,
                    instagram: { ...config.instagram, accessToken: e.target.value }
                  })}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  placeholder="Seu Instagram Access Token"
                />
                <button
                  type="button"
                  onClick={() => setShowTokens({ ...showTokens, instagram: !showTokens.instagram })}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showTokens.instagram ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                User ID *
              </label>
              <input
                type="text"
                value={config.instagram.userId}
                onChange={(e) => setConfig({
                  ...config,
                  instagram: { ...config.instagram, userId: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="Seu Instagram User ID"
              />
            </div>
            
            {messages.instagram && (
              <div className={`p-3 rounded-md text-sm ${
                messages.instagram.includes('sucesso') 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {messages.instagram}
              </div>
            )}
            
            <div className="flex gap-3">
              <button
                onClick={saveInstagramConfig}
                disabled={loading.instagram}
                className="flex-1 bg-pink-500 hover:bg-pink-600 disabled:bg-pink-300 text-white px-4 py-2 rounded-md font-medium flex items-center justify-center gap-2 transition-colors"
              >
                {loading.instagram ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                ) : (
                  <FaSave />
                )}
                {config.instagram.configured ? 'Atualizar' : 'Conectar'}
              </button>
              
              {config.instagram.configured && (
                <button
                  onClick={() => disconnectPlatform('instagram')}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <FaTimes /> Desconectar
                </button>
              )}
            </div>
          </div>
        </div>

        {/* LinkedIn Configuration */}
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-center gap-3 mb-4">
            <FaLinkedin className="text-2xl text-blue-600" />
            <h3 className="text-xl font-semibold text-gray-900">LinkedIn</h3>
            {config.linkedin.configured && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                <FaCheck className="text-xs" /> Conectado
              </span>
            )}
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Access Token *
              </label>
              <div className="relative">
                <input
                  type={showTokens.linkedin ? 'text' : 'password'}
                  value={config.linkedin.accessToken}
                  onChange={(e) => setConfig({
                    ...config,
                    linkedin: { ...config.linkedin, accessToken: e.target.value }
                  })}
                  className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Seu LinkedIn Access Token"
                />
                <button
                  type="button"
                  onClick={() => setShowTokens({ ...showTokens, linkedin: !showTokens.linkedin })}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showTokens.linkedin ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Person ID *
              </label>
              <input
                type="text"
                value={config.linkedin.personId}
                onChange={(e) => setConfig({
                  ...config,
                  linkedin: { ...config.linkedin, personId: e.target.value }
                })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Seu LinkedIn Person ID"
              />
            </div>
            
            {messages.linkedin && (
              <div className={`p-3 rounded-md text-sm ${
                messages.linkedin.includes('sucesso') 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {messages.linkedin}
              </div>
            )}
            
            <div className="flex gap-3">
              <button
                onClick={saveLinkedInConfig}
                disabled={loading.linkedin}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-4 py-2 rounded-md font-medium flex items-center justify-center gap-2 transition-colors"
              >
                {loading.linkedin ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                ) : (
                  <FaSave />
                )}
                {config.linkedin.configured ? 'Atualizar' : 'Conectar'}
              </button>
              
              {config.linkedin.configured && (
                <button
                  onClick={() => disconnectPlatform('linkedin')}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  <FaTimes /> Desconectar
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Estatísticas */}
      {(config.instagram.configured || config.linkedin.configured) && (
        <div className="mt-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Estatísticas das Redes Sociais</h3>
            <button
              onClick={loadStats}
              disabled={loading.stats}
              className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md font-medium flex items-center gap-2 transition-colors"
            >
              {loading.stats ? (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                'Atualizar'
              )}
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {config.instagram.configured && stats.instagram && (
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <FaInstagram className="text-pink-500" />
                  <h4 className="font-semibold text-gray-900">Instagram</h4>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Seguidores:</span>
                    <div className="font-semibold text-gray-900">{stats.instagram.followers?.toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Posts:</span>
                    <div className="font-semibold text-gray-900">{stats.instagram.posts}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Seguindo:</span>
                    <div className="font-semibold text-gray-900">{stats.instagram.following}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Engajamento:</span>
                    <div className="font-semibold text-gray-900">{stats.instagram.engagement_rate}%</div>
                  </div>
                </div>
              </div>
            )}
            
            {config.linkedin.configured && stats.linkedin && (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <FaLinkedin className="text-blue-600" />
                  <h4 className="font-semibold text-gray-900">LinkedIn</h4>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Conexões:</span>
                    <div className="font-semibold text-gray-900">{stats.linkedin.connections?.toLocaleString()}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Seguidores:</span>
                    <div className="font-semibold text-gray-900">{stats.linkedin.followers}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Posts:</span>
                    <div className="font-semibold text-gray-900">{stats.linkedin.posts}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Visualizações:</span>
                    <div className="font-semibold text-gray-900">{stats.linkedin.profile_views}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Instruções */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-blue-900 mb-2">Como obter as credenciais:</h4>
        <div className="text-sm text-blue-800 space-y-2">
          <div>
            <strong>Instagram:</strong> Acesse o Facebook Developers, crie um app, configure Instagram Basic Display API e obtenha o Access Token e User ID.
          </div>
          <div>
            <strong>LinkedIn:</strong> Acesse LinkedIn Developers, crie um app, configure as permissões necessárias e obtenha o Access Token e Person ID.
          </div>
          <div className="mt-3 text-xs text-blue-600">
            <strong>Nota:</strong> Esta é uma versão de demonstração. Para uso em produção, implemente OAuth 2.0 adequado e armazene tokens de forma segura.
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaConfig;