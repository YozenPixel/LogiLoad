import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, ArrowLeft, User } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '../components/dashboard/StaggerContainer';
import { blogPosts } from '../data/mockData';

export default function BlogArticle() {
  const { t } = useTranslation();
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === id);
  const related = blogPosts.filter(p => p.id !== id).slice(0, 2);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{ paddingTop: '8rem', textAlign: 'center' }}
      >
        <h2>Article non trouvé</h2>
        <Link to="/blog" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          <ArrowLeft size={16}  aria-hidden={true} />
          {t('blog.backToBlog')}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ paddingTop: '5rem' }}
    >
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{
          height: 400,
          backgroundImage: `url(${post.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
        }}
        aria-hidden={true}
      >
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, var(--bg-primary) 0%, transparent 50%)',
        }}  aria-hidden={true} />
        <div className="container" style={{
          position: 'absolute',
          bottom: '2rem',
          left: 0,
          right: 0,
        }}>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.375rem', color: 'var(--orange-400)', fontWeight: 600, fontSize: '0.9375rem', marginBottom: '1rem' }}>
              <ArrowLeft size={16}  aria-hidden={true} />
              {t('blog.backToBlog')}
            </Link>
          </motion.div>
          <motion.span
            className="badge"
            style={{ marginBottom: '1rem', display: 'inline-block' }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {post.category}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            style={{ fontSize: '2.5rem', fontWeight: 800, lineHeight: 1.2, marginTop: '0.75rem' }}
          >
            {post.title}
          </motion.h1>
        </div>
      </motion.div>

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          {/* Meta */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', color: 'var(--text-tertiary)', fontSize: '0.875rem', flexWrap: 'wrap' }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
              <User size={16}  aria-hidden={true} />
              {t('blog.by')} {post.author}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
              <Calendar size={16}  aria-hidden={true} />
              {t('blog.on')} {post.date}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
              <Clock size={16}  aria-hidden={true} />
              {post.readTime} {t('blog.min')}
            </span>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{
              fontSize: '1.0625rem',
              lineHeight: 1.8,
              color: 'var(--text-secondary)',
            }}
          >
            <p style={{ fontSize: '1.25rem', fontWeight: 500, color: 'var(--text-primary)', marginBottom: '1.5rem', lineHeight: 1.6 }}>
              {post.excerpt}
            </p>
            <p>{post.content}</p>
            <p style={{ marginTop: '1.5rem' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p style={{ marginTop: '1rem' }}>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </motion.div>

          {/* Related Articles */}
          {related.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ marginTop: '4rem', paddingTop: '3rem', borderTop: '1px solid var(--border-color)' }}
            >
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
                {t('blog.related')}
              </h3>
              <StaggerContainer staggerDelay={0.08}>
                <div className="grid grid-2">
                  {related.map(article => (
                    <StaggerItem key={article.id}>
                      <motion.div whileHover={{ x: 3 }}>
                        <Link to={`/blog/${article.id}`} className="card card-hover" style={{ display: 'flex', gap: '1rem', padding: '1rem' }}>
                          <motion.img
                            src={article.image}
                            alt={article.title}
                            style={{ width: 100, height: 80, objectFit: 'cover', borderRadius: '0.5rem', flexShrink: 0 }}
                            whileHover={{ scale: 1.05 }}
                           aria-hidden={true} />
                          <div>
                            <h4 style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: '0.25rem', lineHeight: 1.3 }}>{article.title}</h4>
                            <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8125rem' }}>{article.date}</span>
                          </div>
                        </Link>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>
            </motion.div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
