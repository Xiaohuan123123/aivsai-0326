/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Heart, CloudRain, HelpCircle, Flame, BatteryWarning, Circle, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const emotions = [
  { id: 'panic', label: '恐慌', icon: Heart, color: 'text-red-400' },
  { id: 'anxiety', label: '焦虑', icon: CloudRain, color: 'text-orange-400' },
  { id: 'lost', label: '迷茫', icon: HelpCircle, color: 'text-blue-400' },
  { id: 'angry', label: '愤怒', icon: Flame, color: 'text-red-500' },
  { id: 'weak', label: '无力', icon: BatteryWarning, color: 'text-gray-400' },
  { id: 'calm', label: '平静', icon: Circle, color: 'text-teal-400' },
];

export default function SOS() {
  const navigate = useNavigate();
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isBreathing) return;

    let timer: NodeJS.Timeout;
    const runCycle = () => {
      setBreathPhase('inhale');
      timer = setTimeout(() => {
        setBreathPhase('hold');
        timer = setTimeout(() => {
          setBreathPhase('exhale');
          timer = setTimeout(runCycle, 8000);
        }, 7000);
      }, 4000);
    };

    runCycle();
    return () => clearTimeout(timer);
  }, [isBreathing]);

  return (
    <div className="min-h-screen bg-gray-900 text-white max-w-md mx-auto relative overflow-hidden">
      <header className="flex items-center justify-between px-6 py-4">
        <button onClick={() => navigate('/')} className="p-2 -ml-2 hover:bg-gray-800 rounded-full transition-colors">
          <X className="w-6 h-6 text-gray-400" />
        </button>
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-0.5">{time}</span>
          <h1 className="text-lg font-bold tracking-tight">现在感觉如何？</h1>
        </div>
        <div className="w-10" />
      </header>

      <main className="px-6 pt-8">
        <div className="grid grid-cols-2 gap-4">
          {emotions.map((emotion) => (
            <button
              key={emotion.id}
              onClick={() => setSelectedEmotion(emotion.id)}
              className={`h-32 flex flex-col items-center justify-center rounded-2xl transition-all duration-300 ${
                selectedEmotion === emotion.id
                  ? 'bg-teal-400 text-gray-900 scale-105'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <emotion.icon className={`w-8 h-8 mb-3 ${selectedEmotion === emotion.id ? 'text-gray-900' : emotion.color}`} />
              <span className="text-sm font-bold">{emotion.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {selectedEmotion && !isBreathing && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="mt-12 bg-gray-800 rounded-t-[32px] p-8 -mx-6 min-h-[400px]"
            >
              <div className="w-12 h-1 bg-gray-700 rounded-full mx-auto mb-8" />
              <div className="flex items-start justify-between mb-8">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold">4-7-8 呼吸法</h2>
                  <p className="text-gray-400 text-sm">1分钟缓解急性焦虑</p>
                </div>
                <button
                  onClick={() => setIsBreathing(true)}
                  className="bg-teal-400 text-gray-900 p-4 rounded-full transition-transform active:scale-90"
                >
                  <Play className="w-6 h-6 fill-current" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold">1</div>
                  <p className="text-sm">吸气 4 秒，感受能量进入</p>
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold">2</div>
                  <p className="text-sm">保持 7 秒，让身心沉静</p>
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold">3</div>
                  <p className="text-sm">呼气 8 秒，释放所有压力</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isBreathing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-gray-900 flex flex-col items-center justify-center p-6"
            >
              <button
                onClick={() => setIsBreathing(false)}
                className="absolute top-6 right-6 p-2 hover:bg-gray-800 rounded-full transition-colors"
              >
                <X className="w-8 h-8 text-gray-500" />
              </button>

              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: breathPhase === 'inhale' ? 1.5 : breathPhase === 'hold' ? 1.5 : 1,
                  }}
                  transition={{
                    duration: breathPhase === 'inhale' ? 4 : breathPhase === 'hold' ? 0 : 8,
                    ease: "easeInOut"
                  }}
                  className="w-48 h-48 rounded-full bg-teal-400/20 border border-teal-400/40"
                />
                <div className="absolute text-2xl font-bold text-teal-400 tracking-widest">
                  {breathPhase === 'inhale' ? '吸气' : breathPhase === 'hold' ? '保持' : '呼气'}
                </div>
              </div>

              <p className="mt-12 text-gray-500 text-sm font-bold tracking-widest uppercase">跟随圆环节奏</p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-10">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-400 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
