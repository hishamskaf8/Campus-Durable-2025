
import React from 'react';
import { Translation } from '../types';

interface InnovationsProps {
  t: Translation;
}

const Innovations: React.FC<InnovationsProps> = ({ t }) => {
  const features = [
    {
      icon: "fa-magic",
      title: t.upcycleHub,
      desc: t.upcycleDesc,
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: "fa-award",
      title: t.pointsTitle,
      desc: t.pointsDesc,
      color: "bg-amber-50 text-amber-600"
    },
    {
      icon: "fa-users",
      title: "Clubs Verts",
      desc: "Connectez-vous avec d'autres étudiants passionnés par l'écologie.",
      color: "bg-blue-50 text-blue-600"
    }
  ];

  return (
    <section id="impact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            {t.impactTitle}
          </h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="group p-10 rounded-3xl border border-gray-100 hover:border-emerald-100 hover:shadow-2xl hover:shadow-emerald-100/50 transition-all duration-300">
              <div className={`w-16 h-16 ${f.color} rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform`}>
                <i className={`fas ${f.icon}`}></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg">{f.desc}</p>
              <div className="mt-8 flex items-center gap-2 text-emerald-600 font-bold cursor-pointer">
                 {t.heroTitle.split(' ')[0]} <i className="fas fa-arrow-right rtl:rotate-180"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Innovations;
