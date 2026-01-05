'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, Zap, BarChart3, Users, Clock, Shield, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: "Intelligence artificielle avancée pour l'hôtellerie moderne",
  subtitle:
    'Découvrez comment notre IA transforme chaque aspect de votre établissement pour maximiser revenus et satisfaction client',
  ctaText: 'Découvrir nos solutions',
  ctaHref: '/solutions',
  features: [
    {
      title: 'Automatisation intelligente',
      description:
        'Optimisez vos opérations quotidiennes avec une IA qui apprend de vos données et automatise les tâches répétitives pour libérer votre équipe.',
      badge: 'Efficacité',
    },
    {
      title: 'Optimisation des revenus',
      description:
        'Maximisez votre RevPAR grâce à des algorithmes prédictifs qui ajustent automatiquement vos tarifs selon la demande et la concurrence.',
      badge: 'Performance',
    },
    {
      title: 'Expérience client personnalisée',
      description:
        'Offrez un service sur-mesure à chaque client avec une IA qui analyse les préférences et anticipe les besoins de vos hôtes.',
      badge: 'Innovation',
    },
    {
      title: 'Analyse prédictive',
      description:
        'Anticipez les tendances et prenez des décisions éclairées grâce à des insights en temps réel sur vos performances et votre marché.',
      badge: 'Intelligence',
    },
    {
      title: 'Gestion du temps optimisée',
      description:
        "Réduisez les temps d'attente et optimisez la planification avec une IA qui coordonne parfaitement toutes vos opérations.",
      badge: 'Rapidité',
    },
    {
      title: 'Sécurité renforcée',
      description:
        "Protégez vos données et celles de vos clients avec des systèmes IA de détection d'anomalies et de prévention des risques.",
      badge: 'Sécurité',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {idx === 0 && <Bot className="h-6 w-6" />}
                    {idx === 1 && <Zap className="h-6 w-6" />}
                    {idx === 2 && <Users className="h-6 w-6" />}
                    {idx === 3 && <BarChart3 className="h-6 w-6" />}
                    {idx === 4 && <Clock className="h-6 w-6" />}
                    {idx === 5 && <Shield className="h-6 w-6" />}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-medium group"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </div>
      </div>
    </section>
  );
}
