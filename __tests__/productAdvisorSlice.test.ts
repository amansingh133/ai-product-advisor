import reducer, {
  setQuery,
  recommendationsSuccess,
  recommendationsFailure,
} from "../src/features/products/productAdvisorSlice";
import { Product } from "../src/types";

describe("productAdvisor slice", () => {
  it("should handle initial state and setQuery", () => {
    const state = reducer(undefined, { type: "init" });
    const next = reducer(state, setQuery("hello"));
    expect(next.query).toBe("hello");
  });

  it("should set recommendations on success", () => {
    const recs: Product[] = [
      {
        brand: "x",
        product_name: "y",
        price: 1,
        category: "c",
        description: "d",
        reason: "r", // ✅ keep this, but ensure reason?: string in Product type
      },
    ];
    const next = reducer(undefined, recommendationsSuccess(recs));
    expect(next.recommendations.length).toBe(1);
    expect(next.loading).toBe(false);
  });

  it("should set error on failure", () => {
    const next = reducer(undefined, recommendationsFailure("oops"));
    expect(next.error).toBe("oops");
    expect(next.loading).toBe(false);
  });
});
