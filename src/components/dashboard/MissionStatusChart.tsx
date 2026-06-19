import { AnimatePresence, motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { missions, filterMissionsByPeriod } from '../../data/mockData';
import type { Period } from '../../data/mockData';

const statusColors: Record<string, string> = {
  pending: '#eab308',
  en_route: '#3b82f6',
  in_progress: '#f97316',
  completed: '#22c55e',
  cancelled: '#ef4444',
};

const statusLabels: Record<string, string> = {
  pending: 'En attente',
  en_route: 'En route',
  in_progress: 'En cours',
  completed: 'Terminées',
  cancelled: 'Annulées',
};

interface Props {
  period: Period;
}

export default function MissionStatusChart({ period }: Props) {
  const filteredMissions = period === '12mois' ? missions : filterMissionsByPeriod(period);

  const statusCounts = ['pending', 'en_route', 'in_progress', 'completed', 'cancelled'].map(status => ({
    name: statusLabels[status],
    value: filteredMissions.filter(m => m.status === status).length,
    color: statusColors[status],
  }));

  const total = statusCounts.reduce((sum, s) => sum + s.value, 0);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={period}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        style={{ width: '100%', height: 280 }}
      >
        <ResponsiveContainer>
        <PieChart>
          <Pie
            data={statusCounts.filter(s => s.value > 0)}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
          >
            {statusCounts.filter(s => s.value > 0).map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '0.75rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '0.8125rem',
            }}
            formatter={(value, name) => {
              const num = Number(value) || 0;
              return [`${num} mission${num > 1 ? 's' : ''}`, name || ''];
            }}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value: string) => (
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ textAlign: 'center', marginTop: '-2.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>{total}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Total missions</div>
      </div>
      </motion.div>
    </AnimatePresence>
  );
}
