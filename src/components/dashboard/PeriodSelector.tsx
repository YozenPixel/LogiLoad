import { motion } from 'framer-motion';
import type { Period } from '../../data/mockData';

const periods: { value: Period; label: string }[] = [
  { value: '7j', label: '7 jours' },
  { value: '30j', label: '30 jours' },
  { value: '90j', label: '90 jours' },
  { value: '12mois', label: '12 mois' },
];

interface PeriodSelectorProps {
  value: Period;
  onChange: (period: Period) => void;
}

export default function PeriodSelector({ value, onChange }: PeriodSelectorProps) {
  return (
    <div
      style={{
        display: 'inline-flex',
        background: 'var(--bg-secondary)',
        borderRadius: '0.625rem',
        padding: '0.1875rem',
        gap: '0.125rem',
      }}
    >
      {periods.map(p => {
        const isActive = value === p.value;
        return (
          <motion.button
            key={p.value}
            onClick={() => onChange(p.value)}
            whileHover={!isActive ? { scale: 1.05 } : undefined}
            whileTap={{ scale: 0.95 }}
            style={{
              position: 'relative',
              padding: '0.375rem 0.75rem',
              borderRadius: '0.5rem',
              border: 'none',
              background: isActive ? 'var(--card-bg)' : 'transparent',
              color: isActive ? 'var(--orange-text)' : 'var(--text-tertiary)',
              fontWeight: isActive ? 700 : 500,
              fontSize: '0.8125rem',
              cursor: 'pointer',
              transition: 'color 0.2s, background 0.2s',
              outline: 'none',
            }}
          >
            {isActive && (
              <motion.div
                layoutId="periodIndicator"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '0.5rem',
                  background: 'var(--card-bg)',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                  zIndex: 0,
                }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>{p.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
