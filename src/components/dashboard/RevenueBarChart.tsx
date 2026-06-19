import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { filterRevenueByPeriod } from '../../data/mockData';
import type { Period } from '../../data/mockData';

const formatEuro = (value: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(value);

interface Props {
  period: Period;
}

export default function RevenueBarChart({ period }: Props) {
  const data = filterRevenueByPeriod(period) as { month?: string; label?: string; revenu: number; missions: number }[];
  const dataKey = period === '12mois' ? 'month' : 'label';
  const label = period === '12mois' ? 'Revenu' : 'Revenu (hebdo)';

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={period}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: 'easeInOut' }}
        style={{ width: '100%', height: 280 }}
      >
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
          <XAxis
            dataKey={dataKey}
            tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }}
            axisLine={{ stroke: 'var(--border-color)' }}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatEuro}
            tick={{ fill: 'var(--text-tertiary)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '0.75rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
              fontSize: '0.8125rem',
            }}
            formatter={(value: unknown) => [formatEuro(Number(value) || 0), label]}
            cursor={{ fill: 'var(--bg-tertiary)' }}
          />
          <Bar
            dataKey="revenu"
            fill="url(#barGradient)"
            radius={[6, 6, 0, 0]}
            maxBarSize={40}
          />
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
      </motion.div>
    </AnimatePresence>
  );
}
