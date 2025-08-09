import React from 'react';
import { useTranslation } from 'react-i18next';
import './Language.css';

function Language() {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="App">
      <header className="App-header">
        <p>{t('welcome')}</p>
        <button onClick={toggleLanguage}>
          {t('toggleLanguage')}
        </button>
      </header>
    </div>
  );
}

export default Language;