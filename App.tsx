import React from 'react';
import { useState } from 'react';
import { QuizType } from './types';
import QuizMcq from './components/QuizMcq';
import QuizSound from './components/QuizSound';
import QuizReading from './components/QuizReading';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<QuizType>('mcq');

  const renderContent = () => {
    // The onFinish prop is no longer needed as the sidebar is removed.
    // Quiz components will still save scores to localStorage independently.
    switch (activeTab) {
      case 'mcq':
        return <QuizMcq />;
      case 'sound':
        return <QuizSound />;
      case 'reading':
        return <QuizReading />;
      default:
        return <QuizMcq />;
    }
  };

  const TabButton: React.FC<{ tabName: QuizType; label: string }> = ({ tabName, label }) => {
    const isActive = activeTab === tabName;
    return (
      <button
        onClick={() => setActiveTab(tabName)}
        className={`px-3 py-2 rounded-lg border border-transparent transition-colors ${
          isActive ? 'bg-[#0077b6] text-white' : 'bg-[#f0fbff] hover:bg-[#d6f5ff]'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="p-4 sticky top-0 z-50 bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#ef9bbf] to-[#ffd6e8] flex items-center justify-center text-4xl shadow-md">🌸</div>
            <div>
              <h1 className="text-lg font-bold text-[#0077b6]">Trắc nghiệm Anh văn 8 – Ôn GK</h1>
              <p className="text-sm text-gray-600"><strong className="text-[#ef9bbf]">kiều ninh</strong></p>
            </div>
          </div>
          <div className="hidden sm:block text-right bg-gradient-to-r from-[#ffd6e8] to-[#fbe6ff] p-2 px-4 rounded-lg text-[#6e1a46] font-semibold">
            Bạn làm tốt lắm! ✨ Giữ nụ cười và tiến bước! 💪
          </div>
        </div>
      </header>

      <main className="flex-grow max-w-4xl w-full mx-auto p-4">
        <div className="bg-white p-4 rounded-xl shadow-md">
          <div className="flex items-center gap-2 mb-4 border-b pb-3">
            <TabButton tabName="mcq" label="1. Trắc nghiệm" />
            <TabButton tabName="sound" label="2. ĐỌC (âm)" />
            <TabButton tabName="reading" label="3. Đọc hiểu" />
          </div>
          {renderContent()}
        </div>
      </main>

      <footer className="text-center text-gray-500 py-5 text-sm">
        © <strong className="text-[#ef9bbf]">kiều ninh</strong> • Chúc bạn học tốt & luôn vui vẻ! 🌟
      </footer>
    </div>
  );
};

export default App;