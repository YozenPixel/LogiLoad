import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Download, Eye } from 'lucide-react';
import { quotes, invoices } from '../../data/mockData';

type Tab = 'quotes' | 'invoices' | 'history';

const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
  paid: { bg: 'var(--success-bg)', color: 'var(--success-text)', label: 'Payée' },
  pending: { bg: 'var(--warning-bg)', color: 'var(--warning-text)', label: 'En attente' },
  overdue: { bg: 'var(--error-bg)', color: 'var(--error-text)', label: 'En retard' },
  cancelled: { bg: 'var(--bg-tertiary)', color: 'var(--text-tertiary)', label: 'Annulée' },
  draft: { bg: 'var(--bg-tertiary)', color: 'var(--text-tertiary)', label: 'Brouillon' },
  sent: { bg: 'var(--info-bg)', color: 'var(--info-text)', label: 'Envoyé' },
  accepted: { bg: 'var(--success-bg)', color: 'var(--success-text)', label: 'Accepté' },
  rejected: { bg: 'var(--error-bg)', color: 'var(--error-text)', label: 'Rejeté' },
};

export default function BillingHistory() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<Tab>('quotes');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'quotes', label: t('billing.quotes') },
    { id: 'invoices', label: t('billing.invoices') },
    { id: 'history', label: t('billing.history') },
  ];

  return (
    <div className="page-transition" style={{ paddingTop: '5rem' }}>
      <section className="section">
        <div className="container" style={{ maxWidth: 1000 }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <h1 className="section-title">{t('billing.title')}</h1>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="btn btn-sm"
                style={{
                  background: activeTab === tab.id ? 'var(--badge-bg)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--orange-text)' : 'var(--text-secondary)',
                  fontWeight: activeTab === tab.id ? 600 : 500,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quotes */}
          {activeTab === 'quotes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {quotes.length === 0 ? (
                <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '3rem' }}>{t('billing.noQuotes')}</p>
              ) : (
                quotes.map(quote => {
                  const status = statusStyles[quote.status];
                  return (
                    <div key={quote.id} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--badge-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <FileText size={20} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700 }}>{quote.id}</div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{quote.clientName}</div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Émis le {quote.issuedDate}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 700, fontSize: '1.125rem', color: 'var(--orange-text)' }}>{quote.amount.toLocaleString()} €</div>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, background: status.bg, color: status.color }}>
                          {status.label}
                        </span>
                      </div>
                      <button className="btn btn-ghost btn-sm">
                        <Download size={16}  aria-hidden={true} />
                        {t('billing.download')}
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* Invoices */}
          {activeTab === 'invoices' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {invoices.length === 0 ? (
                <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '3rem' }}>{t('billing.noInvoices')}</p>
              ) : (
                invoices.map(inv => {
                  const status = statusStyles[inv.status];
                  return (
                    <div key={inv.id} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--badge-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <FileText size={20} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700 }}>{inv.id}</div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{inv.clientName}</div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Échéance: {inv.dueDate}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 700, fontSize: '1.125rem' }}>{inv.total.toLocaleString()} €</div>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.125rem 0.5rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, background: status.bg, color: status.color }}>
                          {status.label}
                        </span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-ghost btn-sm">
                          <Eye size={16}  aria-hidden={true} />
                        </button>
                        <button className="btn btn-ghost btn-sm">
                          <Download size={16}  aria-hidden={true} />
                          {t('billing.download')}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* History */}
          {activeTab === 'history' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '3rem' }}>
                Historique complet des services et interventions disponible ici.
              </p>
              {/* Service reports */}
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '1rem', marginBottom: '0.5rem' }}>
                {t('billing.serviceReports')}
              </h3>
              {invoices.slice(0, 2).map(inv => (
                <div key={inv.id} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 600 }}>{inv.clientName}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>{inv.items[0].description}</div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{inv.issuedDate}</div>
                  </div>
                  <button className="btn btn-ghost btn-sm">
                    <Download size={16}  aria-hidden={true} />
                    {t('billing.download')}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
