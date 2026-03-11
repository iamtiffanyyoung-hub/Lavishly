
import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";

const yachtData = [
  {
    id: "azzam",
    name: "Azzam",
    image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1000",
    price: 75000,
    location: "Monaco"
  },
  {
    id: "eclipse",
    name: "Eclipse",
    image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&q=80&w=1000",
    price: 65000,
    location: "Saint-Tropez"
  },
  {
    id: "dilbar",
    name: "Dilbar",
    image: "https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?auto=format&fit=crop&q=80&w=1000",
    price: 60000,
    location: "Ibiza"
  },
  {
    id: "al-said",
    name: "Al Said",
    image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1000",
    price: 55000,
    location: "Dubai"
  },
  {
    id: "topaz",
    name: "Topaz",
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&q=80&w=1000",
    price: 52000,
    location: "Cannes"
  },
  {
    id: "motor-yacht-a",
    name: "Motor Yacht A",
    image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1000",
    price: 50000,
    location: "Sardinia"
  },
  {
    id: "radiant",
    name: "Radiant",
    image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=1000",
    price: 48000,
    location: "Amalfi Coast"
  },
  {
    id: "pelorus",
    name: "Pelorus",
    image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1000",
    price: 45000,
    location: "Greek Islands"
  },
  {
    id: "octopus",
    name: "Octopus",
    image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1000",
    price: 42000,
    location: "Caribbean"
  },
  {
    id: "serene",
    name: "Serene",
    image: "https://images.unsplash.com/photo-1605281317010-fe5ffe798166?auto=format&fit=crop&q=80&w=1000",
    price: 40000,
    location: "Bahamas"
  }
];

const Yachts = () => {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Superyacht Charter</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {yachtData.map((yacht) => (
              <LuxuryItemCard
                key={yacht.id}
                id={yacht.id}
                name={yacht.name}
                image={yacht.image}
                price={yacht.price}
                location={yacht.location}
                type="yacht"
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default Yachts;
