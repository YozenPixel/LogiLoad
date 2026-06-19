import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Phone, Mail, Star, CheckCircle } from 'lucide-react';
import AnimatedPage from '../../components/dashboard/AnimatedPage';
import { StaggerContainer, StaggerItem } from '../../components/dashboard/StaggerContainer';
import { agents, missions } from '../../data/mockData';

const statusLabels: Record<string, string> = {
  available: 'Disponible',
  en_route: 'En route',
  on_mission: 'En mission',
  off_duty: 'Hors service',
};

export default function TeamDispatching() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <AnimatedPage>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '2rem' }}
      >
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{t('dashboard.teamDispatching')}</h1>
      </motion.div>

      {/* Stats bar */}
      <StaggerContainer staggerDelay={0.08} delay={0.1}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}>
          {['available', 'en_route', 'on_mission', 'off_duty'].map(status => (
            <StaggerItem key={status}>
              <motion.div
                className="card"
                style={{ textAlign: 'center', padding: '1rem' }}
                whileHover={{ y: -3, boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}
              >
                <motion.div
                  className={`status-dot ${status}`}
                  style={{ margin: '0 auto 0.5rem' }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                 aria-hidden={true} />
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{agents.filter(a => a.status === status).length}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{statusLabels[status]}</div>
              </motion.div>
            </StaggerItem>
          ))}
        </div>
      </StaggerContainer>

      {/* Agent List */}
      <StaggerContainer staggerDelay={0.06} delay={0.2}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {agents.map((agent) => (
            <StaggerItem key={agent.id}>
              <motion.div
                className="card"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1rem',
                }}
                whileHover={{ y: -2, boxShadow: '0 8px 25px rgba(0,0,0,0.1)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <motion.img
                    src={agent.avatar}
                    alt={agent.name}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid var(--border-color)',
                    }}
                    whileHover={{ scale: 1.1, borderColor: 'var(--orange-300)' }}
                   aria-hidden={true} />
                  <div>
                    <div style={{ fontWeight: 700 }}>{agent.name}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>{agent.role}</div>
                    <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Star size={12} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />{agent.rating}</span>
                      <span>{agent.missionsCompleted} missions</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.375rem', marginTop: '0.375rem', flexWrap: 'wrap' }}>
                      {agent.specialties.map(s => (
                        <span key={s} className="badge" style={{ fontSize: '0.6875rem' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  <motion.div
                    className={`status-dot ${agent.status}`}
                    style={{ margin: '0 auto' }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: agent.status === 'available' ? 1.5 : 3 }}
                   aria-hidden={true} />
                  <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {statusLabels[agent.status]}
                  </div>
                  <div style={{ display: 'flex', gap: '0.375rem' }}>
                    <motion.button className="btn btn-ghost btn-sm" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}><Phone size={14}  aria-hidden={true} /></motion.button>
                    <motion.button className="btn btn-ghost btn-sm" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}><Mail size={14}  aria-hidden={true} /></motion.button>
                  </div>
                  {agent.status === 'available' && (
                    <motion.button
                      className="btn btn-primary btn-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <CheckCircle size={14}  aria-hidden={true} />
                      {t('dashboard.assign')}
                    </motion.button>
                  )}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </div>
      </StaggerContainer>

      {/* Schedule */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '2.5rem', marginBottom: '1rem' }}
      >
        Intervention Schedule
      </motion.h2>
      <motion.div
        className="card"
        style={{ padding: '1.5rem' }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55, duration: 0.4 }}
      >
        <StaggerContainer staggerDelay={0.07} delay={0.6}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {missions.filter(m => m.status !== 'completed' && m.status !== 'cancelled').slice(0, 4).map(m => (
              <StaggerItem key={m.id}>
                <motion.div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem',
                    borderRadius: '0.75rem',
                    background: 'var(--bg-secondary)',
                    gap: '0.75rem',
                    flexWrap: 'wrap',
                  }}
                  whileHover={{ x: 4, background: 'var(--bg-tertiary)' }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{m.clientName}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{m.serviceType} • {m.date} à {m.time}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{m.address}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {m.agents.map(a => {
                      const agent = agents.find(ag => ag.id === a);
                      return agent ? (
                        <motion.div key={a} style={{ position: 'relative' }} whileHover={{ scale: 1.15 }}>
                          <img src={agent.avatar} alt={agent.name} style={{ width: 28, height: 28, borderRadius: '50%', objectFit: 'cover' }}  aria-hidden={true} />
                        </motion.div>
                      ) : null;
                    })}
                    <span className={`badge ${m.status === 'in_progress' ? 'badge-blue' : m.status === 'en_route' ? 'badge-yellow' : 'badge'}`}
                      style={{ fontSize: '0.6875rem' }}>
                      {t(`dashboard.${m.status}`)}
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </motion.div>
    </AnimatedPage>
  );
}
