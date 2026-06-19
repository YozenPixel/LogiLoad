import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Mail, Phone, ChevronRight, Users, TrendingUp, Euro } from 'lucide-react';
import AnimatedPage from '../../components/dashboard/AnimatedPage';
import { StaggerContainer, StaggerItem } from '../../components/dashboard/StaggerContainer';
import { clients } from '../../data/mockData';

export default function ClientManagement() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const totalRevenue = clients.reduce((sum, c) => sum + c.totalRevenue, 0);
  const totalMissions = clients.reduce((sum, c) => sum + c.totalMissions, 0);

  return (
    <AnimatedPage>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        style={{ marginBottom: '2rem' }}
      >
        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{t('dashboard.clients')}</h1>
      </motion.div>

      {/* Stats */}
      <StaggerContainer staggerDelay={0.08} delay={0.1}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }} whileHover={{ y: -2 }}>
              <motion.div
                style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--badge-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                whileHover={{ rotate: 10, scale: 1.1 }}
              >
                <Users size={22} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
              </motion.div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{clients.length}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Clients actifs</div>
              </div>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }} whileHover={{ y: -2 }}>
              <motion.div
                style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--info-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                whileHover={{ rotate: 10, scale: 1.1 }}
              >
                <TrendingUp size={22} style={{ color: 'var(--info-text)' }}  aria-hidden={true} />
              </motion.div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{totalMissions}</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Missions totales</div>
              </div>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }} whileHover={{ y: -2 }}>
              <motion.div
                style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                whileHover={{ rotate: 10, scale: 1.1 }}
              >
                <Euro size={22} style={{ color: 'var(--success-text)' }}  aria-hidden={true} />
              </motion.div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>{totalRevenue.toLocaleString()} €</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Revenu total</div>
              </div>
            </motion.div>
          </StaggerItem>
        </div>
      </StaggerContainer>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}
      >
        <div style={{ flex: 1, minWidth: 200, position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }}  aria-hidden={true} />
          <input id="search-client" name="searchClient" className="input-field" style={{ paddingLeft: '2.5rem' }} placeholder="Rechercher un client..." aria-label="Rechercher un client" />
        </div>
        <motion.button className="btn btn-ghost btn-sm" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Filter size={16}  aria-hidden={true} />
          Filtrer
        </motion.button>
      </motion.div>

      {/* Client List */}
      <StaggerContainer staggerDelay={0.06} delay={0.25}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {clients.map((client) => (
            <StaggerItem key={client.id}>
              <motion.div
                whileHover={{ x: 4, borderColor: 'var(--orange-300)' }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Link
                  to={`/dashboard/clients/${client.id}`}
                  className="card card-hover"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '1.25rem',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <motion.img
                      src={client.avatar}
                      alt={client.name}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid var(--border-color)',
                      }}
                      whileHover={{ scale: 1.1, borderColor: 'var(--orange-300)' }}
                    />
                    <div>
                      <div style={{ fontWeight: 700 }}>{client.name}</div>
                      <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>{client.company}</div>
                      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Mail size={12}  aria-hidden={true} />
                          {client.email}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Phone size={12}  aria-hidden={true} />
                          {client.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.125rem', fontWeight: 700 }}>{client.totalMissions}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Missions</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--orange-text)' }}>{client.totalRevenue.toLocaleString()} €</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>Revenu</div>
                    </div>
                    <motion.div whileHover={{ x: 3 }}>
                      <ChevronRight size={20} style={{ color: 'var(--text-tertiary)' }}  aria-hidden={true} />
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </div>
      </StaggerContainer>
    </AnimatedPage>
  );
}
