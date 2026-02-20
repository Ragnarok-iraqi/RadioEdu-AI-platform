
import React from 'react';
import { Target, Trophy, Clock, Star, ArrowUpRight, LayoutGrid, ChevronRight } from 'lucide-react';
import { MOCK_USER, MOCK_CASES } from '../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useLanguage } from '../context/LanguageContext';

const data = [
  { name: 'Mon', xp: 400 },
  { name: 'Tue', xp: 1200 },
  { name: 'Wed', xp: 900 },
  { name: 'Thu', xp: 2100 },
  { name: 'Fri', xp: 1800 },
  { name: 'Sat', xp: 2500 },
  { name: 'Sun', xp: 2900 },
];

export const Dashboard: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">{t('welcome_back')} {MOCK_USER.name}</h1>
          <p className="text-[#8B949E]">{t('dashboard_desc')}</p>
        </div>
        <div className="flex gap-3">
          <div className="bg-[#161B22] border border-[#30363D] p-3 rounded-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D29922]/20 flex items-center justify-center text-[#D29922]">
              <Trophy size={20} />
            </div>
            <div>
              <p className="text-[10px] text-[#8B949E] uppercase font-bold tracking-wider">Level Progress</p>
              <div className="flex items-center gap-2">
                <span className="font-bold">Lvl {MOCK_USER.level}</span>
                <div className="w-24 h-1.5 bg-[#30363D] rounded-full overflow-hidden">
                  <div className="h-full bg-[#D29922]" style={{ width: '65%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: t('stat_cases'), value: '127', icon: Target, color: '#00D9FF' },
          { label: t('stat_xp'), value: '15,780', icon: Star, color: '#D29922' },
          { label: t('stat_accuracy'), value: '94.2%', icon: Star, color: '#48BB78' },
          { label: t('stat_hours'), value: '48.5', icon: Clock, color: '#BC4B9B' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#161B22] border border-[#30363D] p-6 rounded-2xl relative overflow-hidden group">
            <stat.icon className={`absolute -bottom-2 ${document.documentElement.dir === 'rtl' ? '-left-2' : '-right-2'} w-16 h-16 opacity-5 group-hover:opacity-10 transition-opacity`} />
            <p className="text-xs font-bold text-[#8B949E] mb-2 uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-2xl font-bold">{stat.value}</h3>
            <div className="mt-2 text-[10px] flex items-center text-[#48BB78] font-bold">
              <ArrowUpRight size={12} className={document.documentElement.dir === 'rtl' ? 'ml-1' : 'mr-1'} /> +12% this week
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#161B22] border border-[#30363D] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold">{t('xp_analysis')}</h3>
            <select className="bg-black/20 border border-[#30363D] rounded-lg text-xs px-3 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full min-h-0 min-w-0">
            <ResponsiveContainer width="99%" height="100%" minWidth={0} minHeight={0}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00D9FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363D" vertical={false} />
                <XAxis dataKey="name" stroke="#8B949E" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#8B949E" fontSize={10} axisLine={false} tickLine={false} orientation={document.documentElement.dir === 'rtl' ? 'right' : 'left'} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#161B22', border: '1px solid #30363D', borderRadius: '8px', fontSize: '10px' }} 
                  itemStyle={{ color: '#00D9FF' }}
                />
                <Area type="monotone" dataKey="xp" stroke="#00D9FF" strokeWidth={3} fillOpacity={1} fill="url(#colorXp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#161B22] border border-[#30363D] rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold">{t('recent_cases')}</h3>
            <button className="text-[10px] text-[#00D9FF] font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            {MOCK_CASES.map(c => (
              <div key={c.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group border border-transparent hover:border-white/10">
                <img src={c.thumbnailUrl} alt="" className="w-14 h-14 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold truncate group-hover:text-[#00D9FF] transition-colors">{c.title}</h4>
                  <p className="text-[10px] text-[#8B949E] truncate">{c.category} • {c.modality}</p>
                </div>
                <ChevronRight size={16} className={`text-[#30363D] ${document.documentElement.dir === 'rtl' ? 'rotate-180' : ''}`} />
              </div>
            ))}
          </div>
          <button className="mt-6 w-full py-3 bg-[#00D9FF] text-[#0A1628] rounded-xl font-bold hover:opacity-90 transition-opacity">
            {t('resume_training')}
          </button>
        </div>
      </div>
    </div>
  );
};
