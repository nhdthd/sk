
import React, { useState, useMemo } from 'react';
import { INITIAL_TITLES, CATEGORIES } from './constants';
import { InitiativeTitle } from './types';
import InitiativeCard from './components/InitiativeCard';
import Generator from './components/Generator';

const App: React.FC = () => {
  const [titles, setTitles] = useState<InitiativeTitle[]>(INITIAL_TITLES);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTitles = useMemo(() => {
    let result = titles;
    
    // Filter by Category
    const categoryObj = CATEGORIES.find(c => c.id === activeCategory);
    if (categoryObj && categoryObj.topic) {
      result = result.filter(t => t.topic === categoryObj.topic);
    }

    // Filter by Search
    if (searchTerm.trim()) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(t => 
        t.title.toLowerCase().includes(lowerSearch) || 
        t.description.toLowerCase().includes(lowerSearch)
      );
    }

    return result;
  }, [titles, activeCategory, searchTerm]);

  const handleNewTitles = (newTitles: InitiativeTitle[]) => {
    setTitles(prev => [...newTitles, ...prev]);
    setActiveCategory('all');
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation / Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-lg">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 leading-tight">IT Genius</h1>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Sáng kiến kinh nghiệm</p>
            </div>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="text-blue-600">Khám phá</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Hướng dẫn viết</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Cộng đồng</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Kho Ý Tưởng <span className="text-blue-600">Sáng Kiến Kinh Nghiệm</span> Tin Học
              </h2>
              <p className="text-lg text-slate-600 mb-8 max-w-lg">
                Hỗ trợ giáo viên Trung học cơ sở tìm kiếm và phát triển các đề tài sáng kiến đúng chuẩn, mang tính thực tiễn cao và ứng dụng công nghệ hiện đại.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Đúng chuẩn cấu trúc
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Mới nhất 2024 - 2025
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/3">
              <Generator onGenerated={handleNewTitles} />
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeCategory === cat.id 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm ý tưởng..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full md:w-64 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <svg className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {filteredTitles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTitles.map(item => (
                <InitiativeCard key={item.id} initiative={item} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
              <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Không tìm thấy ý tưởng phù hợp</h3>
              <p className="text-slate-500 max-w-sm mx-auto">
                Hãy thử thay đổi từ khóa tìm kiếm hoặc sử dụng tính năng AI để tạo ra những đề tài hoàn toàn mới.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-10 border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm">
            &copy; 2024 IT Genius - Chuyên trang hỗ trợ giáo viên Tin học. Thiết kế chuyên nghiệp cho giáo dục.
          </p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="text-slate-400 hover:text-blue-600 text-xs">Chính sách bảo mật</a>
            <a href="#" className="text-slate-400 hover:text-blue-600 text-xs">Điều khoản sử dụng</a>
            <a href="#" className="text-slate-400 hover:text-blue-600 text-xs">Liên hệ hỗ trợ</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
