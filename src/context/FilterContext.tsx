import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface FilterState {
  location: string | null;
  experience: string | null;
  priceMin: number | null;
  priceMax: number | null;
  brand: string | null;
  search: string;
  sort: 'popular' | 'newest' | 'price-high' | 'price-low' | null;
}

interface FilterContextType {
  filters: FilterState;
  setLocation: (location: string | null) => void;
  setExperience: (experience: string | null) => void;
  setPriceRange: (min: number | null, max: number | null) => void;
  setBrand: (brand: string | null) => void;
  setSearch: (search: string) => void;
  setSort: (sort: FilterState['sort']) => void;
  clearFilters: () => void;
  hasActiveFilters: boolean;
}

const defaultFilters: FilterState = {
  location: null,
  experience: null,
  priceMin: null,
  priceMax: null,
  brand: null,
  search: '',
  sort: null,
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);

  const setLocation = (location: string | null) => {
    setFilters(prev => ({ ...prev, location }));
  };

  const setExperience = (experience: string | null) => {
    setFilters(prev => ({ ...prev, experience }));
  };

  const setPriceRange = (priceMin: number | null, priceMax: number | null) => {
    setFilters(prev => ({ ...prev, priceMin, priceMax }));
  };

  const setBrand = (brand: string | null) => {
    setFilters(prev => ({ ...prev, brand }));
  };

  const setSearch = (search: string) => {
    setFilters(prev => ({ ...prev, search }));
  };

  const setSort = (sort: FilterState['sort']) => {
    setFilters(prev => ({ ...prev, sort }));
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

  const hasActiveFilters = !!(
    filters.location ||
    filters.experience ||
    filters.priceMin ||
    filters.priceMax ||
    filters.brand ||
    filters.search ||
    filters.sort
  );

  return (
    <FilterContext.Provider
      value={{
        filters,
        setLocation,
        setExperience,
        setPriceRange,
        setBrand,
        setSearch,
        setSort,
        clearFilters,
        hasActiveFilters,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
}

export function useFilters() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
}
