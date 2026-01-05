'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, Zap, BarChart3, Users, Calendar, MessageSquare, ArrowRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES = {
  title: "Solutions IA pour l'Hôtellerie",
  subtitle:
    "Découvrez notre gamme complète de services d'intelligence artificielle conçus pour transformer votre établissement hôtelier",
  ctaText: 'Demander une démo',
  ctaHref: '/contact',
  services: [
    {
      title: 'Assistant IA Réception',
      description:
        "Automatisez l'accueil client 24/7 avec notre assistant intelligent qui gère les réservations, répond aux questions et personnalise l'expérience.",
      features: ['Check-in automatisé', 'Support multilingue', 'Gestion des demandes'],
      category: 'Automatisation',
    },
    {
      title: 'Optimisation des Revenus',
      description:
        'Maximisez vos profits grâce à notre IA de revenue management qui ajuste les tarifs en temps réel selon la demande et la concurrence.',
      features: ['Pricing dynamique', 'Prévisions de demande', 'Analyse concurrentielle'],
      category: 'Revenue',
    },
    {
      title: 'Analytics Prédictifs',
      description:
        "Anticipez les besoins de vos clients et optimisez vos opérations avec des insights basés sur l'analyse de données avancée.",
      features: ["Prédiction d'occupation", 'Analyse comportementale', 'Rapports personnalisés'],
      category: 'Analytics',
    },
    {
      title: 'Gestion Intelligente du Personnel',
      description:
        "Optimisez la planification de vos équipes avec notre IA qui prédit les besoins en personnel selon l'affluence prévue.",
      features: ['Planning automatisé', 'Prévision des besoins', 'Optimisation des coûts'],
      category: 'RH',
    },
    {
      title: 'Maintenance Prédictive',
      description:
        'Prévenez les pannes et réduisez les coûts de maintenance grâce à notre système de surveillance intelligente des équipements.',
      features: ['Surveillance IoT', 'Alertes préventives', 'Planification maintenance'],
      category: 'Maintenance',
    },
    {
      title: 'Expérience Client Personnalisée',
      description:
        'Créez des expériences uniques pour chaque client grâce à notre IA qui analyse les préférences et comportements.',
      features: ['Recommandations personnalisées', 'Services sur-mesure', 'Fidélisation client'],
      category: 'Expérience',
    },
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="services" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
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

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.services.map((service, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    {idx === 0 && <Bot className="h-8 w-8" />}
                    {idx === 1 && <BarChart3 className="h-8 w-8" />}
                    {idx === 2 && <Zap className="h-8 w-8" />}
                    {idx === 3 && <Users className="h-8 w-8" />}
                    {idx === 4 && <Calendar className="h-8 w-8" />}
                    {idx === 5 && <MessageSquare className="h-8 w-8" />}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    <span data-editable={`services[${idx}].category`}>{service.category}</span>
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  <span data-editable={`services[${idx}].title`}>{service.title}</span>
                </h3>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-6">
                  <span data-editable={`services[${idx}].description`}>{service.description}</span>
                </p>
                <div className="space-y-2">
                  {service.features.map((feature, featureIdx) => (
                    <div key={featureIdx} className="flex items-center text-sm">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0" />
                      <span data-editable={`services[${idx}].features[${featureIdx}]`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted/50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Prêt à transformer votre hôtel ?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Nos experts vous accompagnent dans l'implémentation de solutions IA sur-mesure pour
              votre établissement.
            </p>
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
    </section>
  );
}
