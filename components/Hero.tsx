
import React from 'react';
import { Translation } from '../types';

interface HeroProps {
  t: Translation;
}

const Hero: React.FC<HeroProps> = ({ t }) => {
  return (
    <section id="home" className="pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-bold uppercase tracking-wider">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            Campus Durable 2024
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight">
            {t.heroTitle}
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
            {t.heroSub}
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl hover:translate-y-[-2px]">
              {t.scanButton}
            </button>
            <button className="px-8 py-4 bg-white text-emerald-900 border-2 border-emerald-100 rounded-2xl font-bold text-lg hover:border-emerald-300 transition-all">
              {t.navImpact}
            </button>
          </div>
          <div className="flex items-center gap-8 pt-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">1.2k+</div>
              <div className="text-gray-500 text-sm">Etudiants Actifs</div>
            </div>
            <div className="h-10 w-[1px] bg-gray-200"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">5.4t</div>
              <div className="text-gray-500 text-sm">Déchets Recyclés</div>
            </div>
            <div className="h-10 w-[1px] bg-gray-200"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-emerald-600">98%</div>
              <div className="text-gray-500 text-sm">Taux de Précision</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-emerald-400/20 blur-3xl rounded-full"></div>
          <img 
            src="https://picsum.photos/seed/recycle/800/600" 
            alt="Sustainability" 
            className="relative rounded-3xl shadow-2xl border-8 border-white object-cover aspect-[4/3]"
          />
          <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-emerald-50">
             <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-2xl">
                <i className="fas fa-leaf"></i>
             </div>
             <div>
                <div className="font-bold text-gray-900">Zero Déchets</div>
                <div className="text-sm text-gray-500">Objectif 2025</div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
