import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FileText, FileCheck, Calendar, Users, HeartHandshake } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../dashboard/StaggerContainer';
import { processSteps } from '../../data/mockData';

const iconMap: Record<string, React.ComponentType<any>> = {
  FileText, FileCheck, Calendar, Users, HeartHandshake,
};

export default function InterventionProcess() {
  const { t } = useTranslation();

  return (
    <section className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h2 className="section-title">{t('process.title')}</h2>
          <p className="section-subtitle">{t('process.subtitle')}</p>
        </motion.div>

        <StaggerContainer staggerDelay={0.1}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '1.5rem',
            position: 'relative',
          }}>
            {/* Connecting line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: '3rem',
                left: '10%',
                right: '10%',
                height: 2,
                background: 'var(--border-color)',
                zIndex: 0,
                transformOrigin: 'left center',
              }}
              className="connector-line"
             aria-hidden={true} />

            {processSteps.map((step) => {
              const Icon = iconMap[step.icon];
              return (
                <StaggerItem key={step.step}>
                  <div style={{
                    textAlign: 'center',
                    position: 'relative',
                    zIndex: 1,
                  }}>
                    {/* Step number */}
                    <motion.div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        background: 'var(--gradient-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1.5rem',
                        position: 'relative',
                        boxShadow: '0 4px 14px rgba(249,115,22,0.35)',
                      }}
                      whileHover={{ scale: 1.1, boxShadow: '0 8px 25px rgba(249,115,22,0.5)' }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    >
                      {Icon && <Icon size={28} color="white"  aria-hidden={true} />}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 10, delay: 0.5 }}
                        style={{
                          position: 'absolute',
                          top: -4,
                          right: -4,
                          width: 24,
                          height: 24,
                          borderRadius: '50%',
                          background: 'var(--bg-primary)',
                          border: '2px solid var(--orange-500)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'var(--orange-text)',
                        }}
                      >
                        {step.step}
                      </motion.div>
                    </motion.div>

                    <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                      {step.title}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .connector-line { display: none; }
        }
      `}</style>
    </section>
  );
}
