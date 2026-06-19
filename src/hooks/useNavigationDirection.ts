import { useRef } from 'react';
import { useLocation } from 'react-router-dom';

const routeOrder: Record<string, number> = {
  '/dashboard': 0,
  '/dashboard/dispatching': 1,
  '/dashboard/tracking': 2,
  '/dashboard/billing': 3,
  '/dashboard/clients': 4,
};

export type Direction = 'left' | 'right' | undefined;

export function useNavigationDirection(): Direction {
  const location = useLocation();
  const prevIndex = useRef<number>(0);

  const currentBase = Object.keys(routeOrder).find(
    key => location.pathname === key || location.pathname.startsWith(key + '/')
  );

  const currentIndex = currentBase !== undefined ? routeOrder[currentBase] : -1;
  const direction: Direction = currentIndex > prevIndex.current ? 'left' : 'right';

  if (currentIndex !== -1) {
    prevIndex.current = currentIndex;
  }

  return direction;
}
