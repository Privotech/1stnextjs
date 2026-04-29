"use client";

import { useState } from "react";
import { carsData, Car } from "@/lib/cars-data";
import Link from "next/link";

export default function ComparePage() {
  const [selectedCars, setSelectedCars] = useState<Car[]>([]);

  const handleAddCar = (car: Car) => {
    if (selectedCars.length < 3 && !selectedCars.find(c => c.id === car.id)) {
      setSelectedCars([...selectedCars, car]);
    }
  };

  const handleRemoveCar = (carId: number) => {
    setSelectedCars(selectedCars.filter(c => c.id !== carId));
  };

  const availableCars = carsData.filter(car => !selectedCars.find(c => c.id === car.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">Compare Vehicles</h1>
        <p className="text-xl text-gray-600">
          Select up to 3 vehicles to compare their specifications side by side
        </p>
      </div>

      {/* Selected Cars */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Selected Vehicles ({selectedCars.length}/3)</h2>
        {selectedCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {selectedCars.map((car) => (
              <div key={car.id} className="bg-white rounded-lg shadow-md p-4 border-2 border-blue-500">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-lg">{car.brand} {car.name}</h3>
                    <p className="text-gray-600">{car.year} • ${car.price.toLocaleString()}</p>
                  </div>
                  <button
                    onClick={() => handleRemoveCar(car.id)}
                    className="text-red-500 hover:text-red-700 text-xl"
                  >
                    ×
                  </button>
                </div>
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-32 object-cover rounded mb-3"
                />
                <div className="text-sm text-gray-600">
                  <p>⛽ {car.fuelType}</p>
                  <p>⚙️ {car.transmission}</p>
                  <p>🎨 {car.color}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">No vehicles selected for comparison</p>
            <p className="text-sm text-gray-500">Select vehicles from the list below to get started</p>
          </div>
        )}
      </div>

      {/* Comparison Table */}
      {selectedCars.length >= 2 && (
        <div className="mb-12 overflow-x-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Detailed Comparison</h2>
          <table className="w-full border-collapse bg-white rounded-lg shadow-lg overflow-hidden">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="px-4 py-3 text-left font-semibold">Feature</th>
                {selectedCars.map((car) => (
                  <th key={car.id} className="px-4 py-3 text-center font-semibold">
                    {car.brand} {car.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="px-4 py-3 font-semibold bg-gray-50">Price</td>
                {selectedCars.map((car) => (
                  <td key={car.id} className="px-4 py-3 text-center font-bold text-blue-600">
                    ${car.price.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="px-4 py-3 font-semibold">Year</td>
                {selectedCars.map((car) => (
                  <td key={car.id} className="px-4 py-3 text-center">{car.year}</td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="px-4 py-3 font-semibold bg-gray-50">Mileage</td>
                {selectedCars.map((car) => (
                  <td key={car.id} className="px-4 py-3 text-center">{car.mileage.toLocaleString()} km</td>
                ))}
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="px-4 py-3 font-semibold">Fuel Type</td>
                {selectedCars.map((car) => (
                  <td key={car.id} className="px-4 py-3 text-center">{car.fuelType}</td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="px-4 py-3 font-semibold bg-gray-50">Transmission</td>
                {selectedCars.map((car) => (
                  <td key={car.id} className="px-4 py-3 text-center">{car.transmission}</td>
                ))}
              </tr>
              <tr className="border-b bg-gray-50">
                <td className="px-4 py-3 font-semibold">Color</td>
                {selectedCars.map((car) => (
                  <td key={car.id} className="px-4 py-3 text-center">{car.color}</td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="px-4 py-3 font-semibold bg-gray-50">Condition</td>
                {selectedCars.map((car) => (
                  <td key={car.id} className="px-4 py-3 text-center capitalize">
                    <span className={`px-2 py-1 rounded text-white text-sm ${
                      car.condition === 'new' ? 'bg-green-500' : 'bg-orange-500'
                    }`}>
                      {car.condition}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="bg-gray-50">
                <td className="px-4 py-3 font-semibold">Key Features</td>
                {selectedCars.map((car) => (
                  <td key={car.id} className="px-4 py-3">
                    <ul className="text-sm space-y-1">
                      {car.features.slice(0, 3).map((feature, idx) => (
                        <li key={idx}>• {feature}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Available Cars to Add */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Available Vehicles {selectedCars.length >= 3 && "(Maximum reached)"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableCars.map((car) => (
            <div key={car.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{car.brand} {car.name}</h3>
                <p className="text-gray-600 mb-3">{car.year} • ${car.price.toLocaleString()}</p>
                <button
                  onClick={() => handleAddCar(car)}
                  disabled={selectedCars.length >= 3}
                  className={`w-full py-2 rounded font-semibold transition ${
                    selectedCars.length >= 3
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  {selectedCars.length >= 3 ? "Maximum Reached" : "Add to Compare"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-12 text-center">
        <div className="space-y-4">
          {selectedCars.length >= 2 && (
            <div className="bg-blue-50 rounded-lg p-6">
              <p className="text-gray-700 mb-4">Ready to make a decision?</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition"
                >
                  Contact for Advice
                </Link>
                <button
                  onClick={() => setSelectedCars([])}
                  className="bg-gray-300 text-gray-700 px-6 py-3 rounded font-semibold hover:bg-gray-400 transition"
                >
                  Clear Comparison
                </button>
              </div>
            </div>
          )}
          
          <Link
            href="/cars"
            className="inline-block text-blue-600 hover:text-blue-700 font-semibold"
          >
            ← Back to Browse Cars
          </Link>
        </div>
      </div>
    </div>
  );
}
