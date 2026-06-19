import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Award, Users, ClipboardCheck, Smile } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../dashboard/StaggerContainer';

const statsData = [
  { value: '15+', icon: Award, key: 'years' },
  { value: '500+', icon: Users, key: 'clients' },
  { value: '5000+', icon: ClipboardCheck, key: 'missions' },
  { value: '99%', icon: Smile, key: 'satisfaction' },
];

export default function StatsSection() {
  const { t } = useTranslation();

  return (
    <section className="section" style={{
      background: 'var(--gradient-hero)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 30% 50%, rgba(249,115,22,0.1) 0%, transparent 50%)',
        }}
       aria-hidden={true} />
      
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h2 className="section-title" style={{ color: 'white' }}>{t('stats.title')}</h2>
        </motion.div>

        <StaggerContainer staggerDelay={0.12}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
          }}>
            {statsData.map((stat) => {
              const Icon = stat.icon;
              return (
                <StaggerItem key={stat.key}>
                  <motion.div
                    style={{
                      textAlign: 'center',
                      padding: '2rem 1.5rem',
                      background: 'rgba(255,255,255,0.05)',
                      borderRadius: '1rem',
                      border: '1px solid rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(4px)',
                    }}
                    whileHover={{ y: -6, background: 'rgba(255,255,255,0.12)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <motion.div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: '50%',
                        background: 'rgba(249,115,22,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 1rem',
                      }}
                      whileHover={{ scale: 1.1, rotate: 10 }}
                    >
                      {Icon && <Icon size={28} color="#f97316"  aria-hidden={true} />}
                    </motion.div>
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.3 }}
                      style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--orange-400)', lineHeight: 1 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div style={{ color: 'var(--gray-300)', fontSize: '0.9375rem', marginTop: '0.5rem' }}>
                      {t('stats.' + stat.key)}
                    </div>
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
