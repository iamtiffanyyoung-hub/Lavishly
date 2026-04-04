import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const App = () => {
  const [showYachts, setShowYachts] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is returning from another page
    const returnFromBrowsing = sessionStorage.getItem("browsingSession");
    
    if (returnFromBrowsing) {
      // If returning from browsing, skip the video
      setShowYachts(true);
      // Clear the browsing session indicator
      sessionStorage.removeItem("browsingSession");
    } else {
      // Set timeout to automatically transition after 18 seconds
      const timer = setTimeout(() => {
        navigate("/landing");
      }, 18000);
      
      // Clean up timer if component unmounts
      return () => clearTimeout(timer);
    }
  }, [navigate]);

  const handleVideoClick = () => {
    navigate("/landing");
  };

  const experienceCards = [
    {
      id: 0,
      title: "BROWSE ALL EXPERIENCES",
      location: "Worldwide",
      image: "/experiences/ahpo-superyacht.jpg",
      path: "/browse"
    },
    {
      id: 1,
      title: "SUPERYACHT CHARTER",
      location: "Monaco",
      image: "/lovable-uploads/superyacht-sophia.jpg",
      path: "/yachts"
    },
    {
      id: 2,
      title: "PRIVATE JET CHARTER",
      location: "St Moritz",
      image: "/lovable-uploads/privatejet-falcon.jpg",
      path: "/jets"
    },
    {
      id: 3,
      title: "HELICOPTER CHARTER",
      location: "Côte d'Azur",
      image: "/experiences/helicopter-cotedazur.jpeg",
      path: "/helicopters"
    },
    {
      id: 4,
      title: "SUPERCAR RENTAL",
      location: "Monaco",
      image: "/lovable-uploads/supercar-mclaren.jpg",
      path: "/cars"
    },
    {
      id: 5,
      title: "LUXURY VILLA RENTAL",
      location: "Bali",
      image: "/lovable-uploads/luxury-villa.jpg",
      path: "/villas"
    },
    {
      id: 6,
      title: "EXCLUSIVE EVENTS",
      location: "Monaco",
      image: "/experiences/f1-monaco.jpg",
      path: "/events"
    },
    {
      id: 7,
      title: "FINE DINING",
      location: "Beverly Hills",
      image: "/experiences/novikov-beverly-hills.jpg",
      path: "/dining"
    },
    {
      id: 8,
      title: "BARS & NIGHTCLUBS",
      location: "Bali",
      image: "/experiences/savaya-beach-club.jpg",
      path: "/nightlife"
    },
    {
      id: 9,
      title: "FASHION SHOWS",
      location: "Milan",
      image: "/experiences/milan-fashion-week.jpg",
      path: "/fashion"
    }
  ];

  if (!showYachts) {
    return (
      <div className="w-screen h-screen cursor-pointer relative" onClick={handleVideoClick}>
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/video/ship.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/30">
          <Navbar />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main>
        <div className="flex flex-col w-full">
          {experienceCards.map((card) => (
            <Link 
              key={card.id} 
              to={card.path} 
              className="relative w-full block"
              onClick={() => sessionStorage.setItem("browsingSession", "true")}
            >
              <img 
                src={card.image} 
                alt={card.title}
                className="w-full h-auto object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 flex justify-between items-center w-full">
                <div>
                  <h2 className="text-white text-2xl font-bold tracking-wide">{card.title}</h2>
                  <p className="text-white/80 text-base">{card.location}</p>
                </div>
                <button className="text-white p-2 hover:text-[#ff5e62] transition-colors">
                  <Star className="h-7 w-7" />
                </button>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
