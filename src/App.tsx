import { BrowserRouter, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';

// Public pages
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Expertise from './pages/Expertise';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import BlogArticle from './pages/BlogArticle';

// Customer pages
import Booking from './pages/customer/Booking';
import BillingHistory from './pages/customer/BillingHistory';

// Dashboard pages
import DashboardSidebar from './components/layout/DashboardSidebar';
import DashboardHome from './pages/dashboard/DashboardHome';
import TeamDispatching from './pages/dashboard/TeamDispatching';
import RealTimeTracking from './pages/dashboard/RealTimeTracking';
import BillingManagement from './pages/dashboard/BillingManagement';
import ClientManagement from './pages/dashboard/ClientManagement';
import ClientDetails from './pages/dashboard/ClientDetails';

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main style={{ flex: 1, minHeight: '100vh' }}>
        {children}
      </main>
      <Footer />
    </>
  );
}

function DashboardLayout() {
  const location = useLocation();
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <DashboardSidebar />
      <main style={{
        flex: 1,
        marginLeft: 260,
        padding: '2rem',
        paddingTop: '2rem',
        minHeight: '100vh',
        background: 'var(--bg-secondary)',
        transition: 'margin-left 0.3s ease',
        maxWidth: '100%',
        overflow: 'hidden',
      }} className="dash-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            style={{ width: '100%' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <style>{`
        @media (max-width: 768px) {
          .dash-main { margin-left: 0 !important; padding: 1rem !important; padding-top: 4rem !important; }
        }
      `}</style>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/services" element={<PublicLayout><Services /></PublicLayout>} />
          <Route path="/expertise" element={<PublicLayout><Expertise /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/blog" element={<PublicLayout><Blog /></PublicLayout>} />
          <Route path="/blog/:id" element={<PublicLayout><BlogArticle /></PublicLayout>} />

          {/* Customer Routes */}
          <Route path="/customer/booking" element={<PublicLayout><Booking /></PublicLayout>} />
          <Route path="/customer/billing" element={<PublicLayout><BillingHistory /></PublicLayout>} />

          {/* Dashboard Routes with nested layout */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardHome />} />
            <Route path="/dashboard/dispatching" element={<TeamDispatching />} />
            <Route path="/dashboard/tracking" element={<RealTimeTracking />} />
            <Route path="/dashboard/billing" element={<BillingManagement />} />
            <Route path="/dashboard/clients" element={<ClientManagement />} />
            <Route path="/dashboard/clients/:id" element={<ClientDetails />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
