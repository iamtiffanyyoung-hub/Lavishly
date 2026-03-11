
export type Yacht = {
  id: string;
  name: string;
  description: string;
  price: number;
  length: number;
  capacity: number;
  location: string;
  images: string[];
  amenities: string[];
};

export const yachts: Yacht[] = [
  {
    id: "1",
    name: "Ocean Symphony",
    description: "A masterpiece of naval architecture, offering unparalleled luxury and comfort.",
    price: 150000,
    length: 90,
    capacity: 12,
    location: "Monaco",
    images: [
      "/lovable-uploads/0b765931-861b-45c3-a6ca-9696428b7334.png",
      "/lovable-uploads/d1310640-1e84-4e68-8259-ce17f6c5193c.png"
    ],
    amenities: ["Helipad", "Swimming Pool", "Beach Club", "Spa", "Cinema"]
  },
  {
    id: "2",
    name: "Azure Dreams",
    description: "Experience the epitome of maritime luxury with this stunning vessel.",
    price: 200000,
    length: 110,
    capacity: 16,
    location: "Saint-Tropez",
    images: [
      "/lovable-uploads/8f0ba957-044f-4629-9eb9-06cb597b7547.png",
      "/lovable-uploads/b93c812b-5612-43da-8841-0dc9ceff714d.png"
    ],
    amenities: ["Master Suite", "Gym", "Jacuzzi", "Wine Cellar", "Dance Floor"]
  },
  {
    id: "3",
    name: "Celestial",
    description: "Modern elegance meets maritime excellence in this extraordinary yacht.",
    price: 180000,
    length: 100,
    capacity: 14,
    location: "Ibiza",
    images: [
      "/lovable-uploads/c70c2e8f-6caa-4700-82cc-da3dc56e86fd.png",
      "/lovable-uploads/c6b9577d-28b2-47ff-bee2-27968df261c9.png"
    ],
    amenities: ["Beach Club", "Cinema Room", "Elevator", "Beauty Salon"]
  },
  {
    id: "4",
    name: "Royal Odyssey",
    description: "The ultimate expression of nautical grandeur and sophistication.",
    price: 250000,
    length: 120,
    capacity: 18,
    location: "Capri",
    images: [
      "/lovable-uploads/6c1fa1a3-58a1-4ddf-979f-99aa97ae4321.png",
      "/lovable-uploads/5263dea2-0ac2-4bf2-99eb-30131cd2958f.png"
    ],
    amenities: ["Multiple Pools", "Helipad", "Nightclub", "Sports Court"]
  }
];
