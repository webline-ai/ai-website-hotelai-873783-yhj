'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Settings, Zap, BarChart3, Users, Brain, CheckCircle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROCESS = {
  title: "Notre processus d'implémentation IA",
  subtitle: "Une approche structurée pour transformer votre hôtel avec l'intelligence artificielle",
  description:
    "De l'analyse initiale au déploiement complet, nous vous accompagnons à chaque étape pour garantir une intégration réussie et des résultats mesurables.",
  ctaText: 'Démarrer votre transformation',
  ctaHref: '/contact',
  steps: [
    {
      number: '01',
      title: 'Analyse & Audit',
      description:
        "Évaluation complète de vos systèmes existants et identification des opportunités d'optimisation IA.",
      duration: '2-3 semaines',
      deliverables: [
        'Audit technique complet',
        'Roadmap personnalisée',
        'Analyse ROI prévisionnelle',
      ],
    },
    {
      number: '02',
      title: 'Configuration & Intégration',
      description:
        'Paramétrage de nos solutions IA et intégration transparente avec vos outils actuels.',
      duration: '3-4 semaines',
      deliverables: ['Configuration personnalisée', "Tests d'intégration", 'Formation équipes'],
    },
    {
      number: '03',
      title: 'Déploiement & Optimisation',
      description:
        'Mise en production progressive avec monitoring continu et ajustements pour maximiser les performances.',
      duration: '2-3 semaines',
      deliverables: ['Déploiement en production', 'Monitoring 24/7', 'Support dédié'],
    },
  ],
  benefits: [
    'Intégration sans interruption de service',
    'Formation complète de vos équipes',
    'Support technique dédié',
    'Garantie de résultats mesurables',
  ],
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="process" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 lg:gap-12 mb-16">
          {config.steps.map((step, idx) => (
            <div key={idx} className="relative">
              {/* Connection Line */}
              {idx < config.steps.length - 1 && (
                <div className="hidden lg:block absolute left-16 top-32 w-0.5 h-24 bg-border"></div>
              )}

              <Card className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    {/* Step Number & Icon */}
                    <div className="flex items-center gap-6 lg:flex-col lg:items-center lg:gap-4">
                      <div className="flex-shrink-0 w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold">
                        <span data-editable={`steps[${idx}].number`}>{step.number}</span>
                      </div>
                      <div className="text-primary">
                        {idx === 0 && <Settings className="h-8 w-8" />}
                        {idx === 1 && <Zap className="h-8 w-8" />}
                        {idx === 2 && <BarChart3 className="h-8 w-8" />}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h3 className="text-2xl font-semibold mb-2 sm:mb-0">
                          <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                        </h3>
                        <Badge variant="secondary" className="w-fit">
                          <span data-editable={`steps[${idx}].duration`}>{step.duration}</span>
                        </Badge>
                      </div>

                      <p className="text-muted-foreground mb-6 text-lg">
                        <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                      </p>

                      {/* Deliverables */}
                      <div>
                        <h4 className="font-medium mb-3 text-foreground">Livrables clés :</h4>
                        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                          {step.deliverables.map((deliverable, delivIdx) => (
                            <div key={delivIdx} className="flex items-center gap-2">
                              <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">
                                <span data-editable={`steps[${idx}].deliverables[${delivIdx}]`}>
                                  {deliverable}
                                </span>
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Benefits & CTA */}
        <div className="bg-muted rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Pourquoi choisir notre approche ?</h3>
              <div className="grid gap-4">
                {config.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      <span data-editable={`benefits[${idx}]`}>{benefit}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center lg:text-left">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <p className="text-lg text-muted-foreground">
                  Prêt à transformer votre hôtel avec l'IA ?
                </p>
              </div>

              <Button
                size="lg"
                onClick={handleCTAClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
