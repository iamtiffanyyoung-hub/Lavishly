import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { locations, experiences, priceRanges, brands } from "@/types/filters";
import { useFilters } from "@/context/FilterContext";

export function FilterBar() {
  const { 
    filters, 
    setLocation, 
    setExperience, 
    setPriceRange, 
    setBrand, 
    setSearch, 
    setSort,
    clearFilters,
    hasActiveFilters 
  } = useFilters();

  const getLocationLabel = () => {
    if (filters.location) {
      const loc = locations.find(l => l.id === filters.location);
      return loc?.name || 'Location';
    }
    return 'Location';
  };

  const getExperienceLabel = () => {
    if (filters.experience) {
      const exp = experiences.find(e => e.id === filters.experience);
      return exp?.name || 'Experience';
    }
    return 'Experience';
  };

  const getPriceLabel = () => {
    if (filters.priceMin !== null || filters.priceMax !== null) {
      const range = priceRanges.find(r => r.min === filters.priceMin && r.max === filters.priceMax);
      return range?.label || 'Price';
    }
    return 'Price';
  };

  const getBrandLabel = () => {
    if (filters.brand) {
      const brand = brands.find(b => b.id === filters.brand);
      return brand?.name || 'Brands';
    }
    return 'Brands';
  };

  const getSortLabel = () => {
    switch (filters.sort) {
      case 'popular': return 'Most Popular';
      case 'newest': return 'Newest';
      case 'price-high': return 'Price: High to Low';
      case 'price-low': return 'Price: Low to High';
      default: return 'Popularity';
    }
  };

  return (
    <div className="sticky top-16 z-40 w-full bg-white/90 backdrop-blur-md">
      <div className="container mx-auto px-4 py-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input 
            type="search" 
            placeholder="Search......" 
            className="pl-10 bg-gray-100/80 border-0 h-10"
            value={filters.search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className={`w-full justify-between border-0 hover:bg-gray-200/80 ${filters.location ? 'bg-black text-white hover:bg-gray-800' : 'bg-gray-100/80'}`}
              >
                {getLocationLabel()}
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px] max-h-[400px] overflow-y-auto">
              <DropdownMenuItem 
                className="cursor-pointer hover:bg-gray-100 font-semibold"
                onClick={() => setLocation(null)}
              >
                All Locations
              </DropdownMenuItem>
              {locations.map((location) => (
                <DropdownMenuItem 
                  key={location.id}
                  className={`cursor-pointer hover:bg-gray-100 ${filters.location === location.id ? 'bg-gray-100 font-semibold' : ''}`}
                  onClick={() => setLocation(location.id)}
                >
                  {location.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className={`w-full justify-between border-0 hover:bg-gray-200/80 ${filters.experience ? 'bg-black text-white hover:bg-gray-800' : 'bg-gray-100/80'}`}
              >
                {getExperienceLabel()}
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px]">
              <DropdownMenuItem 
                className="cursor-pointer hover:bg-gray-100 font-semibold"
                onClick={() => setExperience(null)}
              >
                All Experiences
              </DropdownMenuItem>
              {experiences.map((exp) => (
                <DropdownMenuItem 
                  key={exp.id}
                  className={`cursor-pointer hover:bg-gray-100 ${filters.experience === exp.id ? 'bg-gray-100 font-semibold' : ''}`}
                  onClick={() => setExperience(exp.id)}
                >
                  {exp.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className={`w-full justify-between border-0 hover:bg-gray-200/80 ${filters.priceMin !== null ? 'bg-black text-white hover:bg-gray-800' : 'bg-gray-100/80'}`}
              >
                {getPriceLabel()}
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px]">
              <DropdownMenuItem 
                className="cursor-pointer hover:bg-gray-100 font-semibold"
                onClick={() => setPriceRange(null, null)}
              >
                All Prices
              </DropdownMenuItem>
              {priceRanges.map((range) => (
                <DropdownMenuItem 
                  key={range.label}
                  className={`cursor-pointer hover:bg-gray-100 ${filters.priceMin === range.min ? 'bg-gray-100 font-semibold' : ''}`}
                  onClick={() => setPriceRange(range.min, range.max)}
                >
                  {range.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className={`w-full justify-between border-0 hover:bg-gray-200/80 ${filters.brand ? 'bg-black text-white hover:bg-gray-800' : 'bg-gray-100/80'}`}
              >
                {getBrandLabel()}
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px]">
              <DropdownMenuItem 
                className="cursor-pointer hover:bg-gray-100 font-semibold"
                onClick={() => setBrand(null)}
              >
                All Brands
              </DropdownMenuItem>
              {brands.map((brand) => (
                <DropdownMenuItem 
                  key={brand.id}
                  className={`cursor-pointer hover:bg-gray-100 ${filters.brand === brand.id ? 'bg-gray-100 font-semibold' : ''}`}
                  onClick={() => setBrand(brand.id)}
                >
                  {brand.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                className={`w-full justify-between border-0 hover:bg-gray-200/80 ${filters.sort ? 'bg-black text-white hover:bg-gray-800' : 'bg-gray-100/80'}`}
              >
                {getSortLabel()}
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px]">
              <DropdownMenuItem onClick={() => setSort(null)}>All</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSort('popular')}>Most Popular</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSort('newest')}>Newest</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSort('price-high')}>Price: High to Low</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSort('price-low')}>Price: Low to High</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {hasActiveFilters && (
            <Button 
              variant="outline"
              className="w-full bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
              onClick={clearFilters}
            >
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
