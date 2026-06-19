import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Package, SprayCan, Sparkles, Truck, MoreHorizontal, CheckCircle, ArrowRight } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../components/dashboard/StaggerContainer';
import { services } from '../data/mockData';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ComponentType<any>> = {
  Package, SprayCan, Sparkles, Truck, MoreHorizontal,
};

export default function Services() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ paddingTop: '5rem' }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="section"
        style={{ paddingBottom: '2rem' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
            <h1 className="section-title">{t('services.title')}</h1>
            <p className="section-subtitle">{t('services.subtitle')}</p>
          </div>
        </div>
      </motion.div>

      {/* Services Detail */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            const isEven = index % 2 === 0;
            const slideX = isEven ? -40 : 40;
            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, x: slideX }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className="card"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '2.5rem',
                  alignItems: 'center',
                  padding: 0,
                  overflow: 'hidden',
                  direction: isEven ? 'ltr' : 'rtl',
                }}
              >
                {/* Image */}
                <motion.div
                  style={{
                    height: '100%',
                    minHeight: 350,
                    backgroundImage: `url(${service.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    direction: 'ltr',
                  }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                 aria-hidden={true} />

                {/* Content */}
                <motion.div
                  style={{ padding: '2.5rem', direction: 'ltr' }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <motion.div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: 'var(--gradient-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      marginBottom: '1rem',
                    }}
                    whileHover={{ rotate: 15, scale: 1.1 }}
                  >
                    {Icon && <Icon size={24}  aria-hidden={true} />}
                  </motion.div>
                  <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1rem' }}>
                    {service.title}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {service.description}
                  </p>
                  <StaggerContainer staggerDelay={0.05}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '1.5rem' }}>
                      {service.features.map(f => (
                        <StaggerItem key={f}>
                          <motion.div
                            style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontSize: '0.9375rem', color: 'var(--text-secondary)' }}
                            whileHover={{ x: 4 }}
                          >
                            <motion.div whileHover={{ scale: 1.2, rotate: 10 }}>
                              <CheckCircle size={18} style={{ color: 'var(--orange-500)', flexShrink: 0 }}  aria-hidden={true} />
                            </motion.div>
                            <span>{f}</span>
                          </motion.div>
                        </StaggerItem>
                      ))}
                    </div>
                  </StaggerContainer>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/contact" className="btn btn-primary">
                      {t('nav.quote')}
                      <ArrowRight size={16}  aria-hidden={true} />
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="section"
        style={{ background: 'var(--bg-secondary)' }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>
            Vous ne trouvez pas ce que vous cherchez ?
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '2rem', maxWidth: 500, margin: '0 auto 2rem' }}>
            Contactez-nous pour un service sur mesure adapté à vos besoins spécifiques.
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link to="/contact" className="btn btn-primary btn-lg">
              {t('nav.contact')}
              <ArrowRight size={18}  aria-hidden={true} />
            </Link>
          </motion.div>
        </div>
      </motion.section>
    </motion.div>
  );
}
