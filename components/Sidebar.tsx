import React from 'react';
import { useState, useEffect } from 'react';

interface SidebarProps {
    refreshKey: number;
}

interface ScoreRecord {
    score: number;
    total: number;
    time: string;
}

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
    <div className={`bg-white p-4 rounded-xl shadow-md ${className}`}>
        {children}
    </div>
);

const Sidebar: React.FC<SidebarProps> = ({ refreshKey }) => {
    const [scores, setScores] = useState<Record<string, ScoreRecord | null>>({});

    useEffect(() => {
        try {
            const mcqScore = JSON.parse(localStorage.getItem('kn_quiz_mcq') || 'null');
            const soundScore = JSON.parse(localStorage.getItem('kn_quiz_sound') || 'null');
            const readingScore = JSON.parse(localStorage.getItem('kn_quiz_reading') || 'null');
            setScores({ mcq: mcqScore, sound: soundScore, reading: readingScore });
        } catch(e) {
            console.error("Could not read scores from localStorage", e);
        }
    }, [refreshKey]);

    const ScoreDisplay: React.FC<{ label: string; record: ScoreRecord | null }> = ({ label, record }) => {
        if (!record) return <p className="text-sm text-gray-500">Chưa có dữ liệu {label}.</p>;
        return (
            <div className="text-sm border-t pt-2 mt-2">
                <p className="font-semibold">{label}: <span className="text-[#0077b6] font-bold">{record.score}/{record.total}</span></p>
                <p className="text-xs text-gray-400">Lần cuối: {new Date(record.time).toLocaleString('vi-VN')}</p>
            </div>
        )
    }

    return (
        <aside className="space-y-4 lg:sticky top-24">
            <Card>
                <h4 className="font-bold text-lg mb-2 text-[#0077b6]">Hướng dẫn nhanh</h4>
                <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                    <li>Chọn tab (bài tập) muốn làm.</li>
                    <li>Bấm <strong>Bắt đầu</strong> để làm bài.</li>
                    <li>Chọn đáp án bằng cách bấm vào nút.</li>
                    <li>Xem phản hồi và bản dịch sau mỗi câu.</li>
                    <li>Cuối mỗi phần có thể xem tổng điểm.</li>
                </ol>
            </Card>

            <Card>
                <h4 className="font-bold text-lg mb-2 text-[#0077b6]">Gợi ý</h4>
                <p className="text-sm text-gray-700">
                    Ứng dụng này được tạo bằng React và Tailwind CSS. Bạn có thể làm lại bài nhiều lần để ghi nhớ kiến thức tốt hơn.
                </p>
            </Card>

            <Card>
                <h4 className="font-bold text-lg mb-2 text-[#0077b6]">Thành tích</h4>
                <div className="space-y-2">
                    <ScoreDisplay label="Trắc nghiệm" record={scores.mcq} />
                    <ScoreDisplay label="Luyện Âm" record={scores.sound} />
                    <ScoreDisplay label="Đọc hiểu" record={scores.reading} />
                </div>
            </Card>
        </aside>
    );
};

export default Sidebar;