'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X, Star, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_COMPARISON = {
  title: 'Pourquoi choisir notre solution IA ?',
  subtitle: 'Découvrez les avantages concurrentiels de notre intelligence artificielle hôtelière',
  ctaText: 'Demander une démonstration',
  ctaHref: '/demo',
  solutions: [
    {
      name: 'Solutions traditionnelles',
      description: 'Approches classiques de gestion hôtelière',
      isRecommended: false,
    },
    {
      name: 'Notre IA HotelTech',
      description: 'Intelligence artificielle nouvelle génération',
      isRecommended: true,
      badge: 'Recommandé',
    },
    {
      name: 'Concurrents IA',
      description: "Autres solutions d'intelligence artificielle",
      isRecommended: false,
    },
  ],
  features: [
    {
      name: 'Intégration système',
      traditional: false,
      ourSolution: true,
      competitors: false,
      description: 'Intégration transparente avec vos systèmes existants',
    },
    {
      name: 'Automatisation complète',
      traditional: false,
      ourSolution: true,
      competitors: true,
      description: 'Automatisation de bout en bout des processus hôteliers',
    },
    {
      name: 'Personnalisation avancée',
      traditional: false,
      ourSolution: true,
      competitors: false,
      description: 'Personnalisation poussée selon vos besoins spécifiques',
    },
    {
      name: 'Support 24/7',
      traditional: true,
      ourSolution: true,
      competitors: false,
      description: 'Assistance technique disponible en permanence',
    },
    {
      name: 'ROI garanti',
      traditional: false,
      ourSolution: true,
      competitors: false,
      description: 'Retour sur investissement démontré dès 3 mois',
    },
    {
      name: 'Formation incluse',
      traditional: false,
      ourSolution: true,
      competitors: true,
      description: 'Formation complète de vos équipes incluse',
    },
  ],
} as const;

type ComparisonProps = Partial<typeof DEFAULT_COMPARISON>;

export default function Comparison(props: ComparisonProps) {
  const config = { ...DEFAULT_COMPARISON, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="comparison" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <div className="min-w-full">
            {/* Header Row */}
            <div className="grid grid-cols-4 gap-4 mb-8">
              <div className="p-4">
                <h3 className="font-semibold text-lg">Fonctionnalités</h3>
              </div>
              {config.solutions.map((solution, idx) => (
                <Card
                  key={idx}
                  className={`relative ${solution.isRecommended ? 'ring-2 ring-primary bg-primary/5' : 'bg-card'}`}
                >
                  <CardHeader className="text-center p-6">
                    {solution.isRecommended && (
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                        <Star className="h-3 w-3 mr-1" />
                        <span data-editable={`solutions[${idx}].badge`}>{solution.badge}</span>
                      </Badge>
                    )}
                    <h3 className="font-bold text-lg mb-2">
                      <span data-editable={`solutions[${idx}].name`}>{solution.name}</span>
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable={`solutions[${idx}].description`}>
                        {solution.description}
                      </span>
                    </p>
                  </CardHeader>
                </Card>
              ))}
            </div>

            {/* Feature Rows */}
            <div className="space-y-4">
              {config.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-4 gap-4 items-center py-4 border-b border-border last:border-b-0"
                >
                  <div className="p-4">
                    <h4 className="font-medium mb-1">
                      <span data-editable={`features[${idx}].name`}>{feature.name}</span>
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>

                  {/* Traditional Solutions */}
                  <div className="flex justify-center p-4">
                    {feature.traditional ? (
                      <Check className="h-6 w-6 text-green-600" />
                    ) : (
                      <X className="h-6 w-6 text-red-500" />
                    )}
                  </div>

                  {/* Our Solution */}
                  <div className="flex justify-center p-4">
                    {feature.ourSolution ? (
                      <Check className="h-6 w-6 text-primary" />
                    ) : (
                      <X className="h-6 w-6 text-red-500" />
                    )}
                  </div>

                  {/* Competitors */}
                  <div className="flex justify-center p-4">
                    {feature.competitors ? (
                      <Check className="h-6 w-6 text-green-600" />
                    ) : (
                      <X className="h-6 w-6 text-red-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-primary/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Prêt à transformer votre hôtel ?</h3>
            <p className="text-muted-foreground mb-6">
              Découvrez comment notre IA peut optimiser vos opérations et maximiser vos revenus.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
