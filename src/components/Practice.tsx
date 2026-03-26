/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, Send, Sparkles, User, Bot, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { scenarios } from '../data/mockData';

interface Message {
  id: number;
  text: string;
  sender: 'ai' | 'user';
  feedback?: string;
}

export default function Practice() {
  const navigate = useNavigate();
  const [selectedScenario, setSelectedScenario] = useState<typeof scenarios[0] | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [showResult, setShowResult] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedScenario) {
      setMessages(selectedScenario.aiMessages.map(m => ({ ...m, id: Date.now() + Math.random() })));
    }
  }, [selectedScenario]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: inputText,
      sender: 'user',
      feedback: inputText.length < 20 ? '这个回应有点防御，试试强调你的独特经验' : undefined
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Mock AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: Date.now() + 1,
        text: "听起来很有道理，但如果我坚持认为AI更划算呢？你如何证明你的'深度洞察'能带来实际的ROI？",
        sender: 'ai'
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  if (!selectedScenario) {
    return (
      <div className="min-h-screen bg-white max-w-md mx-auto p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-8 mt-12">选择演练场景</h1>
        <div className="space-y-4">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => setSelectedScenario(scenario)}
              className="w-full text-left p-6 bg-gray-50 rounded-2xl border border-transparent hover:border-teal-400 transition-all group"
            >
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-teal-500 transition-colors">{scenario.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{scenario.description}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto relative">
      <header className="fixed top-0 w-full max-w-md z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={() => setSelectedScenario(null)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-gray-900" />
          </button>
          <div className="flex flex-col items-center">
            <h1 className="text-sm font-bold text-gray-900">场景演练</h1>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{selectedScenario.title}</span>
          </div>
          <button 
            onClick={() => setShowResult(true)}
            className="text-xs font-bold text-teal-500 px-3 py-1 bg-teal-50 rounded-full"
          >
            完成
          </button>
        </div>
      </header>

      <main ref={scrollRef} className="flex-1 pt-20 pb-32 px-4 space-y-6 overflow-y-auto hide-scrollbar">
        <div className="flex justify-center my-6">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
            Today {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'} space-y-2`}>
            <div className={`flex items-end gap-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'user' ? 'bg-teal-400' : 'bg-gray-200'}`}>
                {msg.sender === 'user' ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-gray-500" />}
              </div>
              <div className={`p-4 rounded-2xl ${
                msg.sender === 'user' 
                  ? 'bg-gray-900 text-white rounded-tr-none' 
                  : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
              }`}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
              </div>
            </div>
            {msg.feedback && (
              <div className="max-w-[80%] bg-orange-50 border border-orange-100 p-3 rounded-xl flex items-start gap-2 animate-in fade-in slide-in-from-bottom-2">
                <Sparkles className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <p className="text-xs text-orange-700 font-medium leading-relaxed">{msg.feedback}</p>
              </div>
            )}
          </div>
        ))}
      </main>

      <footer className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 p-4">
        <div className="flex items-end gap-3">
          <div className="flex-1 bg-gray-50 rounded-2xl px-4 py-3 min-h-[52px] flex items-center">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="输入你的回应..."
              className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm resize-none max-h-24"
              rows={1}
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center active:scale-90 transition-all disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </footer>

      {showResult && (
        <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-sm rounded-[32px] p-8 flex flex-col items-center animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-teal-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">应对完成</h2>
            <p className="text-gray-400 text-sm mb-8 text-center">系统已根据您的多轮对话生成深度评估</p>
            
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500">逻辑清晰</span>
              <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500">情绪稳定</span>
              <span className="bg-orange-50 text-orange-500 px-3 py-1 rounded-full text-xs font-bold">可优化</span>
            </div>

            <div className="w-full space-y-3">
              <button 
                onClick={() => { setShowResult(false); setSelectedScenario(null); }}
                className="w-full py-4 bg-teal-400 text-white font-bold rounded-xl active:scale-95 transition-all"
              >
                保存记录
              </button>
              <button 
                onClick={() => { setShowResult(false); setMessages(selectedScenario.aiMessages); }}
                className="w-full py-4 bg-gray-50 text-gray-500 font-bold rounded-xl active:scale-95 transition-all"
              >
                再练一次
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
