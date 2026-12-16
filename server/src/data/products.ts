export interface Product {
  id: string;
  name: string;
  nameDe: string;
  description: string;
  descriptionDe: string;
  price: number;
  category: "men" | "women" | "combos" | "joggers";
  sizes: string[];
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Classic Cotton T-Shirt",
    nameDe: "Klassisches Baumwoll-T-Shirt",
    description: "Soft everyday cotton tee.",
    descriptionDe: "Weiches Baumwoll-Shirt für jeden Tag.",
    price: 19.9,
    category: "men",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: "p2",
    name: "Summer Floral Dress",
    nameDe: "Sommerliches Blumenkleid",
    description: "Light dress for warm days.",
    descriptionDe: "Leichtes Kleid für warme Tage.",
    price: 49.0,
    category: "women",
    sizes: ["XS", "S", "M", "L"],
    inStock: true,
  },
  {
    id: "p3",
    name: "Slim Fit Joggers",
    nameDe: "Slim-Fit Jogginghose",
    description: "Comfortable joggers with tapered legs.",
    descriptionDe: "Bequeme Jogginghose mit schmalem Bein.",
    price: 34.5,
    category: "joggers",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
  },
  {
    id: "p4",
    name: "Summer Value Pack",
    nameDe: "Sommer-Vorteilspaket",
    description: "Three tees at a special price.",
    descriptionDe: "Drei Shirts zum Sonderpreis.",
    price: 54.9,
    category: "combos",
    sizes: ["S", "M", "L"],
    inStock: true,
  },
  {
    id: "p5",
    name: "Denim Jacket",
    nameDe: "Jeansjacke",
    description: "Timeless denim jacket.",
    descriptionDe: "Zeitlose Jeansjacke.",
    price: 79.0,
    category: "women",
    sizes: ["S", "M", "L"],
    inStock: true,
  },
  {
    id: "p6",
    name: "Limited Hoodie",
    nameDe: "Limitierter Hoodie",
    description: "Currently sold out.",
    descriptionDe: "Aktuell ausverkauft.",
    price: 59.0,
    category: "men",
    sizes: ["M", "L"],
    inStock: false,
  },
];
