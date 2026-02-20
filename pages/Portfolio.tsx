
import React from 'react';
import { MOCK_USER } from '../constants';
import { Award, Briefcase, Users, Star, CheckCircle2, MoreHorizontal } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { useLanguage } from '../context/LanguageContext';

const skillData = [
  { subject: 'Chest X-Ray', A: 120, fullMark: 150 },
  { subject: 'Brain CT', A: 98, fullMark: 150 },
  { subject: 'Spine MRI', A: 140, fullMark: 150 },
  { subject: 'Abdominal CT', A: 85, fullMark: 150 },
  { subject: 'Musculoskeletal', A: 110, fullMark: 150 },
];

export const Portfolio: React.FC = () => {
  const { t } = useLanguage();
  
  return (
    <div className="h-full bg-[#0D1117]">
      <div className="h-48 w-full bg-gradient-to-r from-[#1A2642] to-[#0A1628] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
      </div>

      <div className="max-w-5xl mx-auto px-8 -mt-16 relative pb-12">
        <div className="bg-[#161B22] border border-[#30363D] rounded-3xl p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-8 mb-12">
            <div className="w-32 h-32 rounded-3xl bg-[#BC4B9B] border-4 border-[#161B22] flex items-center justify-center text-5xl font-bold text-white shadow-xl relative">
              {MOCK_USER.initials}
              <div className="absolute -bottom-2 -right-2 bg-[#48BB78] border-2 border-[#161B22] p-1 rounded-full">
                <CheckCircle2 size={16} />
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-right">
              <h1 className="text-4xl font-bold mb-2">{MOCK_USER.name}</h1>
              <p className="text-[#8B949E] font-medium">{t('level')} {MOCK_USER.level} Expert</p>
            </div>

            <div className="flex gap-4">
              <button className="px-6 py-2 bg-[#00D9FF] text-[#0A1628] rounded-xl font-bold hover:opacity-90 transition-opacity">{t('edit_profile')}</button>
              <button className="p-2 bg-[#30363D] rounded-xl hover:bg-[#454d55] transition-colors"><MoreHorizontal size={24}/></button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-y border-[#30363D] py-8">
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">4,700</div>
              <div className="text-xs text-[#8B949E] uppercase font-bold tracking-widest">{t('followers')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">15,780</div>
              <div className="text-xs text-[#8B949E] uppercase font-bold tracking-widest">{t('total_xp')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">127</div>
              <div className="text-xs text-[#8B949E] uppercase font-bold tracking-widest">{t('cases_solved')}</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">94%</div>
              <div className="text-xs text-[#8B949E] uppercase font-bold tracking-widest">{t('accuracy')}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="font-bold mb-6 flex items-center gap-2">
                <Award size={20} className="text-[#00D9FF]" />
                {t('expertise_breakdown')}
              </h3>
              <div className="h-[300px] w-full bg-black/20 rounded-2xl p-4 min-w-0 min-h-0">
                <ResponsiveContainer width="99%" height="100%" minWidth={0} minHeight={0}>
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                    <PolarGrid stroke="#30363D" />
                    <PolarAngleAxis dataKey="subject" stroke="#8B949E" fontSize={10} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} axisLine={false} tick={false} />
                    <Radar
                      name="User"
                      dataKey="A"
                      stroke="#00D9FF"
                      fill="#00D9FF"
                      fillOpacity={0.4}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-6 flex items-center gap-2">
                <Star size={20} className="text-[#D29922]" />
                {t('achievements')}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[
                  { label: 'First Steps', icon: '🎯', color: '#00D9FF' },
                  { label: 'Eagle Eye', icon: '🦅', color: '#BC4B9B' },
                  { label: 'Dedicated', icon: '📚', color: '#48BB78' },
                  { label: 'Committed', icon: '💪', color: '#D29922' },
                  { label: 'Speed Demon', icon: '⚡', color: '#58A6FF' },
                  { label: 'Master', icon: '👑', locked: true }
                ].map((a, i) => (
                  <div key={i} className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all ${a.locked ? 'bg-black/20 border-[#30363D] grayscale opacity-40' : 'bg-[#161B22] border-[#30363D] hover:border-[#00D9FF]'}`}>
                    <span className="text-2xl">{a.icon || '🏆'}</span>
                    <span className="text-[10px] font-bold text-center leading-tight">{a.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
