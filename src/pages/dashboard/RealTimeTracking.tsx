import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { PlayCircle, CheckCircle, Clock, MapPin, AlertCircle, Users, ChevronRight } from 'lucide-react';
import AnimatedPage from '../../components/dashboard/AnimatedPage';
import { StaggerContainer, StaggerItem } from '../../components/dashboard/StaggerContainer';
import { missions, agents } from '../../data/mockData';

const statusConfig: Record<string, { icon: React.ComponentType<any>; label: string; color: string; bg: string }> = {
  pending: { icon: Clock, label: 'En attente', color: 'var(--warning-text)', bg: 'var(--warning-bg)' },
  en_route: { icon: MapPin, label: 'Équipe en route', color: 'var(--info-text)', bg: 'var(--info-bg)' },
  in_progress: { icon: PlayCircle, label: 'En cours', color: 'var(--info-text)', bg: 'var(--info-bg)' },
  completed: { icon: CheckCircle, label: 'Terminée', color: 'var(--success-text)', bg: 'var(--success-bg)' },
  cancelled: { icon: AlertCircle, label: 'Annulée', color: 'var(--error-text)', bg: 'var(--error-bg)' },
};

export default function RealTimeTracking() {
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
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{t('dashboard.realtime')}</h1>
      </motion.div>

      {/* Status filter chips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.3 }}
        style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}
      >
        {Object.entries(statusConfig).map(([key, config]) => {
          const Icon = config.icon;
          const count = missions.filter(m => m.status === key).length;
          return (
            <motion.div
              key={key}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
                padding: '0.375rem 0.75rem',
                borderRadius: '9999px',
                background: config.bg,
                color: config.color,
                fontSize: '0.8125rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <Icon size={14}  aria-hidden={true} />
              {config.label} ({count})
            </motion.div>
          );
        })}
      </motion.div>

      {/* Mission Grid */}
      <StaggerContainer staggerDelay={0.05} delay={0.15}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '1rem' }}>
          {missions.map((mission) => {
            const config = statusConfig[mission.status];
            const Icon = config.icon;
            const missionAgents = mission.agents.map(id => agents.find(a => a.id === id)).filter(Boolean);

            return (
              <StaggerItem key={mission.id}>
                <motion.div
                  className="card"
                  style={{
                    padding: '1.25rem',
                    borderLeft: `4px solid ${config.color}`,
                  }}
                  whileHover={{ y: -3, boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <motion.div
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 8,
                          background: config.bg,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        whileHover={{ rotate: 15 }}
                      >
                        <Icon size={16} style={{ color: config.color }}  aria-hidden={true} />
                      </motion.div>
                      <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>{mission.id}</span>
                    </div>
                    <motion.span
                      className={`badge ${mission.priority === 'urgent' ? 'badge-red' : mission.priority === 'high' ? 'badge-yellow' : 'badge'}`}
                      style={{ fontSize: '0.6875rem' }}
                      animate={mission.priority === 'urgent' ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      {mission.priority}
                    </motion.span>
                  </div>

                  {/* Content */}
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                    {mission.description}
                  </p>

                  {/* Details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', marginBottom: '0.75rem', fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                      <Users size={14}  aria-hidden={true} />
                      {mission.clientName} • {mission.agentCount} agent{mission.agentCount > 1 ? 's' : ''}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                      <MapPin size={14}  aria-hidden={true} />
                      {mission.address}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                      <Clock size={14}  aria-hidden={true} />
                      {mission.date} à {mission.time}
                    </div>
                  </div>

                  {/* Agents */}
                  {missionAgents.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                      {missionAgents.map(a => a && (
                        <motion.div
                          key={a.id}
                          style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', background: 'var(--bg-secondary)', padding: '0.25rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem' }}
                          whileHover={{ scale: 1.1, background: 'var(--badge-bg)' }}
                        >
                          <img src={a.avatar} alt={a.name} style={{ width: 20, height: 20, borderRadius: '50%', objectFit: 'cover' }}  aria-hidden={true} />
                          <span>{a.name.split(' ')[0]}</span>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {/* Status + CTA */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.8125rem', color: config.color }}>
                      {config.label}
                    </span>
                    <motion.button
                      className="btn btn-ghost btn-sm"
                      style={{ fontSize: '0.8125rem' }}
                      whileHover={{ x: 3 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Détails
                      <ChevronRight size={14}  aria-hidden={true} />
                    </motion.button>
                  </div>

                  {/* Progress bar for in progress */}
                  {mission.status === 'in_progress' && (
                    <motion.div
                      style={{ marginTop: '0.75rem' }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>
                        <span>Progression</span>
                        <span>65%</span>
                      </div>
                      <div style={{ height: 4, background: 'var(--bg-tertiary)', borderRadius: 4, overflow: 'hidden' }}>
                        <motion.div
                          style={{ height: '100%', background: 'var(--gradient-primary)', borderRadius: 4 }}
                          initial={{ width: 0 }}
                          animate={{ width: '65%' }}
                          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
                         aria-hidden={true} />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </StaggerItem>
            );
          })}
        </div>
      </StaggerContainer>
    </AnimatedPage>
  );
}
