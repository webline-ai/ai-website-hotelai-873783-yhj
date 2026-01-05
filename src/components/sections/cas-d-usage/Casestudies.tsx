'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Building2, TrendingUp, Users, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CASE_STUDIES = {
  title: "Nos clients transforment leur hôtellerie avec l'IA",
  subtitle:
    "Découvrez comment nos solutions d'intelligence artificielle révolutionnent les opérations hôtelières et maximisent les revenus de nos partenaires.",
  ctaText: "Voir tous les cas d'usage",
  ctaHref: '/contact',
  caseStudies: [
    {
      hotelName: 'Grand Hôtel Parisien',
      category: 'Hôtel de luxe',
      location: 'Paris, France',
      imageUrl:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80',
      imageAlt: 'Hôtel de luxe parisien',
      challenge: "Optimisation des revenus et personnalisation de l'expérience client",
      results: [
        { metric: 'Revenus', improvement: '+32%' },
        { metric: 'Satisfaction client', improvement: '+28%' },
        { metric: 'Efficacité opérationnelle', improvement: '+45%' },
      ],
      description:
        'Grâce à notre IA de revenue management et de personnalisation, le Grand Hôtel Parisien a transformé son approche commerciale et opérationnelle.',
    },
    {
      hotelName: 'Chaîne Hôtelière Moderne',
      category: 'Chaîne hôtelière',
      location: 'France & International',
      imageUrl:
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop&q=80',
      imageAlt: "Réception d'hôtel moderne",
      challenge: 'Automatisation des processus et intégration multi-sites',
      results: [
        { metric: 'Temps de traitement', improvement: '-60%' },
        { metric: 'Coûts opérationnels', improvement: '-25%' },
        { metric: "Taux d'occupation", improvement: '+18%' },
      ],
      description:
        "Notre solution d'automatisation intelligente a permis une standardisation et une optimisation des processus sur l'ensemble du réseau.",
    },
    {
      hotelName: 'Resort & Spa Premium',
      category: 'Resort de luxe',
      location: "Côte d'Azur, France",
      imageUrl:
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop&q=80',
      imageAlt: 'Resort de luxe avec piscine',
      challenge: 'Gestion prédictive de la demande et optimisation des services',
      results: [
        { metric: 'Prévisions de demande', improvement: '+95% précision' },
        { metric: 'Revenus annexes', improvement: '+40%' },
        { metric: 'Expérience client', improvement: '+35%' },
      ],
      description:
        "L'IA prédictive a révolutionné la planification et la personnalisation des services, créant une expérience client exceptionnelle.",
    },
  ],
} as const;

type CaseStudiesProps = Partial<typeof DEFAULT_CASE_STUDIES>;

export default function Casestudies(props: CaseStudiesProps) {
  const config = { ...DEFAULT_CASE_STUDIES, ...props };
  const navigate = useSmartNavigation();

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="case-studies" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid gap-8 lg:gap-12 mb-16">
          {config.caseStudies.map((study, idx) => (
            <Card key={idx} className="bg-card text-card-foreground overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-64 lg:h-auto">
                  <Image
                    src={study.imageUrl}
                    alt={study.imageAlt}
                    data-editable-src={`caseStudies[${idx}].imageUrl`}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12">
                  <CardHeader className="p-0 mb-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="text-primary">
                        {idx === 0 && <Building2 className="h-6 w-6" />}
                        {idx === 1 && <Users className="h-6 w-6" />}
                        {idx === 2 && <TrendingUp className="h-6 w-6" />}
                      </div>
                      <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                        <span data-editable={`caseStudies[${idx}].category`}>{study.category}</span>
                      </Badge>
                    </div>

                    <h3 className="text-2xl font-bold mb-2">
                      <span data-editable={`caseStudies[${idx}].hotelName`}>{study.hotelName}</span>
                    </h3>

                    <p className="text-muted-foreground mb-4">
                      <span data-editable={`caseStudies[${idx}].location`}>{study.location}</span>
                    </p>

                    <p className="text-sm font-medium text-primary mb-6">
                      <span data-editable={`caseStudies[${idx}].challenge`}>{study.challenge}</span>
                    </p>
                  </CardHeader>

                  <CardContent className="p-0">
                    {/* Results */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      {study.results.map((result, resultIdx) => (
                        <div key={resultIdx} className="text-center p-4 bg-muted rounded-lg">
                          <div className="text-2xl font-bold text-primary mb-1">
                            <span
                              data-editable={`caseStudies[${idx}].results[${resultIdx}].improvement`}
                            >
                              {result.improvement}
                            </span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            <span
                              data-editable={`caseStudies[${idx}].results[${resultIdx}].metric`}
                            >
                              {result.metric}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`caseStudies[${idx}].description`}>
                        {study.description}
                      </span>
                    </p>
                  </CardContent>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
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
    </section>
  );
}
