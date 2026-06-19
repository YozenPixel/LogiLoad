import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, LayoutDashboard, User } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import LanguageSelector from '../ui/LanguageSelector';

const navLinks = [
  { path: '/', label: 'nav.home' },
  { path: '/services', label: 'nav.services' },
  { path: '/expertise', label: 'nav.expertise' },
  { path: '/contact', label: 'nav.contact' },
  { path: '/blog', label: 'nav.blog' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        background: scrolled ? 'var(--navbar-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem' }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.25rem' }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'var(--gradient-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '1rem',
              fontWeight: 800,
            }}>
              IP
            </div>
            <span style={{ background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              IntervPro
            </span>
          </Link>

          {/* Desktop Nav */}
          <div style={{ display: 'none', alignItems: 'center', gap: '0.25rem' }} className="desktop-nav">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="btn btn-ghost"
                style={{
                  color: location.pathname === link.path ? 'var(--orange-text)' : 'var(--text-secondary)',
                  fontWeight: location.pathname === link.path ? 600 : 500,
                }}
              >
                {t(link.label)}
              </Link>
            ))}
          </div>

          {/* Right section */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ display: 'none', alignItems: 'center', gap: '0.25rem' }} className="desktop-actions">
              <LanguageSelector />
              <ThemeToggle />
              <Link to="/customer/booking" className="btn btn-sm" style={{
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                borderRadius: '0.5rem',
                fontWeight: 600,
                fontSize: '0.8125rem',
                padding: '0.5rem 0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
              }}>
                <User size={14}  aria-hidden={true} />
                {t('nav.customerArea')}
              </Link>
              <Link to="/dashboard" className="btn btn-sm" style={{
                background: 'var(--bg-tertiary)',
                color: 'var(--text-primary)',
                borderRadius: '0.5rem',
                fontWeight: 600,
                fontSize: '0.8125rem',
                padding: '0.5rem 0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
              }}>
                <LayoutDashboard size={14}  aria-hidden={true} />
                {t('nav.dashboard')}
              </Link>
              <Link to="/contact" className="btn btn-primary btn-sm">
                {t('nav.quote')}
              </Link>
            </div>

            {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="btn btn-ghost mobile-toggle"
            style={{ display: 'flex' }}
          >
              {isOpen ? <X size={20}  aria-hidden={true} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{
          background: 'var(--bg-primary)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1rem 0',
          animation: 'fadeIn 0.2s ease',
        }}>
          <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="btn btn-ghost"
                style={{
                  justifyContent: 'flex-start',
                  color: location.pathname === link.path ? 'var(--orange-text)' : 'var(--text-secondary)',
                  fontWeight: location.pathname === link.path ? 600 : 500,
                }}
              >
                {t(link.label)}
              </Link>
            ))}
            <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0.5rem 0' }}  aria-hidden={true} />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <LanguageSelector />
              <ThemeToggle />
            </div>
            <Link to="/customer/booking" className="btn btn-secondary" style={{ justifyContent: 'center' }}>
              <User size={16}  aria-hidden={true} />
              {t('nav.customerArea')}
            </Link>
            <Link to="/dashboard" className="btn btn-secondary" style={{ justifyContent: 'center' }}>
              <LayoutDashboard size={16}  aria-hidden={true} />
              {t('nav.dashboard')}
            </Link>
            <Link to="/contact" className="btn btn-primary" style={{ justifyContent: 'center' }}>
              {t('nav.quote')}
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 900px) {
          .desktop-nav { display: flex; }
          .desktop-actions { display: flex; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
