// Shared experience data synced from iOS app - COMPLETE

export interface Experience {
  id: string;
  title: string;
  location: string;
  category: string;
  price: number;
  image: string;
  images?: string[];
  description?: string;
  isFeatured?: boolean;
  isNew?: boolean;
  tags?: string[];
  pricePerWeek?: number;
  capacity?: number;
  pricePerPerson?: number;
  booked?: number;
  vacancy?: number;
  locationDetail?: string;
  brand?: string;
}

const img = (name: string) => `/experiences/${name}`;

export const superyachts: Experience[] = [
  // Monaco
  {
    id: "sophia-monaco",
    title: "Superyacht Charter",
    location: "Monaco",
    category: "superyachts",
    price: 1800000,
    image: img("charter-sophia-yacht.jpg"),
    description: "Experience the ultimate luxury aboard a world-class superyacht in Monaco harbor.",
    isFeatured: true,
    tags: ["featured", "trending"],
    pricePerWeek: 1800000,
    capacity: 12,
    pricePerPerson: 150000,
    locationDetail: "Feadship",
    brand: "Sophia"
  },
  {
    id: "ahpo-monaco",
    title: "Superyacht Charter",
    location: "Monaco",
    category: "superyachts",
    price: 3000000,
    image: img("ahpo-superyacht.jpg"),
    tags: ["editors-pick"],
    pricePerWeek: 3000000,
    capacity: 16,
    pricePerPerson: 250000,
    locationDetail: "Lürssen",
    brand: "AHPO"
  },
  {
    id: "kismet-monaco",
    title: "Superyacht Charter",
    location: "Monaco",
    category: "superyachts",
    price: 2500000,
    image: img("kismet-superyacht.jpg"),
    isNew: true,
    tags: ["new", "trending"],
    pricePerWeek: 2500000,
    capacity: 12,
    pricePerPerson: 208000,
    locationDetail: "Lürssen",
    brand: "Kismet"
  },
  {
    id: "virtuosity-monaco",
    title: "Superyacht Charter",
    location: "Monaco",
    category: "superyachts",
    price: 1200000,
    image: img("san-lorenzo-virtuosity.jpg"),
    tags: ["trending"],
    pricePerWeek: 1200000,
    capacity: 10,
    pricePerPerson: 120000,
    locationDetail: "San Lorenzo",
    brand: "Virtuosity"
  },
  // Saint-Tropez
  {
    id: "sophia-sttropez",
    title: "Superyacht Charter",
    location: "Saint-Tropez",
    category: "superyachts",
    price: 1500000,
    image: img("charter-sophia-yacht.jpg"),
    description: "Cruise the turquoise waters of Saint-Tropez aboard the legendary Sophia.",
    tags: ["trending"],
    pricePerWeek: 1500000,
    capacity: 12,
    pricePerPerson: 125000,
    locationDetail: "Feadship",
    brand: "Sophia"
  },
  {
    id: "ahpo-sttropez",
    title: "Superyacht Charter",
    location: "Saint-Tropez",
    category: "superyachts",
    price: 2200000,
    image: img("ahpo-superyacht.jpg"),
    description: "Experience the iconic AHPO in the heart of the French Riviera.",
    isFeatured: true,
    tags: ["featured", "editors-pick"],
    pricePerWeek: 2200000,
    capacity: 16,
    pricePerPerson: 137500,
    locationDetail: "Lürssen",
    brand: "AHPO"
  },
  {
    id: "renaissance-sttropez",
    title: "Superyacht Charter",
    location: "Saint-Tropez",
    category: "superyachts",
    price: 800000,
    image: img("renaissance-superyacht.jpeg"),
    description: "The Renaissance — Italian elegance meets the glamour of Saint-Tropez.",
    isNew: true,
    tags: ["new", "trending"],
    pricePerWeek: 800000,
    capacity: 18,
    pricePerPerson: 44000,
    locationDetail: "Freire",
    brand: "Renaissance"
  },
  {
    id: "whisper-sttropez",
    title: "Superyacht Charter",
    location: "Saint-Tropez",
    category: "superyachts",
    price: 1000000,
    image: img("charter-whisper-yacht.jpg"),
    tags: ["editors-pick"],
    pricePerWeek: 1000000,
    capacity: 12,
    pricePerPerson: 83000,
    locationDetail: "Lürssen",
    brand: "Whisper"
  },
  // St Barths
  {
    id: "whisper-stbarths",
    title: "Superyacht Charter",
    location: "St Barths",
    category: "superyachts",
    price: 1200000,
    image: img("charter-whisper-yacht.jpg"),
    tags: ["editors-pick"],
    pricePerWeek: 1200000,
    capacity: 12,
    pricePerPerson: 100000,
    locationDetail: "Lürssen",
    brand: "Whisper"
  },
  {
    id: "ladys-stbarths",
    title: "Superyacht Charter",
    location: "St Barths",
    category: "superyachts",
    price: 1500000,
    image: img("charter-ladys-yacht.jpg"),
    pricePerWeek: 1500000,
    capacity: 12,
    pricePerPerson: 125000,
    locationDetail: "Feadship",
    brand: "Lady S"
  },
  {
    id: "ahpo-stbarths",
    title: "Superyacht Charter",
    location: "St Barths",
    category: "superyachts",
    price: 2800000,
    image: img("charter-ahpo-yacht.jpg"),
    pricePerWeek: 2800000,
    capacity: 16,
    pricePerPerson: 175000,
    locationDetail: "Lürssen",
    brand: "AHPO"
  },
  // Cannes
  {
    id: "luminosity-cannes",
    title: "Superyacht Charter",
    location: "Cannes",
    category: "superyachts",
    price: 900000,
    image: img("superyacht-cannes.jpeg"),
    isNew: true,
    tags: ["new"],
    pricePerWeek: 900000,
    capacity: 16,
    pricePerPerson: 56000,
    locationDetail: "Benetti",
    brand: "Luminosity"
  },
  {
    id: "faith-cannes",
    title: "Superyacht Charter",
    location: "Cannes",
    category: "superyachts",
    price: 1500000,
    image: img("faith-superyacht.jpg"),
    tags: ["trending"],
    pricePerWeek: 1500000,
    capacity: 14,
    pricePerPerson: 107000,
    locationDetail: "Feadship",
    brand: "Faith"
  },
  {
    id: "renaissance-cannes",
    title: "Superyacht Charter",
    location: "Cannes",
    category: "superyachts",
    price: 2000000,
    image: img("renaissance-superyacht.jpeg"),
    tags: ["editors-pick"],
    pricePerWeek: 2000000,
    capacity: 18,
    pricePerPerson: 111000,
    locationDetail: "Lürssen",
    brand: "Renaissance"
  },
  {
    id: "infinity-cannes",
    title: "Superyacht Charter",
    location: "Cannes",
    category: "superyachts",
    price: 3200000,
    image: img("ahpo-superyacht-detail.jpg"),
    description: "An extraordinary Oceanco masterpiece available for charter during Cannes Film Festival.",
    isFeatured: true,
    tags: ["featured", "trending"],
    pricePerWeek: 3200000,
    capacity: 14,
    pricePerPerson: 228000,
    locationDetail: "Oceanco",
    brand: "Infinity"
  },
  // Côte d'Azur
  {
    id: "renaissance-cotedazur",
    title: "Superyacht Charter",
    location: "Côte d'Azur",
    category: "superyachts",
    price: 580000,
    image: img("renaissance-superyacht.jpeg"),
    description: "The Renaissance superyacht — a masterpiece of Italian naval architecture.",
    isFeatured: true,
    tags: ["featured", "editors-pick"],
    pricePerWeek: 580000,
    capacity: 18,
    pricePerPerson: 32000,
    locationDetail: "French Riviera",
    brand: "Renaissance"
  },
  // Other locations
  {
    id: "horizon-stmartin",
    title: "Superyacht Charter",
    location: "St Martin",
    category: "superyachts",
    price: 1500000,
    image: img("charter-whisper-yacht.jpg"),
    pricePerWeek: 1500000,
    capacity: 14,
    pricePerPerson: 107143,
    locationDetail: "Marigot",
    brand: "Horizon"
  },
  {
    id: "azure-bahamas",
    title: "Superyacht Charter",
    location: "Bahamas",
    category: "superyachts",
    price: 2000000,
    image: img("charter-whisper-yacht.jpg"),
    pricePerWeek: 2000000,
    capacity: 14,
    pricePerPerson: 142857,
    locationDetail: "Nassau",
    brand: "Azure"
  },
  {
    id: "yacht-mykonos",
    title: "Superyacht Charter",
    location: "Mykonos",
    category: "superyachts",
    price: 380000,
    image: img("charter-sophia-yacht.jpg"),
    tags: ["trending"],
    pricePerWeek: 380000,
    capacity: 12,
    pricePerPerson: 32000,
    locationDetail: "Mykonos Marina"
  },
  {
    id: "yacht-miami",
    title: "Superyacht Charter",
    location: "Miami",
    category: "superyachts",
    price: 100000,
    image: img("superyacht-miami.jpeg"),
    tags: ["trending"],
    pricePerWeek: 100000,
    capacity: 14,
    pricePerPerson: 32000,
    locationDetail: "Miami Beach Marina"
  },
  {
    id: "majesty-dubai",
    title: "Superyacht Charter",
    location: "Dubai",
    category: "superyachts",
    price: 950000,
    image: img("superyacht-dubai.jpg"),
    description: "Cruise the Arabian Gulf aboard a Majesty 175 superyacht.",
    isFeatured: true,
    tags: ["new", "trending"],
    pricePerWeek: 950000,
    capacity: 12,
    pricePerPerson: 80000,
    locationDetail: "Dubai Marina",
    brand: "Majesty"
  },
  // Asia
  {
    id: "yacht-singapore",
    title: "Superyacht Charter",
    location: "Singapore",
    category: "superyachts",
    price: 400000,
    image: img("charter-sophia-yacht.jpg"),
    tags: ["trending"],
    pricePerWeek: 400000,
    capacity: 14,
    pricePerPerson: 28000,
    locationDetail: "Marina Bay"
  },
  {
    id: "yacht-hongkong",
    title: "Superyacht Charter",
    location: "Hong Kong",
    category: "superyachts",
    price: 450000,
    image: img("ahpo-superyacht.jpg"),
    tags: ["editors-pick"],
    pricePerWeek: 450000,
    capacity: 16,
    pricePerPerson: 28000,
    locationDetail: "Victoria Harbour"
  },
  {
    id: "yacht-shanghai",
    title: "Superyacht Charter",
    location: "Shanghai",
    category: "superyachts",
    price: 380000,
    image: img("charter-sophia-yacht.jpg"),
    isNew: true,
    tags: ["new"],
    pricePerWeek: 380000,
    capacity: 12,
    pricePerPerson: 32000,
    locationDetail: "The Bund"
  },
  {
    id: "yacht-bali",
    title: "Superyacht Charter",
    location: "Bali",
    category: "superyachts",
    price: 320000,
    image: img("charter-sophia-yacht.jpg"),
    isNew: true,
    tags: ["new", "trending"],
    pricePerWeek: 320000,
    capacity: 12,
    pricePerPerson: 27000,
    locationDetail: "Benoa Harbour"
  },
];

