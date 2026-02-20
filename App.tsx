
import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { Dashboard } from './pages/Dashboard';
import { PACSViewerPage } from './pages/PACSViewerPage';
import { ExamCenter } from './pages/ExamCenter';
import { CaseSimulation } from './pages/CaseSimulation';
import { Portfolio } from './pages/Portfolio';
import { VendorHub } from './pages/VendorHub';
import { PositioningGuide } from './pages/PositioningGuide';
import { PositionDetail } from './pages/PositionDetail';
import { VirtualXRayRoom } from './pages/VirtualXRayRoom';
import { AIMentorPanel } from './components/ai/AIMentorPanel';
import { AnimatePresence, motion } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';

// Fix: Casting motion components to any to bypass environment-specific TypeScript errors
const MotionDiv = motion.div as any;

const App: React.FC = () => {
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMentorOpen, setMentorOpen] = useState(false);
  const location = useLocation();

  const pageVariants = {
    initial: { opacity: 0, x: -20 },
    enter: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 }
  };

  return (
    <LanguageProvider>
      <div className="flex h-screen overflow-hidden bg-[#0D1117] text-white">
        <Sidebar 
          collapsed={isSidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!isSidebarCollapsed)} 
        />
        
        <div className="flex flex-col flex-1 relative min-w-0">
          <TopBar onToggleMentor={() => setMentorOpen(!isMentorOpen)} />
          
          <main className="flex-1 overflow-y-auto p-0 relative">
            <AnimatePresence mode="wait">
              <MotionDiv
                key={location.pathname}
                initial="initial"
                animate="enter"
                exit="exit"
                variants={pageVariants}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/viewer" element={<PACSViewerPage />} />
                  <Route path="/cases" element={<ExamCenter />} />
                  <Route path="/case/:id" element={<CaseSimulation />} />
                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/vendor" element={<VendorHub />} />
                  <Route path="/guide" element={<PositioningGuide />} />
                  <Route path="/position/:id" element={<PositionDetail />} />
                  <Route path="/virtual-xray-room" element={<VirtualXRayRoom />} />
                </Routes>
              </MotionDiv>
            </AnimatePresence>

            <AIMentorPanel 
              isOpen={isMentorOpen} 
              onClose={() => setMentorOpen(false)} 
            />
          </main>
        </div>
      </div>
    </LanguageProvider>
  );
};

export default App;
