import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";
import { superyachts } from "@/data/experiences";
import { useFilters } from "@/context/FilterContext";
import { filterExperiences } from "@/utils/filterExperiences";

const Yachts = () => {
  const { filters } = useFilters();
  const filteredYachts = filterExperiences(superyachts, filters);

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Superyacht Charter</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          {filteredYachts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No yachts found matching your filters.</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredYachts.map((yacht) => (
                <LuxuryItemCard
                  key={yacht.id}
                  id={yacht.id}
                  name={yacht.brand || yacht.title}
                  image={yacht.image}
                  price={yacht.pricePerWeek ? yacht.pricePerWeek / 7 : yacht.price}
                  location={yacht.location}
                  type="yacht"
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Yachts;
