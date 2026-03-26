/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Plus, ChevronRight, Sparkles } from 'lucide-react';
import { defaultMoments } from '../data/mockData';
import { polarToCartesian } from '../utils/helpers';
import AddMomentModal from './AddMomentModal';

const dimensions = [
  { label: '创意', value: 85 },
  { label: '共情', value: 90 },
  { label: '逻辑', value: 70 },
  { label: '决策', value: 75 },
  { label: '策略', value: 65 },
  { label: '沟通', value: 80 },
];

const aiBaseline = [60, 40, 95, 50, 85, 45];

export default function Profile() {
  const [moments, setMoments] = useState(() => {
    const saved = localStorage.getItem('human_moments');
    return saved ? JSON.parse(saved) : defaultMoments;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('human_moments', JSON.stringify(moments));
  }, [moments]);

  const handleAddMoment = (newMoment: { description: string; tag: string }) => {
    const moment = {
      id: Date.now(),
      date: '今天 ' + new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false }),
      description: newMoment.description,
      tag: newMoment.tag,
      timestamp: Date.now(),
    };
    setMoments([moment, ...moments]);
  };

  const generateRadarPath = (data: number[], radius: number) => {
    const points = data.map((val, i) => {
      const angle = (i * 360) / data.length;
      const { x, y } = polarToCartesian(100, 100, (val / 100) * radius, angle);
      return `${x},${y}`;
    });
    return `M ${points.join(' L ')} Z`;
  };

  return (
    <div className="min-h-screen bg-white pb-32 max-w-md mx-auto">
      <header className="px-6 pt-8 pb-4">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">你的能力图谱</h1>
      </header>

      <main className="px-6 space-y-12">
        <section className="flex flex-col items-center">
          <div className="relative w-full aspect-square max-w-[300px]">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 200 200">
              {/* Grid Hexagons */}
              {[1, 0.75, 0.5, 0.25].map((scale) => (
                <path
                  key={scale}
                  d={generateRadarPath([100, 100, 100, 100, 100, 100], 80 * scale)}
                  className="stroke-gray-100 fill-none"
                  strokeWidth="1"
                />
              ))}
              {/* Axes */}
              {[0, 60, 120, 180, 240, 300].map((angle) => {
                const { x, y } = polarToCartesian(100, 100, 80, angle);
                return <line key={angle} x1="100" y1="100" x2={x} y2={y} className="stroke-gray-100" strokeWidth="1" />;
              })}
              {/* AI Baseline */}
              <path
                d={generateRadarPath(aiBaseline, 80)}
                className="stroke-gray-300 fill-none"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              {/* User Data */}
              <path
                d={generateRadarPath(dimensions.map(d => d.value), 80)}
                className="stroke-teal-400 fill-teal-400/20"
                strokeWidth="2.5"
              />
              {/* Labels */}
              {dimensions.map((dim, i) => {
                const angle = (i * 360) / dimensions.length;
                const { x, y } = polarToCartesian(100, 100, 95, angle);
                return (
                  <text
                    key={dim.label}
                    x={x}
                    y={y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="text-[10px] font-black fill-gray-400 uppercase tracking-widest"
                  >
                    {dim.label}
                  </text>
                );
              })}
            </svg>
          </div>
          <div className="mt-8 text-center space-y-2">
            <p className="text-sm font-bold text-gray-500 tracking-widest uppercase">优势指数平衡度 84%</p>
            <div className="flex justify-center gap-2">
              <div className="w-8 h-1 bg-teal-400 rounded-full" />
              <div className="w-8 h-1 bg-gray-100 rounded-full" />
              <div className="w-8 h-1 bg-gray-100 rounded-full" />
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">本周人类时刻</h2>
            <Sparkles className="w-5 h-5 text-teal-400" />
          </div>
          
          <div className="space-y-4">
            {moments.map((moment: any) => (
              <div key={moment.id} className="flex gap-4 group cursor-pointer">
                <div className="w-16 pt-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
                    {moment.date.split(' ')[0]}
                    <br />
                    {moment.date.split(' ')[1]}
                  </span>
                </div>
                <div className="flex-1 bg-white border border-gray-100 rounded-2xl p-5 hover:border-teal-400/30 transition-all group-hover:bg-gray-50">
                  <p className="text-sm text-gray-800 leading-relaxed mb-3">{moment.description}</p>
                  <span className="inline-block bg-teal-50 text-teal-600 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
                    {moment.tag}
                  </span>
                </div>
              </div>
            ))}

            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center gap-2 text-gray-400 hover:text-teal-500 hover:border-teal-200 transition-all active:scale-[0.98]"
            >
              <Plus className="w-5 h-5" />
              <span className="text-sm font-bold">记录新时刻</span>
            </button>
          </div>
        </section>
      </main>

      <AddMomentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleAddMoment}
      />
    </div>
  );
}
