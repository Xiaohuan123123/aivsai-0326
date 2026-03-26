/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Info, ArrowRight, Activity } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const [occupation, setOccupation] = useState(localStorage.getItem('occupation') || '');
  const [anxietyLevel, setAnxietyLevel] = useState(localStorage.getItem('anxietyLevel') || '偶尔');

  useEffect(() => {
    localStorage.setItem('occupation', occupation);
    localStorage.setItem('anxietyLevel', anxietyLevel);
  }, [occupation, anxietyLevel]);

  const handleGoToReport = () => {
    if (occupation.trim()) {
      navigate('/report');
    }
  };

  return (
    <div className="flex flex-col items-center px-6 pt-12 pb-24 max-w-md mx-auto min-h-screen bg-white">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">你今天感觉怎么样？</h1>
        <div className="w-12 h-1 bg-teal-400/40 rounded-full mx-auto" />
      </div>

      <div className="w-full space-y-8">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">你的职业身份</label>
          <div className="relative">
            <input
              type="text"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              placeholder="输入你的职业，如产品经理"
              className="w-full h-14 px-4 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-teal-400 focus:border-teal-400 focus:bg-white transition-all outline-none"
            />
            <Briefcase className="absolute right-4 top-1/2 -translate-y-1/2 text-teal-400/60 w-5 h-5" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400">最近担心被 AI 替代？</p>
            <Info className="w-4 h-4 text-teal-400" />
          </div>
          <div className="flex gap-2 p-1 bg-gray-50 rounded-xl">
            {['经常', '偶尔', '很少'].map((level) => (
              <button
                key={level}
                onClick={() => setAnxietyLevel(level)}
                className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${
                  anxietyLevel === level
                    ? 'bg-teal-400 text-white shadow-sm'
                    : 'bg-white text-gray-500 border border-transparent hover:border-gray-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-4 space-y-4">
          <button
            onClick={handleGoToReport}
            disabled={!occupation.trim()}
            className={`w-full h-14 bg-gray-900 text-white font-bold rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 ${
              !occupation.trim() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-800'
            }`}
          >
            查看我的风险报告
            <Activity className="w-5 h-5" />
          </button>

          <button
            onClick={() => navigate('/sos')}
            className="w-full text-center text-gray-500 text-sm font-medium underline underline-offset-4 hover:text-teal-400 transition-colors flex items-center justify-center gap-1 group"
          >
            我需要现在聊聊
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="mt-auto pt-12 opacity-20 pointer-events-none">
        <div className="flex gap-4">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-teal-400 to-blue-400 blur-3xl" />
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-orange-400 to-teal-400 blur-2xl" />
        </div>
      </div>
    </div>
  );
}
