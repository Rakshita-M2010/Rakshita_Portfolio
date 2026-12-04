export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  stack: string[];
  accent: "lavender" | "sage" | "peach" | "ink";
}

export interface SkillGroup {
  title: string;
  skills: string[];
}
