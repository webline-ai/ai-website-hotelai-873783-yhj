'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Bot,
  Zap,
  Shield,
  BarChart3,
  Users,
  Clock,
  Brain,
  TrendingUp,
  CheckCircle,
} from 'lucide-react';

const DEFAULT_FEATURES = {
  title: "Fonctionnalités IA pour l'Hôtellerie",
  subtitle:
    'Découvrez comment notre intelligence artificielle révolutionne chaque aspect de votre établissement hôtelier',
  mainFeatures: [
    {
      title: 'Automatisation Intelligente',
      description:
        "Automatisez vos processus opérationnels avec une IA qui apprend et s'adapte à vos besoins spécifiques",
      benefits: [
        'Réduction des tâches répétitives',
        'Optimisation des workflows',
        'Gain de temps significatif',
      ],
    },
    {
      title: 'Optimisation des Revenus',
      description:
        'Maximisez vos revenus grâce à des algorithmes prédictifs et une tarification dynamique intelligente',
      benefits: [
        'Tarification optimale en temps réel',
        'Prédiction de la demande',
        'Augmentation du RevPAR',
      ],
    },
    {
      title: 'Expérience Client Personnalisée',
      description:
        "Offrez une expérience unique à chaque client avec une personnalisation basée sur l'IA",
      benefits: [
        'Recommandations personnalisées',
        'Service client 24/7',
        'Satisfaction client accrue',
      ],
    },
  ],
  additionalFeatures: [
    {
      title: 'Analyse Prédictive',
      description: 'Anticipez les tendances et optimisez vos décisions',
    },
    {
      title: 'Intégration Transparente',
      description: 'Compatible avec tous vos systèmes existants',
    },
    {
      title: 'Sécurité Avancée',
      description: 'Protection des données avec chiffrement de niveau entreprise',
    },
    {
      title: 'Support 24/7',
      description: 'Assistance technique disponible en permanence',
    },
    {
      title: 'Tableaux de Bord',
      description: 'Visualisez vos performances en temps réel',
    },
    {
      title: 'Formation Incluse',
      description: 'Accompagnement complet de vos équipes',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Main Features */}
        <div className="grid gap-8 lg:gap-12 mb-20">
          {config.mainFeatures.map((feature, idx) => (
            <div key={idx} className="grid lg:grid-cols-2 gap-8 items-center">
              <div className={`${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Card className="bg-card border-border h-full">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 rounded-lg bg-primary/10 text-primary">
                        {idx === 0 && <Bot className="h-8 w-8" />}
                        {idx === 1 && <TrendingUp className="h-8 w-8" />}
                        {idx === 2 && <Users className="h-8 w-8" />}
                      </div>
                      <Badge variant="secondary" className="text-sm">
                        Fonctionnalité Principale
                      </Badge>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">
                      <span data-editable={`mainFeatures[${idx}].title`}>{feature.title}</span>
                    </h3>
                    <p className="text-muted-foreground mb-6 text-lg">
                      <span data-editable={`mainFeatures[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                    <ul className="space-y-3">
                      {feature.benefits.map((benefit, benefitIdx) => (
                        <li key={benefitIdx} className="flex items-center gap-3">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                          <span data-editable={`mainFeatures[${idx}].benefits[${benefitIdx}]`}>
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className={`${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-8 h-80 flex items-center justify-center">
                  <div className="text-primary/30">
                    {idx === 0 && <Bot className="h-32 w-32" />}
                    {idx === 1 && <BarChart3 className="h-32 w-32" />}
                    {idx === 2 && <Brain className="h-32 w-32" />}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="bg-muted/30 rounded-3xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-bold mb-4">Fonctionnalités Complètes</h3>
            <p className="text-muted-foreground">
              Une suite complète d'outils IA pour transformer votre hôtel
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {config.additionalFeatures.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card transition-colors"
              >
                <CardContent className="p-6">
                  <div className="mb-4 text-primary">
                    {idx === 0 && <BarChart3 className="h-6 w-6" />}
                    {idx === 1 && <Zap className="h-6 w-6" />}
                    {idx === 2 && <Shield className="h-6 w-6" />}
                    {idx === 3 && <Clock className="h-6 w-6" />}
                    {idx === 4 && <TrendingUp className="h-6 w-6" />}
                    {idx === 5 && <Users className="h-6 w-6" />}
                  </div>
                  <h4 className="font-semibold mb-2">
                    <span data-editable={`additionalFeatures[${idx}].title`}>{feature.title}</span>
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    <span data-editable={`additionalFeatures[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
