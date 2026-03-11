
import { Navbar } from "@/components/Navbar";
import { LuxuryItemCard } from "@/components/LuxuryItemCard";
import { FilterBar } from "@/components/FilterBar";

const carData = [
  {
    id: "bugatti-chiron",
    name: "Bugatti Chiron",
    image: "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?auto=format&fit=crop&q=80&w=1000",
    price: 15000,
    location: "Dubai"
  },
  {
    id: "rolls-royce-phantom",
    name: "Rolls-Royce Phantom",
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&q=80&w=1000",
    price: 8000,
    location: "London"
  },
  {
    id: "lamborghini-aventador",
    name: "Lamborghini Aventador SVJ",
    image: "https://images.unsplash.com/photo-1600712242805-5f78671b24da?auto=format&fit=crop&q=80&w=1000",
    price: 10000,
    location: "Miami"
  },
  {
    id: "ferrari-sf90-stradale",
    name: "Ferrari SF90 Stradale",
    image: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&q=80&w=1000",
    price: 9500,
    location: "Monaco"
  },
  {
    id: "bentley-continental-gt",
    name: "Bentley Continental GT",
    image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&q=80&w=1000",
    price: 7000,
    location: "Paris"
  },
  {
    id: "mclaren-720s",
    name: "McLaren 720S",
    image: "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?auto=format&fit=crop&q=80&w=1000",
    price: 8500,
    location: "Los Angeles"
  },
  {
    id: "aston-martin-valkyrie",
    name: "Aston Martin Valkyrie",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000",
    price: 12000,
    location: "Singapore"
  },
  {
    id: "pagani-huayra",
    name: "Pagani Huayra BC",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1000",
    price: 13000,
    location: "Abu Dhabi"
  },
  {
    id: "mercedes-maybach",
    name: "Mercedes-Maybach S-Class",
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=1000",
    price: 5500,
    location: "New York"
  },
  {
    id: "koenigsegg-jesko",
    name: "Koenigsegg Jesko",
    image: "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?auto=format&fit=crop&q=80&w=1000",
    price: 14000,
    location: "Las Vegas"
  }
];

const Cars = () => {
  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold mb-6">Luxury Car Rental</h1>
          <div className="mb-8">
            <FilterBar />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {carData.map((car) => (
              <LuxuryItemCard
                key={car.id}
                id={car.id}
                name={car.name}
                image={car.image}
                price={car.price}
                location={car.location}
                type="car"
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
};

export default Cars;
