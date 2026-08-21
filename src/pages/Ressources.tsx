import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { Search, Filter, Calendar, Eye, Lock, ArrowRight, Check } from 'lucide-react';
import { articles as fallbackArticles, ARTICLE_CATEGORIES, ARTICLE_THEMATICS, type ArticleCategory, type FormationThematic } from '@/data/articles';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { getPublicArticles, type PublicArticle } from '@/lib/admin-api';
import { useAccess } from '@/context/AccessContext';

// Type unifié pour afficher les articles (API ou fallback)
interface DisplayArticle {
  id: string | number;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  image_url: string | null;
  category: string;
  thematic?: string;
  isPremium: boolean;
  isPublished: boolean;
  publishedAt: string;
  views?: number;
  readingTime?: number;
}

// Convertir un article API en format d'affichage
function apiToDisplay(a: PublicArticle): DisplayArticle {
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    image_url: a.image_url,
    category: a.category || 'reglementation',
    thematic: a.thematic || '',
    isPremium: a.is_premium,
    isPublished: true,
    publishedAt: a.created_at,
    readingTime: a.reading_time,
  };
}

// Convertir un article TS fallback en format d'affichage
function tsToDisplay(a: typeof fallbackArticles[0]): DisplayArticle {
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    content: a.content,
    image_url: a.coverImageUrl || null,
    category: a.category,
    thematic: a.thematic,
    isPremium: a.isPremium,
    isPublished: a.isPublished,
    publishedAt: a.publishedAt,
    views: a.views,
  };
}

