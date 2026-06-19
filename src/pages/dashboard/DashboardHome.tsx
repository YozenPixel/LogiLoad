import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ClipboardList, PlayCircle, CheckCircle, FileText, TrendingUp,
  ArrowUp, ArrowDown, Bell, ArrowRight, Clock, MapPin, BarChart3, PieChart
} from 'lucide-react';
import AnimatedPage from '../../components/dashboard/AnimatedPage';
import { StaggerContainer, StaggerItem } from '../../components/dashboard/StaggerContainer';
import MissionStatusChart from '../../components/dashboard/MissionStatusChart';
import RevenueBarChart from '../../components/dashboard/RevenueBarChart';
import ServiceDistributionChart from '../../components/dashboard/ServiceDistributionChart';
import PeriodSelector from '../../components/dashboard/PeriodSelector';
import { kpis, missions, notifications } from '../../data/mockData';
import type { Period } from '../../data/mockData';

const iconMap: Record<string, React.ComponentType<any>> = {
  ClipboardList, PlayCircle, CheckCircle, FileText, TrendingUp,
};

const statusColors: Record<string, string> = {
  pending: 'var(--warning-bg)',
  en_route: 'var(--info-bg)',
  in_progress: 'var(--info-bg)',
  completed: 'var(--success-bg)',
  cancelled: 'var(--error-bg)',
};

const statusTextColors: Record<string, string> = {
  pending: 'var(--warning-text)',
  en_route: 'var(--info-text)',
  in_progress: 'var(--info-text)',
  completed: 'var(--success-text)',
  cancelled: 'var(--error-text)',
};

