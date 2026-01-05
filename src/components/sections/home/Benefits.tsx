'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Users, Zap, Shield, BarChart3, Clock } from 'lucide-react';

const DEFAULT_BENEFITS = {
  title: 'Pourquoi choisir notre solution IA ?',
  subtitle: 'Des avantages concrets qui transforment votre hôtel',
  primaryBenefits: [
    {
      title: "Augmentation du chiffre d'affaires",
      description:
        'Optimisation automatique des tarifs et recommandations personnalisées pour maximiser vos revenus',
      metric: '+25% de revenus',
    },
    {
      title: 'Expérience client exceptionnelle',
      description:
        'Personnalisation en temps réel des services selon les préférences de chaque client',
      metric: '98% satisfaction',
    },
    {
      title: 'Automatisation intelligente',
      description:
        "Réduction des tâches répétitives pour permettre à vos équipes de se concentrer sur l'essentiel",
      metric: '-40% temps admin',
    },
  ],
  secondaryBenefits: [
    {
      title: 'Intégration transparente',
      description: 'Compatible avec tous vos systèmes existants',
    },
    {
      title: 'Sécurité renforcée',
      description: 'Protection des données clients et conformité RGPD',
    },
    {
      title: 'Support 24/7',
      description: 'Assistance technique disponible en permanence',
    },
  ],
} as const;

type BenefitsProps = Partial<typeof DEFAULT_BENEFITS>;

export default function Benefits(props: BenefitsProps) {
  const config = { ...DEFAULT_BENEFITS, ...props };

  return (
    <section id="benefits" className="bg-muted/30 text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Primary Benefits */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          {config.primaryBenefits.map((benefit, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-0 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <CardContent className="p-8">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    {idx === 0 && <TrendingUp className="h-8 w-8 text-primary" />}
                    {idx === 1 && <Users className="h-8 w-8 text-primary" />}
                    {idx === 2 && <Zap className="h-8 w-8 text-primary" />}
                  </div>
                  <Badge variant="secondary" className="mb-4">
                    <span data-editable={`primaryBenefits[${idx}].metric`}>{benefit.metric}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-3">
                  <span data-editable={`primaryBenefits[${idx}].title`}>{benefit.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`primaryBenefits[${idx}].description`}>
                    {benefit.description}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Secondary Benefits */}
        <div className="bg-card rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-center mb-12 text-card-foreground">
            Avantages supplémentaires
          </h3>

          <div className="grid gap-8 md:grid-cols-3">
            {config.secondaryBenefits.map((benefit, idx) => (
              <div key={idx} className="flex items-start gap-4 group">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  {idx === 0 && <BarChart3 className="h-6 w-6 text-primary" />}
                  {idx === 1 && <Shield className="h-6 w-6 text-primary" />}
                  {idx === 2 && <Clock className="h-6 w-6 text-primary" />}
                </div>

                <div>
                  <h4 className="font-semibold mb-2 text-card-foreground">
                    <span data-editable={`secondaryBenefits[${idx}].title`}>{benefit.title}</span>
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    <span data-editable={`secondaryBenefits[${idx}].description`}>
                      {benefit.description}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-6 py-3 rounded-full text-sm font-medium">
            <Zap className="h-4 w-4" />
            <span>Résultats mesurables dès le premier mois</span>
          </div>
        </div>
      </div>
    </section>
  );
}
