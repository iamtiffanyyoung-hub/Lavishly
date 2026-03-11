
import { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";

const jetData = [
  {
    id: "g650er",
    name: "Gulfstream G650ER",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1000",
    price: 12000,
    location: "New York"
  },
  {
    id: "global7500",
    name: "Bombardier Global 7500",
    image: "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&q=80&w=1000",
    price: 13500,
    location: "London"
  },
  {
    id: "falcon10x",
    name: "Dassault Falcon 10X",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1000",
    price: 11800,
    location: "Paris"
  },
  {
    id: "g700",
    name: "Gulfstream G700",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1000",
    price: 14200,
    location: "Dubai"
  },
  {
    id: "acj320neo",
    name: "Airbus ACJ320neo",
    image: "https://images.unsplash.com/photo-1474302770737-173ee21bab63?auto=format&fit=crop&q=80&w=1000",
    price: 18500,
    location: "Singapore"
  },
  {
    id: "bbj787",
    name: "Boeing BBJ 787",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1000",
    price: 25000,
    location: "Los Angeles"
  },
  {
    id: "legacy650e",
    name: "Embraer Legacy 650E",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1000",
    price: 9800,
    location: "Miami"
  },
  {
    id: "falcon8x",
    name: "Dassault Falcon 8X",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1000",
    price: 10500,
    location: "Tokyo"
  },
  {
    id: "global6000",
    name: "Bombardier Global 6000",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1000",
    price: 11200,
    location: "Sydney"
  },
  {
    id: "citation-longitude",
    name: "Cessna Citation Longitude",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=1000",
    price: 8500,
    location: "Rome"
  },
];

const Jets = () => {
  useEffect(() => {
    // Set browsing session indicator when visiting this page
    sessionStorage.setItem("browsingSession", "true");
  }, []);

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Private Jet Charter</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {jetData.map((jet) => (
              <LuxuryItemCard
                key={jet.id}
                id={jet.id}
                name={jet.name}
                image={jet.image}
                price={jet.price}
                location={jet.location}
                type="jet"
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default Jets;
