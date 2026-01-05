'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Star, Zap, Shield } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  title: 'Tarification transparente pour votre hôtel',
  subtitle: 'Choisissez la solution IA qui correspond à vos besoins et à votre budget',
  plans: [
    {
      name: 'Essentiel',
      price: '299',
      period: 'mois',
      description: 'Parfait pour les petits hôtels et B&B',
      features: [
        "Jusqu'à 50 chambres",
        'Automatisation des réservations',
        'Support client 24/7',
        'Intégration PMS basique',
        'Rapports mensuels',
      ],
      popular: false,
      ctaText: "Commencer l'essai",
      ctaHref: '/contact',
    },
    {
      name: 'Professionnel',
      price: '599',
      period: 'mois',
      description: 'Idéal pour les hôtels de taille moyenne',
      features: [
        "Jusqu'à 200 chambres",
        'IA de personnalisation avancée',
        'Optimisation des revenus',
        'Intégrations multiples',
        'Analytics en temps réel',
        'Formation dédiée',
      ],
      popular: true,
      ctaText: 'Démarrer maintenant',
      ctaHref: '/contact',
    },
    {
      name: 'Enterprise',
      price: 'Sur mesure',
      period: '',
      description: 'Solution complète pour les grandes chaînes',
      features: [
        'Chambres illimitées',
        'IA personnalisée',
        'Intégration sur mesure',
        'Support prioritaire',
        'Consultant dédié',
        'SLA garanti',
      ],
      popular: false,
      ctaText: 'Nous contacter',
      ctaHref: '/contact',
    },
  ],
  guaranteeText: 'Garantie satisfait ou remboursé 30 jours',
  trialText: 'Essai gratuit de 14 jours - Aucune carte de crédit requise',
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  const getPlanIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Zap className="h-6 w-6" />;
      case 1:
        return <Star className="h-6 w-6" />;
      case 2:
        return <Shield className="h-6 w-6" />;
      default:
        return <Zap className="h-6 w-6" />;
    }
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <span
              className={`text-sm ${billingCycle === 'monthly' ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              Mensuel
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                billingCycle === 'yearly' ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-background transition-transform ${
                  billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span
              className={`text-sm ${billingCycle === 'yearly' ? 'text-foreground' : 'text-muted-foreground'}`}
            >
              Annuel
            </span>
            {billingCycle === 'yearly' && (
              <Badge variant="secondary" className="ml-2">
                -20%
              </Badge>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative bg-card text-card-foreground transition-all duration-300 hover:shadow-lg ${
                plan.popular ? 'ring-2 ring-primary scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    Plus populaire
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <div className="flex justify-center mb-4 text-primary">{getPlanIcon(idx)}</div>
                <h3 className="text-2xl font-bold mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>
                <p className="text-muted-foreground mb-6">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>

                <div className="mb-6">
                  {plan.price === 'Sur mesure' ? (
                    <div className="text-3xl font-bold">
                      <span data-editable={`plans[${idx}].price`}>{plan.price}</span>
                    </div>
                  ) : (
                    <div className="flex items-baseline justify-center">
                      <span className="text-4xl font-bold">
                        {billingCycle === 'yearly'
                          ? Math.round(parseInt(plan.price) * 0.8)
                          : plan.price}
                        €
                      </span>
                      <span className="text-muted-foreground ml-1">
                        /<span data-editable={`plans[${idx}].period`}>{plan.period}</span>
                      </span>
                    </div>
                  )}
                </div>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span data-editable={`plans[${idx}].features[${featureIdx}]`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-16 space-y-4">
          <p className="text-muted-foreground">
            <span data-editable="trialText">{config.trialText}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            <span data-editable="guaranteeText">{config.guaranteeText}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