export const supercars: Experience[] = [
  // Monaco
  {
    id: "revuelto-monaco",
    title: "Supercar Rental",
    location: "Monaco",
    category: "supercars",
    price: 3500,
    image: img("lambo-monaco.jpg"),
    description: "Drive the world's most exclusive supercars through the legendary streets of Monte Carlo.",
    isNew: true,
    isFeatured: true,
    tags: ["new", "featured"],
    locationDetail: "Monte Carlo",
    brand: "Lamborghini Revuelto"
  },
  {
    id: "ferrari-monaco",
    title: "Supercar Rental",
    location: "Monaco",
    category: "supercars",
    price: 22000,
    image: img("laferrari-monaco-1.jpg"),
    images: [
      img("laferrari-monaco-1.jpg"),
      img("laferrari-monaco-2.jpg"),
      img("laferrari-monaco-3.jpg"),
      img("laferrari-monaco-4.jpg")
    ],
    description: "Experience the legendary Ferrari LaFerrari — the most exclusive hybrid hypercar ever built. With 950 horsepower and a limited production of only 499 units worldwide, this is your chance to drive automotive perfection through the iconic streets of Monaco.",
    tags: ["trending", "featured"],
    isFeatured: true,
    locationDetail: "Monte Carlo",
    brand: "Ferrari LaFerrari"
  },
  {
    id: "mclaren-monaco",
    title: "Supercar Rental",
    location: "Monaco",
    category: "supercars",
    price: 2200,
    image: img("mclaren-miami.jpeg"),
    tags: ["new"],
    locationDetail: "Monte Carlo",
    brand: "McLaren 720S"
  },
  // Miami
  {
    id: "mclaren-miami",
    title: "Supercar Rental",
    location: "Miami",
    category: "supercars",
    price: 1500,
    image: img("mclaren-miami.jpeg"),
    tags: ["trending"],
    locationDetail: "South Beach",
    brand: "McLaren"
  },
  {
    id: "lambo-miami",
    title: "Supercar Rental",
    location: "Miami",
    category: "supercars",
    price: 1800,
    image: img("lambo-monaco.jpg"),
    tags: ["trending"],
    locationDetail: "South Beach",
    brand: "Lamborghini Huracán"
  },
  {
    id: "ferrari-miami",
    title: "Supercar Rental",
    location: "Miami",
    category: "supercars",
    price: 1600,
    image: img("ferrari-296-gtb.jpg"),
    tags: ["new"],
    locationDetail: "Miami Beach",
    brand: "Ferrari 488"
  },
  // Beverly Hills
  {
    id: "ferrari-296-beverlyhills",
    title: "Supercar Rental",
    location: "Beverly Hills",
    category: "supercars",
    price: 1995,
    image: img("ferrari-296-gtb.jpg"),
    isNew: true,
    tags: ["new"],
    pricePerWeek: 12500,
    locationDetail: "296 GTS",
    brand: "Ferrari"
  },
  {
    id: "porsche-911-beverlyhills",
    title: "Supercar Rental",
    location: "Beverly Hills",
    category: "supercars",
    price: 1495,
    image: img("porsche-911-beverly-hills.jpg"),
    isNew: true,
    tags: ["new"],
    pricePerWeek: 8995,
    locationDetail: "911 Carrera",
    brand: "Porsche"
  },
  {
    id: "lambo-beverlyhills",
    title: "Supercar Rental",
    location: "Beverly Hills",
    category: "supercars",
    price: 2200,
    image: img("lambo-monaco.jpg"),
    tags: ["trending"],
    locationDetail: "Rodeo Drive",
    brand: "Lamborghini Aventador"
  },
  // Bel Air
  {
    id: "ferrari-488-belair",
    title: "Supercar Rental",
    location: "Bel Air",
    category: "supercars",
    price: 995,
    image: img("ferrari-488-spider.jpg"),
    isNew: true,
    tags: ["new"],
    locationDetail: "Ferrari",
    brand: "Ferrari 488 Spider"
  },
  // Cannes
  {
    id: "laferrari-cannes",
    title: "Supercar Rental",
    location: "Cannes",
    category: "supercars",
    price: 1500,
    image: img("white-laferrari.jpg"),
    isNew: true,
    tags: ["new"],
    locationDetail: "La Croisette",
    brand: "Ferrari LaFerrari"
  },
  {
    id: "mclaren-cannes",
    title: "Supercar Rental",
    location: "Cannes",
    category: "supercars",
    price: 1800,
    image: img("mclaren-miami.jpeg"),
    tags: ["trending"],
    locationDetail: "La Croisette",
    brand: "McLaren 765LT"
  },
  // Côte d'Azur
  {
    id: "mclaren-cotedazur",
    title: "Supercar Rental",
    location: "Côte d'Azur",
    category: "supercars",
    price: 950,
    image: img("supercar-cotedazur.jpg"),
    isNew: true,
    tags: ["new", "trending"],
    locationDetail: "French Riviera",
    brand: "McLaren"
  },
  {
    id: "rally-cotedazur",
    title: "Côte d'Azur Rally Experience",
    location: "Côte d'Azur",
    category: "supercars",
    price: 1999,
    image: img("mclaren-orange-miami.jpeg"),
    tags: ["trending"],
    pricePerPerson: 1999,
    locationDetail: "French Riviera",
    brand: "McLaren"
  },
  // Dubai
  {
    id: "ferrari-dubai",
    title: "Supercar Rental",
    location: "Dubai",
    category: "supercars",
    price: 2000,
    image: img("ferrari-dubai.jpg"),
    description: "Command the streets of Dubai in a Ferrari 812 Superfast.",
    tags: ["new", "trending"],
    pricePerWeek: 10000,
    locationDetail: "Downtown Dubai",
    brand: "Ferrari 812"
  },
  {
    id: "lambo-dubai",
    title: "Supercar Rental",
    location: "Dubai",
    category: "supercars",
    price: 2500,
    image: img("lambo-monaco.jpg"),
    tags: ["trending"],
    locationDetail: "Palm Jumeirah",
    brand: "Lamborghini SVJ"
  },
  {
    id: "mclaren-dubai",
    title: "Supercar Rental",
    location: "Dubai",
    category: "supercars",
    price: 1800,
    image: img("mclaren-miami.jpeg"),
    tags: ["new"],
    locationDetail: "Dubai Marina",
    brand: "McLaren P1"
  },
  // Asia
  {
    id: "supercar-singapore",
    title: "Supercar Rental",
    location: "Singapore",
    category: "supercars",
    price: 1800,
    image: img("ferrari-296-gtb.jpg"),
    tags: ["trending"],
    locationDetail: "Orchard Road",
    brand: "Ferrari"
  },
  {
    id: "supercar-hongkong",
    title: "Supercar Rental",
    location: "Hong Kong",
    category: "supercars",
    price: 1600,
    image: img("lambo-monaco.jpg"),
    isNew: true,
    tags: ["new"],
    locationDetail: "Central",
    brand: "Lamborghini"
  },
  {
    id: "supercar-shanghai",
    title: "Supercar Rental",
    location: "Shanghai",
    category: "supercars",
    price: 1500,
    image: img("mclaren-miami.jpeg"),
    tags: ["editors-pick"],
    locationDetail: "Pudong",
    brand: "McLaren"
  },

];

