
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { Translation, Language } from '../types';

const data = [
  { name: 'Mon', paper: 400, plastic: 240, glass: 100 },
  { name: 'Tue', paper: 300, plastic: 139, glass: 200 },
  { name: 'Wed', paper: 200, plastic: 980, glass: 300 },
  { name: 'Thu', paper: 278, plastic: 390, glass: 150 },
  { name: 'Fri', paper: 189, plastic: 480, glass: 400 },
  { name: 'Sat', paper: 239, plastic: 380, glass: 250 },
  { name: 'Sun', paper: 349, plastic: 430, glass: 350 },
];

const pieData = [
  { name: 'Plastic', value: 400 },
  { name: 'Paper', value: 300 },
  { name: 'Metal', value: 150 },
  { name: 'Glass', value: 100 },
];

const COLORS = ['#10b981', '#34d399', '#6ee7b7', '#a7f3d0'];

interface DashboardProps {
  t: Translation;
  lang: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ t, lang }) => {
  return (
    <section id="stats" className="py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t.statsTitle}</h2>
          <p className="text-lg text-gray-600">{t.impactTitle}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-[400px]">
            <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
              <i className="fas fa-chart-line text-emerald-500"></i>
              {lang === 'ar' ? 'النشاط الأسبوعي' : 'Activité Hebdomadaire'}
            </h3>
            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPlastic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="plastic" stroke="#10b981" fillOpacity={1} fill="url(#colorPlastic)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-[400px] flex flex-col">
            <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
              <i className="fas fa-chart-pie text-emerald-500"></i>
              {lang === 'ar' ? 'توزيع المواد' : 'Répartition des Matières'}
            </h3>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
               {pieData.map((d, i) => (
                 <div key={d.name} className="flex items-center gap-2">
                   <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></div>
                   <span className="text-xs font-medium text-gray-500">{d.name}</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
