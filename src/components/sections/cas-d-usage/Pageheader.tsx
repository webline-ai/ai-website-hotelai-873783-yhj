'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles, TrendingUp, Shield } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PAGE_HEADER = {
  badge: 'Intelligence Artificielle Hôtelière',
  title: "Révolutionnez votre hôtel avec l'IA de demain",
  subtitle:
    "Notre solution d'intelligence artificielle transforme l'expérience hôtelière en automatisant les opérations, optimisant les revenus et personnalisant chaque séjour client.",
  ctaText: "Découvrir nos cas d'usage",
  ctaHref: '#case-studies',
  secondaryCtaText: 'Voir la démo',
  secondaryCtaHref: '/demo',
  highlights: [
    { title: 'Automatisation intelligente', description: 'Optimisez vos opérations quotidiennes' },
    { title: 'Revenus maximisés', description: 'Augmentez votre rentabilité de 25%' },
    { title: 'Sécurité garantie', description: 'Protection des données certifiée' },
  ],
} as const;

type PageHeaderProps = Partial<typeof DEFAULT_PAGE_HEADER>;

export default function Pageheader(props: PageHeaderProps) {
  const config = { ...DEFAULT_PAGE_HEADER, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="page-header"
      className="bg-gradient-to-br from-background via-background to-muted/20 text-foreground py-24 lg:py-32"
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
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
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
              onClick={handlePrimaryClick}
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
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg font-semibold transition-all duration-200"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {config.highlights.map((highlight, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-6 rounded-lg bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card/70 transition-all duration-200"
              >
                <div className="mb-4 p-3 rounded-full bg-primary/10 text-primary">
                  {idx === 0 && <Sparkles className="h-6 w-6" />}
                  {idx === 1 && <TrendingUp className="h-6 w-6" />}
                  {idx === 2 && <Shield className="h-6 w-6" />}
                </div>
                <h3 className="text-lg font-semibold mb-2 text-card-foreground">
                  <span data-editable={`highlights[${idx}].title`}>{highlight.title}</span>
                </h3>
                <p className="text-muted-foreground text-sm">
                  <span data-editable={`highlights[${idx}].description`}>
                    {highlight.description}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
