import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ paddingTop: '5rem' }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="section"
        style={{ paddingBottom: '2rem' }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
            <h1 className="section-title">{t('contact.title')}</h1>
            <p className="section-subtitle">{t('contact.subtitle')}</p>
          </div>
        </div>
      </motion.div>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'start',
          }} className="contact-grid">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card"
              style={{ padding: '2.5rem' }}
            >
              {submitted ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  style={{
                    textAlign: 'center',
                    padding: '3rem 2rem',
                  }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 10, delay: 0.1 }}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: '50%',
                      background: 'var(--success-bg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1.5rem',
                    }}
                  >
                    <CheckCircle size={32} style={{ color: 'var(--success-text)' }}  aria-hidden={true} />
                  </motion.div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem' }}>
                    Message envoyé !
                  </h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    {t('contact.form.success')}
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
                >
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                    Envoyez-nous un message
                  </h2>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="input-group">
                      <label htmlFor="contact-name">{t('contact.form.name')}</label>
                      <input id="contact-name" name="name" className="input-field" required placeholder="Jean Dupont" aria-describedby="contact-name-desc" />
                      <span id="contact-name-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Votre nom complet</span>
                    </div>
                    <div className="input-group">
                      <label htmlFor="contact-email">{t('contact.form.email')}</label>
                      <input id="contact-email" name="email" className="input-field" type="email" required placeholder="jean@entreprise.fr" aria-describedby="contact-email-desc" />
                      <span id="contact-email-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Format email valide requis</span>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="input-group">
                      <label htmlFor="contact-phone">{t('contact.form.phone')}</label>
                      <input id="contact-phone" name="phone" className="input-field" placeholder="+33 6 12 34 56 78" aria-describedby="contact-phone-desc" />
                      <span id="contact-phone-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Format : +33 X XX XX XX XX</span>
                    </div>
                    <div className="input-group">
                      <label htmlFor="contact-company">{t('contact.form.company')}</label>
                      <input id="contact-company" name="company" className="input-field" placeholder="Mon Entreprise SAS" aria-describedby="contact-company-desc" />
                      <span id="contact-company-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Nom de votre entreprise</span>
                    </div>
                  </div>
                  <div className="input-group">
                    <label htmlFor="contact-subject">{t('contact.form.subject')}</label>
                    <span id="contact-subject-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Sélectionnez un sujet</span>
                    <select id="contact-subject" name="subject" className="select-field" aria-describedby="contact-subject-desc">
                      <option>Demande de devis</option>
                      <option>Information service</option>
                      <option>Réclamation</option>
                      <option>Partenariat</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label htmlFor="contact-message">{t('contact.form.message')}</label>
                    <textarea id="contact-message" name="message" className="textarea-field" required placeholder="Décrivez votre besoin..." aria-describedby="contact-message-desc" />
                    <span id="contact-message-desc" style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>Décrivez votre demande en détail</span>
                  </div>
                  <motion.button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    style={{ width: '100%', justifyContent: 'center' }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Send size={18}  aria-hidden={true} />
                    {t('contact.form.submit')}
                  </motion.button>
                </motion.form>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <motion.div
                className="card"
                style={{ padding: '2rem' }}
                whileHover={{ y: -3 }}
              >
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                  {t('contact.info.title')}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {[
                    { icon: MapPin, text: t('contact.info.address'), label: 'Adresse' },
                    { icon: Phone, text: t('contact.info.phone'), label: 'Téléphone' },
                    { icon: Mail, text: t('contact.info.email'), label: 'Email' },
                    { icon: Clock, text: t('contact.info.hours'), label: 'Horaires' },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      style={{ display: 'flex', gap: '1rem' }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <motion.div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          background: 'var(--badge-bg)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                        whileHover={{ scale: 1.1, rotate: 10 }}
                      >
                        <item.icon size={20} style={{ color: 'var(--orange-500)' }}  aria-hidden={true} />
                      </motion.div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: '0.125rem' }}>{item.label}</div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{item.text}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Map Mockup */}
              <motion.div
                className="card"
                style={{ padding: 0, overflow: 'hidden', height: 250, background: 'var(--bg-tertiary)' }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ y: -3 }}
              >
                <div style={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '0.5rem',
                  color: 'var(--text-tertiary)',
                  background: 'linear-gradient(135deg, var(--bg-tertiary) 0%, var(--bg-secondary) 100%)',
                }}>
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                  >
                    <MapPin size={48} style={{ color: 'var(--orange-500)', opacity: 0.5 }}  aria-hidden={true} />
                  </motion.div>
                  <span style={{ fontSize: '0.9375rem' }}>Carte interactive</span>
                  <span style={{ fontSize: '0.8125rem' }}>123 Avenue des Professionnels, 75001 Paris</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  );
}
