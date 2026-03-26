/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, ChevronRight, Clock, Users, Sparkles } from 'lucide-react';
import { courses } from '../data/mockData';

export default function Learn() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white pb-24 max-w-md mx-auto">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl px-6 py-4">
        <div className="relative flex items-center bg-gray-50 rounded-xl px-4 py-3 group focus-within:bg-white focus-within:ring-2 focus-within:ring-teal-400 transition-all">
          <Search className="w-5 h-5 text-gray-400 mr-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索技能，如'用AI写邮件'"
            className="w-full bg-transparent border-none focus:ring-0 text-base p-0"
          />
        </div>
      </header>

      <main className="px-6 pt-4 space-y-10">
        <section>
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">为你推荐</h2>
            <button className="text-teal-500 text-sm font-bold hover:underline">查看全部</button>
          </div>
          
          <div className="space-y-4">
            {filteredCourses.filter(c => c.type === 'recommended').map((course) => (
              <div key={course.id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-teal-400 transition-colors group cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 pr-4">
                    <h3 className="font-bold text-gray-900 mb-2 leading-snug group-hover:text-teal-500 transition-colors">
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-gray-400 font-medium">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        使用中
                      </div>
                    </div>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">
                    {course.id === 1 ? '📝' : '🧠'}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-teal-400 rounded-full transition-all duration-1000" 
                      style={{ width: `${course.progress}%` }} 
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-black text-gray-400 uppercase tracking-widest">
                    <span>进度 {course.progress}%</span>
                    <span>已学 {Math.floor(course.progress * 0.1)} 课时</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight mb-6">人类优势课</h2>
          <div className="space-y-4">
            {courses.filter(c => c.type === 'human-advantage').map((course) => (
              <div key={course.id} className="bg-teal-50 border-l-4 border-teal-400 rounded-r-2xl p-6 relative overflow-hidden group cursor-pointer">
                <div className="absolute top-0 right-0 w-24 h-24 bg-teal-400/5 rounded-full -mr-12 -mt-12 blur-2xl" />
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <span className="inline-block bg-teal-400/10 text-teal-600 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest mb-3">
                      Core Skill
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{course.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{course.description}</p>
                  </div>
                  <Sparkles className="w-6 h-6 text-teal-400" />
                </div>
                
                <div className="flex items-center justify-between mt-6">
                  <button className="bg-teal-400 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-teal-500 transition-all active:scale-95">
                    立即开始
                  </button>
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                        <img 
                          src={`https://picsum.photos/seed/user${i}/100/100`} 
                          alt="User" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-gray-400">
                      +12
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4">技能进阶路径</h2>
          <div className="space-y-3">
            {[
              { title: '批判性思考强化', level: 2, status: '已解锁', icon: '💡' },
              { title: '复杂情绪协调', level: 3, status: '待解锁', icon: '🔒' },
            ].map((path, i) => (
              <div key={i} className={`flex items-center justify-between p-5 bg-gray-50 rounded-2xl group cursor-pointer ${path.status === '待解锁' ? 'opacity-60' : ''}`}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-xl">
                    {path.icon}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{path.title}</p>
                    <p className="text-xs text-gray-400 font-medium">Lvl {path.level} • {path.status}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300 group-hover:translate-x-1 transition-transform" />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
