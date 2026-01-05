'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Sparkles, TrendingUp, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  title: 'Prêt à révolutionner votre hôtel ?',
  subtitle:
    "Rejoignez les établissements qui ont déjà transformé leur expérience client grâce à l'IA",
  primaryCta: 'Démarrer maintenant',
  primaryHref: '/contact',
  secondaryCta: 'Voir une démo',
  secondaryHref: '/demo',
  stats: [
    { value: '95%', label: 'Satisfaction client' },
    { value: '40%', label: 'Gain de temps' },
    { value: '25%', label: 'Augmentation revenus' },
  ],
  features: ['Intégration en 48h', 'Support 24/7 inclus', 'ROI garanti sous 3 mois'],
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.primaryHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryHref);
  };

  return (
    <section id="cta" className="bg-primary text-primary-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/10 rounded-full px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Solution IA Hôtelière</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              <span data-editable="title">{config.title}</span>
            </h2>

            <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-12">
            {config.stats.map((stat, idx) => (
              <Card key={idx} className="bg-primary-foreground/10 border-primary-foreground/20">
                <CardContent className="p-6 text-center">
                  <div className="mb-2 text-primary-foreground">
                    {idx === 0 && <Users className="h-8 w-8 mx-auto" />}
                    {idx === 1 && <TrendingUp className="h-8 w-8 mx-auto" />}
                    {idx === 2 && <Sparkles className="h-8 w-8 mx-auto" />}
                  </div>
                  <div className="text-3xl font-bold text-primary-foreground mb-1">
                    <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                  </div>
                  <div className="text-sm text-primary-foreground/70">
                    <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Features */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              {config.features.map((feature, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-primary-foreground/10 rounded-full px-4 py-2"
                >
                  <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                  <span className="text-sm font-medium">
                    <span data-editable={`features[${idx}]`}>{feature}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="primaryHref"
              data-href={config.primaryHref}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-3 text-lg font-semibold group"
            >
              <span data-editable="primaryCta">{config.primaryCta}</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryHref"
              data-href={config.secondaryHref}
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-3 text-lg font-semibold"
            >
              <span data-editable="secondaryCta">{config.secondaryCta}</span>
            </Button>
          </div>

          {/* Trust indicator */}
          <div className="mt-8 text-center">
            <p className="text-sm text-primary-foreground/60">
              Aucun engagement • Installation gratuite • Support inclus
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
