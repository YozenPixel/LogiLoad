import { motion } from 'framer-motion';
import HeroSection from '../components/home/HeroSection';
import ServiceOverview from '../components/home/ServiceOverview';
import InterventionProcess from '../components/home/InterventionProcess';
import TestimonialsSection from '../components/home/TestimonialsSection';
import StatsSection from '../components/home/StatsSection';
import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <HeroSection />
      <ServiceOverview />
      <InterventionProcess />
      <TestimonialsSection />
      <StatsSection />
    </motion.div>
  );
}
