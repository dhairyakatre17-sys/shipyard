export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  color: string;
  image: string;
  imageAlt: string;
};

export const products: Product[] = [
  { id: "wave-runner", name: "Wave Runner", price: 129, category: "On the water", description: "A compact deck bag built for quick days on the water. Its roll-top closure and sturdy handle keep your essentials close at hand.", color: "Deep teal", image: "/products/wave-runner.webp", imageAlt: "Blue dry bag stowed in a canoe" },
  { id: "harbor-pack", name: "Harbor Pack", price: 98, category: "Carry gear", description: "A practical everyday backpack with a spacious main compartment, padded straps, and a clean nautical finish.", color: "Sandstone", image: "/products/harbor-pack.webp", imageAlt: "Beige backpack against a light brick wall" },
  { id: "beacon-lamp", name: "Beacon Lamp", price: 64, category: "Lighting", description: "A portable lantern with a warm glow and a durable frame, made for evenings at the dock or around camp.", color: "Burnt orange", image: "/products/beacon-lamp.webp", imageAlt: "A lit camping lantern hanging beside a tent" },
  { id: "tide-flask", name: "Tide Flask", price: 38, category: "Hydration", description: "An insulated stainless-steel flask with a leak-resistant lid. A reliable companion for long days outdoors.", color: "Sea blue", image: "/products/tide-flask.webp", imageAlt: "Stainless steel water bottle outdoors" },
  { id: "deck-cap", name: "Deck Cap", price: 29, category: "Apparel", description: "A lightweight six-panel cap with an adjustable fit and a curved brim for sunny afternoons on the water.", color: "Clay", image: "/products/deck-cap.webp", imageAlt: "Six-panel baseball cap with a curved brim" },
  { id: "sailcloth-tote", name: "Sailcloth Tote", price: 54, category: "Carry gear", description: "A roomy canvas tote with reinforced handles and an easy-access open top for market runs and beach days.", color: "Natural canvas", image: "/products/sailcloth-tote.webp", imageAlt: "Natural canvas tote with long handles" },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(price);
}
