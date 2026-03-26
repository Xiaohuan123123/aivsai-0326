/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home as HomeIcon, BookOpen, MessageSquare, User, Plus } from 'lucide-react';
import Home from './components/Home';
import RiskReport from './components/RiskReport';
import SOS from './components/SOS';
import Learn from './components/Learn';
import Practice from './components/Practice';
import Profile from './components/Profile';
import AddMomentModal from './components/AddMomentModal';

function BottomNav() {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  // Don't show nav on SOS page (immersive)
  if (location.pathname === '/sos') return null;

  const handleAddMoment = (newMoment: { description: string; tag: string }) => {
    const saved = localStorage.getItem('human_moments');
    const moments = saved ? JSON.parse(saved) : [];
    const moment = {
      id: Date.now(),
      date: '今天 ' + new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false }),
      description: newMoment.description,
      tag: newMoment.tag,
      timestamp: Date.now(),
    };
    localStorage.setItem('human_moments', JSON.stringify([moment, ...moments]));
    // Force refresh if on profile page
    if (location.pathname === '/profile') {
      window.location.reload();
    }
  };

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-t border-gray-100 px-6 pb-8 pt-3 flex justify-between items-center max-w-md mx-auto">
        <Link to="/" className={`flex flex-col items-center gap-1 ${isActive('/') ? 'text-teal-500' : 'text-gray-400'}`}>
          <HomeIcon className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">首页</span>
        </Link>
        <Link to="/learn" className={`flex flex-col items-center gap-1 ${isActive('/learn') ? 'text-teal-500' : 'text-gray-400'}`}>
          <BookOpen className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">学习</span>
        </Link>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-14 h-14 bg-gray-900 text-white rounded-full flex items-center justify-center -mt-10 border-4 border-white shadow-xl active:scale-90 transition-transform"
        >
          <Plus className="w-8 h-8" />
        </button>

        <Link to="/practice" className={`flex flex-col items-center gap-1 ${isActive('/practice') ? 'text-teal-500' : 'text-gray-400'}`}>
          <MessageSquare className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">演练</span>
        </Link>
        <Link to="/profile" className={`flex flex-col items-center gap-1 ${isActive('/profile') ? 'text-teal-500' : 'text-gray-400'}`}>
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold uppercase tracking-widest">我的</span>
        </Link>
      </nav>

      <AddMomentModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddMoment} 
      />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <div className="bg-gray-50 min-h-screen font-sans selection:bg-teal-100 selection:text-teal-900">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report" element={<RiskReport />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <BottomNav />
      </div>
    </Router>
  );
}
