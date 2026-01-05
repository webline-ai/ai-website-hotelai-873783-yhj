'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, Users, Clock, Star, DollarSign, Zap } from 'lucide-react';

const DEFAULT_METRICS = {
  title: 'Résultats Mesurables',
  subtitle: "Des performances qui parlent d'elles-mêmes",
  description:
    "Découvrez l'impact concret de notre solution IA sur les performances hôtelières de nos clients",
  primaryMetrics: [
    {
      value: '35%',
      label: 'Augmentation du RevPAR',
      description: 'Optimisation automatique des tarifs en temps réel',
    },
    {
      value: '92%',
      label: 'Satisfaction Client',
      description: "Expérience personnalisée grâce à l'IA prédictive",
    },
    {
      value: '45min',
      label: 'Temps Économisé',
      description: 'Par jour et par réceptionniste sur les tâches répétitives',
    },
  ],
  secondaryMetrics: [
    {
      metric: "Taux d'occupation",
      improvement: '+28%',
      period: '6 mois',
    },
    {
      metric: 'Réduction des no-shows',
      improvement: '-67%',
      period: '3 mois',
    },
    {
      metric: 'Efficacité opérationnelle',
      improvement: '+52%',
      period: '4 mois',
    },
  ],
  testimonialQuote:
    "Depuis l'implémentation de cette solution IA, nos revenus ont augmenté de 35% et notre équipe peut enfin se concentrer sur l'expérience client plutôt que sur les tâches administratives.",
  testimonialAuthor: 'Marie Dubois',
  testimonialRole: 'Directrice Générale',
  testimonialHotel: 'Hôtel Le Grand Palais, Paris',
} as const;

type MetricsProps = Partial<typeof DEFAULT_METRICS>;

export default function Metrics(props: MetricsProps) {
  const config = { ...DEFAULT_METRICS, ...props };

  return (
    <section id="metrics" className="bg-muted/30 text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-primary font-semibold mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Primary Metrics */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          {config.primaryMetrics.map((metric, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-0 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 flex justify-center text-primary">
                  {idx === 0 && <TrendingUp className="h-12 w-12" />}
                  {idx === 1 && <Users className="h-12 w-12" />}
                  {idx === 2 && <Clock className="h-12 w-12" />}
                </div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  <span data-editable={`primaryMetrics[${idx}].value`}>{metric.value}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">
                  <span data-editable={`primaryMetrics[${idx}].label`}>{metric.label}</span>
                </h3>
                <p className="text-muted-foreground">
                  <span data-editable={`primaryMetrics[${idx}].description`}>
                    {metric.description}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Secondary Metrics */}
        <div className="bg-card rounded-2xl p-8 mb-16 shadow-lg">
          <h3 className="text-2xl font-bold text-center mb-8 text-card-foreground">
            Autres Indicateurs Clés
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            {config.secondaryMetrics.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-4 bg-background rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="text-primary">
                    {idx === 0 && <DollarSign className="h-6 w-6" />}
                    {idx === 1 && <Star className="h-6 w-6" />}
                    {idx === 2 && <Zap className="h-6 w-6" />}
                  </div>
                  <span className="font-medium">
                    <span data-editable={`secondaryMetrics[${idx}].metric`}>{item.metric}</span>
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-primary">
                    <span data-editable={`secondaryMetrics[${idx}].improvement`}>
                      {item.improvement}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    en <span data-editable={`secondaryMetrics[${idx}].period`}>{item.period}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <Card className="bg-primary text-primary-foreground border-0 shadow-xl">
          <CardContent className="p-8 md:p-12">
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <Star className="h-8 w-8 fill-current" />
              </div>
              <blockquote className="text-lg md:text-xl italic mb-6 leading-relaxed">
                "<span data-editable="testimonialQuote">{config.testimonialQuote}</span>"
              </blockquote>
              <div className="flex flex-col items-center gap-2">
                <div className="font-semibold text-lg">
                  <span data-editable="testimonialAuthor">{config.testimonialAuthor}</span>
                </div>
                <div className="text-primary-foreground/80">
                  <span data-editable="testimonialRole">{config.testimonialRole}</span>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30"
                >
                  <span data-editable="testimonialHotel">{config.testimonialHotel}</span>
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
