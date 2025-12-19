
import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { translations } from './translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Scanner from './components/Scanner';
import Dashboard from './components/Dashboard';
import Innovations from './components/Innovations';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.body.className = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <div className={`min-h-screen bg-white transition-all duration-300`}>
      <Navbar lang={lang} setLang={setLang} t={t} />
      
      <main>
        <Hero t={t} />
        <Scanner lang={lang} t={t} />
        <Dashboard t={t} lang={lang} />
        <Innovations t={t} />
      </main>

      <footer className="bg-gray-50 border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white">
              <i className="fas fa-recycle text-sm"></i>
            </div>
            <span className="text-xl font-bold text-gray-900">{t.title}</span>
          </div>
          <p className="text-gray-500 text-sm font-medium">
            {t.footerRights}
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-emerald-600 transition-colors"><i className="fab fa-instagram text-xl"></i></a>
            <a href="#" className="text-gray-400 hover:text-emerald-600 transition-colors"><i className="fab fa-twitter text-xl"></i></a>
            <a href="#" className="text-gray-400 hover:text-emerald-600 transition-colors"><i className="fab fa-linkedin text-xl"></i></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
