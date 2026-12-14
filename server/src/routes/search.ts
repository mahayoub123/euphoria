import { Router, Request, Response } from "express";

type Lang = "en" | "de";

interface Product {
  id: number;
  name: Record<Lang, string>;
  category: string;
}

const router = Router();

const products: Product[] = [
  {
    id: 1,
    name: { en: "Summer T-Shirt", de: "Sommer-T-Shirt" },
    category: "men",
  },
  {
    id: 2,
    name: { en: "Floral Top", de: "Top mit Blumenmuster" },
    category: "women",
  },
  {
    id: 3,
    name: { en: "Cotton Jogger", de: "Baumwoll-Jogger" },
    category: "joggers",
  },
  {
    id: 4,
    name: { en: "Value Combo Pack", de: "Spar-Kombipaket" },
    category: "combos",
  },
];

// GET /api/search?q=shirt&lang=de
router.get("/", (req: Request, res: Response) => {
  const lang: Lang = req.query.lang === "de" ? "de" : "en";
  const q = String(req.query.q ?? "")
    .trim()
    .toLowerCase();

  if (!q) {
    res.json([]);
    return;
  }

  const result = products
    .filter((p) => p.name[lang].toLowerCase().includes(q))
    .map((p) => ({ id: p.id, name: p.name[lang], category: p.category }));

  res.json(result);
});

export default router;
