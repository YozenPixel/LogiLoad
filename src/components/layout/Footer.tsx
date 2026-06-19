import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, ArrowRight, Heart } from 'lucide-react';

const footerLinks = [
  { label: 'Accueil', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Expertise', path: '/expertise' },
  { label: 'Contact', path: '/contact' },
  { label: 'Blog', path: '/blog' },
];

const serviceLinks = [
  { label: 'Manutention', path: '/services#handling' },
  { label: 'Désinfection', path: '/services#disinfection' },
  { label: 'Nettoyage', path: '/services#cleaning' },
  { label: 'Logistique', path: '/services#logistics' },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)' }}>
      {/* Newsletter */}
      <div style={{ borderBottom: '1px solid var(--border-color)', padding: '2.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                {t('footer.newsletter')}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                Recevez nos actualités et offres exclusives
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', width: '100%', maxWidth: 400 }}>
              <input
                type="email"
                id="newsletter-email"
                name="email"
                placeholder={t('footer.newsletterPlaceholder')}
                aria-label="Email newsletter"
                className="input-field"
                style={{ flex: 1 }}
               aria-hidden={true} />
              <button className="btn btn-primary" style={{ padding: '0.75rem 1rem' }} aria-label="S'abonner à la newsletter">
                <ArrowRight size={18}  aria-hidden={true} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '2rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'var(--gradient-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 800,
                fontSize: '0.875rem',
              }}>
                IP
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.125rem' }}>
                IntervPro
              </span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
              {t('footer.description')}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <MapPin size={16} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
                <span>123 Avenue des Pros, 75001 Paris</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <Phone size={16} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
                <span>+33 1 23 45 67 89</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <Mail size={16} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
                <span>contact@intervpro.fr</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem' }}>{t('footer.quickLinks')}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {footerLinks.map(link => (
                <Link key={link.path} to={link.path} style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--orange-500)'}
                  onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--text-secondary)'}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem' }}>{t('footer.services')}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {serviceLinks.map(link => (
                <Link key={link.path} to={link.path} style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.target as HTMLElement).style.color = 'var(--orange-500)'}
                  onMouseLeave={e => (e.target as HTMLElement).style.color = 'var(--text-secondary)'}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem' }}>{t('footer.contact')}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <Link to="/contact" style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                {t('nav.contact')}
              </Link>
              <Link to="/contact" style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                {t('nav.quote')}
              </Link>
              <Link to="/customer/booking" style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>
                {t('nav.customerArea')}
              </Link>
            </div>
            <h4 style={{ fontWeight: 700, fontSize: '1rem', margin: '1.25rem 0 0.75rem' }}>Mentions</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <Link to="#" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{t('footer.legal')}</Link>
              <Link to="#" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{t('footer.privacy')}</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid var(--border-color)', padding: '1.25rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <p style={{ color: 'var(--text-tertiary)', fontSize: '0.8125rem' }}>
            © {new Date().getFullYear()} IntervPro. {t('footer.copyright')}
          </p>
          <p style={{ color: 'var(--text-tertiary)', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {t('footer.madeWith')} <Heart size={12} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
          </p>
        </div>
      </div>
    </footer>
  );
}
