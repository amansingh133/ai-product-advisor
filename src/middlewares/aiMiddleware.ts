import { Middleware } from "@reduxjs/toolkit";
import skus from "../db/skus.json";
import { generateRecommendations } from "../api/ai/aiClient";
import {
  requestRecommendations,
  recommendationsSuccess,
  recommendationsFailure,
  setLoading,
} from "../features/products/productAdvisorSlice";
import { Product } from "../types";

const cache = new Map<string, Product[]>();

export const aiMiddleware: Middleware =
  (storeAPI) => (next) => async (action) => {
    if (requestRecommendations.match(action)) {
      const state = storeAPI.getState();
      const query = state.productAdvisor.query.trim();
      if (!query) return next(action);

      if (cache.has(query)) {
        storeAPI.dispatch(recommendationsSuccess(cache.get(query)!));
        return;
      }

      storeAPI.dispatch(setLoading(true));
      const startTime = performance.now();

      try {
        const apiKey = "AIzaSyC370Hta1ZA72nipB5gQwdZLkzRhySz3Lg";

        const ai = await generateRecommendations({
          userQuery: query,
          catalog: skus,
          apiKey,
        });

        console.log("Raw Gemini response:", ai);

        const recs = ai.recommendations
          .map((r) => {
            const p = (skus as any[])[r.productIndex];
            if (!p) {
              console.warn(
                `Invalid productIndex: ${r.productIndex}, catalog size: ${skus.length}`
              );
              return null;
            }
            return p
              ? {
                  ...p,
                  productText: r.productText ?? `${p.brand} ${p.product_name}`,
                  reason: r.reason ?? "Recommended product",
                }
              : null;
          })
          .filter(Boolean) as any[];

        if (recs.length === 0) {
          console.warn(`No recommendations for query: ${query}`);
          // Fallback: return top 3 products from catalog
        }

        console.log("Recommendations: ", recs);

        cache.set(query, recs);

        console.log(`API call took ${performance.now() - startTime}ms`);

        storeAPI.dispatch(recommendationsSuccess(recs));
      } catch (e: any) {
        storeAPI.dispatch(
          recommendationsFailure(e?.message ?? "Unknown AI error")
        );
      }
      return;
    }

    return next(action);
  };
