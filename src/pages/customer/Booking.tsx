import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, MapPin, Users, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { services } from '../../data/mockData';

export default function Booking() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo(0, 0);
    setTimeout(() => setSubmitted(false), 6000);
  };

  const priorityOptions = [
    { value: 'low', label: t('booking.low') },
    { value: 'medium', label: t('booking.medium') },
    { value: 'high', label: t('booking.high') },
    { value: 'urgent', label: t('booking.urgent') },
  ];

  if (submitted) {
    return (
      <div className="page-transition" style={{ paddingTop: '8rem' }}>
        <div className="container" style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center', padding: '4rem 2rem' }} role="status" aria-live="polite">
          <div style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'var(--success-bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem',
            animation: 'scaleIn 0.4s ease',
          }}>
            <CheckCircle size={40} style={{ color: 'var(--success-text)' }}  aria-hidden={true} />
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '1rem' }}>
            Demande envoyée avec succès !
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.0625rem', marginBottom: '2rem' }}>
            {t('booking.success')}
          </p>
          <button onClick={() => setSubmitted(false)} className="btn btn-primary">
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-transition" style={{ paddingTop: '5rem' }}>
      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h1 className="section-title">{t('booking.title')}</h1>
            <p className="section-subtitle">{t('booking.subtitle')}</p>
          </div>

          <div className="card" style={{ padding: '2.5rem' }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Examples */}
              <div style={{
                padding: '1rem 1.25rem',
                background: 'var(--badge-bg)',
                borderRadius: '0.75rem',
                border: '1px solid var(--orange-200)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--orange-700)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  <AlertCircle size={16}  aria-hidden={true} />
                  Exemples de demandes
                </div>
                <p style={{ color: 'var(--orange-700)', fontSize: '0.8125rem', opacity: 0.8 }}>
                  "Besoin de 4 manutentionnaires demain à 8h pour décharger un camion" • "Besoin de désinfection de bureaux"
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }} className="form-grid">
                <div className="input-group">
                  <label htmlFor="booking-service">{t('booking.serviceType')}</label>
                  <span id="booking-service-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Choisissez un type de service</span>
                  <select id="booking-service" name="serviceType" className="select-field" required aria-describedby="booking-service-desc">
                    <option value="">{t('booking.selectService')}</option>
                    {services.map(s => (
                      <option key={s.id} value={s.id}>{s.title}</option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <label htmlFor="booking-priority">{t('booking.priority')}</label>
                  <span id="booking-priority-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Sélectionnez le niveau de priorité</span>
                  <select id="booking-priority" name="priority" className="select-field" required aria-describedby="booking-priority-desc">
                    <option value="">{t('booking.selectPriority')}</option>
                    {priorityOptions.map(p => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <label htmlFor="booking-date" style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <Calendar size={14}  aria-hidden={true} />
                    {t('booking.date')}
                  </label>
                  <input id="booking-date" name="date" type="date" className="input-field" required aria-describedby="booking-date-desc" />
                  <span id="booking-date-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Date souhaitée pour l'intervention</span>
                </div>

                <div className="input-group">
                  <label htmlFor="booking-time" style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <Clock size={14}  aria-hidden={true} />
                    {t('booking.time')}
                  </label>
                  <input id="booking-time" name="time" type="time" className="input-field" required aria-describedby="booking-time-desc" />
                  <span id="booking-time-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Horaire souhaité</span>
                </div>

                <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="booking-address" style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <MapPin size={14}  aria-hidden={true} />
                    {t('booking.address')}
                  </label>
                  <input id="booking-address" name="address" className="input-field" required placeholder="123 Rue des Exemples, 75001 Paris" aria-describedby="booking-address-desc" />
                  <span id="booking-address-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Adresse complète de l'intervention</span>
                </div>

                <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="booking-agents" style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                    <Users size={14}  aria-hidden={true} />
                    {t('booking.agents')}
                  </label>
                  <input id="booking-agents" name="agents" type="number" className="input-field" min="1" max="20" defaultValue="1" aria-describedby="booking-agents-desc" />
                  <span id="booking-agents-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Nombre d'agents nécessaires (1-20)</span>
                </div>

                <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                  <label htmlFor="booking-description">{t('booking.description')}</label>
                  <textarea id="booking-description" name="description" className="textarea-field" placeholder="Décrivez votre besoin en détail..." required aria-describedby="booking-description-desc" />
                  <span id="booking-description-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Description détaillée de votre besoin</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>
                {t('booking.submit')}
                <ArrowRight size={18}  aria-hidden={true} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
