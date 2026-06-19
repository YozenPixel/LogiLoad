import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Phone, MapPin, Calendar, CheckCircle, Clock } from 'lucide-react';
import AnimatedPage from '../../components/dashboard/AnimatedPage';
import { StaggerContainer, StaggerItem } from '../../components/dashboard/StaggerContainer';
import { clients, missions, invoices } from '../../data/mockData';

export default function ClientDetails() {
  const { id } = useParams();
  const client = clients.find(c => c.id === id);
  const clientMissions = missions.filter(m => m.clientId === id);
  const clientInvoices = invoices.filter(i => i.clientId === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!client) {
    return (
      <AnimatedPage>
        <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Client non trouvé
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/dashboard/clients" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              <ArrowLeft size={16}  aria-hidden={true} />
              Retour à la liste
            </Link>
          </motion.div>
        </div>
      </AnimatedPage>
    );
  }

  return (
    <AnimatedPage>
      {/* Back */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Link to="/dashboard/clients" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}>
          <ArrowLeft size={16}  aria-hidden={true} />
          Retour aux clients
        </Link>
      </motion.div>

      {/* Client Header */}
      <motion.div
        className="card"
        style={{ padding: '2rem', marginBottom: '2rem' }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <motion.img
            src={client.avatar}
            alt={client.name}
            style={{ width: 72, height: 72, borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--orange-200)' }}
            whileHover={{ scale: 1.05, borderColor: 'var(--orange-500)' }}
           aria-hidden={true} />
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>{client.name}</h1>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{client.company}</p>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}><Mail size={14}  aria-hidden={true} />{client.email}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}><Phone size={14}  aria-hidden={true} />{client.phone}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}><MapPin size={14}  aria-hidden={true} />{client.address}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}><Calendar size={14}  aria-hidden={true} />Client depuis {client.joinedDate}</span>
            </div>
          </div>
          <motion.span
            className={`badge ${client.status === 'active' ? 'badge-green' : 'badge'}`}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10, delay: 0.3 }}
          >
            {client.status === 'active' ? 'Actif' : 'Inactif'}
          </motion.span>
        </div>
      </motion.div>

      {/* Stats */}
      <StaggerContainer staggerDelay={0.06} delay={0.2}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem', textAlign: 'center' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--orange-text)' }}>{client.totalMissions}</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Missions totales</div>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem', textAlign: 'center' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--success-text)' }}>{client.totalRevenue.toLocaleString()} €</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Revenu total</div>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem', textAlign: 'center' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--info-text)' }}>{clientInvoices.length}</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Factures</div>
            </motion.div>
          </StaggerItem>
          <StaggerItem>
            <motion.div className="card" style={{ padding: '1.25rem', textAlign: 'center' }} whileHover={{ y: -2 }}>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--warning-text)' }}>4.8</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>Note moyenne</div>
            </motion.div>
          </StaggerItem>
        </div>
      </StaggerContainer>

      {/* Service History */}
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem' }}
      >
        Historique des services
      </motion.h2>
      <StaggerContainer staggerDelay={0.05} delay={0.45}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {clientMissions.length === 0 ? (
            <p style={{ color: 'var(--text-tertiary)', textAlign: 'center', padding: '2rem' }}>Aucune mission pour ce client.</p>
          ) : (
            clientMissions.map(m => (
              <StaggerItem key={m.id}>
                <motion.div
                  className="card"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', gap: '1rem', flexWrap: 'wrap' }}
                  whileHover={{ x: 3, borderColor: 'var(--orange-300)' }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <motion.div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: m.status === 'completed' ? 'var(--success-bg)' : m.status === 'in_progress' ? 'var(--info-bg)' : 'var(--warning-bg)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      whileHover={{ rotate: 15 }}
                    >
                      {m.status === 'completed' ? <CheckCircle size={18} style={{ color: 'var(--success-text)' }}  aria-hidden={true} /> : <Clock size={18} style={{ color: 'var(--info-text)' }} />}
                    </motion.div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{m.description.slice(0, 50)}...</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{m.serviceType} • {m.date} à {m.time}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span className={`badge ${m.status === 'completed' ? 'badge-green' : m.status === 'in_progress' ? 'badge-blue' : 'badge-yellow'}`}
                      style={{ fontSize: '0.6875rem' }}>
                      {m.status === 'completed' ? 'Terminée' : m.status === 'in_progress' ? 'En cours' : 'En attente'}
                    </span>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--orange-text)' }}>
                      {clientInvoices.find(i => i.missionId === m.id)?.total.toLocaleString()} €
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            ))
          )}
        </div>
      </StaggerContainer>
    </AnimatedPage>
  );
}
