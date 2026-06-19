import { AnimatePresence, motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { invoices, filterInvoicesByPeriod } from '../../data/mockData';
import type { Period } from '../../data/mockData';

const statusColors: Record<string, string> = {
  paid: '#22c55e',
  pending: '#eab308',
  overdue: '#ef4444',
  cancelled: '#6b7280',
};

const statusLabels: Record<string, string> = {
  paid: 'Payées',
  pending: 'En attente',
  overdue: 'En retard',
  cancelled: 'Annulées',
};

interface Props {
  period: Period;
}

export default function InvoiceStatusChart({ period }: Props) {
  const filteredInvoices = period === '12mois' ? invoices : filterInvoicesByPeriod(period);

  const data = ['paid', 'pending', 'overdue', 'cancelled'].map(status => ({
    name: statusLabels[status],
    value: filteredInvoices.filter(i => i.status === status).length,
    color: statusColors[status],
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
        style={{ width: '100%', height: 260 }}
      >
        <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data.filter(d => d.value > 0)}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
            stroke="none"
          >
            {data.filter(d => d.value > 0).map((entry, index) => (
              <Cell key={index} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '0.75rem',
              fontSize: '0.8125rem',
            }}
            formatter={(value, name) => [`${Number(value) || 0}`, name || '']}
          />
          <Legend
            verticalAlign="bottom"
            height={30}
            formatter={(value: string) => (
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ textAlign: 'center', marginTop: '-2rem', position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>{total}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Factures</div>
      </div>
      </motion.div>
    </AnimatePresence>
  );
}
