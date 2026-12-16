import { Router } from "express";
import { products } from "../data/products";

const router = Router();

router.get("/", (req, res) => {
  const category = String(req.query.category ?? "");
  const list = category
    ? products.filter((p) => p.category === category)
    : products;
  return res.json({ items: list });
});

router.get("/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ code: "product_not_found" });
  return res.json(product);
});

export default router;
