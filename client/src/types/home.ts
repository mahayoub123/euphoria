export interface Slide {
  id: number;
  category: string;
  title: string;
  subtitle: string;
  cta: string;
  link: string;
  bg: string;
  image: string;
}

export interface Promo {
  id: number;
  label: string;
  title: string;
  discount: string;
  cta: string;
  link: string;
  bg: string;
  image: string;
}

export interface HomeData {
  slides: Slide[];
  promos: Promo[];
}

export interface SearchResult {
  id: number;
  name: string;
  category: string;
}
