import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FileText, Download, CheckCircle, Clock, AlertTriangle, Plus, Filter, Search, PieChart } from 'lucide-react';
import AnimatedPage from '../../components/dashboard/AnimatedPage';
import { StaggerContainer, StaggerItem } from '../../components/dashboard/StaggerContainer';
import InvoiceStatusChart from '../../components/dashboard/InvoiceStatusChart';
import PeriodSelector from '../../components/dashboard/PeriodSelector';
import { invoices } from '../../data/mockData';
import type { Period } from '../../data/mockData';

const statusConfig: Record<string, { label: string; bg: string; color: string }> = {
  paid: { label: 'Payée', bg: 'var(--success-bg)', color: 'var(--success-text)' },
  pending: { label: 'En attente', bg: 'var(--warning-bg)', color: 'var(--warning-text)' },
  overdue: { label: 'En retard', bg: 'var(--error-bg)', color: 'var(--error-text)' },
  cancelled: { label: 'Annulée', bg: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' },
};

export default function BillingManagement() {
  const { t } = useTranslation();
  const [period, setPeriod] = useState<Period>('12mois');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const totalPending = invoices.filter(i => i.status === 'pending' || i.status === 'overdue').reduce((sum, i) => sum + i.total, 0);
  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.total, 0);

  return (
    <AnimatedPage>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}
      >
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{t('dashboard.billing')}</h1>
        <motion.button
          className="btn btn-primary btn-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Plus size={16}  aria-hidden={true} />
          Nouvelle facture
        </motion.button>
      </motion.div>

      {/* Summary */}
      <StaggerContainer staggerDelay={0.07} delay={0.1}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Total facturé</div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ fontSize: '1.75rem', fontWeight: 800 }}
              >
                {invoices.reduce((sum, i) => sum + i.total, 0).toLocaleString()} €
              </motion.div>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Payé</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--success-text)' }}>
                {totalPaid.toLocaleString()} €
              </div>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>En attente</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--warning-text)' }}>
                {totalPending.toLocaleString()} €
              </div>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>Factures</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800 }}>{invoices.length}</div>
            </motion.div>
          </StaggerItem>
        </div>
      </StaggerContainer>

      {/* Invoice Status Chart */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4 }}
        style={{ marginBottom: '1.5rem' }}
      >
        <div className="card" style={{ padding: '1.25rem', maxWidth: 400 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--badge-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <PieChart size={16} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
              </div>
              <h3 style={{ fontWeight: 700, fontSize: '0.9375rem' }}>Statut des factures</h3>
            </div>
            <PeriodSelector value={period} onChange={setPeriod} />
          </div>
          <InvoiceStatusChart period={period} />
        </div>
      </motion.div>

      {/* Search/Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}
      >
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }}  aria-hidden={true} />
          <input id="search-invoice" name="searchInvoice" className="input-field" style={{ paddingLeft: '2.5rem' }} placeholder="Rechercher une facture..." aria-label="Rechercher une facture" />
        </div>
        <motion.button className="btn btn-ghost btn-sm" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Filter size={16}  aria-hidden={true} />
          Filtrer
        </motion.button>
      </motion.div>

      {/* Invoice Table */}
      <motion.div
        className="card"
        style={{ padding: 0, overflow: 'hidden' }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.4 }}
      >
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
                <th style={{ padding: '0.875rem 1.25rem', textAlign: 'left', fontWeight: 600 }}>Facture</th>
                <th style={{ padding: '0.875rem 1.25rem', textAlign: 'left', fontWeight: 600 }}>Client</th>
                <th style={{ padding: '0.875rem 1.25rem', textAlign: 'left', fontWeight: 600 }}>Date</th>
                <th style={{ padding: '0.875rem 1.25rem', textAlign: 'left', fontWeight: 600 }}>Échéance</th>
                <th style={{ padding: '0.875rem 1.25rem', textAlign: 'right', fontWeight: 600 }}>Montant</th>
                <th style={{ padding: '0.875rem 1.25rem', textAlign: 'center', fontWeight: 600 }}>Statut</th>
                <th style={{ padding: '0.875rem 1.25rem', textAlign: 'right', fontWeight: 600 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, idx) => {
                const config = statusConfig[inv.status];
                return (
                  <motion.tr
                    key={inv.id}
                    style={{
                      borderBottom: '1px solid var(--border-color)',
                    }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.05, duration: 0.3 }}
                    whileHover={{ background: 'var(--bg-secondary)' }}
                  >
                    <td style={{ padding: '0.875rem 1.25rem', fontWeight: 600 }}>{inv.id}</td>
                    <td style={{ padding: '0.875rem 1.25rem', color: 'var(--text-secondary)' }}>{inv.clientName}</td>
                    <td style={{ padding: '0.875rem 1.25rem', color: 'var(--text-secondary)' }}>{inv.issuedDate}</td>
                    <td style={{ padding: '0.875rem 1.25rem', color: 'var(--text-secondary)' }}>{inv.dueDate}</td>
                    <td style={{ padding: '0.875rem 1.25rem', textAlign: 'right', fontWeight: 600 }}>{inv.total.toLocaleString()} €</td>
                    <td style={{ padding: '0.875rem 1.25rem', textAlign: 'center' }}>
                      <motion.span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.125rem 0.625rem',
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          background: config.bg,
                          color: config.color,
                        }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 12, delay: 0.4 + idx * 0.05 }}
                      >
                        {inv.status === 'paid' && <CheckCircle size={12}  aria-hidden={true} />}
                        {inv.status === 'pending' && <Clock size={12}  aria-hidden={true} />}
                        {inv.status === 'overdue' && <AlertTriangle size={12}  aria-hidden={true} />}
                        {config.label}
                      </motion.span>
                    </td>
                    <td style={{ padding: '0.875rem 1.25rem', textAlign: 'right' }}>
                      <motion.button className="btn btn-ghost btn-sm" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} aria-label="Télécharger la facture">
                        <Download size={14}  aria-hidden={true} />
                      </motion.button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Auto-generation simulation */}
      <motion.div
        className="card"
        style={{ marginTop: '2rem', padding: '1.5rem', background: 'var(--badge-bg)', border: '1px solid var(--orange-200)' }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        whileHover={{ y: -2, boxShadow: '0 8px 25px rgba(249,115,22,0.15)' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          >
            <FileText size={24} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
          </motion.div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9375rem' }}>Génération automatique de factures</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
              Les factures sont automatiquement générées à la fin de chaque mission. Simulation active.
            </div>
          </div>
          <motion.button
            className="btn btn-primary btn-sm"
            style={{ marginLeft: 'auto' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Générer maintenant
          </motion.button>
        </div>
      </motion.div>
    </AnimatedPage>
  );
}
