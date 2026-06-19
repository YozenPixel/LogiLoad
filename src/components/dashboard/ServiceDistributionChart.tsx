import { AnimatePresence, motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { missions, filterMissionsByPeriod } from '../../data/mockData';
import type { Period } from '../../data/mockData';

const serviceColors: Record<string, string> = {
  Manutention: '#f97316',
  Désinfection: '#22c55e',
  Nettoyage: '#3b82f6',
  Logistique: '#a855f7',
  Autre: '#6b7280',
};

interface Props {
  period: Period;
}

export default function ServiceDistributionChart({ period }: Props) {
  const filteredMissions = period === '12mois' ? missions : filterMissionsByPeriod(period);

  const serviceGroups = filteredMissions.reduce<Record<string, number>>((acc, m) => {
    const key = m.serviceType;
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(serviceGroups).map(([name, value]) => ({
    name,
    value,
    color: serviceColors[name] || '#6b7280',
  }));

  const total = data.reduce((sum, d) => sum + d.value, 0);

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
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={90}
            innerRadius={0}
            paddingAngle={2}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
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
            formatter={(value, name) => [`${Number(value) || 0} mission${Number(value) > 1 ? 's' : ''}`, name || '']}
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
      <div style={{ textAlign: 'center', marginTop: '-0.75rem', position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
          {total} mission{total > 1 ? 's' : ''} — {period === '12mois' ? 'cumul annuel' : `période de ${period}`}
        </div>
      </div>
      </motion.div>
    </AnimatePresence>
  );
}
