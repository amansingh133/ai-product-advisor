export type Product = {
  brand: string;
  product_name: string;
  price: number;
  category: string;
  description: string;
  reason?: string;
};

export type AIProvider = "gemini" | "openAi" | "mock";

export type AIRecommendation = {
  productIndex: number;
  productText: string;
  reason: string;
};

export type AIResponse = {
  recommendations: AIRecommendation[];
};
