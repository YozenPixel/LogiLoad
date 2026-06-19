import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Play, Shield } from 'lucide-react';

export default function HeroSection() {
  const { t } = useTranslation();

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      {/* Background */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.15 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          zIndex: 0,
        }}
       aria-hidden={true} />

      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'var(--gradient-hero)',
        zIndex: 0,
      }}  aria-hidden={true} />
      
      {/* Gradient overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, rgba(17,24,39,0.95) 0%, rgba(17,24,39,0.7) 50%, rgba(249,115,22,0.1) 100%)',
        zIndex: 0,
      }}  aria-hidden={true} />

      {/* Decorative elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          top: '50%',
          right: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)',
          zIndex: 0,
        }}
       aria-hidden={true} />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.3, ease: 'easeOut' }}
        style={{
          position: 'absolute',
          bottom: '-20%',
          left: '-5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(249,115,22,0.1) 0%, transparent 70%)',
          zIndex: 0,
        }}
       aria-hidden={true} />

      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '5rem' }}>
        <div style={{ maxWidth: 720 }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              background: 'rgba(249,115,22,0.15)',
              borderRadius: '9999px',
              marginBottom: '2rem',
            }}
          >
            <Shield size={16} style={{ color: 'var(--orange-400)' }}  aria-hidden={true} />
            <span style={{ color: 'var(--orange-300)', fontSize: '0.875rem', fontWeight: 600 }}>
              Professionnel certifié ISO 9001
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 800,
              color: 'white',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
            }}
          >
            {t('hero.title')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: 'easeOut' }}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'var(--gray-300)',
              lineHeight: 1.7,
              marginBottom: '2.5rem',
              maxWidth: 600,
            }}
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link to="/contact" className="btn btn-primary btn-lg" style={{ fontSize: '1.0625rem', padding: '1rem 2.25rem' }}>
                {t('hero.cta1')}
                <ArrowRight size={18}  aria-hidden={true} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link to="/services" className="btn btn-lg" style={{
                background: 'rgba(255,255,255,0.1)',
                color: 'white',
                border: '2px solid rgba(255,255,255,0.2)',
                backdropFilter: 'blur(4px)',
                fontSize: '1.0625rem',
                padding: '1rem 2.25rem',
              }}>
                <Play size={18}  aria-hidden={true} />
                {t('hero.cta2')}
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '2rem',
            marginTop: '5rem',
            maxWidth: 600,
          }}
        >
          {[15, 500, 5000].map((val, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1, duration: 0.4 }}
              whileHover={{ y: -4 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 12, delay: 0.9 + i * 0.1 }}
                style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--orange-400)' }}
              >
                {val}+
              </motion.div>
              <div style={{ color: 'var(--gray-400)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                {i === 0 ? t('hero.stats1') : i === 1 ? t('hero.stats2') : t('hero.stats3')}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
