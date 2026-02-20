
import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_CASES } from '../constants';
import { Clock, Star, Target, Search, Filter } from 'lucide-react';

export const ExamCenter: React.FC = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Clinical Exam Center</h1>
          <p className="text-[#8B949E]">Challenge yourself with real-world clinical simulations.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8B949E]" size={16} />
            <input 
              type="text" 
              placeholder="Search cases..." 
              className="bg-[#161B22] border border-[#30363D] rounded-xl pr-10 pl-4 py-2 text-sm outline-none focus:border-[#00D9FF] transition-colors w-64"
            />
          </div>
          <button className="p-2 bg-[#161B22] border border-[#30363D] rounded-xl text-[#8B949E] hover:text-white transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="flex gap-4 mb-8 overflow-x-auto pb-2 no-scrollbar font-tajawal">
        {['All Cases', 'Emergency', 'Neuro', 'Trauma', 'Chest', 'Pediatric', 'Musculoskeletal'].map((f, i) => (
          <button 
            key={i} 
            className={`whitespace-nowrap px-6 py-2 rounded-full text-xs font-bold transition-all ${i === 1 ? 'bg-[#00D9FF] text-[#0A1628]' : 'bg-[#161B22] border border-[#30363D] text-[#8B949E] hover:border-[#8B949E]'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_CASES.map(c => (
          <div key={c.id} className="bg-[#161B22] border border-[#30363D] rounded-3xl overflow-hidden flex flex-col group hover:translate-y-[-4px] transition-all duration-300">
            <div className="h-48 relative">
              <img src={c.thumbnailUrl} alt={c.title} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${c.difficulty === 'HARD' ? 'bg-[#DA3633] text-white' : 'bg-[#D29922] text-[#0A1628]'}`}>
                  {c.difficulty}
                </span>
                <span className="px-2 py-1 bg-black/60 backdrop-blur-md rounded-md text-[10px] font-bold uppercase">{c.category}</span>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col font-tajawal">
              <h3 className="text-xl font-bold mb-2 group-hover:text-[#00D9FF] transition-colors">{c.title}</h3>
              <p className="text-sm text-[#8B949E] mb-6 line-clamp-2">{c.description}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="flex flex-col items-center gap-1">
                  <Clock size={16} className="text-[#8B949E]" />
                  <span className="text-[10px] font-bold">{c.timeLimit} min</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Target size={16} className="text-[#8B949E]" />
                  <span className="text-[10px] font-bold">85% Accuracy</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Star size={16} className="text-[#D29922]" />
                  <span className="text-[10px] font-bold">{c.xpReward} XP</span>
                </div>
              </div>
              
              <Link 
                to={`/case/${c.id}`}
                className="mt-auto w-full py-3 bg-[#1A2642] hover:bg-[#00D9FF] hover:text-[#0A1628] rounded-xl font-bold text-center transition-all border border-[#30363D] hover:border-[#00D9FF]"
              >
                Start Case
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
