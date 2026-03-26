/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, AlertTriangle, Shield, Sparkles } from 'lucide-react';
import { riskAssessment } from '../data/mockData';
import { getRiskColor, getRiskBgColor } from '../utils/helpers';

export default function RiskReport() {
  const navigate = useNavigate();
  const [displayScore, setDisplayScore] = useState(0);
  const targetScore = riskAssessment.score;

  useEffect(() => {
    let start = 0;
    const duration = 1000;
    const increment = targetScore / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= targetScore) {
        setDisplayScore(targetScore);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [targetScore]);

  const riskLevelText = useMemo(() => {
    if (targetScore < 30) return '低风险';
    if (targetScore < 70) return '中等风险';
    return '高风险';
  }, [targetScore]);

  // Calculate SVG arc for semi-circle
  const radius = 90;
  const circumference = Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="min-h-screen bg-gray-50 pb-24 max-w-md mx-auto">
      <header className="fixed top-0 w-full max-w-md z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-gray-900" />
          </button>
          <h1 className="text-lg font-bold text-gray-900">你的 AI 替代风险</h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="pt-20 px-6 space-y-8">
        <section className="text-center py-8 space-y-4">
          <div className="relative w-64 h-32 mx-auto overflow-hidden">
            <svg className="w-64 h-64 -rotate-180" viewBox="0 0 200 200">
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="#F3F4F6"
                strokeWidth="16"
                strokeDasharray={circumference}
                strokeDashoffset="0"
                strokeLinecap="round"
              />
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={targetScore < 30 ? '#4ECDC4' : targetScore < 70 ? '#FB923C' : '#FF6B6B'}
                strokeWidth="16"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute bottom-0 left-0 w-full flex flex-col items-center">
              <span className={`text-6xl font-black ${getRiskColor(targetScore)}`}>{displayScore}%</span>
            </div>
          </div>
          
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-gray-900">{riskLevelText}</h2>
            <p className="text-sm text-gray-500 font-medium">低于同行业 68% 的人</p>
          </div>
        </section>

        <section className="bg-white border border-gray-200 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-400/5 rounded-full -mr-16 -mt-16 blur-3xl" />
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-500 mb-3 block">Insight</span>
          <p className="text-gray-700 leading-relaxed text-sm">
            你的核心竞争力在于<span className="font-bold text-teal-500">复杂人际决策</span>。尽管数据分析技能面临54%的自动化风险，但你的情感化沟通仍是 AI 难以跨越的屏障。
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">需关注的技能</h3>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          <div className="space-y-3">
            {riskAssessment.skills.filter(s => s.type === 'vulnerable').map((skill, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white border border-gray-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-gray-800">{skill.name}</span>
                </div>
                <span className="text-sm font-bold text-red-400">替代率 {skill.risk}%</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">你的安全区</h3>
            <div className="h-px flex-1 bg-gray-200" />
          </div>
          <div className="space-y-3">
            {riskAssessment.skills.filter(s => s.type === 'safe').map((skill, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-teal-50/50 border border-teal-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-500">
                    <Shield className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-gray-800">{skill.name}</span>
                </div>
                <span className="px-3 py-1 bg-teal-500 text-white text-[10px] font-bold rounded-lg uppercase tracking-wider">
                  {skill.tag}
                </span>
              </div>
            ))}
          </div>
        </section>

        <button
          onClick={() => navigate('/learn')}
          className="w-full py-4 bg-white border-2 border-gray-900 text-gray-900 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-all active:scale-95"
        >
          生成我的学习计划
          <Sparkles className="w-5 h-5" />
        </button>
      </main>
    </div>
  );
}
