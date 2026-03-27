export type DirectionKey = string;

export type DirectionRecommendation = "default" | "internal-review" | "client-ready" | "exploratory";

export type DirectionCard = {
  id: DirectionKey;
  title: string;
  statement: string;
  keywords: string[];
  groupedReferenceLogic: string;
  aiSummary: string;
  pros: string;
  tradeoff: string;
  recommendation: string;
  useCase: DirectionRecommendation;
  featured?: boolean;
};

export type DirectionComparison = {
  directionIds: DirectionKey[];
  summary: string;
  tensions: string[];
};

