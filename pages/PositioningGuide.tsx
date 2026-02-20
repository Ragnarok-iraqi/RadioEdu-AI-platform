
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BodyModel } from '../components/positioning/BodyModel';
import { RADIOLOGY_POSITIONS, PositionKey } from '../constants';
import { 
  User, LayoutGrid, ChevronRight, Brain, 
  ChevronLeft, Info, Heart, Shield, Activity, UserCircle,
  ChevronDown, ChevronUp, Users, ChevronRight as ArrowRight, ChevronLeft as ArrowLeft,
  X, Zap, Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

type BodyCategory = 'HEAD' | 'UPPER' | 'LOWER' | 'TORSO';

// Fix: Casting motion components to any to bypass environment-specific TypeScript errors
const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

export const PositioningGuide: React.FC = () => {
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  
  const [activeCategory, setActiveCategory] = useState<BodyCategory>('TORSO');
  const [selectedPositionId, setSelectedPositionId] = useState<PositionKey>('CHEST_PA');
  const [isCategoriesExpanded, setIsCategoriesExpanded] = useState(true);
  
  // Panel Collapse States
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);
  
  // Patient Form State
  const [patientData, setPatientData] = useState({
    name: 'Ahmed Salma',
    age: '28',
    gender: 'Male'
  });

  const categories = [
    { id: 'HEAD', label: t('cat_head_neck'), icon: Brain },
    { id: 'UPPER', label: t('cat_upper'), icon: Activity },
    { id: 'LOWER', label: t('cat_lower'), icon: Shield },
    { id: 'TORSO', label: t('cat_torso'), icon: Heart },
  ];

  const filteredPositions = Object.entries(RADIOLOGY_POSITIONS).filter(([_, data]) => 
    data.category === activeCategory
  );

  const handleEnterRoom = () => {
    const params = new URLSearchParams({
      id: selectedPositionId,
      pName: patientData.name,
      pAge: patientData.age,
      pGender: patientData.gender
    });
    navigate(`/virtual-xray-room?${params.toString()}`);
  };

  return (
    <div className="flex h-full bg-[#050a14] text-white overflow-hidden p-3 lg:p-4 gap-4 relative">
      
      {/* LEFT SIDEBAR: Regions & Exams */}
      <div className="relative flex z-30">
        <MotionDiv 
          animate={{ 
            width: leftCollapsed ? 0 : 280, 
            opacity: leftCollapsed ? 0 : 1,
            x: leftCollapsed ? (lang === 'ar' ? 40 : -40) : 0
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="flex flex-col gap-3 overflow-hidden h-full"
        >
          <div className="flex flex-col gap-3 h-full min-w-[280px]">
            {/* Body Categories Panel */}
            <div className="bg-[#0a1628]/80 backdrop-blur-xl border border-white/5 rounded-[24px] overflow-hidden shrink-0">
              <div className="p-4 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2">
                  <LayoutGrid size={16} className="text-[#00D9FF]" />
                  <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t('body_categories')}</h2>
                </div>
                <button 
                  onClick={() => setLeftCollapsed(true)}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors"
                >
                  {lang === 'ar' ? <ArrowRight size={14} /> : <ArrowLeft size={14} />}
                </button>
              </div>
              
              <div className="p-4 grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as BodyCategory)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all duration-300 ${
                      activeCategory === cat.id 
                      ? 'bg-[#00D9FF]/20 border-[#00D9FF] text-[#00D9FF]' 
                      : 'bg-white/5 border-transparent text-gray-500 hover:bg-white/10'
                    }`}
                  >
                    <cat.icon size={16} className="mb-1.5" />
                    <span className="text-[9px] font-bold text-center leading-tight">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Exam Selector Panel */}
            <div className="flex-1 bg-[#0a1628]/40 border border-white/5 rounded-[24px] overflow-hidden flex flex-col p-2">
               <div className="p-3 border-b border-white/5 mb-2">
                  <h3 className="text-[9px] font-black text-gray-500 uppercase tracking-[0.2em]">{activeCategory} EXAMS</h3>
               </div>
               <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {filteredPositions.map(([id, data]) => (
                  <div 
                    key={id}
                    onClick={() => setSelectedPositionId(id as PositionKey)}
                    className={`p-3 rounded-xl cursor-pointer border transition-all duration-300 group ${
                      selectedPositionId === id 
                      ? 'bg-gradient-to-r from-[#00D9FF]/10 to-transparent border-[#00D9FF]/40' 
                      : 'bg-white/5 border-transparent hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="min-w-0">
                        <h4 className={`text-[11px] font-bold truncate ${selectedPositionId === id ? 'text-[#00D9FF]' : 'text-gray-300'}`}>
                          {data.label}
                        </h4>
                        <span className="text-[8px] text-[#D29922] font-bold mt-0.5">+{data.aiReport.xp} XP</span>
                      </div>
                      <ChevronRight size={12} className={selectedPositionId === id ? 'text-[#00D9FF]' : 'text-gray-700'} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </MotionDiv>

        {/* LEFT TOGGLE TRIGGER (Always Visible at Top Side) */}
        {leftCollapsed && (
          <button 
            onClick={() => setLeftCollapsed(false)}
            className={`absolute top-4 z-40 w-10 h-10 bg-[#00D9FF] text-[#0A1628] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,217,255,0.4)] transition-all hover:scale-110 ${lang === 'ar' ? '-right-5' : '-left-5'}`}
          >
            {lang === 'ar' ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
          </button>
        )}
      </div>

      {/* CENTER: Body Model Display */}
      <div className="flex-1 relative z-10 transition-all duration-300">
         <BodyModel activePosition={selectedPositionId} />
         
         {/* Mobile/Tablet Quick Access Button - Sticky Bottom for better Reachability */}
         <div className="lg:hidden fixed bottom-6 left-6 right-6 z-[60]">
           <MotionButton 
             whileTap={{ scale: 0.95 }}
             onClick={handleEnterRoom}
             className="w-full py-4 bg-[#00D9FF] text-[#0A1628] rounded-2xl font-black text-sm uppercase tracking-widest shadow-[0_10px_30px_rgba(0,217,255,0.5)] flex items-center justify-center gap-3 relative overflow-hidden"
           >
             <div className="absolute inset-0 bg-white/20 animate-pulse" />
             <Zap size={18} fill="currentColor" className="relative z-10" />
             <span className="relative z-10">{t('enter_room')}</span>
           </MotionButton>
         </div>
      </div>

      {/* RIGHT SIDEBAR: Patient Registration */}
      <div className="relative flex z-30">
        {/* RIGHT TOGGLE TRIGGER (Always Visible at Top Side) */}
        {rightCollapsed && (
          <button 
            onClick={() => setRightCollapsed(false)}
            className={`absolute top-4 z-40 w-10 h-10 bg-[#00D9FF] text-[#0A1628] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,217,255,0.4)] transition-all hover:scale-110 ${lang === 'ar' ? '-left-5' : '-right-5'}`}
          >
            {lang === 'ar' ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
          </button>
        )}

        <MotionDiv 
          animate={{ 
            width: rightCollapsed ? 0 : 320, 
            opacity: rightCollapsed ? 0 : 1,
            x: rightCollapsed ? (lang === 'ar' ? -40 : 40) : 0
          }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          className="flex flex-col gap-4 overflow-hidden h-full"
        >
          <div className="flex flex-col gap-4 h-full min-w-[320px]">
            <div className="bg-[#0a1628]/70 backdrop-blur-2xl border border-white/10 p-6 rounded-[32px] flex-1 flex flex-col">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <UserCircle size={20} className="text-[#00D9FF]" />
                  <h2 className="text-lg font-bold">{t('patient_registration')}</h2>
                </div>
                <button 
                  onClick={() => setRightCollapsed(true)}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors"
                >
                   {lang === 'ar' ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                </button>
              </div>

              <div className="space-y-5 flex-1 overflow-y-auto no-scrollbar">
                {/* Name Input */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-gray-500 uppercase ml-1">{t('p_name')}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00D9FF]/60" size={14} />
                    <input 
                      type="text" 
                      value={patientData.name}
                      onChange={(e) => setPatientData({...patientData, name: e.target.value})}
                      className="w-full bg-black/40 border border-white/5 rounded-xl pl-10 pr-4 py-3 text-[12px] focus:border-[#00D9FF] outline-none transition-all"
                      placeholder="Patient Name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-gray-500 uppercase ml-1">{t('p_age')}</label>
                    <input 
                      type="number" 
                      value={patientData.age}
                      onChange={(e) => setPatientData({...patientData, age: e.target.value})}
                      className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-[12px] focus:border-[#00D9FF] outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-bold text-gray-500 uppercase ml-1">{t('p_gender')}</label>
                    <div className="flex gap-1 h-full max-h-[44px]">
                      {['Male', 'Female'].map((g) => (
                        <button
                          key={g}
                          onClick={() => setPatientData({...patientData, gender: g})}
                          className={`flex-1 rounded-xl border text-[9px] font-bold transition-all ${
                            patientData.gender === g 
                            ? 'bg-[#00D9FF] text-[#0A1628] border-transparent shadow-[0_0_10px_rgba(0,217,255,0.2)]' 
                            : 'bg-black/20 border-white/5 text-gray-500'
                          }`}
                        >
                          {g === 'Male' ? 'M' : 'F'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl mt-4">
                  <div className="flex items-center gap-2 mb-2 text-[#00D9FF]">
                     <Info size={14}/>
                     <span className="text-[9px] font-bold uppercase tracking-widest">Protocol</span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-tajawal leading-relaxed">
                     {lang === 'ar' ? (
                       <>تم اختيار فحص <span className="text-[#00D9FF] font-bold">{RADIOLOGY_POSITIONS[selectedPositionId].label}</span> للمنطقة <span className="text-white font-bold">{activeCategory}</span>.</>
                     ) : (
                       <>Ready for <span className="text-[#00D9FF] font-bold">{RADIOLOGY_POSITIONS[selectedPositionId].label}</span> exam.</>
                     )}
                  </p>
                </div>
              </div>

              {/* Action Button (Desktop Optimized) */}
              <div className="mt-8 hidden lg:block">
                <MotionButton 
                  whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(0,217,255,0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleEnterRoom}
                  className="w-full py-4 bg-[#00D9FF] text-[#0A1628] rounded-[20px] font-black text-xs uppercase tracking-[0.2em] shadow-lg relative overflow-hidden group flex items-center justify-center gap-3"
                >
                  <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <Zap size={16} fill="currentColor" />
                  {t('enter_room')}
                </MotionButton>
              </div>
            </div>

            {/* Bottom Status Card */}
            <div className="bg-[#161B22]/40 border border-white/5 p-4 rounded-2xl hidden lg:flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <Users size={16} className="text-[#BC4B9B]" />
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Waitlist</span>
               </div>
               <span className="text-xs font-mono font-bold text-[#00D9FF]">4 Patients</span>
            </div>
          </div>
        </MotionDiv>
      </div>
    </div>
  );
};

export default PositioningGuide;
