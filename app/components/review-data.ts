export type Review = {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  text: string;
};

const notes: Record<string, string[]> = {
  "wave-runner": [
    "The roll-top kept my spare layers dry on a short paddle.",
    "The handle made it easy to move my gear from the dock.",
    "It fit neatly under the seat on our day trip.",
    "The closure takes a little practice to roll evenly.",
  ],
  "harbor-pack": [
    "The main compartment held everything for a weekend away.",
    "The padded straps were comfortable on a long walk.",
    "The front pocket kept small items easy to find.",
    "I would have liked a slightly larger side pocket.",
  ],
  "beacon-lamp": [
    "The warm light was just right for our evening at camp.",
    "The handle made it easy to hang above the table.",
    "It gave us plenty of light around the dock.",
    "The frame feels sturdy, though it takes up some space.",
  ],
  "tide-flask": [
    "My water stayed cool throughout the afternoon.",
    "The lid stayed secure in my bag.",
    "The bottle was easy to clean after the trip.",
    "The narrow opening takes a moment to fill with ice.",
  ],
  "deck-cap": [
    "The curved brim kept the sun out of my eyes.",
    "The adjustable fit worked well on windy days.",
    "It packed flat in my day bag.",
    "The fit was a little snug until I adjusted the strap.",
  ],
  "sailcloth-tote": [
    "The wide opening made market shopping easy.",
    "The handles were comfortable with a few books inside.",
    "It held our beach towels without feeling bulky.",
    "A small inner pocket would make it even more useful.",
  ],
};

const authors = ["Alex M.", "Jordan P.", "Sam R.", "Taylor L.", "Morgan D.", "Casey W.", "Jamie K.", "Robin S."];
const ratings = [5, 5, 4, 5, 4, 5, 3, 5];
const titles = ["Ready for the water", "A useful addition", "Good everyday gear", "Worked as expected", "A solid choice", "Easy to carry", "A few trade-offs", "Would take it again"];

export function getReviews(productId: string): Review[] {
  const productNotes = notes[productId] ?? [];
  return authors.map((author, index) => ({
    id: productId + "-" + index,
    author,
    rating: ratings[index],
    date: "2026-0" + (8 - index) + "-12",
    title: titles[index],
    text: productNotes[index % productNotes.length] + (index > 3 ? " I used it on a recent day out." : ""),
  }));
}
