'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Shield, BarChart3, Users, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_VIDEO = {
  title: 'Découvrez HotelAI en action',
  subtitle:
    "Voyez comment notre intelligence artificielle transforme l'expérience hôtelière en temps réel",
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  videoThumbnail:
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=675&fit=crop&q=80',
  videoTitle: 'Démonstration complète de HotelAI',
  ctaText: 'Demander une démonstration',
  ctaHref: '/demo',
  features: [
    {
      title: 'Automatisation intelligente',
      description: "Optimisation automatique des tarifs et de l'occupation en temps réel",
    },
    {
      title: 'Analyse prédictive',
      description: 'Anticipez les tendances et maximisez vos revenus avec nos algorithmes avancés',
    },
    {
      title: 'Expérience personnalisée',
      description: "Offrez à chaque client une expérience unique grâce à l'IA comportementale",
    },
  ],
  stats: [
    { value: '95%', label: 'Satisfaction client' },
    { value: '40%', label: 'Augmentation revenus' },
    { value: '60%', label: 'Gain de temps' },
  ],
} as const;

type VideoProps = Partial<typeof DEFAULT_VIDEO>;

export default function Video(props: VideoProps) {
  const config = { ...DEFAULT_VIDEO, ...props };
  const navigate = useSmartNavigation();
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="video" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4">
            Démonstration vidéo
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Video Player */}
        <div className="max-w-5xl mx-auto mb-20">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted shadow-2xl">
            {!isPlaying ? (
              <div
                className="relative w-full h-full group cursor-pointer"
                onClick={handlePlayVideo}
              >
                <img
                  src={config.videoThumbnail}
                  alt={config.videoTitle}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-editable-src="videoThumbnail"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-primary text-primary-foreground rounded-full p-6 shadow-lg transform transition-all duration-300 group-hover:scale-110">
                    <Play className="h-12 w-12 ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-white text-xl font-semibold mb-2">
                    <span data-editable="videoTitle">{config.videoTitle}</span>
                  </h3>
                </div>
              </div>
            ) : (
              <iframe
                src={config.videoUrl}
                title={config.videoTitle}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                data-editable-src="videoUrl"
              />
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-20">
          {config.stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
              </div>
              <div className="text-muted-foreground font-medium">
                <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
            >
              <CardContent className="p-8">
                <div className="mb-6 text-primary">
                  {idx === 0 && <Shield className="h-10 w-10" />}
                  {idx === 1 && <BarChart3 className="h-10 w-10" />}
                  {idx === 2 && <Users className="h-10 w-10" />}
                </div>
                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