export const privateJets: Experience[] = [
  {
    id: "gulfstream-stmoritz",
    title: "Private Jet to St Moritz",
    location: "St Moritz",
    category: "privateJets",
    price: 300000,
    image: img("private-jet-st-moritz.png"),
    isNew: true,
    tags: ["new", "editors-pick"],
    capacity: 14,
    pricePerPerson: 21000,
    locationDetail: "Samedan Airport",
    brand: "Gulfstream"
  },
  {
    id: "privatejet-dubai",
    title: "Private Jet Charter",
    location: "Dubai",
    category: "privateJets",
    price: 280000,
    image: img("privatejet-dubai.jpg"),
    description: "Fly in ultimate luxury from Dubai to any destination worldwide.",
    isFeatured: true,
    tags: ["new"],
    capacity: 14,
    pricePerPerson: 20000,
    locationDetail: "Al Maktoum International"
  },
  {
    id: "privatejet-singapore",
    title: "Private Jet Charter",
    location: "Singapore",
    category: "privateJets",
    price: 350000,
    image: img("private-jet-st-moritz.png"),
    isFeatured: true,
    tags: ["featured", "trending"],
    capacity: 14,
    pricePerPerson: 25000,
    locationDetail: "Changi Airport"
  },
  {
    id: "privatejet-hongkong",
    title: "Private Jet Charter",
    location: "Hong Kong",
    category: "privateJets",
    price: 320000,
    image: img("private-jet-st-moritz.png"),
    tags: ["editors-pick"],
    capacity: 12,
    pricePerPerson: 27000,
    locationDetail: "Hong Kong International"
  },
  {
    id: "privatejet-shanghai",
    title: "Private Jet Charter",
    location: "Shanghai",
    category: "privateJets",
    price: 300000,
    image: img("private-jet-st-moritz.png"),
    isNew: true,
    tags: ["new"],
    capacity: 14,
    pricePerPerson: 21000,
    locationDetail: "Hongqiao Airport"
  },
  {
    id: "privatejet-bali",
    title: "Private Jet Charter",
    location: "Bali",
    category: "privateJets",
    price: 280000,
    image: img("private-jet-st-moritz.png"),
    isNew: true,
    tags: ["new", "editors-pick"],
    capacity: 14,
    pricePerPerson: 20000,
    locationDetail: "Ngurah Rai International"
  },
  {
    id: "privatejet-monaco",
    title: "Private Jet Charter",
    location: "Monaco",
    category: "privateJets",
    price: 250000,
    image: img("private-jet-st-moritz.png"),
    tags: ["trending"],
    capacity: 12,
    pricePerPerson: 20000,
    locationDetail: "Nice Côte d'Azur"
  },
];

