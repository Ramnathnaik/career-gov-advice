export interface ExamInfo {
  title: string;
  content: string;
}

export interface ExamCategory {
  name: string;
  exams: { [key: string]: ExamInfo };
}

export interface ExamData {
  [key: string]: ExamCategory;
}

export type CategoryKey = 'central' | 'state' | 'banking';
