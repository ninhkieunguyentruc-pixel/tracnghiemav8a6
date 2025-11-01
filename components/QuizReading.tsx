import React from 'react';
import { useState, useEffect } from 'react';
import { readingPassages } from '../constants';
import { ReadingPassage, ReadingQuestion } from '../types';

interface QuizReadingProps {
  onFinish?: () => void;
}

const QuizReading: React.FC<QuizReadingProps> = ({ onFinish }) => {
    const [passages, setPassages] = useState<ReadingPassage[]>([]);
    const [passageIndex, setPassageIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, number | null>>({});
    const [score, setScore] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const [isStarted, setIsStarted] = useState(false);

    useEffect(() => {
        setPassages([...readingPassages].sort(() => Math.random() - 0.5));
    }, [isStarted]);

    const handleStart = () => {
        setPassageIndex(0);
        setAnswers({});
        setScore(0);
        setIsFinished(false);
        setIsStarted(true);
    };

    const handleAnswer = (questionIndex: number, answerIndex: number) => {
        const key = `${passageIndex}-${questionIndex}`;
        if (answers[key] !== undefined && answers[key] !== null) return;
        
        setAnswers(prev => ({ ...prev, [key]: answerIndex }));

        const currentPassage = passages[passageIndex];
        const question = currentPassage.questions[questionIndex];
        if (answerIndex === question.answer) {
            setScore(prev => prev + 1);
        }
    };

    const SmallButton: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
        <button onClick={onClick} className="px-3 py-2 rounded-lg bg-[#f0f6f8] border border-[#e8f3f6] hover:bg-[#e0eff3] transition-colors text-sm">
            {children}
        </button>
    );
    
    const goToNextPassage = () => {
        if (passageIndex < passages.length - 1) {
            setPassageIndex(prev => prev + 1);
        } else {
            setIsFinished(true);
            const totalQuestions = passages.reduce((acc, p) => acc + p.questions.length, 0);
            const record = { score, total: totalQuestions, time: new Date().toISOString() };
            localStorage.setItem('kn_quiz_reading', JSON.stringify(record));
            onFinish?.();
        }
    };

    if (!isStarted) {
        return (
            <div>
                 <div className="p-3 bg-green-50 rounded-lg mb-4">
                    <h3 className="font-bold text-green-800">Phần 3 — Đọc hiểu</h3>
                    <p className="text-sm text-gray-600 mt-1">Đọc đoạn văn và trả lời các câu hỏi bên dưới.</p>
                </div>
                <div className="flex gap-2">
                    <SmallButton onClick={handleStart}>▶️ Bắt đầu phần 3</SmallButton>
                </div>
            </div>
        );
    }
    
    if (isFinished) {
        const totalQuestions = passages.reduce((acc, p) => acc + p.questions.length, 0);
        return (
            <div className="text-center p-4 bg-green-50 rounded-lg">
                <h3 className="text-2xl font-bold text-[#0077b6]">🎯 Hoàn thành phần 3</h3>
                <p className="text-xl my-3">Bạn đúng <strong className="text-2xl">{score}</strong> / {totalQuestions} câu.</p>
                <div className="flex gap-2 justify-center">
                    <SmallButton onClick={handleStart}>🔁 Làm lại</SmallButton>
                </div>
            </div>
        );
    }

    const currentPassage = passages[passageIndex];
    const answeredQuestions = currentPassage.questions.filter((_, i) => answers[`${passageIndex}-${i}`] !== undefined && answers[`${passageIndex}-${i}`] !== null).length;
    const allAnswered = answeredQuestions === currentPassage.questions.length;

    return (
        <div>
             <div className="flex justify-between items-center mb-4">
                <div className="flex gap-2">
                    <SmallButton onClick={handleStart}>🔁 Làm lại</SmallButton>
                </div>
                <div className="text-sm text-gray-500">Đoạn {passageIndex + 1} / {passages.length}</div>
             </div>
            
            <div className="p-4 border rounded-lg bg-gray-50 mb-4">
                <h3 className="text-xl font-bold mb-2 text-[#0077b6]">{currentPassage.title}</h3>
                <div className="max-h-64 overflow-y-auto space-y-3 pr-2 text-gray-700">
                    <p className="whitespace-pre-line">{currentPassage.passage}</p>
                    <p className="italic text-sky-800 bg-sky-50 p-2 rounded whitespace-pre-line">{currentPassage.vn}</p>
                </div>
            </div>

            <div className="space-y-4">
                {currentPassage.questions.map((q, qIndex) => {
                    const key = `${passageIndex}-${qIndex}`;
                    const selectedAnswer = answers[key];
                    return (
                        <div key={key} className="p-4 rounded-lg bg-white border">
                            <p className="font-semibold mb-3">{qIndex + 1}. {q.q}</p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                {q.options.map((opt, optIndex) => {
                                    const isSelected = selectedAnswer === optIndex;
                                    const isCorrect = q.answer === optIndex;
                                    let buttonClass = 'bg-[#90e0ef] hover:bg-[#7ad8e7]';
                                    if (selectedAnswer !== undefined && selectedAnswer !== null) {
                                      if (isCorrect) buttonClass = 'bg-[#06d6a0] text-white';
                                      else if (isSelected) buttonClass = 'bg-[#ef476f] text-white opacity-90';
                                      else buttonClass = 'bg-gray-200 text-gray-500';
                                    }
                                    return (
                                        <button key={optIndex}
                                            onClick={() => handleAnswer(qIndex, optIndex)}
                                            disabled={selectedAnswer !== undefined && selectedAnswer !== null}
                                            className={`p-2 rounded-lg text-left transition-colors text-sm ${buttonClass}`}>
                                            {String.fromCharCode(65 + optIndex)}. {opt}
                                        </button>
                                    )
                                })}
                            </div>
                            {selectedAnswer !== undefined && selectedAnswer !== null && (
                                <div className="mt-3 p-2 rounded-lg bg-green-50 text-sm text-[#164a4f] italic">
                                    {selectedAnswer === q.answer ? '✅ Chính xác! ' : '❌ Sai rồi. '}
                                    {q.translation}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
             {allAnswered && (
                <div className="mt-6 text-center">
                    <button onClick={goToNextPassage} className="px-6 py-3 rounded-lg bg-[#0077b6] text-white font-bold hover:bg-[#005a8c] transition-colors">
                        {passageIndex < passages.length - 1 ? 'Tiếp tục đoạn sau' : 'Xem kết quả'} →
                    </button>
                </div>
            )}
        </div>
    );
};

export default QuizReading;