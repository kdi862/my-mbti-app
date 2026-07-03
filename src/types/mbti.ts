export type Dimension = "EI" | "SN" | "TF" | "JP";

export type MbtiLetter = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export type MbtiType =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export interface QuestionOption {
  text: string;
  letter: MbtiLetter;
}

export interface Question {
  id: number;
  dimension: Dimension;
  text: string;
  options: [QuestionOption, QuestionOption];
}

export interface AnsweredQuestion {
  questionId: number;
  dimension: Dimension;
  text: string;
  letter: MbtiLetter;
}

export interface MbtiMatch {
  type: MbtiType;
  reason: string;
}

export interface MbtiPersona {
  type: MbtiType;
  emoji: string;
  title: string;
  tagline: string;
  traits: string[];
  bestMatch: MbtiMatch;
  worstMatch: MbtiMatch;
}
