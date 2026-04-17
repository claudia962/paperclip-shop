export type Product = {
  id: string;
  name: string;
  price: number;
  tagline: string;
  description: string;
  details: string;
  imageSeed: string;
};

export const products: Product[] = [
  {
    id: "standard",
    name: "The Standard",
    price: 4.99,
    tagline: "The original. Timeless.",
    description: "Classic brass finish, 100 count",
    details: "Classic brass finish — 100 count",
    imageSeed: "clip-standard-42",
  },
  {
    id: "executive",
    name: "The Executive",
    price: 12.99,
    tagline: "For those who demand more.",
    description: "24K gold-plated, 50 count",
    details: "24K gold-plated — 50 count",
    imageSeed: "clip-executive-88",
  },
  {
    id: "architect",
    name: "The Architect",
    price: 8.99,
    tagline: "Precision in every form.",
    description: "Matte black, architectural grade, 75 count",
    details: "Matte black, architectural grade — 75 count",
    imageSeed: "clip-architect-119",
  },
  {
    id: "minimalist",
    name: "The Minimalist",
    price: 6.99,
    tagline: "Less, but better.",
    description: "Polished silver, 100 count",
    details: "Polished silver — 100 count",
    imageSeed: "clip-minimalist-204",
  },
];
