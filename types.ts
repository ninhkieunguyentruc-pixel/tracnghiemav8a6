
export interface McqQuestion {
  q: string;
  options: string[];
  answer: number;
  translation: string;
}

export interface SoundQuestion {
  q: string;
  options: string[];
  answer: number;
  textToSpeak: string;
  note?: string;
}

export interface ReadingQuestion {
  q: string;
  options: string[];
  answer: number;
  translation: string;
}

export interface ReadingPassage {
  id: string;
  title: string;
  passage: string;
  vn: string;
  questions: ReadingQuestion[];
}

export type QuizType = 'mcq' | 'sound' | 'reading';
