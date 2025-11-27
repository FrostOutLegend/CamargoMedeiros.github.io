import React, { useState, useEffect } from 'react';
import { FaEye, FaHeart, FaShare, FaComment, FaCalendar, FaTags, FaUser, FaSearch, FaFilter, FaTimes, FaBlog, FaTag } from 'react-icons/fa';

interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: 'juridico' | 'noticias' | 'dicas' | 'artigos';
  status: 'published';
  publishDate: string;
  tags: string[];
  imageUrl?: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  author: string;
  featured: boolean;
}

interface Advertisement {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl: string;
  position: 'sidebar' | 'header' | 'footer' | 'between-posts';
  active: boolean;
}

const ContentArea: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<Post[]>([]);
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'juridico' | 'noticias' | 'dicas' | 'artigos'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showViewModal, setShowViewModal] = useState(false);
  const [viewingPost, setViewingPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Simular dados iniciais
  useEffect(() => {
    const mockPosts: Post[] = [
      {
        id: '1',
        title: 'Direitos do Consumidor: O que você precisa saber',
        content: 'O Código de Defesa do Consumidor (CDC) é uma das principais legislações que protegem os direitos dos consumidores no Brasil. Criado em 1990, o CDC estabelece normas de proteção e defesa do consumidor, de ordem pública e interesse social. Entre os principais direitos garantidos estão: o direito à informação clara e adequada sobre produtos e serviços, o direito de escolha, o direito à segurança, o direito de ser ouvido pelos órgãos públicos, o direito à reparação de danos e o direito à educação para o consumo. É importante conhecer esses direitos para poder exercê-los quando necessário.',
        excerpt: 'Conheça seus direitos como consumidor e saiba como se proteger no mercado.',
        category: 'juridico',
        status: 'published',
        publishDate: '2024-01-15',
        tags: ['Direito do Consumidor', 'CDC', 'Proteção'],
        imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDQwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjE1MCIgeT0iNzUiIHdpZHRoPSIxMDAiIGhlaWdodD0iNTAiIGZpbGw9IiNEMUQ1REIiLz4KPHR5cGUgeD0iMjAwIiB5PSIxMDUiIGZpbGw9IiM2QjczODAiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+SW1hZ2VtPC90ZXh0Pgo8L3N2Zz4K',
        views: 1250,
        likes: 89,
        comments: 23,
        shares: 45,
        author: 'Dra. Gabriela Santos',
        featured: true
      },
      {
        id: '2',
        title: 'Mudanças na CLT: O que mudou em 2024',
        content: 'A Consolidação das Leis do Trabalho (CLT) passou por importantes atualizações em 2024. Entre as principais mudanças estão: novas regras para o trabalho remoto, alterações nos contratos de trabalho intermitente, modificações nas normas de segurança do trabalho e atualizações nas regras de férias e licenças. É fundamental que tanto empregadores quanto empregados estejam cientes dessas mudanças para garantir o cumprimento da legislação trabalhista.',
        excerpt: 'Descubra as principais alterações na legislação trabalhista de 2024.',
        category: 'juridico',
        status: 'published',
        publishDate: '2024-01-10',
        tags: ['CLT', 'Direito Trabalhista', 'Legislação'],
        views: 980,
        likes: 67,
        comments: 18,
        shares: 32,
        author: 'Dr. Carlos Mendes',
        featured: false
      },
      {
        id: '3',
        title: 'Como escolher o melhor advogado para seu caso',
        content: 'Escolher o advogado certo pode fazer toda a diferença no resultado do seu processo. Aqui estão algumas dicas importantes: verifique a especialização do profissional na área do seu caso, consulte a situação junto à OAB, peça referências de outros clientes, avalie a experiência e histórico de sucesso, considere a localização do escritório, discuta honorários e formas de pagamento, e observe a comunicação e disponibilidade do advogado.',
        excerpt: 'Dicas essenciais para encontrar o advogado ideal para suas necessidades jurídicas.',
        category: 'dicas',
        status: 'published',
        publishDate: '2024-01-08',
        tags: ['Advocacia', 'Dicas', 'Orientação'],
        views: 756,
        likes: 45,
        comments: 12,
        shares: 28,
        author: 'Dra. Gabriela Santos',
        featured: false
      }
    ];

    const mockAds: Advertisement[] = [
      {
        id: '1',
        title: 'Consultoria Jurídica Especializada',
        imageUrl: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDMwMCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iMTUwIiBmaWxsPSIjRjNGNEY2Ii8+CjxyZWN0IHg9IjEwMCIgeT0iNTAiIHdpZHRoPSIxMDAiIGhlaWdodD0iNTAiIGZpbGw9IiNEMUQ1REIiLz4KPHR5cGUgeD0iMTUwIiB5PSI4MCIgZmlsbD0iIzZCNzM4MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BbnVuY2lvPC90ZXh0Pgo8L3N2Zz4K',
        linkUrl: '#',
        position: 'sidebar',
        active: true
      }
    ];
    
    setPosts(mockPosts);
    setFilteredPosts(mockPosts);
    setAdvertisements(mockAds);
  }, []);

  // Filtros e busca
  useEffect(() => {
    let filtered = posts;
    
    // Filtrar por categoria
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category === selectedCategory);
    }
    
    // Filtrar por termo de busca
    if (searchTerm) {
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    setFilteredPosts(filtered);
  }, [posts, selectedCategory, searchTerm]);

  const handleViewPost = (post: Post) => {
    // Incrementar visualizações
    setPosts(posts.map(p => p.id === post.id ? { ...p, views: p.views + 1 } : p));
    setViewingPost(post);
    setShowViewModal(true);
  };

  const handleLikePost = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      juridico: 'bg-blue-100 text-blue-800',
      noticias: 'bg-green-100 text-green-800',
      dicas: 'bg-yellow-100 text-yellow-800',
      artigos: 'bg-purple-100 text-purple-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getCategoryName = (category: string) => {
    const names = {
      juridico: 'Jurídico',
      noticias: 'Notícias',
      dicas: 'Dicas',
      artigos: 'Artigos'
    };
    return names[category as keyof typeof names] || category;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Área de Conteúdos</h1>
              <p className="text-gray-600">Explore nossos artigos, notícias e dicas jurídicas</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <FaSearch className="text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar conteúdos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {[
                { key: 'all', label: 'Todos', icon: FaFilter },
                { key: 'juridico', label: 'Jurídico', icon: FaUser },
                { key: 'noticias', label: 'Notícias', icon: FaComment },
                { key: 'dicas', label: 'Dicas', icon: FaTags },
                { key: 'artigos', label: 'Artigos', icon: FaBlog }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.key}
                    onClick={() => setSelectedCategory(tab.key as any)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                      selectedCategory === tab.key
                        ? 'border-pink-500 text-pink-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon /> {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map(post => (
            <div key={post.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              {post.imageUrl && (
                <div className="h-48 bg-gray-200 flex items-center justify-center">
                  <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                </div>
              )}
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(post.category)}`}>
                    {getCategoryName(post.category)}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <FaEye /> {post.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaHeart /> {post.likes}
                    </span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                
                <div className="flex items-center gap-2 mb-4">
                  <FaCalendar className="text-gray-400 text-xs" />
                  <span className="text-xs text-gray-500">{formatDate(post.publishDate)}</span>
                </div>
                
                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs flex items-center gap-1">
                        <FaTag className="text-xs" /> {tag}
                      </span>
                    ))}
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewPost(post)}
                      className="text-gray-600 hover:text-pink-600 p-2 rounded transition-colors"
                      title="Visualizar"
                    >
                      <FaEye />
                    </button>
                    <button
                      onClick={() => handleLikePost(post.id)}
                      className="text-gray-600 hover:text-red-600 p-2 rounded transition-colors"
                      title="Curtir"
                    >
                      <FaHeart />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <FaComment /> {post.comments}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaShare /> {post.shares}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="col-span-full text-center py-12">
            <FaBlog className="mx-auto text-gray-400 text-6xl mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum conteúdo encontrado</h3>
            <p className="text-gray-600">Tente ajustar os filtros ou termo de busca.</p>
          </div>
        )}
      </div>

      {/* Modal de Visualização */}
      {showViewModal && viewingPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{viewingPost.title}</h2>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <FaTimes />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Metadados do Post */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(viewingPost.category)}`}>
                      {getCategoryName(viewingPost.category)}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FaCalendar />
                      <span>{formatDate(viewingPost.publishDate)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <FaUser />
                      <span>{viewingPost.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <FaEye /> {viewingPost.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaHeart /> {viewingPost.likes}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaComment /> {viewingPost.comments}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaShare /> {viewingPost.shares}
                    </span>
                  </div>
                </div>

                {/* Imagem do Post */}
                {viewingPost.imageUrl && (
                  <div className="rounded-lg overflow-hidden">
                    <img src={viewingPost.imageUrl} alt={viewingPost.title} className="w-full h-64 object-cover" />
                  </div>
                )}

                {/* Conteúdo do Post */}
                <div className="prose max-w-none">
                  <p className="text-gray-600 text-lg mb-4">{viewingPost.excerpt}</p>
                  <div className="text-gray-800 whitespace-pre-wrap">{viewingPost.content}</div>
                </div>

                {/* Tags */}
                {viewingPost.tags.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Tags:</h4>
                    <div className="flex flex-wrap gap-2">
                      {viewingPost.tags.map(tag => (
                        <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                          <FaTag className="text-xs" /> {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentArea;