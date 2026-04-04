import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";
import { privateJets, helicopters } from "@/data/experiences";
import { useFilters } from "@/context/FilterContext";
import { filterExperiences } from "@/utils/filterExperiences";

const allJets = [...privateJets, ...helicopters];

const Jets = () => {
  const { filters } = useFilters();
  const filteredJets = filterExperiences(allJets, filters);

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Private Aviation</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          {filteredJets.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No aircraft found matching your filters.</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredJets.map((jet) => (
                <LuxuryItemCard
                  key={jet.id}
                  id={jet.id}
                  name={jet.brand || jet.title}
                  image={jet.image}
                  price={jet.pricePerPerson || jet.price}
                  location={jet.location}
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

export default Jets;
