'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Sparkles, Bot, TrendingUp } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PAGE_HEADER = {
  badge: 'Intelligence Artificielle Hôtelière',
  title: "Révolutionnez votre hôtel avec l'IA de demain",
  subtitle:
    "Notre solution d'intelligence artificielle transforme l'expérience hôtelière en automatisant les opérations, optimisant les revenus et personnalisant chaque séjour client.",
  ctaText: 'Découvrir nos fonctionnalités',
  ctaHref: '#features',
  secondaryCtaText: 'Voir une démo',
  secondaryCtaHref: '/demo',
  highlights: [
    { label: 'Automatisation complète', value: '24/7' },
    { label: 'Augmentation revenus', value: '+35%' },
    { label: 'Satisfaction client', value: '98%' },
  ],
} as const;

type PageHeaderProps = Partial<typeof DEFAULT_PAGE_HEADER>;

export default function Pageheader(props: PageHeaderProps) {
  const config = { ...DEFAULT_PAGE_HEADER, ...props };
  const navigate = useSmartNavigation();

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCtaClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="page-header"
      className="bg-gradient-to-br from-background via-background to-muted/20 text-foreground py-20 lg:py-32"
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
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={handleCtaClick}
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
              onClick={handleSecondaryCtaClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg font-semibold transition-all duration-200"
            >
              <Bot className="mr-2 h-5 w-5" />
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {config.highlights.map((highlight, idx) => (
              <div key={idx} className="text-center">
                <div className="mb-3 flex justify-center">
                  {idx === 0 && <Bot className="h-8 w-8 text-primary" />}
                  {idx === 1 && <TrendingUp className="h-8 w-8 text-primary" />}
                  {idx === 2 && <Sparkles className="h-8 w-8 text-primary" />}
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">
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
    </section>
  );
}
