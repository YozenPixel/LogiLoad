import type { ReactNode } from 'react';
import { motion, type Variants, type Easing } from 'framer-motion';
import { useNavigationDirection, type Direction } from '../../hooks/useNavigationDirection';

const customEase: Easing = [0.25, 0.1, 0.25, 1];

const variants: Variants = {
  initial: (direction: unknown) => {
    const dir = direction as Direction;
    return {
      opacity: 0,
      x: dir === 'left' ? 60 : -60,
      scale: 0.98,
    };
  },
  animate: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: customEase,
    },
  },
  exit: (direction: unknown) => {
    const dir = direction as Direction;
    return {
      opacity: 0,
      x: dir === 'left' ? -40 : 40,
      scale: 0.97,
      transition: {
        duration: 0.25,
        ease: customEase,
      },
    };
  },
};

interface AnimatedPageProps {
  children: ReactNode;
  className?: string;
}

export default function AnimatedPage({ children, className }: AnimatedPageProps) {
  const direction = useNavigationDirection();

  return (
    <motion.div
      custom={direction}
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
      style={{ width: '100%' }}
    >
      {children}
    </motion.div>
  );
}