export const helicopters: Experience[] = [
  {
    id: "blade-monaco-nice",
    title: "Helicopter Charter",
    location: "Monaco",
    category: "helicopters",
    price: 180,
    image: img("helicopter-monaco.jpeg"),
    tags: ["trending"],
    capacity: 6,
    pricePerPerson: 180,
    locationDetail: "Blade",
    brand: "Monaco ↔ Nice"
  },
  {
    id: "monacair-monaco-sttropez",
    title: "Helicopter Charter",
    location: "Monaco",
    category: "helicopters",
    price: 180,
    image: img("helicopter-monacair-sttropez.jpg"),
    tags: ["trending"],
    capacity: 6,
    pricePerPerson: 180,
    locationDetail: "Monacair",
    brand: "Monaco ↔ St Tropez"
  },
  {
    id: "blade-nice-monaco",
    title: "Helicopter Charter",
    location: "Côte d'Azur",
    category: "helicopters",
    price: 350,
    image: img("helicopter-cotedazur.jpeg"),
    description: "Fly between Nice and Monaco aboard a sleek Blade helicopter.",
    isNew: true,
    tags: ["new", "trending"],
    capacity: 2,
    pricePerPerson: 350,
    locationDetail: "Blade",
    brand: "Nice ↔ Monaco"
  },
  {
    id: "blade-cannes-monaco",
    title: "Helicopter Charter",
    location: "Côte d'Azur",
    category: "helicopters",
    price: 1000,
    image: img("helicopter-cannes-monaco.jpeg"),
    description: "Fly between Cannes and Monaco aboard a premium Blade helicopter.",
    isNew: true,
    tags: ["new", "trending"],
    capacity: 4,
    pricePerPerson: 1000,
    locationDetail: "Blade",
    brand: "Cannes ↔ Monaco"
  },
  {
    id: "blade-monaco-sttropez",
    title: "Helicopter Charter",
    location: "Côte d'Azur",
    category: "helicopters",
    price: 2400,
    image: img("helicopter-monaco-sttropez.jpeg"),
    description: "Fly between Monaco and St Tropez aboard a Blade helicopter.",
    isNew: true,
    tags: ["new", "trending"],
    capacity: 6,
    pricePerPerson: 2400,
    locationDetail: "Blade",
    brand: "Monaco ↔ St Tropez"
  },
  {
    id: "hollywood-helicopter",
    title: "Helicopter Charter",
    location: "Beverly Hills",
    category: "helicopters",
    price: 200,
    image: img("hollywood-helicopter.jpg"),
    tags: ["new"],
    locationDetail: "Hollywood"
  },
];

