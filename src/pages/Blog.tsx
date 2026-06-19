import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../components/dashboard/StaggerContainer';
import { blogPosts } from '../data/mockData';

export default function Blog() {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ paddingTop: '5rem' }}
    >
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto 3rem' }}
          >
            <h1 className="section-title">{t('blog.title')}</h1>
            <p className="section-subtitle">{t('blog.subtitle')}</p>
          </motion.div>

          <StaggerContainer staggerDelay={0.08}>
            <div className="grid grid-2">
              {blogPosts.map((post) => (
                <StaggerItem key={post.id}>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(0,0,0,0.12)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <Link
                      to={`/blog/${post.id}`}
                      className="card card-hover"
                      style={{
                        padding: 0,
                        overflow: 'hidden',
                        display: 'block',
                      }}
                    >
                      <div style={{
                        height: 220,
                        backgroundImage: `url(${post.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        position: 'relative',
                      }} aria-hidden={true}>
                        <motion.span
                          className="badge"
                          style={{
                            position: 'absolute',
                            top: '1rem',
                            left: '1rem',
                            background: 'rgba(249,115,22,0.9)',
                            color: 'white',
                          }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {post.category}
                        </motion.span>
                      </div>
                      <div style={{ padding: '1.75rem' }}>
                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.75rem', fontSize: '0.8125rem', color: 'var(--text-tertiary)' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <Calendar size={14}  aria-hidden={true} />
                            {post.date}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <Clock size={14}  aria-hidden={true} />
                            {post.readTime}
                          </span>
                        </div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', lineHeight: 1.4 }}>
                          {post.title}
                        </h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                          {post.excerpt}
                        </p>
                        <motion.div
                          style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--orange-text)', fontWeight: 600, fontSize: '0.9375rem' }}
                          whileHover={{ x: 4 }}
                        >
                          {t('blog.readMore')}
                          <ArrowRight size={16}  aria-hidden={true} />
                        </motion.div>
                      </div>
                    </Link>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </section>
    </motion.div>
  );
}
