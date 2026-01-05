'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles, TrendingUp, Shield } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PAGE_HEADER = {
  badge: 'Solutions IA Hôtelière',
  title: "Révolutionnez votre hôtel avec l'intelligence artificielle",
  subtitle:
    "Optimisez vos revenus, automatisez vos opérations et offrez une expérience client exceptionnelle grâce à notre plateforme IA dédiée à l'hôtellerie.",
  ctaText: 'Découvrir nos solutions',
  ctaHref: '/demo',
  secondaryCtaText: "Voir les cas d'usage",
  secondaryCtaHref: '/cas-usage',
  highlights: [
    { label: 'Augmentation du RevPAR', value: '+25%' },
    { label: 'Réduction des coûts opérationnels', value: '-30%' },
    { label: 'Amélioration satisfaction client', value: '+40%' },
  ],
} as const;

type PageHeaderProps = Partial<typeof DEFAULT_PAGE_HEADER>;

export default function Pageheader(props: PageHeaderProps) {
  const config = { ...DEFAULT_PAGE_HEADER, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryCTA = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCTA = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="page-header"
      className="relative bg-gradient-to-br from-background via-background to-muted/20 py-24 lg:py-32"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-8">
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-medium"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={handlePrimaryCTA}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-semibold transition-all duration-200 hover:scale-105"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryCTA}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg font-semibold transition-all duration-200"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {config.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-6 text-center hover:bg-card/80 transition-all duration-200"
              >
                <div className="flex justify-center mb-3 text-primary">
                  {idx === 0 && <TrendingUp className="h-8 w-8" />}
                  {idx === 1 && <Shield className="h-8 w-8" />}
                  {idx === 2 && <Sparkles className="h-8 w-8" />}
                </div>

                <div className="text-3xl font-bold text-primary mb-2">
                  <span data-editable={`highlights[${idx}].value`}>{highlight.value}</span>
                </div>

                <div className="text-sm text-muted-foreground font-medium">
                  <span data-editable={`highlights[${idx}].label`}>{highlight.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl"></div>
      </div>
    </section>
  );
}
