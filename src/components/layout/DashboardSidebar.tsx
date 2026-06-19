import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, MapPin, FileText, UserSquare2,
  ChevronLeft, LogOut, Menu, X
} from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'dashboard.title', exact: true },
  { path: '/dashboard/dispatching', icon: Users, label: 'dashboard.teamDispatching' },
  { path: '/dashboard/tracking', icon: MapPin, label: 'dashboard.realtime' },
  { path: '/dashboard/billing', icon: FileText, label: 'dashboard.billing' },
  { path: '/dashboard/clients', icon: UserSquare2, label: 'dashboard.clients' },
];

export default function DashboardSidebar() {
  const { t } = useTranslation();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        style={{
          position: 'fixed',
          top: '1rem',
          left: '1rem',
          zIndex: 1101,
          width: 40,
          height: 40,
          borderRadius: 10,
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'var(--text-primary)',
        }}
        className="dash-mobile-toggle"
      >
        {mobileOpen ? <X size={20} aria-hidden={true} /> : <Menu size={20} aria-hidden={true} />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 1098,
          }}
        />
      )}

      {/* Sidebar */}
      <aside style={{
        width: collapsed ? 72 : 260,
        background: 'var(--sidebar-bg)',
        borderRight: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1099,
        transition: 'width 0.3s ease, transform 0.3s ease',
        overflow: 'hidden',
        transform: mobileOpen ? 'translateX(0)' : undefined,
      }} className="dashboard-sidebar">
        {/* Logo */}
        <div style={{
          padding: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-color)',
        }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.125rem' }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'var(--gradient-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '0.75rem',
              fontWeight: 800,
              flexShrink: 0,
            }}>
              IP
            </div>
            {!collapsed && <span>Admin</span>}
          </Link>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="collapse-btn"
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              border: '1px solid var(--border-color)',
              background: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-tertiary)',
              transition: 'transform 0.3s ease',
              transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          >
            <ChevronLeft size={16} aria-hidden={true} />
          </button>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);
            return (
              <motion.div
                key={item.path}
                initial={false}
                animate={{
                  backgroundColor: active ? 'var(--badge-bg)' : 'transparent',
                }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{ borderRadius: '0.75rem' }}
              >
                <Link
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: collapsed ? '0.75rem' : '0.625rem 0.75rem',
                    borderRadius: '0.75rem',
                    color: active ? 'var(--orange-text)' : 'var(--text-secondary)',
                    fontWeight: active ? 600 : 500,
                    fontSize: '0.9375rem',
                    transition: 'all 0.2s ease',
                    justifyContent: collapsed ? 'center' : undefined,
                    textDecoration: 'none',
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  >
                    <Icon size={20} style={{ flexShrink: 0 }} aria-hidden={true} />
                  </motion.div>
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -5 }}
                        transition={{ duration: 0.15 }}
                      >
                        {t(item.label)}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {/* Active indicator */}
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      style={{
                        width: 3,
                        height: 20,
                        borderRadius: 2,
                        background: 'var(--gradient-primary)',
                        marginLeft: 'auto',
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* Bottom */}
        <div style={{ padding: '1rem 0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', justifyContent: collapsed ? 'center' : undefined }}>
            <ThemeToggle />
          </div>
          {!collapsed && (
            <Link to="/" className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start', color: 'var(--text-tertiary)' }}>
              <LogOut size={16} aria-hidden={true} />
              Retour au site
            </Link>
          )}
        </div>
      </aside>

      <style>{`
        @media (max-width: 768px) {
          .dashboard-sidebar {
            transform: translateX(-100%);
          }
          .dash-mobile-toggle { display: flex !important; }
          .collapse-btn { display: none; }
        }
        @media (min-width: 769px) {
          .dash-mobile-toggle { display: none !important; }
        }
      `}</style>
    </>
  );
}
