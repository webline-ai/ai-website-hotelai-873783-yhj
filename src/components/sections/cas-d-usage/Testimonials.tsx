'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Quote, Star } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  title: 'Ils nous font confiance',
  subtitle:
    "Découvrez comment notre IA transforme l'expérience hôtelière de nos clients partenaires",
  testimonials: [
    {
      quote:
        "Depuis l'implémentation de cette solution IA, nos revenus ont augmenté de 35% et la satisfaction client a atteint des sommets. L'automatisation des processus nous fait gagner 4 heures par jour.",
      author: 'Marie Dubois',
      position: 'Directrice Générale',
      company: 'Hôtel Le Grand Palace',
      location: 'Paris',
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&q=80',
      results: '+35% revenus',
    },
    {
      quote:
        "L'intégration s'est faite sans aucune disruption. Notre équipe a adopté la solution en quelques jours et les résultats sont impressionnants. La personnalisation automatique ravit nos clients.",
      author: 'Thomas Martin',
      position: 'Responsable Opérations',
      company: 'Château de Versailles Hôtel',
      location: 'Versailles',
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80',
      results: '+28% satisfaction',
    },
    {
      quote:
        "Cette IA a révolutionné notre gestion des réservations et l'expérience client. ROI positif dès le 3ème mois, efficacité opérationnelle maximale. Un investissement qui se rentabilise rapidement.",
      author: 'Sophie Leroy',
      position: 'Propriétaire',
      company: 'Boutique Hôtel Moderne',
      location: 'Lyon',
      rating: 5,
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80',
      results: 'ROI 3 mois',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-yellow-500 fill-current' : 'text-muted-foreground'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-muted/30 text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-8">
                {/* Quote Icon */}
                <div className="mb-6">
                  <Quote className="h-8 w-8 text-primary" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Quote */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].quote`}>"{testimonial.quote}"</span>
                </blockquote>

                {/* Results Badge */}
                <div className="mb-6">
                  <Badge
                    variant="secondary"
                    className="bg-primary/10 text-primary border-primary/20"
                  >
                    <span data-editable={`testimonials[${idx}].results`}>
                      {testimonial.results}
                    </span>
                  </Badge>
                </div>

                {/* Author Info */}
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      data-editable-src={`testimonials[${idx}].avatar`}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.author
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].author`}>
                        {testimonial.author}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].position`}>
                        {testimonial.position}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-primary">
                      <span data-editable={`testimonials[${idx}].company`}>
                        {testimonial.company}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].location`}>
                        {testimonial.location}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground">
            Rejoignez plus de 200+ hôtels qui font confiance à notre solution IA
          </p>
        </div>
      </div>
    </section>
  );
}
