import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";
import { events } from "@/data/experiences";
import { useFilters } from "@/context/FilterContext";
import { filterExperiences } from "@/utils/filterExperiences";

// Filter for fashion-related events
const fashionEvents = events.filter(e => 
  e.title.toLowerCase().includes("fashion") || 
  e.location === "Milan"
);

const Fashion = () => {
  const { filters } = useFilters();
  const filteredFashion = filterExperiences(fashionEvents, filters);

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Fashion Shows</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          {filteredFashion.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No fashion events found matching your filters.</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFashion.map((show) => (
                <LuxuryItemCard
                  key={show.id}
                  id={show.id}
                  name={show.title}
                  image={show.image}
                  price={show.pricePerPerson || show.price}
                  location={show.location}
                  type="jet"
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Fashion;
