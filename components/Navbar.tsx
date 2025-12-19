
import React from 'react';
import { Language, Translation } from '../types';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  t: Translation;
}

const Navbar: React.FC<NavbarProps> = ({ lang, setLang, t }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 shadow-sm border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-xl">
              <i className="fas fa-recycle"></i>
            </div>
            <span className="text-2xl font-bold text-emerald-900 tracking-tight">{t.title}</span>
          </div>

          <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
            <a href="#home" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">{t.navHome}</a>
            <a href="#scanner" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">{t.navAI}</a>
            <a href="#stats" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">{t.navStats}</a>
            <a href="#impact" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">{t.navImpact}</a>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-200 hover:bg-emerald-50 transition-colors text-emerald-700 font-medium"
            >
              <i className="fas fa-globe"></i>
              {lang === 'ar' ? 'Français' : 'العربية'}
            </button>
            <button className="bg-emerald-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-emerald-700 transition-shadow shadow-lg hover:shadow-emerald-200">
              {lang === 'ar' ? 'تسجيل الدخول' : 'Connexion'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
