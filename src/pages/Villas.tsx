import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";
import { luxuryVillas } from "@/data/experiences";
import { useFilters } from "@/context/FilterContext";
import { filterExperiences } from "@/utils/filterExperiences";

const Villas = () => {
  const { filters } = useFilters();
  const filteredVillas = filterExperiences(luxuryVillas, filters);

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Luxury Villa Rental</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          {filteredVillas.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No villas found matching your filters.</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredVillas.map((villa) => (
                <LuxuryItemCard
                  key={villa.id}
                  id={villa.id}
                  name={villa.brand || villa.title}
                  image={villa.image}
                  price={villa.pricePerPerson || villa.price}
                  location={villa.location}
                  type="villa"
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Villas;
