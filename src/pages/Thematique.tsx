import { useParams, Link, useNavigate } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Clock, BookOpen, Lock } from 'lucide-react';
import { THEMATIQUES, LEVELS } from '@/pages/formations/data';
import { articles } from '@/data/articles';
import { useAccess } from '@/context/AccessContext';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { toast } from 'sonner';
import { STRIPE_PRICE_IDS } from '@/config/stripe';

const API_BASE = '/api';

const priceMap: Record<string, { priceId: string; price: number }> = {
  essentiel: { priceId: STRIPE_PRICE_IDS.essentiel, price: 39 },
  complet: { priceId: STRIPE_PRICE_IDS.complet, price: 69 },
  premium: { priceId: STRIPE_PRICE_IDS.premium, price: 99 },
};

export default function Thematique() {
  const { slug } = useParams<{ slug: string }>();
  const { hasFormationAccess } = useAccess();

  const theme = THEMATIQUES.find(t => t.key === slug);

  if (!theme) {
    return (
      <div className="min-h-screen bg-night-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-display font-bold text-ivory-50 mb-4">Thématique introuvable</h1>
          <Link to="/formations">
            <Button variant="outline" className="border-night-700 text-ivory-300">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour aux formations
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const themeArticles = articles.filter(a => a.thematic === theme.key);
  const themeAccent = theme.accent;
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleBuyFormation = async (levelKey: string) => {
    if (!user) {
      navigate(`/login?redirect=/thematiques/${slug}`);
      return;
    }

    const priceInfo = priceMap[levelKey];
    if (!priceInfo) {
      toast.error('Niveau non trouvé');
      return;
    }

    const priceId = priceInfo.priceId;
    if (!priceId) {
      toast.error('Prix non configuré');
      return;
    }

    try {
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
            formationKey: `${slug}-${levelKey}`,
            theme: slug,
            niveau: levelKey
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

  return (
    <div className="min-h-screen bg-night-950">
      {/* Header */}
      <div className="border-b border-night-800">
        <div className="container-site px-6 py-6">
          <Link 
            to="/formations" 
            className="inline-flex items-center gap-2 text-ivory-300 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux formations
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="container-site px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <Badge className={`bg-${themeAccent}-400/10 text-${themeAccent}-400 border-${themeAccent}-400/20 mb-4`}>
            {theme.tab}
          </Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-ivory-50 mb-6">
            {theme.title}
          </h1>
          <p className="text-lg text-ivory-300 mb-8">
            {theme.promesse}
          </p>
        </motion.div>
      </section>

      {/* Formations */}
      <section className="container-site px-6 pb-16">
        <h2 className="text-2xl font-display font-semibold text-ivory-50 mb-8">
          Nos formations {theme.tab}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEVELS.map((level, index) => {
            const formationKey = `${slug}-${level.key}`;
            const hasAccess = hasFormationAccess(formationKey);
            const priceInfo = priceMap[level.key];

            return (
              <motion.div
                key={level.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className={`bg-night-900 border-night-700 h-full ${hasAccess ? 'border-green-400/30' : ''}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge className={`bg-${themeAccent}-400/10 text-${themeAccent}-400 border-${themeAccent}-400/20`}>
                        {level.name}
                      </Badge>
                      {hasAccess && (
                        <Badge className="bg-green-400/10 text-green-400 border-green-400/20">
                          <Check className="w-3 h-3 mr-1" />
                          Inclus
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-ivory-50 text-xl">
                      {theme.tab} — {level.name}
                    </CardTitle>
                    <CardDescription className="text-ivory-500">
                      {level.duration} de formation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {level.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-ivory-300">
                          <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-3xl font-display font-bold text-ivory-50">{priceInfo.price}€</span>
                        <span className="text-ivory-500 text-sm ml-2">paiement unique</span>
                      </div>
                      <div className="flex items-center gap-1 text-ivory-500 text-sm">
                        <Clock className="w-4 h-4" />
                        {level.accessDays} jours d'accès
                      </div>
                    </div>
                    {hasAccess ? (
                      <Button className="w-full bg-green-400 hover:bg-green-500 text-night-950" disabled>
                        <Check className="w-4 h-4 mr-2" />
                        Formation achetée
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => handleBuyFormation(level.key)}
                        className="w-full bg-amber-400 hover:bg-amber-500 text-night-950"
                      >
                        Acheter la formation
                      </Button>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Articles */}
      {themeArticles.length > 0 && (
        <section className="container-site px-6 pb-16">
          <h2 className="text-2xl font-display font-semibold text-ivory-50 mb-8">
            Articles sur {theme.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {themeArticles.slice(0, 6).map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={`/ressources/${article.slug}`}>
                  <Card className="bg-night-900 border-night-700 hover:border-amber-400/30 transition-all h-full group">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        {article.isPremium && (
                          <Badge className="bg-amber-400/10 text-amber-400 border-amber-400/20">
                            <Lock className="w-3 h-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-ivory-50 text-lg group-hover:text-amber-400 transition-colors line-clamp-2">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-ivory-500 text-sm line-clamp-3">
                        {article.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
          {themeArticles.length > 6 && (
            <div className="text-center mt-8">
              <Link to="/ressources">
                <Button variant="outline" className="border-night-700 text-ivory-300">
                  Voir tous les articles
                </Button>
              </Link>
            </div>
          )}
        </section>
      )}

      {/* CTA */}
      <section className="container-site px-6 pb-16">
        <Card className="bg-gradient-to-br from-amber-400/10 to-amber-400/5 border-amber-400/20">
          <CardContent className="p-8 text-center">
            <BookOpen className="w-12 h-12 text-amber-400 mx-auto mb-4" />
            <h3 className="text-2xl font-display font-semibold text-ivory-50 mb-4">
              Accès illimité à toutes les formations
            </h3>
            <p className="text-ivory-300 mb-6 max-w-2xl mx-auto">
              Avec un abonnement à 29€/mois, accédez à toutes nos formations sur les 4 thématiques, 
              obtenez vos attestations et progressez à votre rythme.
            </p>
            <Link to="/pricing">
              <Button className="bg-amber-400 hover:bg-amber-500 text-night-950">
                Voir les abonnements
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