export default function DashboardHome() {
  const { t } = useTranslation();
  const [period, setPeriod] = useState<Period>('12mois');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <AnimatedPage>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{ marginBottom: '2rem' }}
      >
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{t('dashboard.title')}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', marginTop: '0.25rem' }}>
          {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </motion.div>

      {/* KPIs */}
      <div style={{ marginBottom: '2.5rem' }}>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-secondary)' }}
        >
          {t('dashboard.kpis')}
        </motion.h2>
        <StaggerContainer staggerDelay={0.06} delay={0.15}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
          }}>
            {kpis.map((kpi) => {
              const Icon = iconMap[kpi.icon];
              return (
                <StaggerItem key={kpi.label}>
                  <motion.div
                    className="card"
                    whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.12)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <motion.div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          background: `${kpi.color}15`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        {Icon && <Icon size={20} style={{ color: kpi.color }}  aria-hidden={true} />}
                      </motion.div>
                      <motion.div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: kpi.change >= 0 ? 'var(--success-text)' : 'var(--error-text)',
                          background: kpi.change >= 0 ? 'var(--success-bg)' : 'var(--error-bg)',
                          padding: '0.125rem 0.5rem',
                          borderRadius: '9999px',
                        }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.3 }}
                      >
                        {kpi.change >= 0 ? <ArrowUp size={12}  aria-hidden={true} /> : <ArrowDown size={12} />}
                        {Math.abs(kpi.change)}%
                      </motion.div>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2, duration: 0.3 }}
                      style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '0.25rem' }}
                    >
                      {kpi.value}
                    </motion.div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{kpi.label}</div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerContainer>
      </div>

      {/* Charts Row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.3 }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2rem', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}
      >
        <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
          Analyses & Statistiques
        </h2>
        <PeriodSelector value={period} onChange={setPeriod}  aria-hidden={true} />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }} className="charts-grid">
        {/* Revenue Bar Chart */}
        <motion.div
          className="card"
          style={{ padding: '1.25rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.55 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--badge-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BarChart3 size={16} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '0.9375rem' }}>Revenus mensuels</h3>
          </div>
          <RevenueBarChart period={period}  aria-hidden={true} />
        </motion.div>

        {/* Mission Status Donut */}
        <motion.div
          className="card"
          style={{ padding: '1.25rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--badge-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PieChart size={16} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '0.9375rem' }}>Statut des missions</h3>
          </div>
          <MissionStatusChart period={period}  aria-hidden={true} />
        </motion.div>

        {/* Service Distribution */}
        <motion.div
          className="card"
          style={{ padding: '1.25rem' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.65 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--badge-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <PieChart size={16} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
            </div>
            <h3 style={{ fontWeight: 700, fontSize: '0.9375rem' }}>Répartition des services</h3>
          </div>
          <ServiceDistributionChart period={period}  aria-hidden={true} />
        </motion.div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }} className="dash-grid">
        {/* Recent Missions */}
        <motion.div
          className="card"
          style={{ padding: '1.5rem' }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.7 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.0625rem' }}>Missions récentes</h3>
            <Link to="/dashboard/tracking" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--orange-text)', fontSize: '0.8125rem', fontWeight: 600 }}>
              <motion.span whileHover={{ x: 3 }} transition={{ type: 'spring', stiffness: 300 }}>
                {t('dashboard.viewAll')}
              </motion.span>
              <ArrowRight size={14}  aria-hidden={true} />
            </Link>
          </div>
          <StaggerContainer staggerDelay={0.08} delay={0.75}>
            {missions.slice(0, 3).map(m => (
              <StaggerItem key={m.id}>
                <motion.div
                  className="card"
                  style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', cursor: 'pointer' }}
                  whileHover={{ borderColor: 'var(--orange-300)', x: 3 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <motion.div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: statusColors[m.status],
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      whileHover={{ scale: 1.15, rotate: 10 }}
                    >
                      {m.status === 'in_progress' && <PlayCircle size={18} style={{ color: statusTextColors[m.status] }}  aria-hidden={true} />}
                      {m.status === 'completed' && <CheckCircle size={18} style={{ color: statusTextColors[m.status] }}  aria-hidden={true} />}
                      {m.status === 'pending' && <Clock size={18} style={{ color: statusTextColors[m.status] }}  aria-hidden={true} />}
                      {m.status === 'en_route' && <MapPin size={18} style={{ color: statusTextColors[m.status] }}  aria-hidden={true} />}
                    </motion.div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{m.description.slice(0, 40)}...</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                        {m.clientName} • {m.date} à {m.time}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <span className={`badge ${m.status === 'completed' ? 'badge-green' : m.status === 'in_progress' ? 'badge-blue' : m.status === 'pending' ? 'badge-yellow' : 'badge-red'}`}
                      style={{ fontSize: '0.6875rem' }}>
                      {t(`dashboard.${m.status}`)}
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </motion.div>

        {/* Notifications */}
        <motion.div
          className="card"
          style={{ padding: '1.5rem' }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.75 }}
          role="region"
          aria-live="polite"
          aria-label="Notifications"
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bell size={18}  aria-hidden={true} />
              <h3 style={{ fontWeight: 700, fontSize: '1.0625rem' }}>{t('dashboard.notifications')}</h3>
            </div>
            <motion.span
              className="badge"
              style={{ background: 'var(--orange-500)', color: 'white', fontSize: '0.6875rem' }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 10, delay: 0.9 }}
            >
              {notifications.filter(n => !n.read).length}
            </motion.span>
          </div>
          <StaggerContainer staggerDelay={0.07} delay={0.8}>
            {notifications.slice(0, 4).map(n => (
              <StaggerItem key={n.id}>
                <motion.div
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    padding: '0.625rem 0',
                    borderBottom: '1px solid var(--border-color)',
                    opacity: n.read ? 0.6 : 1,
                  }}
                  whileHover={{ x: 4, opacity: n.read ? 0.8 : 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <motion.div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: n.type === 'success' ? 'var(--success-text)' : n.type === 'warning' ? 'var(--warning-text)' : n.type === 'error' ? 'var(--error-text)' : 'var(--orange-500)',
                      marginTop: '0.375rem',
                      flexShrink: 0,
                    }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                   aria-hidden={true} />
                  <div>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{n.message}</p>
                    <span style={{ fontSize: '0.6875rem', color: 'var(--text-tertiary)' }}>{n.time}</span>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .dash-grid { grid-template-columns: 1fr !important; }
          .charts-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </AnimatedPage>
  );
}
