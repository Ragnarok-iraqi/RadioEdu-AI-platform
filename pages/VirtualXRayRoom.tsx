
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  User, Activity, Zap, Maximize, RotateCcw, Scan, User as UserIcon, 
  ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
  Plus, Clock, FileX, ArrowRight, ArrowLeft, Info, Settings, Layout,
  Target, Image as ImageIcon, Bone, UserCircle2, Crosshair, ShieldCheck, Monitor
} from 'lucide-react';
import { RADIOLOGY_POSITIONS, PositionKey } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

// Fix: Casting motion components to any to bypass environment-specific TypeScript errors
const MotionDiv = motion.div as any;
const MotionButton = motion.button as any;

export const VirtualXRayRoom: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t, lang } = useLanguage();
  
  const queryParams = new URLSearchParams(location.search);
  const positionId = (queryParams.get('id') as PositionKey) || 'CHEST_PA';
  const pName = queryParams.get('pName') || 'Ahmed Ali';
  const pAge = queryParams.get('pAge') || '28';
  const pGender = queryParams.get('pGender') || 'Male';
  
  const currentPosData = RADIOLOGY_POSITIONS[positionId];

  const [isExposed, setIsExposed] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [params, setParams] = useState({ kv: 75, mas: 120, time: 0.12, focus: 80 });
  const [isRadiationActive, setIsRadiationActive] = useState(false);
  const [activeMode, setActiveMode] = useState<'bone' | 'body' | 'image'>('body');

  useEffect(() => {
    const timer = setInterval(() => setTimeElapsed(p => p + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRadiationTrigger = () => {
    if (!isRadiationActive) {
       setIsRadiationActive(true);
       return;
    }
    // Final Exposure
    setIsExposed(true);
    // Visual feedback
    const audio = new Audio('https://www.soundjay.com/buttons/beep-01a.mp3');
    audio.play().catch(() => {});
  };

  const resetExposures = () => {
    setIsExposed(false);
    setIsRadiationActive(false);
  };

  return (
    <div className="h-full bg-[#050a14] flex flex-col overflow-hidden text-white font-tajawal">
      {/* 1. TOP SECTION: Patient Data & Positioning Guide */}
      <div className="p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-2 gap-4 shrink-0 bg-[#0A1628]/40 border-b border-white/5">
        
        {/* Patient Registration Card */}
        <MotionDiv 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#161B22]/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center gap-4 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-[#00D9FF]" />
          <div className="w-14 h-14 rounded-xl bg-[#00D9FF]/10 flex items-center justify-center border border-[#00D9FF]/20 shrink-0">
             <UserCircle2 size={32} className="text-[#00D9FF]" />
          </div>
          <div className="flex-1 min-w-0">
             <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{t('p_name')}</span>
                <div className="px-2 py-0.5 bg-[#48BB78]/20 text-[#48BB78] text-[8px] font-black rounded uppercase">Active</div>
             </div>
             <h3 className="text-lg font-bold truncate leading-none mb-1">{pName}</h3>
             <div className="flex gap-4 text-[10px] text-gray-400 font-mono">
                <span>AGE: {pAge}</span>
                <span>GENDER: {pGender}</span>
                <span className="text-[#00D9FF]">ID: PX-99201</span>
             </div>
          </div>
          <div className="hidden sm:block text-left">
             <div className="text-[8px] text-gray-500 font-black mb-1 uppercase tracking-tighter">Clinical Notes</div>
             <div className="text-[10px] bg-red-500/10 text-red-400 px-2 py-1 rounded border border-red-500/20">Trauma Case</div>
          </div>
        </MotionDiv>

        {/* Quick Positioning Guide Panel */}
        <MotionDiv 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#161B22]/80 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex items-center justify-between"
        >
           <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 overflow-hidden">
                 <img src={currentPosData.setupImageUrl} className="w-full h-full object-cover opacity-60" alt="Guide" />
              </div>
              <div>
                 <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">{t('guide_gallery')}</div>
                 <h4 className="text-sm font-bold text-[#00D9FF]">{currentPosData.label}</h4>
                 <div className="flex items-center gap-2 mt-1">
                    <ShieldCheck size={12} className="text-[#48BB78]" />
                    <span className="text-[9px] text-gray-400">Positioning verified by AI</span>
                 </div>
              </div>
           </div>
           <div className="flex gap-2">
              <button className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
                 <Info size={18} className="text-gray-400" />
              </button>
              <button onClick={() => navigate('/guide')} className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all">
                 <RotateCcw size={18} className="text-gray-400" />
              </button>
           </div>
        </MotionDiv>
      </div>

      {/* 2. CENTER SECTION: Main Display Screen (Exposure Area) */}
      <div className="flex-1 p-4 lg:p-6 bg-black flex items-center justify-center relative overflow-hidden">
         {/* Background Grid Pattern */}
         <div className="absolute inset-0 opacity-5 pointer-events-none" 
              style={{ backgroundImage: 'linear-gradient(#00D9FF 1px, transparent 1px), linear-gradient(90deg, #00D9FF 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
         
         {/* Main Monitor Container */}
         <div className="relative w-full h-full max-w-5xl border-4 border-[#161B22] rounded-[40px] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,1)] bg-[#050505] flex flex-col">
            {/* Monitor Header */}
            <div className="h-10 bg-[#161B22] flex items-center justify-between px-6 shrink-0">
               <div className="flex items-center gap-3">
                  <Monitor size={14} className="text-gray-500" />
                  <span className="text-[9px] font-black text-gray-400 tracking-[0.2em] uppercase">Digital Receptor Status: Ready</span>
               </div>
               <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                     <div className="w-2 h-2 rounded-full bg-[#48BB78] animate-pulse" />
                     <span className="text-[9px] text-[#48BB78] font-bold">LINKED</span>
                  </div>
                  <div className="text-[9px] font-mono text-gray-500">
                     {Math.floor(timeElapsed / 60)}:{(timeElapsed % 60).toString().padStart(2, '0')}
                  </div>
               </div>
            </div>

            {/* Exposure Viewport */}
            <div className="flex-1 relative flex items-center justify-center">
               <AnimatePresence mode="wait">
                 {isExposed ? (
                   <MotionDiv 
                     key="result"
                     initial={{ opacity: 0, scale: 1.1, filter: 'brightness(2)' }}
                     animate={{ opacity: 1, scale: 1, filter: 'brightness(1)' }}
                     className="w-full h-full relative"
                   >
                     <img 
                       src="https://images.unsplash.com/photo-1530210124550-912dc1381cb8?q=80&w=1200"
                       className="w-full h-full object-contain grayscale contrast-125"
                       alt="Result"
                     />
                     {/* Result Overlay Info */}
                     <div className="absolute bottom-6 right-6 p-4 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 text-right">
                        <div className="text-[#00D9FF] text-xs font-black mb-1">IMAGE ACQUIRED</div>
                        <div className="text-[10px] text-gray-400">Resolution: 3000x3000px</div>
                        <div className="text-[10px] text-gray-400">Exposure: {params.time}s</div>
                     </div>
                     <button 
                        onClick={resetExposures}
                        className="absolute top-6 right-6 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-bold transition-all border border-white/10"
                     >
                        NEW EXPOSURE
                     </button>
                   </MotionDiv>
                 ) : (
                   <MotionDiv 
                     key="waiting"
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     className="flex flex-col items-center gap-6"
                   >
                     <div className="relative">
                        <div className="w-32 h-32 border-2 border-dashed border-white/10 rounded-full animate-[spin_10s_linear_infinite]" />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <Crosshair size={48} className="text-white/10" />
                        </div>
                     </div>
                     <div className="text-center space-y-2">
                        <h2 className="text-xl font-black text-white/20 uppercase tracking-[0.3em]">{t('exposure_monitor')}</h2>
                        <p className="text-[10px] text-gray-600 font-bold">PLEASE ACTIVATE RADIATION SOURCE</p>
                     </div>
                   </MotionDiv>
                 )}
               </AnimatePresence>

               {/* Radiation Warning Overlay */}
               {isRadiationActive && !isExposed && (
                 <MotionDiv 
                   animate={{ opacity: [0.1, 0.4, 0.1] }}
                   transition={{ duration: 1, repeat: Infinity }}
                   className="absolute inset-0 bg-[#DA3633] pointer-events-none mix-blend-overlay"
                 />
               )}
            </div>

            {/* On-Screen Indicators */}
            <div className="absolute bottom-10 left-10 flex flex-col gap-4 pointer-events-none opacity-40">
               <div className="flex items-center gap-3">
                  <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                     <MotionDiv 
                        animate={{ width: ['0%', '100%'] }} 
                        transition={{ duration: 2, repeat: Infinity }} 
                        className="h-full bg-[#00D9FF]" 
                     />
                  </div>
                  <span className="text-[8px] font-mono">SIGNAL STRENGTH</span>
               </div>
            </div>
         </div>
      </div>

      {/* 3. BOTTOM SECTION: Control Console */}
      <div className="h-48 lg:h-56 bg-[#0D1117] border-t border-white/10 p-4 lg:p-6 flex items-center justify-between gap-8 shrink-0">
        
        {/* Technical Sliders */}
        <div className="flex-1 grid grid-cols-2 gap-x-12 gap-y-4 max-w-2xl">
           <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase">
                 <span>{t('kilovoltage')}</span>
                 <span className="text-[#00D9FF] font-mono text-xs">{params.kv} kVp</span>
              </div>
              <input 
                type="range" value={params.kv} min="40" max="150"
                onChange={(e) => setParams({...params, kv: parseInt(e.target.value)})}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-[#00D9FF]"
              />
           </div>
           <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase">
                 <span>mAs</span>
                 <span className="text-[#BC4B9B] font-mono text-xs">{params.mas} mAs</span>
              </div>
              <input 
                type="range" value={params.mas} min="1" max="500"
                onChange={(e) => setParams({...params, mas: parseInt(e.target.value)})}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-[#BC4B9B]"
              />
           </div>
           <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase">
                 <span>Time (s)</span>
                 <span className="text-[#48BB78] font-mono text-xs">{params.time} s</span>
              </div>
              <input 
                type="range" value={params.time * 100} min="0" max="20"
                onChange={(e) => setParams({...params, time: parseFloat((parseInt(e.target.value) / 100).toFixed(2))})}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-[#48BB78]"
              />
           </div>
           <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 uppercase">
                 <span>Focus</span>
                 <span className="text-[#D29922] font-mono text-xs">{params.focus} mm</span>
              </div>
              <input 
                type="range" value={params.focus} min="0" max="100"
                onChange={(e) => setParams({...params, focus: parseInt(e.target.value)})}
                className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-[#D29922]"
              />
           </div>
        </div>

        {/* Central Action Button */}
        <div className="flex flex-col items-center justify-center gap-3">
           <MotionButton 
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={handleRadiationTrigger}
             disabled={isExposed}
             className={`w-28 h-28 lg:w-32 lg:h-32 rounded-full flex flex-col items-center justify-center gap-2 border-4 transition-all shadow-[0_0_40px_rgba(0,0,0,0.4)] ${
                isExposed ? 'bg-gray-800 border-gray-700 opacity-50 cursor-not-allowed' :
                isRadiationActive 
                ? 'bg-[#DA3633] border-[#FF4D4D] animate-pulse shadow-[0_0_30px_rgba(218,54,51,0.5)]' 
                : 'bg-[#00D9FF] border-[#00A3FF] text-[#0A1628] hover:shadow-[0_0_30px_rgba(0,217,255,0.4)]'
             }`}
           >
              <Zap size={32} fill="currentColor" />
              <span className="text-[10px] font-black uppercase tracking-widest text-center px-2">
                {isRadiationActive ? t('expose_now') : t('activate_beam')}
              </span>
           </MotionButton>
        </div>

        {/* Quick Settings Sidebar */}
        <div className="hidden lg:flex flex-col gap-3">
           {[Target, Bone, Layout].map((Icon, i) => (
             <button key={i} className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 hover:border-[#00D9FF] hover:text-[#00D9FF] transition-all">
                <Icon size={20} />
             </button>
           ))}
        </div>

      </div>
    </div>
  );
};

export default VirtualXRayRoom;
