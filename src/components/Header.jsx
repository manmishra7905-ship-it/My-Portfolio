import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background shift on scroll
      setIsScrolled(window.scrollY > 20);

      // Scroll Progress indicator
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Highlight current section
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      sections.forEach((section) => {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 1000,
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        background: isScrolled ? 'rgba(5, 5, 11, 0.75)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : '1px solid transparent',
        padding: isScrolled ? '12px 24px' : '20px 24px',
      }}
    >
      <div 
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Logo */}
        <a 
          href="#home" 
          style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            textDecoration: 'none',
            letterSpacing: '0.1em',
            fontFamily: 'var(--font-heading)',
          }}
          className="gradient-text"
        >
          M.MISHRA
        </a>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-only">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                fontSize: '0.95rem',
                fontWeight: 500,
                textDecoration: 'none',
                color: activeSection === link.href.slice(1) ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                transition: 'all 0.3s ease',
                position: 'relative',
                padding: '4px 0',
                letterSpacing: '0.05em',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== link.href.slice(1)) {
                  e.target.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== link.href.slice(1)) {
                  e.target.style.color = 'var(--text-secondary)';
                }
              }}
            >
              {link.name}
              <span
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  width: activeSection === link.href.slice(1) ? '100%' : '0%',
                  height: '2px',
                  background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-purple))',
                  transition: 'width 0.3s ease',
                  boxShadow: '0 0 8px var(--accent-cyan)',
                }}
              />
            </a>
          ))}
          <a href="#contact" className="glow-btn" style={{ fontSize: '0.85rem', padding: '8px 20px', textDecoration: 'none' }}>
            Hire Me
          </a>
        </nav>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-primary)',
            fontSize: '1.5rem',
            display: 'none',
            alignItems: 'center',
          }}
          className="mobile-toggle-btn"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Scroll Progress Bar */}
      <div 
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          height: '2px',
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-purple), var(--accent-pink))',
          boxShadow: '0 0 10px rgba(0, 240, 255, 0.8)',
          transition: 'width 0.1s ease-out',
        }}
      />

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div
          className="glass-panel"
          style={{
            position: 'absolute',
            top: '100%',
            left: '12px',
            right: '12px',
            marginTop: '8px',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            padding: '24px',
            borderRadius: '16px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              style={{
                fontSize: '1.1rem',
                fontWeight: 600,
                textDecoration: 'none',
                color: activeSection === link.href.slice(1) ? 'var(--accent-cyan)' : 'var(--text-primary)',
                padding: '8px 0',
                borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
                display: 'block',
              }}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="glow-btn" 
            style={{ 
              textDecoration: 'none', 
              textAlign: 'center',
              marginTop: '10px'
            }}
          >
            Hire Me
          </a>
        </div>
      )}

      {/* Style injection for responsive breakpoints without media query files */}
      <style>{`
        @media (min-width: 769px) {
          .desktop-only {
            display: flex !important;
          }
          .mobile-toggle-btn {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .desktop-only {
            display: none !important;
          }
          .mobile-toggle-btn {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
