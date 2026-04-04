import { Experience } from "@/data/experiences";
import { FilterState } from "@/context/FilterContext";

// Map filter experience IDs to category values
const experienceToCategory: Record<string, string[]> = {
  'superyachts': ['superyachts'],
  'private-jets': ['privateJets'],
  'helicopters': ['helicopters'],
  'luxury-cars': ['supercars'],
  'villas': ['luxuryEstates'],
  'dining': ['fineDining'],
  'nightlife': ['barsNightclubs'],
  'events': ['events'],
};

// Map filter location IDs to location names (case-insensitive matching)
const locationMap: Record<string, string[]> = {
  'monaco': ['Monaco'],
  'st-tropez': ['Saint-Tropez', 'St Tropez', 'St-Tropez'],
  'cannes': ['Cannes'],
  'french-riviera': ['Côte d\'Azur', 'Cote d\'Azur', 'French Riviera'],
  'st-barths': ['St Barths', 'St. Barths', 'Saint Barths'],
  'st-martin': ['St Martin', 'St. Martin', 'Saint Martin'],
  'bahamas': ['Bahamas', 'Nassau'],
  'bali': ['Bali', 'Uluwatu', 'Canggu', 'Seminyak'],
  'dubai': ['Dubai'],
  'mykonos': ['Mykonos'],
  'beverly-hills': ['Beverly Hills'],
  'bel-air': ['Bel Air', 'Bel-Air'],
  'miami': ['Miami', 'South Beach'],
  'st-moritz': ['St Moritz', 'St. Moritz', 'Saint Moritz'],
  'milan': ['Milan', 'Milano'],
  'singapore': ['Singapore'],
  'hong-kong': ['Hong Kong'],
  'shanghai': ['Shanghai'],
};

// Map filter brand IDs to brand names (case-insensitive matching)
const brandMap: Record<string, string[]> = {
  // Yachts
  'feadship': ['Feadship', 'Sophia', 'Faith', 'Lady S'],
  'lurssen': ['Lürssen', 'Lurssen', 'AHPO', 'Kismet', 'Whisper', 'Renaissance'],
  'oceanco': ['Oceanco', 'Infinity'],
  'benetti': ['Benetti', 'Luminosity'],
  'san-lorenzo': ['San Lorenzo', 'Virtuosity'],
  'majesty': ['Majesty'],
  // Cars
  'ferrari': ['Ferrari'],
  'lamborghini': ['Lamborghini'],
  'mclaren': ['McLaren'],
  'porsche': ['Porsche'],
  // Jets/Helicopters
  'gulfstream': ['Gulfstream'],
  'blade': ['Blade'],
  'monacair': ['Monacair'],
};

export function filterExperiences(
  experiences: Experience[],
  filters: FilterState,
  categoryFilter?: string
): Experience[] {
  let filtered = [...experiences];

  // Category filter (for specific pages like Yachts, Cars, etc.)
  if (categoryFilter) {
    filtered = filtered.filter(exp => exp.category === categoryFilter);
  }

  // Location filter
  if (filters.location) {
    const locationNames = locationMap[filters.location] || [filters.location];
    filtered = filtered.filter(exp => 
      locationNames.some(loc => 
        exp.location.toLowerCase().includes(loc.toLowerCase()) ||
        (exp.locationDetail && exp.locationDetail.toLowerCase().includes(loc.toLowerCase()))
      )
    );
  }

  // Experience type filter
  if (filters.experience) {
    const categories = experienceToCategory[filters.experience] || [filters.experience];
    filtered = filtered.filter(exp => 
      categories.includes(exp.category)
    );
  }

  // Price filter
  if (filters.priceMin !== null) {
    filtered = filtered.filter(exp => {
      const price = exp.pricePerWeek || exp.pricePerPerson || exp.price;
      return price >= filters.priceMin!;
    });
  }
  if (filters.priceMax !== null) {
    filtered = filtered.filter(exp => {
      const price = exp.pricePerWeek || exp.pricePerPerson || exp.price;
      return price <= filters.priceMax!;
    });
  }

  // Brand filter
  if (filters.brand) {
    const brandNames = brandMap[filters.brand] || [filters.brand];
    filtered = filtered.filter(exp => {
      if (!exp.brand && !exp.locationDetail) return false;
      const searchIn = `${exp.brand || ''} ${exp.locationDetail || ''}`.toLowerCase();
      return brandNames.some(brand => 
        searchIn.includes(brand.toLowerCase())
      );
    });
  }

  // Search filter (text search across multiple fields)
  if (filters.search && filters.search.trim()) {
    const searchLower = filters.search.toLowerCase().trim();
    filtered = filtered.filter(exp =>
      exp.title.toLowerCase().includes(searchLower) ||
      exp.location.toLowerCase().includes(searchLower) ||
      (exp.brand && exp.brand.toLowerCase().includes(searchLower)) ||
      (exp.locationDetail && exp.locationDetail.toLowerCase().includes(searchLower)) ||
      (exp.description && exp.description.toLowerCase().includes(searchLower))
    );
  }

  // Sort
  if (filters.sort) {
    switch (filters.sort) {
      case 'price-high':
        filtered.sort((a, b) => {
          const priceA = a.pricePerWeek || a.pricePerPerson || a.price;
          const priceB = b.pricePerWeek || b.pricePerPerson || b.price;
          return priceB - priceA;
        });
        break;
      case 'price-low':
        filtered.sort((a, b) => {
          const priceA = a.pricePerWeek || a.pricePerPerson || a.price;
          const priceB = b.pricePerWeek || b.pricePerPerson || b.price;
          return priceA - priceB;
        });
        break;
      case 'newest':
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'popular':
        filtered.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }
  }

  return filtered;
}
