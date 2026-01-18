import { Facebook, Instagram, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';
import soulLogo from '@/assets/soul_logo.png';

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Contact Us', href: '/contact' },
];

const products = [
  { name: 'Face Creams', href: '/products' },
  { name: 'Serums', href: '/products' },
  { name: 'Eye Care', href: '/products' },
  { name: 'Cleansers', href: '/products' },
  { name: 'Sets', href: '/products' },
];

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/soulaestheticspk/', label: 'Instagram' },
];

const Footer = () => {
  return (
    <footer className="bg-purple-dark text-primary-foreground">
      <div className="container-luxury py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img 
                src={soulLogo} 
                alt="Soul Aesthetics" 
                className="h-16 w-auto object-contain brightness-0 invert" 
              />
              <span className="font-serif text-lg font-semibold uppercase tracking-wider text-white">
                Soul Aesthetics
              </span>
            </div>
            <p className="text-primary-foreground/70 text-sm mb-6 leading-relaxed">
              Clinical skincare powered by science. We're committed to using a clinical evidence-based approach 
              to skin health through innovative, safe, and effective formulations.
            </p>
            
            {/* Newsletter */}
            <div className="space-y-3">
              <p className="text-sm font-semibold">Join Our Newsletter</p>
              <div className="flex">
                <input 
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-2.5 rounded-l-lg bg-primary-foreground/10 border border-primary-foreground/20 text-sm placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground/50"
                />
                <button className="px-4 py-2.5 bg-primary-foreground text-purple-dark rounded-r-lg font-semibold text-sm hover:bg-primary-foreground/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              {products.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-primary-foreground/70" />
                <div className="flex flex-col">
                  <span className="text-sm text-primary-foreground/70">+92-3247926573</span>
                  <span className="text-sm text-primary-foreground/70">+92-3214129778</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-primary-foreground/70" />
                <span className="text-sm text-primary-foreground/70">soulaestheticspk@gmail.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-primary-foreground/70" />
                <span className="text-sm text-primary-foreground/70">
                  Office No.2, First Floor, 17, New Canal Garden Society,<br />
                  Taj Bagh Scheme Stop, Lahore, 54000
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/60">
              Copyright © 2025 Soul Aesthetics. All rights reserved.
            </p>
            
            <div className="flex items-center gap-4">
              <a href="#" className="text-xs text-primary-foreground/60 hover:text-primary-foreground">
                Privacy Policy
              </a>
              <span className="text-primary-foreground/40">•</span>
              <a href="#" className="text-xs text-primary-foreground/60 hover:text-primary-foreground">
                Terms & Conditions
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-primary-foreground/20 transition-colors"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
