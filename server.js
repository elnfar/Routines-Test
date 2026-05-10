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

const restaurants = [
  {
    id: 1,
    name: "Harbor Bistro",
    cuisine: "Seafood",
    city: "Portland",
    rating: 4.6,
    priceTier: "$$",
  },
  {
    id: 2,
    name: "Nonna's Kitchen",
    cuisine: "Italian",
    city: "Chicago",
    rating: 4.8,
    priceTier: "$$$",
  },
  {
    id: 3,
    name: "Sakura Sushi Bar",
    cuisine: "Japanese",
    city: "Seattle",
    rating: 4.5,
    priceTier: "$$",
  },
  {
    id: 4,
    name: "El Camino Taqueria",
    cuisine: "Mexican",
    city: "Austin",
    rating: 4.4,
    priceTier: "$",
  },
  {
    id: 5,
    name: "Green Leaf Café",
    cuisine: "Vegetarian",
    city: "Denver",
    rating: 4.7,
    priceTier: "$$",
  },
];

const app = express();
app.use(cors());

app.get("/recipes", (_req, res) => {
  res.json({ count: recipes.length, recipes });
});

app.get("/restaurants", (_req, res) => {
  res.json({ count: restaurants.length, restaurants });
});

app.get("/", (_req, res) => {
  res.type("html").send(
    `<!DOCTYPE html><meta charset="utf-8"><title>Recipes API</title>
    <p>GET <code><a href="/recipes">/recipes</a></code></p>
    <p>GET <code><a href="/restaurants">/restaurants</a></code></p>`
  );
});

app.listen(PORT, () => {
  console.log(`API at http://localhost:${PORT} — /recipes, /restaurants`);
});
