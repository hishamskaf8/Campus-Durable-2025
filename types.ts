
export type Language = 'ar' | 'fr';

export interface Translation {
  title: string;
  heroTitle: string;
  heroSub: string;
  navHome: string;
  navAI: string;
  navStats: string;
  navImpact: string;
  scanTitle: string;
  scanDesc: string;
  scanButton: string;
  statsTitle: string;
  impactTitle: string;
  footerRights: string;
  upcycleHub: string;
  upcycleDesc: string;
  aiAnalyzing: string;
  aiResult: string;
  category: string;
  instructions: string;
  pointsTitle: string;
  pointsDesc: string;
}

export interface WasteAnalysis {
  category: string;
  instructions: string;
  points: number;
}
