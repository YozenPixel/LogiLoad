import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Award, Shield, GraduationCap, Heart, Users, ArrowRight } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../components/dashboard/StaggerContainer';
import { expertiseData } from '../data/mockData';
import { Link } from 'react-router-dom';

const certIconMap: Record<string, React.ComponentType<any>> = {
  Award, Shield, GraduationCap, Heart,
};

export default function Expertise() {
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
            <h1 className="section-title">{t('expertise.title')}</h1>
            <p className="section-subtitle">{t('expertise.subtitle')}</p>
          </div>
        </div>
      </motion.div>

      {/* Stats bar */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ background: 'var(--bg-secondary)', padding: '2.5rem 0' }}
      >
        <div className="container">
          <StaggerContainer staggerDelay={0.08}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '2rem',
            }}>
              {expertiseData.stats.map((stat, i) => (
                <StaggerItem key={i}>
                  <motion.div style={{ textAlign: 'center' }} whileHover={{ y: -3 }}>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.3 + i * 0.1 }}
                      style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--orange-text)' }}
                    >
                      {stat.value}
                    </motion.div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>{stat.label}</div>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </motion.section>

      {/* Certifications */}
      <section className="section">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '2rem' }}
          >
            {t('expertise.certifications')}
          </motion.h2>
          <StaggerContainer staggerDelay={0.08}>
            <div className="grid grid-2">
              {expertiseData.certifications.map((cert, i) => {
                const Icon = certIconMap[cert.icon];
                return (
                  <StaggerItem key={i}>
                    <motion.div
                      className="card"
                      style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
                      whileHover={{ y: -3, boxShadow: '0 12px 30px rgba(0,0,0,0.1)' }}
                    >
                      <motion.div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          background: 'var(--badge-bg)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                        whileHover={{ scale: 1.1, rotate: 10 }}
                      >
                        {Icon && <Icon size={24} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />}
                      </motion.div>
                      <div>
                        <h3 style={{ fontWeight: 700, fontSize: '1.0625rem', marginBottom: '0.25rem' }}>{cert.title}</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>{cert.description}</p>
                      </div>
                    </motion.div>
                  </StaggerItem>
                );
              })}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Working Methods */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3 }}
            style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '2rem' }}
          >
            {t('expertise.methods')}
          </motion.h2>
          <StaggerContainer staggerDelay={0.08}>
            <div className="grid grid-2">
              {expertiseData.methods.map((method, i) => (
                <StaggerItem key={i}>
                  <motion.div
                    className="card"
                    style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
                    whileHover={{ y: -3 }}
                  >
                    <motion.div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        background: 'var(--gradient-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.875rem',
                        flexShrink: 0,
                      }}
                      whileHover={{ scale: 1.15 }}
                    >
                      {i + 1}
                    </motion.div>
                    <div>
                      <h3 style={{ fontWeight: 700, fontSize: '1.0625rem', marginBottom: '0.25rem' }}>{method.title}</h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem' }}>{method.description}</p>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Team & Guarantees */}
      <section className="section">
        <div className="container">
          <StaggerContainer staggerDelay={0.1}>
            <div className="grid grid-2">
              <StaggerItem>
                <motion.div
                  className="card"
                  style={{ padding: '2.5rem' }}
                  whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.1)' }}
                >
                  <motion.div whileHover={{ scale: 1.1, rotate: 5 }}>
                    <Users size={32} style={{ color: 'var(--orange-500)', marginBottom: '1rem' }}  aria-hidden={true} />
                  </motion.div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>{t('expertise.team')}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {t('expertise.teamDesc')}
                  </p>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <motion.span className="badge badge-green" whileHover={{ scale: 1.05 }}>Formation continue</motion.span>
                    <motion.span className="badge badge-blue" whileHover={{ scale: 1.05 }}>Habilitations</motion.span>
                    <motion.span className="badge" whileHover={{ scale: 1.05 }}>CACES</motion.span>
                  </div>
                </motion.div>
              </StaggerItem>
              <StaggerItem>
                <motion.div
                  className="card"
                  style={{ padding: '2.5rem' }}
                  whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.1)' }}
                >
                  <motion.div whileHover={{ scale: 1.1, rotate: 5 }}>
                    <Heart size={32} style={{ color: 'var(--orange-500)', marginBottom: '1rem' }}  aria-hidden={true} />
                  </motion.div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem' }}>{t('expertise.guarantees')}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {t('expertise.guaranteeDesc')}
                  </p>
                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <motion.span className="badge badge-green" whileHover={{ scale: 1.05 }}>Satisfaction garantie</motion.span>
                    <motion.span className="badge badge-blue" whileHover={{ scale: 1.05 }}>Assurance RC Pro</motion.span>
                    <motion.span className="badge badge-yellow" whileHover={{ scale: 1.05 }}>Garantie 5 ans</motion.span>
                  </div>
                </motion.div>
              </StaggerItem>
            </div>
          </StaggerContainer>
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
            {t('expertise.cta')}
          </h2>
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
