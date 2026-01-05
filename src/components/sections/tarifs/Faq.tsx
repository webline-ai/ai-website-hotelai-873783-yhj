'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { HelpCircle, MessageCircle, Mail } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FAQ = {
  title: 'Questions Fréquentes',
  subtitle: 'Trouvez rapidement les réponses à vos questions sur notre solution IA hôtelière',
  categories: [
    { name: 'Général', count: 8 },
    { name: 'Intégration', count: 6 },
    { name: 'Tarification', count: 4 },
  ],
  faqs: [
    {
      question: "Comment l'IA s'intègre-t-elle à nos systèmes existants ?",
      answer:
        "Notre solution s'intègre parfaitement via API avec tous les principaux PMS (Property Management Systems) comme Opera, Fidelio, et Protel. L'installation ne nécessite aucune interruption de service et peut être réalisée en moins de 48h.",
      category: 'Intégration',
    },
    {
      question: 'Quel est le retour sur investissement attendu ?',
      answer:
        'Nos clients observent en moyenne une augmentation de 15-25% des revenus et une réduction de 30% des coûts opérationnels dès les 3 premiers mois. Le ROI complet est généralement atteint en 6-8 mois.',
      category: 'Tarification',
    },
    {
      question: "L'IA va-t-elle remplacer nos employés ?",
      answer:
        "Absolument pas. Notre IA automatise les tâches répétitives pour permettre à vos équipes de se concentrer sur l'expérience client et les interactions à haute valeur ajoutée. Elle augmente leur efficacité sans les remplacer.",
      category: 'Général',
    },
    {
      question: 'Quelles données sont nécessaires pour commencer ?',
      answer:
        "Nous avons besoin de vos données historiques de réservations, d'occupation et de revenus des 12 derniers mois. Notre équipe vous accompagne dans l'extraction et la préparation de ces données.",
      category: 'Intégration',
    },
    {
      question: "La solution fonctionne-t-elle pour tous types d'hôtels ?",
      answer:
        "Oui, notre IA s'adapte aux hôtels de 20 à 2000 chambres, qu'ils soient indépendants ou en chaîne. Les algorithmes s'ajustent automatiquement à votre segment de marché et votre clientèle.",
      category: 'Général',
    },
    {
      question: "Quelle est la durée d'engagement minimum ?",
      answer:
        "Nous proposons des contrats flexibles à partir de 12 mois. Cette période permet à l'IA d'apprendre vos spécificités et de délivrer des résultats optimaux. Des options mensuelles sont disponibles pour les tests pilotes.",
      category: 'Tarification',
    },
  ],
  supportTitle: "Besoin d'aide supplémentaire ?",
  supportDescription: "Notre équipe d'experts est disponible pour répondre à toutes vos questions",
  contactText: 'Contacter le support',
  contactHref: '/contact',
  demoText: 'Demander une démo',
  demoHref: '/demo',
} as const;

type FaqProps = Partial<typeof DEFAULT_FAQ>;

export default function Faq(props: FaqProps) {
  const config = { ...DEFAULT_FAQ, ...props };
  const navigate = useSmartNavigation();

  const handleContactClick = () => {
    navigate(config.contactHref);
  };

  const handleDemoClick = () => {
    navigate(config.demoHref);
  };

  return (
    <section id="faq" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <HelpCircle className="h-6 w-6 text-primary" />
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              FAQ
            </Badge>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {config.categories.map((category, idx) => (
            <Badge
              key={idx}
              variant="outline"
              className="px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
            >
              <span data-editable={`categories[${idx}].name`}>{category.name}</span>
              <span className="ml-2 text-muted-foreground">
                (<span data-editable={`categories[${idx}].count`}>{category.count}</span>)
              </span>
            </Badge>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto mb-16">
          <Accordion type="single" collapsible className="space-y-4">
            {config.faqs.map((faq, idx) => (
              <AccordionItem
                key={idx}
                value={`item-${idx}`}
                className="bg-card border border-border rounded-lg px-6 py-2 hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <div className="flex items-start gap-4">
                    <Badge variant="secondary" className="mt-1 text-xs">
                      <span data-editable={`faqs[${idx}].category`}>{faq.category}</span>
                    </Badge>
                    <span
                      className="font-semibold text-card-foreground"
                      data-editable={`faqs[${idx}].question`}
                    >
                      {faq.question}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6 pl-20">
                  <span data-editable={`faqs[${idx}].answer`}>{faq.answer}</span>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Support Section */}
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <CardContent className="p-8 sm:p-12 text-center">
            <div className="mb-6">
              <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">
                <span data-editable="supportTitle">{config.supportTitle}</span>
              </h3>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                <span data-editable="supportDescription">{config.supportDescription}</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleContactClick}
                data-editable-href="contactHref"
                data-href={config.contactHref}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Mail className="h-4 w-4 mr-2" />
                <span data-editable="contactText">{config.contactText}</span>
              </Button>
              <Button
                variant="outline"
                onClick={handleDemoClick}
                data-editable-href="demoHref"
                data-href={config.demoHref}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <span data-editable="demoText">{config.demoText}</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
