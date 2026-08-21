import { useParams, Link, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Eye, Lock, Copy, Linkedin, Twitter, Shield, Check, ExternalLink } from 'lucide-react';
import { articles as fallbackArticles, ARTICLE_CATEGORIES, ARTICLE_THEMATICS, type Article } from '@/data/articles';
import { useAccess } from '@/context/AccessContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { toast } from 'sonner';
import { STRIPE_PRICE_IDS } from '@/config/stripe';
import { getPublicArticle, type PublicArticleDetail } from '@/lib/admin-api';

const API_BASE = '/api';

// Type unifié pour l'article affiché
interface DisplayArticle {
  id: string | number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image_url: string | null;
  category: string;
  thematic?: string;
  isPremium: boolean;
  isPublished: boolean;
  publishedAt: string;
  views?: number;
  sources?: { label: string; url: string }[];
}

// Convertir un article API en format d'affichage
function apiToDisplay(a: PublicArticleDetail): DisplayArticle {
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    content: a.content,
    image_url: a.image_url,
    category: a.category || 'reglementation',
    isPremium: a.is_premium,
    isPublished: true,
    publishedAt: a.created_at,
  };
}

// Convertir un article TS fallback en format d'affichage
function tsToDisplay(a: Article): DisplayArticle {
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
    sources: a.sources,
  };
}

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { hasArticleAccess } = useAccess();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isCopied, setIsCopied] = useState(false);
  const [viewIncremented, setViewIncremented] = useState(false);
  const [article, setArticle] = useState<DisplayArticle | null>(() => {
    const fallback = fallbackArticles.find(a => a.slug === slug);
    return fallback ? tsToDisplay(fallback) : null;
  });

  // Charger l'article depuis l'API
  useEffect(() => {
    async function loadFromApi() {
      if (!slug) return;
      try {
        const apiArticle = await getPublicArticle(slug);
        if (apiArticle) {
          setArticle(apiToDisplay(apiArticle));
        }
        // Si l'API ne retourne rien, on garde le fallback
      } catch {
        // En cas d'erreur API, on garde le fallback TS
      }
    }
    loadFromApi();
  }, [slug]);

  useEffect(() => {
    if (article && !viewIncremented && hasArticleAccess({ thematic: article.thematic || '', isPremium: article.isPremium })) {
      // Increment view count (in production, this would be an API call)
      setViewIncremented(true);
    }
  }, [article, viewIncremented]);

  // Anti-copy protection
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.article-content')) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.article-content')) {
        // Block Ctrl+C, Ctrl+A, Ctrl+U, Ctrl+P, F12
        if (
          (e.ctrlKey && ['c', 'a', 'u', 'p', 's'].includes(e.key.toLowerCase())) ||
          e.key === 'F12' ||
          (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(e.key.toLowerCase()))
        ) {
          e.preventDefault();
          toast.error('La copie du contenu est protégée');
        }
      }
    };

    const handleSelectStart = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest('.article-content')) {
        e.preventDefault();
      }
    };

    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.article-content')) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('selectstart', handleSelectStart);
    document.addEventListener('dragstart', handleDragStart);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('selectstart', handleSelectStart);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  if (!article) {
    return (
      <div className="min-h-screen bg-night-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-ivory-50 mb-4">Article introuvable</h1>
          <Link to="/ressources">
            <Button variant="outline" className="border-night-700 text-ivory-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux ressources
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const hasAccess = hasArticleAccess({ thematic: article.thematic || '', isPremium: article.isPremium });
  const getCategoryLabel = (key: string) => ARTICLE_CATEGORIES.find(c => c.key === key)?.label || key;
  const getThematicLabel = (key: string) => ARTICLE_THEMATICS.find(t => t.key === key)?.label || key;

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const text = article.title;
    
    switch (platform) {
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        setIsCopied(true);
        toast.success('Lien copié !');
        setTimeout(() => setIsCopied(false), 2000);
        break;
    }
  };

  const handleBuyFormation = async () => {
    if (!user) {
      navigate(`/login?redirect=/ressources/${slug}`);
      return;
    }
    try {
      const priceId = STRIPE_PRICE_IDS.essentiel;
      if (!priceId) {
        toast.error('Prix non configuré');
        return;
      }

      const token = localStorage.getItem('prorisk_token');
      const response = await fetch(`${API_BASE}/create-checkout-session`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          priceId,
          mode: 'payment',
          metadata: {
            type: 'formation',
            formationKey: `${article.thematic || 'plomb'}-essentiel`,
            theme: article.thematic || 'plomb',
            niveau: 'essentiel'
          }
        })
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error(data.error || 'Erreur lors de la création de la session');
      }
    } catch {
      toast.error('Erreur de connexion');
    }
  };

  const handleBuyPass24h = async () => {
    if (!user) {
      navigate(`/login?redirect=/ressources/${slug}`);
      return;
    }
    try {
      const priceId = STRIPE_PRICE_IDS.pass24h;
      if (!priceId) {
        toast.error('Prix non configuré');
        return;
      }

      const token = localStorage.getItem('prorisk_token');
      const response = await fetch(`${API_BASE}/create-checkout-session`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          priceId,
          mode: 'payment',
          metadata: {
            type: 'pass24h',
            thematic: article.thematic || 'plomb'
          }
        })
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error(data.error || 'Erreur lors de la création de la session');
      }
    } catch {
      toast.error('Erreur de connexion');
    }
  };

  // Render content with paywall
  const renderContent = () => {
    if (!article.isPremium || hasAccess) {
      return (
        <div 
          className="article-content prose prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
          style={{ userSelect: hasAccess ? 'none' : 'auto' }}
        />
      );
    }

    // Paywall: show partial content with blur
    const contentParts = article.content.split('</h2>');
    const visibleContent = contentParts[0] + (contentParts[1] ? '</h2>' + contentParts[1].split('</p>')[0] + '</p>' : '');

    return (
      <div className="relative">
        <div 
          className="article-content prose prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: visibleContent }}
        />
        {/* Blur overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-night-950 via-night-950/90 to-transparent" />
        
        {/* Paywall CTA */}
        <div className="relative mt-8 p-8 bg-night-900 border border-night-700 rounded-2xl text-center">
          <Lock className="w-12 h-12 text-amber-400 mx-auto mb-4" />
          <h3 className="text-xl font-display font-semibold text-ivory-50 mb-2">
            Contenu réservé aux abonnés
          </h3>
          <p className="text-ivory-300 mb-6">
            Débloquez cet article et tous nos contenus premium avec l'une de ces options :
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Option A: Formation Essentiel */}
            <Card className="bg-night-800 border-night-700">
              <CardHeader className="pb-2">
                <Badge className="bg-amber-400/10 text-amber-400 border-amber-400/20 mx-auto">
                  Formation
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-ivory-300 text-sm mb-2">
                  Formation Essentiel {getThematicLabel(article.thematic || 'plomb')}
                </p>
                <p className="text-2xl font-display font-bold text-ivory-50 mb-4">39€</p>
                <Button 
                  onClick={handleBuyFormation}
                  className="w-full bg-amber-400 hover:bg-amber-500 text-night-950"
                >
                  Acheter la formation
                </Button>
              </CardContent>
            </Card>

            {/* Option B: Pass 24h */}
            <Card className="bg-night-800 border-night-700">
              <CardHeader className="pb-2">
                <Badge className="bg-teal-400/10 text-teal-400 border-teal-400/20 mx-auto">
                  Pass 24h
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-ivory-300 text-sm mb-2">
                  Accès 24h à tous les articles
                </p>
                <p className="text-2xl font-display font-bold text-ivory-50 mb-4">9€</p>
                <Button 
                  onClick={handleBuyPass24h}
                  className="w-full bg-teal-400 hover:bg-teal-500 text-night-950"
                >
                  Acheter le Pass 24h
                </Button>
              </CardContent>
            </Card>

            {/* Option C: Abonnement */}
            <Card className="bg-night-800 border-amber-400/30">
              <CardHeader className="pb-2">
                <Badge className="bg-amber-400/10 text-amber-400 border-amber-400/20 mx-auto">
                  Abonnement
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-ivory-300 text-sm mb-2">
                  Accès illimité à tout le contenu
                </p>
                <p className="text-2xl font-display font-bold text-ivory-50 mb-4">29€<span className="text-sm text-ivory-500">/mois</span></p>
                <Link to="/pricing">
                  <Button className="w-full bg-amber-400 hover:bg-amber-500 text-night-950">
                    S'abonner
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-night-950">
      {/* Header */}
      <div className="border-b border-night-800">
        <div className="container-site px-6 py-6">
          <Link 
            to="/ressources" 
            className="inline-flex items-center gap-2 text-ivory-300 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux ressources
          </Link>
        </div>
      </div>

      {/* Article */}
      <article className="container-site px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge className="bg-night-800 text-ivory-300 border-night-700">
                {getCategoryLabel(article.category)}
              </Badge>
              <Badge className="bg-night-800 text-ivory-300 border-night-700">
                {getThematicLabel(article.thematic || 'plomb')}
              </Badge>
              {article.isPremium && (
                <Badge className="bg-amber-400/10 text-amber-400 border-amber-400/20">
                  <Lock className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
              )}
              {hasAccess && article.isPremium && (
                <Badge className="bg-green-400/10 text-green-400 border-green-400/20">
                  <Check className="w-3 h-3 mr-1" />
                  Débloqué
                </Badge>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-ivory-50 mb-6">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-ivory-500 mb-8">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {formatDate(article.publishedAt)}
              </span>
              <span className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                {article.views} vues
              </span>
            </div>

            {/* Share buttons */}
            <div className="flex items-center gap-3 mb-10 pb-8 border-b border-night-800">
              <span className="text-sm text-ivory-500">Partager :</span>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShare('linkedin')}
                className="border-night-700 text-ivory-300 hover:bg-amber-400/10 hover:border-amber-400/30"
              >
                <Linkedin className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShare('twitter')}
                className="border-night-700 text-ivory-300 hover:bg-amber-400/10 hover:border-amber-400/30"
              >
                <Twitter className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleShare('copy')}
                className="border-night-700 text-ivory-300 hover:bg-amber-400/10 hover:border-amber-400/30"
              >
                {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {renderContent()}
          </motion.div>

          {/* Sources */}
          {(article.sources?.length ?? 0) > 0 && (
            <div className="mt-12 p-6 bg-night-900 border border-night-700 rounded-2xl">
              <h3 className="text-lg font-display font-semibold text-ivory-50 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-amber-400" />
                Sources
              </h3>
              <ul className="space-y-2">
                {(article.sources || []).map((source, index) => (
                  <li key={index}>
                    <a 
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-ivory-300 hover:text-amber-400 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Note ProRisk */}
          <div className="mt-8 p-6 bg-amber-400/5 border border-amber-400/20 rounded-2xl">
            <h3 className="text-lg font-display font-semibold text-ivory-50 mb-2">
              Note ProRisk
            </h3>
            <p className="text-ivory-300 mb-4">
              Cet article vous intéresse ? Découvrez nos formations sur la thématique{' '}
              <span className="text-amber-400 font-medium">{getThematicLabel(article.thematic || 'plomb')}</span>
              {' '}pour approfondir vos connaissances et obtenir une attestation reconnue.
            </p>
            <Link to={`/thematiques/${article.thematic || 'plomb'}`}>
              <Button className="bg-amber-400 hover:bg-amber-500 text-night-950">
                Voir les formations {getThematicLabel(article.thematic || 'plomb')}
              </Button>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