export const luxuryVillas: Experience[] = [
  {
    id: "belair-estate",
    title: "Luxury Estate",
    location: "Bel Air",
    category: "luxuryEstates",
    price: 2500000,
    image: img("luxury-estate-belair.jpg"),
    description: "An extraordinary estate nestled in the Bel Air hills with panoramic views of Los Angeles.",
    isFeatured: true,
    tags: ["featured"],
    pricePerWeek: 2500000,
    locationDetail: "Bel Air Hills"
  },
  {
    id: "pj-villa-bali",
    title: "Private Jet Villa",
    location: "Bali",
    category: "luxuryEstates",
    price: 3500,
    image: img("private-jet-villa.jpg"),
    isNew: true,
    tags: ["new", "trending"],
    pricePerPerson: 3500,
    locationDetail: "Uluwatu",
    brand: "Private Jet Villa"
  },
  {
    id: "domicile-villa-bali",
    title: "Domicile Villa",
    location: "Bali",
    category: "luxuryEstates",
    price: 850,
    image: img("domicile-villa-uluwatu.jpg"),
    isNew: true,
    tags: ["new"],
    pricePerPerson: 850,
    locationDetail: "Uluwatu",
    brand: "Domicile Villa"
  },
  {
    id: "zeno-arete-bali",
    title: "Zeno Arete Villa",
    location: "Bali",
    category: "luxuryEstates",
    price: 1168,
    image: img("pool-zeno-arete.png"),
    description: "Gym | Pools | Sauna | Ice Bath",
    isNew: true,
    tags: ["new"],
    pricePerPerson: 1168,
    locationDetail: "Canggu",
    brand: "Zeno Arete Villa"
  },
  {
    id: "alila-villas-bali",
    title: "Alila Villas",
    location: "Bali",
    category: "luxuryEstates",
    price: 680,
    image: img("alila-villas-uluwatu.jpg"),
    isNew: true,
    tags: ["new"],
    pricePerPerson: 680,
    locationDetail: "Uluwatu",
    brand: "Alila Villas"
  },
];

