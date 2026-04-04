import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";
import { events } from "@/data/experiences";
import { useFilters } from "@/context/FilterContext";
import { filterExperiences } from "@/utils/filterExperiences";

const Events = () => {
  const { filters } = useFilters();
  const filteredEvents = filterExperiences(events, filters);

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Exclusive Events</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          {filteredEvents.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No events found matching your filters.</p>
              <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredEvents.map((event) => (
                <LuxuryItemCard
                  key={event.id}
                  id={event.id}
                  name={event.title}
                  image={event.image}
                  price={event.pricePerPerson || event.price}
                  location={event.location}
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

export default Events;
