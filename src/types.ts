export interface AnalysisResult {
  score: number;
  strengths: string[];
  gaps: string[];
  keywords: string[];
  summary: string;
  top_recommendation: string;
}
