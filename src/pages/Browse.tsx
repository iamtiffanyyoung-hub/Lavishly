import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";
import { allExperiences } from "@/data/experiences";
import { useFilters } from "@/context/FilterContext";
import { filterExperiences } from "@/utils/filterExperiences";

// Map categories to card types
const categoryToType: Record<string, "yacht" | "jet" | "car" | "villa"> = {
  superyachts: "yacht",
  privateJets: "jet",
  helicopters: "jet",
  supercars: "car",
  luxuryEstates: "villa",
  events: "jet",
  fineDining: "jet",
  barsNightclubs: "jet",
};

const Browse = () => {
  const { filters, hasActiveFilters } = useFilters();
  const filteredExperiences = filterExperiences(allExperiences, filters);

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-2">Browse Experiences</h1>
          <p className="text-gray-500 mb-6">
            {hasActiveFilters 
              ? `${filteredExperiences.length} experiences found`
              : `${allExperiences.length} luxury experiences available`
            }
          </p>
          <div className="mb-8">
            <FilterBar />
          </div>
          {filteredExperiences.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No experiences found matching your filters.</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredExperiences.map((exp) => (
                <LuxuryItemCard
                  key={exp.id}
                  id={exp.id}
                  name={exp.brand || exp.title}
                  image={exp.image}
                  price={exp.pricePerPerson || exp.pricePerWeek || exp.price}
                  location={exp.location}
                  type={categoryToType[exp.category] || "jet"}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Browse;
