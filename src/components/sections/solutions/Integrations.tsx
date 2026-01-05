'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Zap, Shield, Cpu, Database, Cloud, Wifi } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_INTEGRATIONS = {
  title: 'Intégrations Transparentes',
  subtitle:
    "Notre IA s'intègre parfaitement à votre écosystème hôtelier existant sans disruption opérationnelle",
  ctaText: 'Voir toutes les intégrations',
  ctaHref: '/integrations',
  platforms: [
    {
      name: 'Systèmes PMS',
      description: 'Connexion directe avec Opera, Fidelio, et autres systèmes de gestion hôtelière',
      status: 'Disponible',
    },
    {
      name: 'Plateformes de réservation',
      description:
        'Synchronisation automatique avec Booking.com, Expedia, et canaux de distribution',
      status: 'Disponible',
    },
    {
      name: 'Solutions de paiement',
      description: 'Intégration sécurisée avec Stripe, PayPal et terminaux de paiement locaux',
      status: 'Disponible',
    },
  ],
  features: [
    {
      title: 'API REST moderne',
      description: 'Documentation complète et endpoints sécurisés pour une intégration rapide',
    },
    {
      title: 'Synchronisation temps réel',
      description: 'Mise à jour instantanée des données entre tous vos systèmes connectés',
    },
    {
      title: 'Configuration flexible',
      description: 'Paramétrage personnalisé selon vos besoins opérationnels spécifiques',
    },
  ],
} as const;

type IntegrationsProps = Partial<typeof DEFAULT_INTEGRATIONS>;

export default function Integrations(props: IntegrationsProps) {
  const config = { ...DEFAULT_INTEGRATIONS, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="integrations" className="bg-muted/30 text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Integration Platforms Grid */}
        <div className="grid gap-6 md:grid-cols-3 mb-16">
          {config.platforms.map((platform, idx) => (
            <Card
              key={idx}
              className="bg-card border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="text-primary">
                    {idx === 0 && <Database className="h-8 w-8" />}
                    {idx === 1 && <Cloud className="h-8 w-8" />}
                    {idx === 2 && <Shield className="h-8 w-8" />}
                  </div>
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary border-primary/20"
                  >
                    <span data-editable={`platforms[${idx}].status`}>{platform.status}</span>
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">
                  <span data-editable={`platforms[${idx}].name`}>{platform.name}</span>
                </h3>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`platforms[${idx}].description`}>
                    {platform.description}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Technical Features */}
        <div className="bg-card rounded-2xl p-8 sm:p-12 border border-border">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6">
              <Cpu className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-4">
              Technologie d'intégration avancée
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Notre plateforme utilise les dernières technologies pour garantir des intégrations
              robustes et performantes
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {config.features.map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl mb-4">
                  {idx === 0 && <Zap className="h-6 w-6 text-primary" />}
                  {idx === 1 && <Wifi className="h-6 w-6 text-primary" />}
                  {idx === 2 && <Cpu className="h-6 w-6 text-primary" />}
                </div>
                <h4 className="text-lg font-semibold text-card-foreground mb-3">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Button
              onClick={handleCTAClick}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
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
