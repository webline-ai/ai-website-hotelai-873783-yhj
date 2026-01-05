'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote, Star } from 'lucide-react';
import Image from 'next/image';

const DEFAULT_TESTIMONIALS = {
  title: 'Ils nous font confiance',
  subtitle: "Découvrez comment notre IA transforme l'expérience hôtelière de nos clients",
  testimonials: [
    {
      quote:
        "HotelAI a révolutionné notre gestion des réservations. Nous avons augmenté notre taux d'occupation de 25% en seulement 3 mois grâce à l'optimisation intelligente des prix.",
      author: 'Marie Dubois',
      position: 'Directrice Générale',
      company: 'Hôtel Le Grand Palace',
      location: 'Paris',
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&q=80',
      avatarAlt: 'Photo de Marie Dubois',
    },
    {
      quote:
        "L'intégration s'est faite sans aucune disruption. Notre équipe a adopté la solution immédiatement et nos clients remarquent déjà la personnalisation de leur expérience.",
      author: 'Jean-Pierre Martin',
      position: 'Responsable Opérations',
      company: 'Château de Versailles Hôtel',
      location: 'Versailles',
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80',
      avatarAlt: 'Photo de Jean-Pierre Martin',
    },
    {
      quote:
        "Les résultats sont mesurables dès le premier mois. Notre ROI est exceptionnel et la satisfaction client a atteint des niveaux record grâce à l'automatisation intelligente.",
      author: 'Sophie Laurent',
      position: 'CEO',
      company: 'Boutique Hotels Collection',
      location: 'Lyon',
      rating: 5,
      avatarUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80',
      avatarAlt: 'Photo de Sophie Laurent',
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
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <Quote className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
                  <blockquote className="text-foreground leading-relaxed">
                    <span data-editable={`testimonials[${idx}].quote`}>"{testimonial.quote}"</span>
                  </blockquote>
                </div>

                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage
                      src={testimonial.avatarUrl}
                      alt={testimonial.avatarAlt}
                      data-editable-src={`testimonials[${idx}].avatarUrl`}
                    />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {testimonial.author
                        .split(' ')
                        .map(n => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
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

        <div className="text-center mt-12">
          <p className="text-muted-foreground">
            Rejoignez plus de 500+ hôtels qui font confiance à notre intelligence artificielle
          </p>
        </div>
      </div>
    </section>
  );
}
