
import React, { useState } from 'react';
import { Grade, Topic } from '../types';
import { generateInitiatives } from '../services/geminiService';

interface Props {
  onGenerated: (items: any[]) => void;
}

const Generator: React.FC<Props> = ({ onGenerated }) => {
  const [keywords, setKeywords] = useState('');
  const [grade, setGrade] = useState<Grade>(Grade.Grade6);
  // Fix: Property 'Programming' does not exist on type 'typeof Topic'. Using Topic.CD_F as a valid default.
  const [topic, setTopic] = useState<Topic>(Topic.CD_F);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const results = await generateInitiatives(keywords, grade, topic);
      // Map basic results to our InitiativeTitle format for the list
      const formatted = results.map((r: any, index: number) => ({
        id: `gen-${Date.now()}-${index}`,
        title: r.title,
        description: r.description,
        grade,
        topic
      }));
      onGenerated(formatted);
    } catch (err) {
      alert('Có lỗi xảy ra khi tạo ý tưởng. Vui lòng thử lại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 shadow-xl text-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-white/20 rounded-lg">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold">AI Tạo Ý Tưởng Mới</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wider opacity-80">Khối lớp</label>
          <select 
            value={grade}
            onChange={(e) => setGrade(e.target.value as Grade)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            {Object.values(Grade).map(g => <option key={g} value={g} className="text-slate-800">{g}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wider opacity-80">Chủ đề chính</label>
          <select 
             value={topic}
             onChange={(e) => setTopic(e.target.value as Topic)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            {Object.values(Topic).map(t => <option key={t} value={t} className="text-slate-800">{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1 uppercase tracking-wider opacity-80">Từ khóa (tùy chọn)</label>
          <input 
            type="text"
            placeholder="VD: Canva, ChatGPT, Scratch..."
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
        </div>
      </div>

      <button 
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-white text-indigo-700 font-bold py-3 rounded-lg hover:bg-opacity-90 transition-all flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-indigo-700 border-t-transparent"></div>
            Đang suy nghĩ...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Tạo 5 gợi ý ngay
          </>
        )}
      </button>
      <p className="text-[10px] mt-3 text-center opacity-60">
        AI sẽ dựa trên chương trình GDPT 2018 và các xu hướng công nghệ mới nhất để gợi ý cho bạn.
      </p>
    </div>
  );
};

export default Generator;
