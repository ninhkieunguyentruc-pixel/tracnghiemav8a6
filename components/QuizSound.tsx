import React from 'react';
import { useState, useEffect } from 'react';
import { soundQuestions } from '../constants';
import { SoundQuestion } from '../types';

interface QuizSoundProps {
  onFinish?: () => void;
}

const QuizSound: React.FC<QuizSoundProps> = ({ onFinish }) => {
  const [questions, setQuestions] = useState<SoundQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isFinished, setIsFinished] = useState(false);
  const [isStarted, setIsStarted] = useState(false);

  useEffect(() => {
    setQuestions([...soundQuestions].sort(() => Math.random() - 0.5));
  }, [isStarted]);

  const handleStart = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsFinished(false);
    setIsStarted(true);
  };
  
  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    const isCorrect = answerIndex === questions[currentIndex].answer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        setIsFinished(true);
        try {
            const finalScore = score + (isCorrect ? 1 : 0);
            const record = { score: finalScore, total: questions.length, time: new Date().toISOString() };
            localStorage.setItem('kn_quiz_sound', JSON.stringify(record));
            onFinish?.();
        } catch (e) {
            console.error("Failed to save score to localStorage", e);
        }
      }
    }, 1500);
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Trình duyệt của bạn không hỗ trợ chức năng đọc văn bản.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    speechSynthesis.cancel();
    speechSynthesis.speak(utterance);
  };

  const SmallButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string }> = ({ onClick, children, className }) => (
    <button onClick={onClick} className={`px-3 py-2 rounded-lg bg-[#f0f6f8] border border-[#e8f3f6] hover:bg-[#e0eff3] transition-colors text-sm ${className}`}>
      {children}
    </button>
  );

  if (!isStarted) {
    return (
      <div>
        <div className="p-3 bg-amber-50 rounded-lg mb-4">
            <h3 className="font-bold text-amber-800">Phần 2 — Find the word which has a different sound</h3>
            <p className="text-sm text-gray-600 mt-1">Nhấn vào chữ để chọn đáp án, hoặc bấm nút ĐỌC để nghe.</p>
        </div>
        <div className="flex gap-2">
          <SmallButton onClick={handleStart}>▶️ Bắt đầu phần 2</SmallButton>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="text-center p-4 bg-amber-50 rounded-lg">
        <h3 className="text-2xl font-bold text-[#0077b6]">🎯 Hoàn thành phần 2</h3>
        <p className="text-xl my-3">Bạn đúng <strong className="text-2xl">{score}</strong> / {questions.length} câu.</p>
        <div className="flex gap-2 justify-center">
            <SmallButton onClick={handleStart}>🔁 Làm lại</SmallButton>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <SmallButton onClick={() => speakText(currentQuestion.textToSpeak)} className="bg-[#fff7e6] border-[#ffeecf] hover:bg-[#ffefc8]">🔊 Đọc</SmallButton>
        <SmallButton onClick={handleStart}>🔁 Làm lại</SmallButton>
      </div>

      <div className="mb-2 text-sm text-gray-500">Câu {currentIndex + 1} / {questions.length} &nbsp; | &nbsp; Điểm: {score}</div>
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <div className="font-bold text-lg mb-4 text-gray-800" dangerouslySetInnerHTML={{__html: currentQuestion.q}}></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isCorrect = currentQuestion.answer === index;
            let buttonClass = 'bg-[#90e0ef] hover:bg-[#7ad8e7]';
            if (selectedAnswer !== null) {
              if (isCorrect) buttonClass = 'bg-[#06d6a0] text-white';
              else if (isSelected) buttonClass = 'bg-[#ef476f] text-white opacity-90';
              else buttonClass = 'bg-gray-200 text-gray-500';
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={selectedAnswer !== null}
                className={`p-3 rounded-lg font-semibold text-left transition-all duration-300 transform hover:-translate-y-0.5 disabled:transform-none ${buttonClass}`}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            );
          })}
        </div>
        {selectedAnswer !== null && (
          <div className="mt-4 p-3 rounded-lg bg-green-50 text-[#164a4f] italic transition-opacity duration-500">
            {selectedAnswer === currentQuestion.answer ? '✅ Chính xác! ' : '❌ Sai rồi. '}
             Từ khác là <strong>{String.fromCharCode(65 + currentQuestion.answer)}. {currentQuestion.options[currentQuestion.answer]}</strong>.
             {currentQuestion.note && <p>{currentQuestion.note}</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizSound;