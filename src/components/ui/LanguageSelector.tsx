import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

export default function LanguageSelector() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="btn btn-ghost btn-sm"
      style={{ gap: '0.375rem' }}
      aria-label="Toggle language"
    >
      <Languages size={16}  aria-hidden={true} />
      <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
        {i18n.language === 'fr' ? 'EN' : 'FR'}
      </span>
    </button>
  );
}
