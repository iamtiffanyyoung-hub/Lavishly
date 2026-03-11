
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
  max: number;
  label: string;
};

export type BrandType = {
  id: string;
  name: string;
  luxury?: boolean;
};

export const locations: LocationType[] = [
  { id: "monaco", name: "Monaco", popular: true },
  { id: "st-tropez", name: "St Tropez", popular: true },
  { id: "cannes", name: "Cannes" },
  { id: "french-riviera", name: "French Riviera" },
  { id: "st-barths", name: "St Barths" },
  { id: "bahamas", name: "Bahamas" },
  { id: "bali", name: "Bali" },
  { id: "costa-smeralda", name: "Costa Smeralda" },
  { id: "portofino", name: "Portofino" },
  { id: "dubai", name: "Dubai" },
  { id: "mykonos", name: "Mykonos" },
  { id: "new-york", name: "New York City" },
];

export const experiences: ExperienceType[] = [
  { id: "private-jets", name: "Private Jets" },
  { id: "helicopters", name: "Helicopters" },
  { id: "superyachts", name: "Superyachts" },
  { id: "luxury-cars", name: "Luxury Cars" },
  { id: "villas", name: "Luxury Villas" },
  { id: "hotels", name: "Hotels/Resorts" },
  { id: "dining", name: "Fine Dining" },
  { id: "nightlife", name: "Bars/Nightclubs" },
  { id: "events", name: "Exclusive Events" },
];

export const priceRanges: PriceRange[] = [
  { min: 100000, max: 500000, label: "$100K - $500K" },
  { min: 500000, max: 1000000, label: "$500K - $1M" },
  { min: 1000000, max: 2000000, label: "$1M - $2M" },
  { min: 2000000, max: null, label: "$2M+" },
];

export const brands: BrandType[] = [
  { id: "feadship", name: "Feadship", luxury: true },
  { id: "lurssen", name: "Lürssen", luxury: true },
  { id: "oceanco", name: "Oceanco", luxury: true },
  { id: "benetti", name: "Benetti" },
  { id: "ferretti", name: "Ferretti" },
  { id: "san-lorenzo", name: "San Lorenzo" },
];
