export type Product = {
  id: string;
  name: string;
  eyebrow: string;
  description: string;
  price: number;
  accent: string;
  label: string;
  volume: string;
};

// Replace these example products with your actual product names, copy and prices.
export const products: Product[] = [
  {
    id: "product-one",
    name: "Citrus Bloom",
    eyebrow: "01 / THE BRIGHT ONE",
    description: "A bright, refreshing blend made for the moments that move you.",
    price: 249,
    accent: "#d8f05a",
    label: "CITRUS\nBLOOM",
    volume: "250 ML",
  },
  {
    id: "product-two",
    name: "Berry Dusk",
    eyebrow: "02 / THE BOLD ONE",
    description: "Deep berry character, balanced with a crisp and playful finish.",
    price: 279,
    accent: "#f3a3c6",
    label: "BERRY\nDUSK",
    volume: "250 ML",
  },
];
