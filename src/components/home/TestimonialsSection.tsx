import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Star, Quote } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../dashboard/StaggerContainer';
import { testimonials } from '../../data/mockData';

export default function TestimonialsSection() {
  const { t } = useTranslation();

  return (
    <section className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h2 className="section-title">{t('testimonials.title')}</h2>
          <p className="section-subtitle">{t('testimonials.subtitle')}</p>
        </motion.div>

        <StaggerContainer staggerDelay={0.1}>
          <div className="grid grid-2">
            {testimonials.map((testimonial) => (
              <StaggerItem key={testimonial.id}>
                <motion.div
                  className="card"
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.1)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {/* Quote icon */}
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                  >
                    <Quote size={40} style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1.5rem',
                      color: 'var(--orange-500)',
                      opacity: 0.1,
                    }}  aria-hidden={true} />
                  </motion.div>

                  {/* Stars */}
                  <motion.div
                    style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: 'spring', stiffness: 400, damping: 10, delay: 0.3 + i * 0.1 }}
                      >
                        <Star
                          size={18}
                          style={{
                            fill: i < testimonial.rating ? 'var(--orange-500)' : 'none',
                            color: i < testimonial.rating ? 'var(--orange-500)' : 'var(--border-color)',
                          }}
                         aria-hidden={true} />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Content */}
                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9375rem',
                    lineHeight: 1.7,
                    marginBottom: '1.5rem',
                    fontStyle: 'italic',
                  }}>
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <motion.img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid var(--orange-200)',
                      }}
                      whileHover={{ scale: 1.1, borderColor: 'var(--orange-500)' }}
                     aria-hidden={true} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.9375rem' }}>{testimonial.name}</div>
                      <div style={{ color: 'var(--text-tertiary)', fontSize: '0.8125rem' }}>
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
