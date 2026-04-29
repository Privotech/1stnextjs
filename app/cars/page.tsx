"use client";

import { useState } from "react";
import CarCard from "@/components/CarCard";
import FilterPanel from "@/components/FilterPanel";
import { carsData } from "@/lib/cars-data";

export default function CarsPage() {
  const [filters, setFilters] = useState({
    brand: "",
    priceMin: 0,
    priceMax: 100000,
    fuelType: "",
    condition: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredCars = carsData.filter((car) => {
    const matchesSearch =
      car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBrand = filters.brand === "" || car.brand === filters.brand;
    const matchesPrice =
      car.price >= filters.priceMin && car.price <= filters.priceMax;
    const matchesFuel =
      filters.fuelType === "" || car.fuelType === filters.fuelType;
    const matchesCondition =
      filters.condition === "" || car.condition === filters.condition;

    return (
      matchesSearch &&
      matchesBrand &&
      matchesPrice &&
      matchesFuel &&
      matchesCondition
    );
  });

  const sortedCars = [...filteredCars].sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "year-new") return b.year - a.year;
    if (sortBy === "mileage-low") return a.mileage - b.mileage;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Browse All Vehicles
        </h1>
        <p className="text-gray-600">
          Showing <span className="font-semibold">{sortedCars.length}</span>{" "}
          vehicles
        </p>
      </div>

      <div className="mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by brand or model..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 pl-10"
          />
          <span className="absolute left-3 top-3.5 text-gray-400">🔍</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/4">
          <FilterPanel onFilterChange={setFilters} />
        </div>

        <div className="lg:w-3/4">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600 font-semibold">
              {sortedCars.length} vehicles found
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="year-new">Year: Newest First</option>
              <option value="mileage-low">Mileage: Low to High</option>
            </select>
          </div>

          {sortedCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-2xl text-gray-600 mb-4">No vehicles found</p>
              <p className="text-gray-500">
                Try adjusting your filters or search criteria
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
