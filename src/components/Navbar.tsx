import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import soulLogo from '@/assets/soul_logo.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="bg-primary/90 backdrop-blur-sm">
        <div className="container-luxury py-2 text-center">
          <p className="text-sm text-primary-foreground/90">
            Book your free consultation today | New patient special: 20% off first treatment
          </p>
        </div>
      </div>
      
      <div className="bg-card/80 backdrop-blur-md border-b border-border/50">
        <div className="container-luxury">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <img 
                src={soulLogo} 
                alt="Soul Aesthetics" 
                className="h-14 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
              <span className="font-serif text-lg md:text-xl font-semibold text-foreground tracking-tight">
                Soul Aesthetics
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button - Moved outside of the flex container to be alone */}
            <div className="flex items-center">
              <button 
                className="lg:hidden p-2 hover:bg-muted rounded-full transition-colors duration-200"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5 text-foreground" />
                ) : (
                  <Menu className="w-5 h-5 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-card border-b border-border animate-fade-in">
          <div className="container-luxury py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block py-3 text-base font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
