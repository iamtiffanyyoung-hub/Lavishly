export type LocationType = {
  id: string;
  name: string;
  popular?: boolean;
};

export type ExperienceType = {
  id: string;
  name: string;
  icon?: string;
};

export type PriceRange = {
  min: number;
  max: number | null;
  label: string;
};

export type BrandType = {
  id: string;
  name: string;
  luxury?: boolean;
};

export const locations: LocationType[] = [
  { id: "monaco", name: "Monaco", popular: true },
  { id: "st-tropez", name: "Saint-Tropez", popular: true },
  { id: "cannes", name: "Cannes", popular: true },
  { id: "french-riviera", name: "Côte d'Azur" },
  { id: "st-barths", name: "St Barths" },
  { id: "st-martin", name: "St Martin" },
  { id: "bahamas", name: "Bahamas" },
  { id: "bali", name: "Bali", popular: true },
  { id: "dubai", name: "Dubai", popular: true },
  { id: "mykonos", name: "Mykonos" },
  { id: "beverly-hills", name: "Beverly Hills" },
  { id: "bel-air", name: "Bel Air" },
  { id: "miami", name: "Miami" },
  { id: "st-moritz", name: "St Moritz" },
  { id: "milan", name: "Milan" },
  { id: "singapore", name: "Singapore" },
  { id: "hong-kong", name: "Hong Kong" },
  { id: "shanghai", name: "Shanghai" },
];

export const experiences: ExperienceType[] = [
  { id: "superyachts", name: "Superyachts" },
  { id: "private-jets", name: "Private Jets" },
  { id: "helicopters", name: "Helicopters" },
  { id: "luxury-cars", name: "Supercars" },
  { id: "villas", name: "Luxury Villas" },
  { id: "dining", name: "Fine Dining" },
  { id: "nightlife", name: "Bars & Nightclubs" },
  { id: "events", name: "Exclusive Events" },
];

export const priceRanges: PriceRange[] = [
  { min: 0, max: 1000, label: "Under $1K" },
  { min: 1000, max: 10000, label: "$1K - $10K" },
  { min: 10000, max: 100000, label: "$10K - $100K" },
  { min: 100000, max: 500000, label: "$100K - $500K" },
  { min: 500000, max: 1000000, label: "$500K - $1M" },
  { min: 1000000, max: 5000000, label: "$1M - $5M" },
  { min: 5000000, max: null, label: "$5M+" },
];

export const brands: BrandType[] = [
  // Yachts
  { id: "feadship", name: "Feadship", luxury: true },
  { id: "lurssen", name: "Lürssen", luxury: true },
  { id: "oceanco", name: "Oceanco", luxury: true },
  { id: "benetti", name: "Benetti" },
  { id: "san-lorenzo", name: "San Lorenzo" },
  { id: "majesty", name: "Majesty" },
  // Cars
  { id: "ferrari", name: "Ferrari", luxury: true },
  { id: "lamborghini", name: "Lamborghini", luxury: true },
  { id: "mclaren", name: "McLaren", luxury: true },
  { id: "porsche", name: "Porsche" },
  // Jets
  { id: "gulfstream", name: "Gulfstream", luxury: true },
  { id: "blade", name: "Blade" },
  { id: "monacair", name: "Monacair" },
];
