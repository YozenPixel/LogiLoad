import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useTranslation } from 'react-i18next';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  return (
    <button
      onClick={toggleTheme}
      className="btn btn-ghost btn-sm"
      style={{ gap: '0.375rem' }}
      aria-label={t('theme.' + theme)}
    >
      {theme === 'light' ? <Moon size={16}  aria-hidden={true} /> : <Sun size={16} />}
    </button>
  );
}
