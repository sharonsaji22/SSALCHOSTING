import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router';
import { Menu, X, Instagram, Mail, MapPin } from 'lucide-react';
import logoImage from 'figma:asset/ee757024a574309d5ae6caee3f927618461918f8.png';

const navLinks = [
  { name: 'Grants', href: '/grants' },
  { name: 'Programs', href: '/programs' },
  { name: 'Sculpture Park', href: '/sculpture-park' },
];

export function RootLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location.pathname === '/';

  return (
    <div className="font-sans text-gray-900 bg-white selection:bg-black selection:text-white">
      {/* Import Inter font */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}} />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled || !isHomePage ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto max-w-7xl px-6 flex justify-between items-center">
          <Link to="/" className="z-50 h-16">
            <img 
              src={logoImage} 
              alt="Saat Saath Arts" 
              className={`h-16 w-auto transition-all duration-300 ${
                scrolled || !isHomePage ? '' : 'brightness-0 invert'
              }`}
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-10 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                to={link.href} 
                className={`text-sm font-semibold uppercase tracking-[0.15em] hover:opacity-70 transition-opacity ${ scrolled || !isHomePage ? 'text-black' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden z-50 ${scrolled || !isHomePage ? 'text-black' : 'text-white'}`}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-black/95 flex flex-col items-center justify-center space-y-8 text-white pt-20">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-light uppercase tracking-wider hover:text-[#0000FF] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-16 px-6 md:px-12">
        <div className="container mx-auto max-w-6xl">
          {/* Logo at top of footer */}
          <div className="mb-12">
            <img 
              src={logoImage} 
              alt="Saat Saath Arts" 
              className="h-24 w-auto brightness-0 invert"
            />
          </div>

          <div className="grid md:grid-cols-12 gap-12">
            
            <div className="md:col-span-4">
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                A New Delhi-based non-profit organisation advancing critical dialogue between India and the wider world through contemporary visual art.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-sm font-medium mb-4 uppercase tracking-wider">Quick Links</h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.href} className="text-gray-400 text-sm hover:text-[#0000FF] transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <h4 className="text-sm font-medium mb-4 uppercase tracking-wider">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin size={16} className="text-gray-400" />
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    A-7, Poorvi Marg, Block A<br />
                    Vasant Vihar<br />
                    New Delhi, Delhi 110057<br />
                    India
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Mail size={16} className="text-gray-400" />
                  </div>
                  <div className="text-gray-400 space-y-2">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">General Enquiries</p>
                      <a href="mailto:info@saatsaathartsfoundation.org" className="text-sm hover:text-[#0000FF] transition-colors">
                        info@saatsaathartsfoundation.org
                      </a>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Grants</p>
                      <a href="mailto:grants@saatsaathartsfoundation.org" className="text-sm hover:text-[#0000FF] transition-colors">
                        grants@saatsaathartsfoundation.org
                      </a>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Programs</p>
                      <a href="mailto:programs@saatsaathartsfoundation.org" className="text-sm hover:text-[#0000FF] transition-colors">
                        programs@saatsaathartsfoundation.org
                      </a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Instagram size={16} className="text-gray-400" />
                  </div>
                  <a href="https://www.instagram.com/saatsaatharts.foundation?igsh=a2U3d3pxZjQ4andw" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm hover:text-[#0000FF] transition-colors">
                    @saatsaatharts.foundation
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-[10px]">
            <p>&copy; {new Date().getFullYear()} Saat Saath Arts Foundation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}