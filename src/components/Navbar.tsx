import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Menu, Search, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { locations, experiences, priceRanges, brands } from "@/types/filters";
import { useState, useEffect } from "react";

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedExperience, setSelectedExperience] = useState("all");
  const [search, setSearch] = useState("");
  const [showOverlay, setShowOverlay] = useState(false);

  // Helper: is on experience cards page (live demo)
  const isLiveDemo = location.pathname === "/" || location.pathname === "/app";

  useEffect(() => {
    const handleScroll = () => {
      // 64px is the navbar height
      setShowOverlay(window.scrollY > window.innerHeight - 64);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50">
      {showOverlay && <div className="absolute inset-0 w-full h-full bg-black/80 pointer-events-none z-0" />}
      <div className="container mx-auto px-4 h-16 flex items-center justify-between relative z-10">
        <Link to="/" className="h-4">
          <img 
            src="/lovable-uploads/6ac08c3a-00aa-451c-b0d8-fc082e805589.png" 
            alt="LAVISHLY" 
            className="h-full w-auto"
          />
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full text-white hover:text-white/80">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent className="w-full sm:max-w-lg">
            {/* Landing Page Burger Menu */}
            {!isLiveDemo && (
              <div className="space-y-6 py-6">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-4">
                  <Link to="/landing" className="text-lg font-gotham hover:text-[#ff8551]">Home</Link>
                  <a href="#features" className="text-lg font-gotham hover:text-[#ff8551]">Features</a>
                  <a href="#experiences" className="text-lg font-gotham hover:text-[#ff8551]">Experiences</a>
                  <a href="#contact" className="text-lg font-gotham hover:text-[#ff8551]">Contact</a>
                  <Button onClick={() => navigate("/")} className="w-full mt-4 bg-gradient-to-r from-[#ff8551] via-[#ff5e62] to-[#ff306e] hover:brightness-110 text-white text-lg py-4">Live Demo</Button>
                </nav>
              </div>
            )}
            {/* Live Demo (Experience Cards) Burger Menu */}
            {isLiveDemo && (
              <div className="space-y-6 py-6">
                <Button onClick={() => navigate("/landing")} className="w-full mb-6 bg-gradient-to-r from-[#ff8551] via-[#ff5e62] to-[#ff306e] hover:brightness-110 text-white text-lg py-4">Back to Landing Page</Button>
                <SheetHeader>
                  <SheetTitle>Filter Experiences</SheetTitle>
                </SheetHeader>
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input 
                      type="search" 
                      placeholder="Search experiences..." 
                      className="pl-10 bg-gray-100/80 border-0 h-10" 
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2">
                    {["all", ...experiences.map(e => e.name)]?.map((exp) => (
                      <Button
                        key={exp}
                        variant={selectedExperience === exp ? "default" : "outline"}
                        className={`text-xs px-3 py-1 ${selectedExperience === exp ? "bg-gradient-to-r from-[#ff8551] via-[#ff5e62] to-[#ff306e] text-white" : ""}`}
                        onClick={() => setSelectedExperience(exp)}
                      >
                        {exp === "all" ? "All" : exp}
                      </Button>
                    ))}
                  </div>
                  {/* Example: Filtered experience cards preview (optional) */}
                  {/* You can pass selectedExperience and search to the parent or context to filter the main cards */}
                </div>
              </div>
            )}
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
}
