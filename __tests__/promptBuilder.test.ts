import { buildPrompt } from "../src/utils/promptBuilder";

test("prompt includes user query", () => {
  const prompt = buildPrompt({
    userQuery: "long battery life",
    catalog: [
      {
        brand: "a",
        product_name: "p",
        price: 1,
        category: "c",
        description: "d",
      },
    ],
  });
  expect(prompt).toMatch(/long battery life/);
});
