'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Mail, MapPin, Phone, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'HotelAI',
  tagline: "L'intelligence artificielle qui transforme l'expérience hôtelière de demain",
  copyright: '© 2024 HotelAI. Tous droits réservés.',
  contact: {
    email: 'contact@hotelai.fr',
    phone: '+33 1 23 45 67 89',
    address: "123 Avenue de l'Innovation, 75001 Paris",
  },
  productLinks: [
    { title: 'Automatisation', href: '/solutions/automatisation' },
    { title: 'Optimisation revenus', href: '/solutions/revenus' },
    { title: 'Expérience client', href: '/solutions/experience' },
  ],
  resourceLinks: [
    { title: 'Documentation', href: '/docs' },
    { title: "Guides d'intégration", href: '/guides' },
    { title: 'Support technique', href: '/support' },
  ],
  companyLinks: [
    { title: 'À propos', href: '/about' },
    { title: 'Carrières', href: '/careers' },
    { title: 'Partenaires', href: '/partners' },
  ],
  legalLinks: [
    { title: 'Mentions légales', href: '/legal' },
    { title: 'Politique de confidentialité', href: '/privacy' },
    { title: "Conditions d'utilisation", href: '/terms' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleLinkClick = (href: string) => {
    navigate(href);
  };

  return (
    <footer id="footer" className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground">
                  <span data-editable="brandName">{config.brandName}</span>
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4 text-primary" />
                  <span data-editable="contact.email">{config.contact.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4 text-primary" />
                  <span data-editable="contact.phone">{config.contact.phone}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary mt-0.5" />
                  <span data-editable="contact.address">{config.contact.address}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <p className="text-sm font-medium text-foreground mb-4">Suivez-nous</p>
                <div className="flex gap-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 p-0 hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleLinkClick('https://facebook.com')}
                    data-editable-href="social.facebook"
                    data-href="https://facebook.com"
                  >
                    <Facebook className="h-4 w-4" />
                    <span className="sr-only">Facebook</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 p-0 hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleLinkClick('https://twitter.com')}
                    data-editable-href="social.twitter"
                    data-href="https://twitter.com"
                  >
                    <Twitter className="h-4 w-4" />
                    <span className="sr-only">Twitter</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 p-0 hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleLinkClick('https://linkedin.com')}
                    data-editable-href="social.linkedin"
                    data-href="https://linkedin.com"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span className="sr-only">LinkedIn</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-10 w-10 p-0 hover:bg-primary hover:text-primary-foreground"
                    onClick={() => handleLinkClick('https://instagram.com')}
                    data-editable-href="social.instagram"
                    data-href="https://instagram.com"
                  >
                    <Instagram className="h-4 w-4" />
                    <span className="sr-only">Instagram</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-6">Produit</h4>
              <ul className="space-y-4">
                {config.productLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`productLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`productLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resource Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-6">Ressources</h4>
              <ul className="space-y-4">
                {config.resourceLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`resourceLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`resourceLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company & Legal Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-6">Entreprise</h4>
              <ul className="space-y-4 mb-8">
                {config.companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`companyLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`companyLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>

              <h4 className="text-sm font-semibold text-foreground mb-6">Légal</h4>
              <ul className="space-y-4">
                {config.legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <Button
                      variant="ghost"
                      className="h-auto p-0 text-sm text-muted-foreground hover:text-primary justify-start"
                      onClick={() => handleLinkClick(link.href)}
                      data-editable-href={`legalLinks[${idx}].href`}
                      data-href={link.href}
                    >
                      <span data-editable={`legalLinks[${idx}].title`}>{link.title}</span>
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <Separator className="bg-border" />
        <div className="py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              <span data-editable="copyright">{config.copyright}</span>
            </p>
            <p className="text-sm text-muted-foreground">Fait avec ❤️ pour l'industrie hôtelière</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