export const events: Experience[] = [
  {
    id: "f1-monaco",
    title: "Formula 1 Grand Prix de Monaco VIP",
    location: "Monaco",
    category: "events",
    price: 10000,
    image: img("f1-monaco.jpg"),
    tags: ["featured", "trending"],
    pricePerPerson: 10000,
    locationDetail: "Circuit de Monaco",
    brand: "Ferrari"
  },
  {
    id: "cannes-film-festival",
    title: "Cannes Film Festival Red Carpet",
    location: "Cannes",
    category: "events",
    price: 5000,
    image: img("cannes-film-festival.jpg"),
    description: "Walk the iconic red carpet at the Cannes Film Festival.",
    isNew: true,
    tags: ["new", "trending"],
    pricePerPerson: 5000,
    locationDetail: "Palais des Festivals"
  },
  {
    id: "snow-polo-stmoritz",
    title: "Snow Polo World Cup",
    location: "St Moritz",
    category: "events",
    price: 50000,
    image: img("snow-polo-world-cup-st-moritz.jpeg"),
    description: "Experience the world's premier polo tournament on snow.",
    isNew: true,
    tags: ["new", "editors-pick"],
    pricePerPerson: 5000,
    locationDetail: "Frozen Lake St Moritz"
  },
  {
    id: "milan-fashion-week",
    title: "Milan Fashion Week 2026",
    location: "Milan",
    category: "events",
    price: 5000,
    image: img("milan-fashion-week.jpg"),
    description: "Milan | Prada S/S | Front Row VIP",
    tags: ["editors-pick"],
    pricePerPerson: 5000,
    locationDetail: "Via Montenapoleone"
  },
  {
    id: "milan-fashion-versace",
    title: "Milan Fashion Week - Versace",
    location: "Milan",
    category: "events",
    price: 8000,
    image: img("milan-fashion-week-versace.jpg"),
    description: "Milan | Versace S/S | Front Row VIP",
    tags: ["editors-pick"],
    pricePerPerson: 8000,
    locationDetail: "Versace",
    brand: "Versace S/S"
  },
  {
    id: "milan-fashion-armani",
    title: "Milan Fashion Week - Armani",
    location: "Milan",
    category: "events",
    price: 4500,
    image: img("milan-fashion-week-armani.jpg"),
    description: "Milan | Giorgio Armani Spring RTW | Front Row VIP",
    tags: ["editors-pick"],
    pricePerPerson: 4500,
    locationDetail: "Giorgio Armani",
    brand: "Giorgio Armani"
  },
  {
    id: "stbarths-nye",
    title: "Saint Barthélemy New Year Eve",
    location: "St Barths",
    category: "events",
    price: 100000,
    image: img("charter-sophia-yacht.jpg"),
    description: "Ring in 2026 surrounded by the world's most prestigious superyachts.",
    isNew: true,
    tags: ["new", "trending"],
    pricePerPerson: 100000,
    locationDetail: "Gustavia Harbor"
  },
  {
    id: "polo-hamptons",
    title: "Polo Championship Hamptons",
    location: "The Hamptons",
    category: "events",
    price: 35000,
    image: img("f1-monaco.jpg"),
    pricePerPerson: 35000,
    locationDetail: "Bridgehampton"
  },
];