export default function Ressources() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'all'>('all');
  const [selectedThematic, setSelectedThematic] = useState<FormationThematic | 'all'>('all');
  const [articles, setArticles] = useState<DisplayArticle[]>(() => fallbackArticles.map(tsToDisplay));
  const { hasArticleAccess } = useAccess();

  // Charger les articles depuis l'API au montage
  useEffect(() => {
    async function loadFromApi() {
      try {
        const res = await getPublicArticles({ limit: 100 });
        if (res.articles && res.articles.length > 0) {
          setArticles(res.articles.map(apiToDisplay));
        }
        // Si l'API retourne 0 articles, on garde le fallback
      } catch {
        // En cas d'erreur API, on garde le fallback TS
      }
    }
    loadFromApi();
  }, []);

  const filteredArticles = useMemo(() => {
    return articles
      .filter(article => {
        // Search filter
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          if (
            !article.title.toLowerCase().includes(query) &&
            !article.excerpt.toLowerCase().includes(query)
          ) {
            return false;
          }
        }
        // Category filter
        if (selectedCategory !== 'all' && article.category !== selectedCategory) {
          return false;
        }
        // Thematic filter
        if (selectedThematic !== 'all' && article.thematic && article.thematic !== selectedThematic) {
          return false;
        }
        return true;
      })
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }, [articles, searchQuery, selectedCategory, selectedThematic]);

  const topArticles = useMemo(() => {
    return [...articles]
      .filter(a => a.isPublished)
      .sort((a, b) => (b.views || 0) - (a.views || 0))
      .slice(0, 5);
  }, [articles]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getCategoryLabel = (key: string) => {
    return ARTICLE_CATEGORIES.find(c => c.key === key)?.label || key;
  };

  const getThematicLabel = (key: string) => {
    return ARTICLE_THEMATICS.find(t => t.key === key)?.label || key;
  };

  return (
    <div className="min-h-screen bg-night-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-night-800">
        <div className="absolute inset-0 bg-gradient-to-br from-night-950 via-night-900 to-night-950" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-400/5 rounded-full blur-3xl" />
        
        <div className="container-site relative px-6 pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Badge className="mb-6 bg-amber-400/10 text-amber-400 border-amber-400/20">
              Ressources
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-ivory-50 mb-6">
              Actualités et{' '}
              <span className="text-gradient">réglementation</span>
            </h1>
            <p className="text-lg text-ivory-300 max-w-2xl">
              Restez informé des dernières évolutions réglementaires, des bonnes pratiques 
              de prévention et des actualités du secteur de la prévention des risques BTP.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="container-site px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Main Column */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <div className="mb-10 space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ivory-500" />
                <Input
                  type="text"
                  placeholder="Rechercher un article..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 bg-night-900 border-night-700 text-ivory-50 placeholder:text-ivory-500 focus:border-amber-400/50"
                />
              </div>

              {/* Filters */}
              <div className="flex flex-wrap gap-4">
                {/* Category Filter */}
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-ivory-500" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value as ArticleCategory | 'all')}
                    className="bg-night-900 border border-night-700 text-ivory-50 rounded-lg px-4 py-2 focus:border-amber-400/50 focus:outline-none"
                  >
                    <option value="all">Toutes catégories</option>
                    {ARTICLE_CATEGORIES.map(cat => (
                      <option key={cat.key} value={cat.key}>{cat.label}</option>
                    ))}
                  </select>
                </div>

                {/* Thematic Filter */}
                <div className="flex items-center gap-2">
                  <select
                    value={selectedThematic}
                    onChange={(e) => setSelectedThematic(e.target.value as FormationThematic | 'all')}
                    className="bg-night-900 border border-night-700 text-ivory-50 rounded-lg px-4 py-2 focus:border-amber-400/50 focus:outline-none"
                  >
                    <option value="all">Toutes thématiques</option>
                    {ARTICLE_THEMATICS.map(them => (
                      <option key={them.key} value={them.key}>{them.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Results count */}
              <p className="text-sm text-ivory-500">
                {filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''} trouvé{filteredArticles.length > 1 ? 's' : ''}
              </p>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Card className="h-full bg-night-900 border-night-700 hover:border-amber-400/30 transition-colors group">
                    <CardHeader className="pb-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className="bg-night-800 text-ivory-300 border-night-700 text-xs">
                          {getCategoryLabel(article.category)}
                        </Badge>
                        <Badge className="bg-night-800 text-ivory-300 border-night-700 text-xs">
                          {getThematicLabel(article.thematic || 'plomb')}
                        </Badge>
                        {article.isPremium && (
                          <>
                            {hasArticleAccess({ thematic: article.thematic || '', isPremium: article.isPremium }) ? (
                              <Badge className="bg-green-400/10 text-green-400 border-green-400/20 text-xs">
                                <Check className="w-3 h-3 mr-1" />
                                Débloqué
                              </Badge>
                            ) : (
                              <Badge className="bg-amber-400/10 text-amber-400 border-amber-400/20 text-xs">
                                <Lock className="w-3 h-3 mr-1" />
                                Premium
                              </Badge>
                            )}
                          </>
                        )}
                      </div>
                      <h2 className="text-xl font-display font-semibold text-ivory-50 group-hover:text-amber-400 transition-colors line-clamp-2">
                        {article.title}
                      </h2>
                    </CardHeader>
                    <CardContent className="pb-4">
                      <p className="text-ivory-300 text-sm line-clamp-3">
                        {article.excerpt}
                      </p>
                      <div className="flex items-center gap-4 mt-4 text-xs text-ivory-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(article.publishedAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {article.views}
                        </span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Link to={`/ressources/${article.slug}`} className="w-full">
                        <Button 
                          variant="outline" 
                          className="w-full border-night-700 text-ivory-300 hover:bg-amber-400/10 hover:border-amber-400/30 hover:text-amber-400"
                        >
                          Lire l'article
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.article>
              ))}
            </div>

            {filteredArticles.length === 0 && (
              <div className="text-center py-16">
                <p className="text-ivory-500 text-lg">Aucun article ne correspond à vos critères.</p>
                <Button 
                  variant="outline" 
                  className="mt-4 border-night-700 text-ivory-300 hover:bg-amber-400/10"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                    setSelectedThematic('all');
                  }}
                >
                  Réinitialiser les filtres
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-8">
              <h3 className="text-lg font-display font-semibold text-ivory-50 mb-4">
                Articles les plus lus
              </h3>
              <div className="space-y-4">
                {topArticles.map((article, index) => (
                  <Link 
                    key={article.id} 
                    to={`/ressources/${article.slug}`}
                    className="block p-4 bg-night-900 border border-night-700 rounded-lg hover:border-amber-400/30 transition-colors group"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-amber-400/10 text-amber-400 rounded-full text-sm font-semibold">
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-ivory-50 group-hover:text-amber-400 transition-colors line-clamp-2">
                          {article.title}
                        </h4>
                        <p className="text-xs text-ivory-500 mt-1">
                          {article.views} vues
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
