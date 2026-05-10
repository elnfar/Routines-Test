import express from "express";
import cors from "cors";

const PORT = Number(process.env.PORT) || 3000;

const recipes = [
  {
    id: 1,
    title: "Classic tomato spaghetti",
    minutes: 25,
    servings: 4,
    difficulty: "easy",
    tags: ["pasta", "vegetarian"],
  },
  {
    id: 2,
    title: "Grilled salmon with lemon",
    minutes: 20,
    servings: 2,
    difficulty: "medium",
    tags: ["seafood", "gluten-free"],
  },
  {
    id: 3,
    title: "Chicken vegetable stir-fry",
    minutes: 30,
    servings: 4,
    difficulty: "easy",
    tags: ["asian", "quick"],
  },
  {
    id: 4,
    title: "Mushroom risotto",
    minutes: 45,
    servings: 3,
    difficulty: "medium",
    tags: ["rice", "comfort"],
  },
  {
    id: 5,
    title: "Berry yogurt parfait",
    minutes: 10,
    servings: 2,
    difficulty: "easy",
    tags: ["breakfast", "no-cook"],
  },
];

const app = express();
app.use(cors());

app.get("/recipes", (_req, res) => {
  res.json({ count: recipes.length, recipes });
});

app.get("/", (_req, res) => {
  res.type("html").send(
    `<!DOCTYPE html><meta charset="utf-8"><title>Recipes API</title>
    <p>GET <code><a href="/recipes">/recipes</a></code></p>`
  );
});

app.listen(PORT, () => {
  console.log(`Recipes API at http://localhost:${PORT}/recipes`);
});
