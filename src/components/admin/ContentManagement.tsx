import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaImage, FaTags, FaCalendar, FaSave, FaTimes } from 'react-icons/fa';

interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: 'juridico' | 'noticias' | 'dicas' | 'artigos';
  tags: string[];
  status: 'published' | 'draft';
  publishDate: string;
  author: string;
  imageUrl?: string;
  views: number;
  featured: boolean;
}

interface Advertisement {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl: string;
  position: 'sidebar' | 'header' | 'footer' | 'between-posts';
  active: boolean;
  startDate: string;
  endDate: string;
}

const ContentManagement: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'posts' | 'ads'>('posts');
  const [posts, setPosts] = useState<Post[]>([
    {
      id: '1',
      title: 'Direitos do Consumidor: O que você precisa saber',
      content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      excerpt: 'Conheça seus direitos como consumidor e saiba como se proteger.',
      category: 'juridico',
      tags: ['direito do consumidor', 'proteção'],
      status: 'published',
      publishDate: '2024-01-15',
      author: 'Gabriela Schiavi',
      views: 245,
      featured: true
    },
    {
      id: '2',
      title: 'Mudanças na Lei Trabalhista 2024',
      content: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      excerpt: 'Principais alterações na legislação trabalhista para este ano.',
      category: 'noticias',
      tags: ['direito trabalhista', 'legislação'],
      status: 'draft',
      publishDate: '2024-01-20',
      author: 'Gabriela Schiavi',
      views: 0,
      featured: false
    }
  ]);

  const [advertisements, setAdvertisements] = useState<Advertisement[]>([
    {
      id: '1',
      title: 'Banner Principal',
      imageUrl: '/api/placeholder/300/200',
      linkUrl: 'https://example.com',
      position: 'header',
      active: true,
      startDate: '2024-01-01',
      endDate: '2024-12-31'
    }
  ]);

  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [editingAd, setEditingAd] = useState<Advertisement | null>(null);
  const [showPostModal, setShowPostModal] = useState(false);
  const [showAdModal, setShowAdModal] = useState(false);

  const handleCreatePost = () => {
    const newPost: Post = {
      id: Date.now().toString(),
      title: '',
      content: '',
      excerpt: '',
      category: 'juridico',
      tags: [],
      status: 'draft',
      publishDate: new Date().toISOString().split('T')[0],
      author: 'Gabriela Schiavi',
      views: 0,
      featured: false
    };
    setEditingPost(newPost);
    setShowPostModal(true);
  };

  const handleSavePost = () => {
    if (!editingPost) return;
    
    if (editingPost.id && posts.find(p => p.id === editingPost.id)) {
      setPosts(posts.map(p => p.id === editingPost.id ? editingPost : p));
    } else {
      setPosts([...posts, { ...editingPost, id: Date.now().toString() }]);
    }
    
    setEditingPost(null);
    setShowPostModal(false);
  };

  const handleDeletePost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  const handleCreateAd = () => {
    const newAd: Advertisement = {
      id: Date.now().toString(),
      title: '',
      imageUrl: '',
      linkUrl: '',
      position: 'sidebar',
      active: true,
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    setEditingAd(newAd);
    setShowAdModal(true);
  };

  const handleSaveAd = () => {
    if (!editingAd) return;
    
    if (editingAd.id && advertisements.find(a => a.id === editingAd.id)) {
      setAdvertisements(advertisements.map(a => a.id === editingAd.id ? editingAd : a));
    } else {
      setAdvertisements([...advertisements, { ...editingAd, id: Date.now().toString() }]);
    }
    
    setEditingAd(null);
    setShowAdModal(false);
  };

  const handleDeleteAd = (id: string) => {
    setAdvertisements(advertisements.filter(a => a.id !== id));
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

  const getPositionColor = (position: string) => {
    const colors = {
      sidebar: 'bg-blue-100 text-blue-800',
      header: 'bg-green-100 text-green-800',
      footer: 'bg-yellow-100 text-yellow-800',
      'between-posts': 'bg-purple-100 text-purple-800'
    };
    return colors[position as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-neutral-800">Gerenciamento de Conteúdos</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveSection('posts')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              activeSection === 'posts'
                ? 'bg-primary-500 text-white'
                : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
            }`}
          >
            Posts
          </button>
          <button
            onClick={() => setActiveSection('ads')}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              activeSection === 'ads'
                ? 'bg-primary-500 text-white'
                : 'bg-neutral-200 text-neutral-700 hover:bg-neutral-300'
            }`}
          >
            Anúncios
          </button>
        </div>
      </div>

      {/* Posts Section */}
      {activeSection === 'posts' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-neutral-800">Posts do Blog</h3>
            <button
              onClick={handleCreatePost}
              className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-all duration-200"
            >
              <FaPlus className="text-sm" />
              <span>Novo Post</span>
            </button>
          </div>

          <div className="grid gap-4">
            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl shadow-lg p-6 border border-neutral-200">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="text-lg font-semibold text-neutral-800">{post.title}</h4>
                      {post.featured && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Destaque</span>
                      )}
                    </div>
                    <p className="text-neutral-600 text-sm mb-3">{post.excerpt}</p>
                    <div className="flex items-center space-x-4 text-sm text-neutral-500">
                      <span className={`px-2 py-1 rounded-full text-xs ${getCategoryColor(post.category)}`}>
                        {post.category}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        post.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {post.status === 'published' ? 'Publicado' : 'Rascunho'}
                      </span>
                      <span className="flex items-center space-x-1">
                        <FaEye className="text-xs" />
                        <span>{post.views}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FaCalendar className="text-xs" />
                        <span>{new Date(post.publishDate).toLocaleDateString('pt-BR')}</span>
                      </span>
                    </div>
                    {post.tags.length > 0 && (
                      <div className="flex items-center space-x-1 mt-2">
                        <FaTags className="text-xs text-neutral-400" />
                        <div className="flex flex-wrap gap-1">
                          {post.tags.map((tag, index) => (
                            <span key={index} className="bg-neutral-100 text-neutral-600 text-xs px-2 py-1 rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => {
                        setEditingPost(post);
                        setShowPostModal(true);
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-200"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeletePost(post.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all duration-200"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ads Section */}
      {activeSection === 'ads' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-neutral-800">Anúncios</h3>
            <button
              onClick={handleCreateAd}
              className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-all duration-200"
            >
              <FaPlus className="text-sm" />
              <span>Novo Anúncio</span>
            </button>
          </div>

          <div className="grid gap-4">
            {advertisements.map((ad) => (
              <div key={ad.id} className="bg-white rounded-xl shadow-lg p-6 border border-neutral-200">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-neutral-800 mb-2">{ad.title}</h4>
                    <div className="flex items-center space-x-4 text-sm text-neutral-500 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${getPositionColor(ad.position)}`}>
                        {ad.position}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        ad.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {ad.active ? 'Ativo' : 'Inativo'}
                      </span>
                    </div>
                    <div className="text-sm text-neutral-600">
                      <p>Período: {new Date(ad.startDate).toLocaleDateString('pt-BR')} - {new Date(ad.endDate).toLocaleDateString('pt-BR')}</p>
                      <p>Link: {ad.linkUrl}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => {
                        setEditingAd(ad);
                        setShowAdModal(true);
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-200"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDeleteAd(ad.id)}
                      className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all duration-200"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Post Modal */}
      {showPostModal && editingPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-neutral-800">
                  {editingPost.id && posts.find(p => p.id === editingPost.id) ? 'Editar Post' : 'Novo Post'}
                </h3>
                <button
                  onClick={() => {
                    setShowPostModal(false);
                    setEditingPost(null);
                  }}
                  className="p-2 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-lg"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Título</label>
                  <input
                    type="text"
                    value={editingPost.title}
                    onChange={(e) => setEditingPost({...editingPost, title: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Resumo</label>
                  <input
                    type="text"
                    value={editingPost.excerpt}
                    onChange={(e) => setEditingPost({...editingPost, excerpt: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Conteúdo</label>
                  <textarea
                    value={editingPost.content}
                    onChange={(e) => setEditingPost({...editingPost, content: e.target.value})}
                    rows={8}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Categoria</label>
                    <select
                      value={editingPost.category}
                      onChange={(e) => setEditingPost({...editingPost, category: e.target.value as any})}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="juridico">Jurídico</option>
                      <option value="noticias">Notícias</option>
                      <option value="dicas">Dicas</option>
                      <option value="artigos">Artigos</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Status</label>
                    <select
                      value={editingPost.status}
                      onChange={(e) => setEditingPost({...editingPost, status: e.target.value as any})}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="draft">Rascunho</option>
                      <option value="published">Publicado</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Tags (separadas por vírgula)</label>
                  <input
                    type="text"
                    value={editingPost.tags.join(', ')}
                    onChange={(e) => setEditingPost({...editingPost, tags: e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag)})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="featured"
                    checked={editingPost.featured}
                    onChange={(e) => setEditingPost({...editingPost, featured: e.target.checked})}
                    className="mr-2"
                  />
                  <label htmlFor="featured" className="text-sm font-medium text-neutral-700">Post em destaque</label>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-neutral-200">
                <button
                  onClick={() => {
                    setShowPostModal(false);
                    setEditingPost(null);
                  }}
                  className="px-4 py-2 text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100 rounded-lg transition-all duration-200"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSavePost}
                  className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-all duration-200"
                >
                  <FaSave className="text-sm" />
                  <span>Salvar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ad Modal */}
      {showAdModal && editingAd && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-neutral-800">
                  {editingAd.id && advertisements.find(a => a.id === editingAd.id) ? 'Editar Anúncio' : 'Novo Anúncio'}
                </h3>
                <button
                  onClick={() => {
                    setShowAdModal(false);
                    setEditingAd(null);
                  }}
                  className="p-2 text-neutral-500 hover:text-neutral-700 hover:bg-neutral-100 rounded-lg"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Título</label>
                  <input
                    type="text"
                    value={editingAd.title}
                    onChange={(e) => setEditingAd({...editingAd, title: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">URL da Imagem</label>
                  <input
                    type="text"
                    value={editingAd.imageUrl}
                    onChange={(e) => setEditingAd({...editingAd, imageUrl: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Link de Destino</label>
                  <input
                    type="text"
                    value={editingAd.linkUrl}
                    onChange={(e) => setEditingAd({...editingAd, linkUrl: e.target.value})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Posição</label>
                  <select
                    value={editingAd.position}
                    onChange={(e) => setEditingAd({...editingAd, position: e.target.value as any})}
                    className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="sidebar">Barra Lateral</option>
                    <option value="header">Cabeçalho</option>
                    <option value="footer">Rodapé</option>
                    <option value="between-posts">Entre Posts</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Data Início</label>
                    <input
                      type="date"
                      value={editingAd.startDate}
                      onChange={(e) => setEditingAd({...editingAd, startDate: e.target.value})}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Data Fim</label>
                    <input
                      type="date"
                      value={editingAd.endDate}
                      onChange={(e) => setEditingAd({...editingAd, endDate: e.target.value})}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="active"
                    checked={editingAd.active}
                    onChange={(e) => setEditingAd({...editingAd, active: e.target.checked})}
                    className="mr-2"
                  />
                  <label htmlFor="active" className="text-sm font-medium text-neutral-700">Anúncio ativo</label>
                </div>
              </div>

              <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-neutral-200">
                <button
                  onClick={() => {
                    setShowAdModal(false);
                    setEditingAd(null);
                  }}
                  className="px-4 py-2 text-neutral-600 hover:text-neutral-800 hover:bg-neutral-100 rounded-lg transition-all duration-200"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSaveAd}
                  className="flex items-center space-x-2 bg-primary-500 text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-all duration-200"
                >
                  <FaSave className="text-sm" />
                  <span>Salvar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentManagement;