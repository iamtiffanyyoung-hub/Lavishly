import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";
import { dining } from "@/data/experiences";
import { useFilters } from "@/context/FilterContext";
import { filterExperiences } from "@/utils/filterExperiences";

const Nightlife = () => {
  const { filters } = useFilters();
  const nightlifeOnly = dining.filter(d => d.category === "barsNightclubs");
  const filteredNightlife = filterExperiences(nightlifeOnly, filters);

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Bars & Nightclubs</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          {filteredNightlife.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No venues found matching your filters.</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredNightlife.map((venue) => (
                <LuxuryItemCard
                  key={venue.id}
                  id={venue.id}
                  name={venue.brand || venue.title}
                  image={venue.image}
                  price={venue.pricePerPerson || venue.price}
                  location={venue.location}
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

export default Nightlife;
