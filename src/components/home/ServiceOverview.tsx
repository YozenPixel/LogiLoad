import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Package, SprayCan, Sparkles, Truck, MoreHorizontal, ArrowRight } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../dashboard/StaggerContainer';
import { services } from '../../data/mockData';

const iconMap: Record<string, React.ComponentType<any>> = {
  Package, SprayCan, Sparkles, Truck, MoreHorizontal,
};

export default function ServiceOverview() {
  const { t } = useTranslation();

  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h2 className="section-title">{t('services.title')}</h2>
          <p className="section-subtitle">{t('services.subtitle')}</p>
        </motion.div>

        <StaggerContainer staggerDelay={0.08}>
          <div className="grid grid-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <StaggerItem key={service.id}>
                  <motion.div
                    whileHover={{ y: -6, boxShadow: '0 16px 40px rgba(0,0,0,0.12)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <Link
                      to={`/services#${service.id}`}
                      className="card card-hover"
                      style={{
                        overflow: 'hidden',
                        padding: 0,
                        display: 'block',
                      }}
                    >
                      {/* Image */}
                      <div style={{
                        height: 200,
                        backgroundImage: `url(${service.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        position: 'relative',
                      }} aria-hidden={true}>
                        <div style={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(to top, var(--card-bg) 0%, transparent 50%)',
                        }}  aria-hidden={true} />
                        <motion.div
                          style={{
                            position: 'absolute',
                            top: '1rem',
                            left: '1rem',
                            width: 44,
                            height: 44,
                            borderRadius: 12,
                            background: 'var(--gradient-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                          }}
                          whileHover={{ rotate: 10, scale: 1.1 }}
                        >
                          {Icon && <Icon size={22}  aria-hidden={true} />}
                        </motion.div>
                      </div>

                      <div style={{ padding: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                          {service.title}
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.6, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {service.description}
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem' }}>
                          {service.features.slice(0, 3).map(f => (
                            <motion.span key={f} className="badge" whileHover={{ scale: 1.05 }}>{f}</motion.span>
                          ))}
                        </div>
                        <motion.div
                          style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', marginTop: '1.25rem', color: 'var(--orange-text)', fontWeight: 600, fontSize: '0.9375rem' }}
                          whileHover={{ x: 4 }}
                        >
                          {t('services.discover')}
                          <ArrowRight size={16}  aria-hidden={true} />
                        </motion.div>
                      </div>
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
