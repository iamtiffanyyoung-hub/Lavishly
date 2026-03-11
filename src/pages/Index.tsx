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
      id: 1,
      title: "PRIVATE JET CHARTER",
      location: "St Tropez",
      image: "/lovable-uploads/d71e8243-2d69-4f47-97ac-d3116a6571a2.png",
      path: "/jets"
    },
    {
      id: 2,
      title: "SUPERYACHT CHARTER",
      location: "Monaco",
      image: "/lovable-uploads/481a8e96-2111-40fa-9690-2f831de110b3.png",
      path: "/yachts"
    },
    {
      id: 3,
      title: "LUXURY CAR RENTAL",
      location: "Dubai",
      image: "/lovable-uploads/ae3062db-20b8-4e81-bd9a-f7e67c0257a5.png",
      path: "/cars"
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
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow">
        <div className="flex flex-col w-full">
          {experienceCards.map((card) => (
            <Link 
              key={card.id} 
              to={card.path} 
              className="relative w-full h-[33.33vh] block"
              onClick={() => sessionStorage.setItem("browsingSession", "true")}
            >
              <img 
                src={card.image} 
                alt={card.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 flex justify-between items-center w-full">
                <div>
                  <h2 className="text-white text-xl font-bold">{card.title}</h2>
                  <p className="text-white/80 text-sm">{card.location}</p>
                </div>
                <button className="text-white p-2">
                  <Star className="h-6 w-6" />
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
