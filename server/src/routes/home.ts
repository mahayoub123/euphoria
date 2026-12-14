import { Router, Request, Response } from "express";

type Lang = "en" | "de";

interface Slide {
  id: number;
  category: string;
  title: string;
  subtitle: string;
  cta: string;
  link: string;
  bg: string;
  image: string;
}

interface Promo {
  id: number;
  label: string;
  title: string;
  discount: string;
  cta: string;
  link: string;
  bg: string;
  image: string;
}

interface HomeContent {
  slides: Slide[];
  promos: Promo[];
}

const router = Router();

// ضع صورك في client/public/images/ بنفس هذه الأسماء، أو غيّر المسارات هنا
const content: Record<Lang, HomeContent> = {
  en: {
    slides: [
      {
        id: 1,
        category: "T-Shirt / Tops",
        title: "Summer Value Pack",
        subtitle: "cool / colorful / comfy",
        cta: "Shop Now",
        link: "/shop",
        bg: "#00B4E6",
        image: "/images/hero-1.png", // ضع صورة الهيرو هنا
      },
      {
        id: 2,
        category: "Joggers",
        title: "Comfort Collection",
        subtitle: "move / relax / repeat",
        cta: "Shop Now",
        link: "/joggers",
        bg: "#7C5CBF",
        image: "/images/hero-2.png",
      },
    ],
    promos: [
      {
        id: 1,
        label: "Low Price",
        title: "High Coziness",
        discount: "UPTO 50% OFF",
        cta: "Explore Items",
        link: "/shop?promo=coziness",
        bg: "linear-gradient(135deg,#FFB020,#F59E0B)",
        image: "/images/promo-1.png", // ضع صورة الكرت الأول هنا
      },
      {
        id: 2,
        label: "Beyoung Presents",
        title: "Breezy Summer Style",
        discount: "UPTO 50% OFF",
        cta: "Explore Items",
        link: "/shop?promo=breezy",
        bg: "linear-gradient(135deg,#8B5CF6,#A78BFA)",
        image: "/images/promo-2.png", // ضع صورة الكرت الثاني هنا
      },
    ],
  },
  de: {
    slides: [
      {
        id: 1,
        category: "T-Shirts / Tops",
        title: "Sommer-Sparpaket",
        subtitle: "cool / farbenfroh / bequem",
        cta: "Jetzt kaufen",
        link: "/shop",
        bg: "#00B4E6",
        image: "/images/hero-1.png",
      },
      {
        id: 2,
        category: "Jogger",
        title: "Komfort-Kollektion",
        subtitle: "bewegen / entspannen / wiederholen",
        cta: "Jetzt kaufen",
        link: "/joggers",
        bg: "#7C5CBF",
        image: "/images/hero-2.png",
      },
    ],
    promos: [
      {
        id: 1,
        label: "Niedriger Preis",
        title: "Maximale Gemütlichkeit",
        discount: "BIS ZU 50 % RABATT",
        cta: "Artikel entdecken",
        link: "/shop?promo=coziness",
        bg: "linear-gradient(135deg,#FFB020,#F59E0B)",
        image: "/images/promo-1.png",
      },
      {
        id: 2,
        label: "Beyoung präsentiert",
        title: "Luftiger Sommerstil",
        discount: "BIS ZU 50 % RABATT",
        cta: "Artikel entdecken",
        link: "/shop?promo=breezy",
        bg: "linear-gradient(135deg,#8B5CF6,#A78BFA)",
        image: "/images/promo-2.png",
      },
    ],
  },
};

// GET /api/home?lang=en|de
router.get("/", (req: Request, res: Response) => {
  const lang: Lang = req.query.lang === "de" ? "de" : "en";
  res.json(content[lang]);
});

export default router;
