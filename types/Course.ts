export interface Precision {
  round?: { decimals: number };
  trunc?: { decimals: number };
}

export interface Exam {
  id: string;
  name: string;
  weight: number;
  finalGrade: number;
  precision: Precision;
  grades: Record<number, number>;
}

export interface Course {
  id: string;
  name: string;
  finalGrade: number;
  precision?: Precision;
  exams?: Exam[];
}
