import { Product } from "../types";

export type PromptInput = {
  userQuery: string;
  catalog: Product[];
};

export const buildPrompt = ({ userQuery, catalog }: PromptInput) => {
  const compactCatalog = catalog.map((p, i) => ({
    i,
    b: p.brand,
    n: p.product_name,
    c: p.category,
    d: p.description,
    p: p.price,
  }));

  return `
    You are an expert Product Advisor. Match the user's needs to items from the catalog.
    Return JSON only in the format:
    {
  "recommendations": [
      {
        "productIndex": number,
        "productText": "Copy the exact product name from the catalog",
        "reason": "Short explanation why this product matches"
      }
    ]
  }.

    User need: "${userQuery}"

    Catalog (indexes matter):
    ${JSON.stringify(compactCatalog)}
  `;
};