export const dining: Experience[] = [
  {
    id: "novikov-beverlyhills",
    title: "Fine Dining",
    location: "Beverly Hills",
    category: "fineDining",
    price: 100,
    image: img("novikov-beverly-hills.jpg"),
    description: "Beverly Hills | from $100",
    isNew: true,
    tags: ["new", "trending"],
    pricePerPerson: 100,
    locationDetail: "from $100"
  },
  {
    id: "fine-dining-paris",
    title: "Fine Dining Paris",
    location: "Paris",
    category: "fineDining",
    price: 200,
    image: img("fine-dining-paris-eiffel.png"),
    description: "Paris | from $200",
    tags: ["trending"],
    pricePerPerson: 200,
    locationDetail: "from $200"
  },
  {
    id: "savaya-bali",
    title: "Savaya Beach Club",
    location: "Bali",
    category: "barsNightclubs",
    price: 100,
    image: img("savaya-bali.jpeg"),
    isNew: true,
    tags: ["new", "trending"],
    pricePerPerson: 100,
    locationDetail: "from $100",
    brand: "Savaya Beach Club"
  },
  {
    id: "nightclub-london",
    title: "Exclusive Nightclub London",
    location: "London",
    category: "barsNightclubs",
    price: 25000,
    image: img("savaya-beach-club.jpg"),
    isNew: true,
    tags: ["new"],
    pricePerPerson: 25000,
    locationDetail: "Mayfair"
  },
];

// All experiences combined
export const allExperiences: Experience[] = [
  ...superyachts,
  ...supercars,
  ...privateJets,
  ...helicopters,
  ...luxuryVillas,
  ...events,
  ...dining
];
