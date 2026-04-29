"use client";

import { useState } from "react";
import { getBrandNames, getPriceRange } from "@/lib/cars-data";

interface FilterProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  brand: string;
  priceMin: number;
  priceMax: number;
  fuelType: string;
  condition: string;
}

export default function FilterPanel({ onFilterChange }: FilterProps) {
  const brands = getBrandNames();
  const { min: minPrice, max: maxPrice } = getPriceRange();
  const [localFilters, setLocalFilters] = useState<FilterState>({
    brand: "",
    priceMin: minPrice,
    priceMax: maxPrice,
    fuelType: "",
    condition: "",
  });

  const handleFilterChange = (filters: Partial<FilterState>) => {
    const updatedFilters = { ...localFilters, ...filters };
    setLocalFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleReset = () => {
    const resetFilters = {
      brand: "",
      priceMin: minPrice,
      priceMax: maxPrice,
      fuelType: "",
      condition: "",
    };
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-fit sticky top-20">
      <h3 className="text-lg font-bold mb-6">Filters</h3>

      {/* Brand Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Brand
        </label>
        <select
          value={localFilters.brand}
          onChange={(e) => handleFilterChange({ brand: e.target.value })}
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Price Range
        </label>
        <div className="flex items-center space-x-2 mb-2">
          <input
            type="number"
            placeholder="Min"
            value={localFilters.priceMin}
            onChange={(e) => handleFilterChange({ priceMin: parseInt(e.target.value) || minPrice })}
            className="w-1/2 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            min={minPrice}
            max={maxPrice}
          />
          <span>-</span>
          <input
            type="number"
            placeholder="Max"
            value={localFilters.priceMax}
            onChange={(e) => handleFilterChange({ priceMax: parseInt(e.target.value) || maxPrice })}
            className="w-1/2 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            min={minPrice}
            max={maxPrice}
          />
        </div>
      </div>

      {/* Fuel Type Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Fuel Type
        </label>
        <div className="space-y-2">
          {["Petrol", "Diesel", "Electric", "Hybrid"].map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="radio"
                name="fuelType"
                value={type.toLowerCase()}
                checked={localFilters.fuelType === type.toLowerCase()}
                onChange={(e) => handleFilterChange({ fuelType: e.target.value })}
                className="rounded border-gray-300 text-blue-600"
              />
              <span className="ml-2 text-sm text-gray-700">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Condition Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Condition
        </label>
        <div className="space-y-2">
          {["new", "used"].map((condition) => (
            <label key={condition} className="flex items-center">
              <input
                type="radio"
                name="condition"
                value={condition}
                checked={localFilters.condition === condition}
                onChange={(e) => handleFilterChange({ condition: e.target.value })}
                className="rounded border-gray-300 text-blue-600"
              />
              <span className="ml-2 text-sm text-gray-700 capitalize">{condition}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Transmission Filter */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Transmission
        </label>
        <div className="space-y-2">
          {["Manual", "Automatic"].map((trans) => (
            <label key={trans} className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-blue-600"
              />
              <span className="ml-2 text-sm text-gray-700">{trans}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button 
        onClick={handleReset}
        className="w-full bg-gray-300 text-gray-700 py-2 rounded font-semibold hover:bg-gray-400 transition"
      >
        Reset Filters
      </button>
    </div>
  );
}
