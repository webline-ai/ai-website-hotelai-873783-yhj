'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, Bot, Zap, Shield } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  brandName: 'HotelAI',
  navItems: [
    { label: 'Accueil', href: '/' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'Fonctionnalités', href: '/fonctionnalites' },
    { label: "Cas d'usage", href: '/cas-usage' },
    { label: 'Tarifs', href: '/tarifs' },
  ],
  ctaText: 'Démo gratuite',
  ctaHref: '/demo',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavClick('/')}
          >
            <div className="relative">
              <Bot className="h-8 w-8 text-primary" />
              <Zap className="h-3 w-3 text-primary absolute -top-1 -right-1" />
            </div>
            <span className="font-bold text-xl tracking-tight" data-editable="brandName">
              {config.brandName}
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {config.navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleNavClick(item.href)}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
                data-editable-href={`navItems[${idx}].href`}
                data-href={item.href}
              >
                <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={handleCTAClick}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <Shield className="h-4 w-4 mr-2" />
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Bot className="h-6 w-6 text-primary" />
                    <Zap className="h-2 w-2 text-primary absolute -top-0.5 -right-0.5" />
                  </div>
                  <span className="font-bold text-lg" data-editable="brandName">
                    {config.brandName}
                  </span>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Mobile Navigation Links */}
              <div className="flex flex-col space-y-4 mb-8">
                {config.navItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavClick(item.href)}
                    className="text-left text-foreground hover:text-primary transition-colors duration-200 font-medium py-2 px-4 rounded-md hover:bg-accent"
                    data-editable-href={`navItems[${idx}].href`}
                    data-href={item.href}
                  >
                    <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Mobile CTA */}
              <Button
                onClick={handleCTAClick}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <Shield className="h-4 w-4 mr-2" />
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
