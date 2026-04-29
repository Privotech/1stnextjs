"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Car } from "@/lib/cars-data";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
      
      // Check if car is saved
      const savedCars = localStorage.getItem("savedCars");
      if (savedCars) {
        const savedCarIds = JSON.parse(savedCars);
        setIsSaved(savedCarIds.includes(car.id));
      }
    }
  }, [car.id]);

  const handleSaveToggle = () => {
    if (!user) {
      // Redirect to sign in
      window.location.href = "/auth/signin";
      return;
    }

    const savedCars = localStorage.getItem("savedCars");
    let savedCarIds = savedCars ? JSON.parse(savedCars) : [];
    
    if (isSaved) {
      // Remove from saved
      savedCarIds = savedCarIds.filter((id: number) => id !== car.id);
    } else {
      // Add to saved
      savedCarIds.push(car.id);
    }
    
    localStorage.setItem("savedCars", JSON.stringify(savedCarIds));
    setIsSaved(!isSaved);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      {/* Image */}
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover hover:scale-110 transition duration-300"
        />
        <div className="absolute top-3 right-3">
          <span
            className={`px-3 py-1 rounded-full text-white text-xs font-bold ${
              car.condition === "new" ? "bg-green-500" : "bg-orange-500"
            }`}
          >
            {car.condition.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Brand and Model */}
        <h3 className="text-lg font-bold text-gray-900">
          {car.brand} <span className="text-blue-600">{car.name}</span>
        </h3>

        {/* Year and Mileage */}
        <p className="text-sm text-gray-600 mb-2">
          {car.year} • {car.mileage.toLocaleString()} km
        </p>

        {/* Price */}
        <div className="mb-3">
          <span className="text-2xl font-bold text-blue-600">
            ${car.price.toLocaleString()}
          </span>
        </div>

        {/* Quick Info */}
        <div className="flex justify-between text-xs text-gray-600 mb-3 pb-3 border-b">
          <span>⛽ {car.fuelType}</span>
          <span>⚙️ {car.transmission}</span>
          <span>🎨 {car.color}</span>
        </div>

        {/* Features */}
        <p className="text-xs text-gray-600 mb-4 line-clamp-2">
          {car.features.join(", ")}
        </p>

        {/* Buttons */}
        <div className="flex space-x-2">
          <Link
            href={`/cars/${car.id}`}
            className="flex-1 bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition text-center"
          >
            View Details
          </Link>
          <button 
            onClick={handleSaveToggle}
            className={`flex-1 border-2 py-2 rounded font-semibold transition ${
              isSaved 
                ? "bg-red-500 text-white border-red-500 hover:bg-red-600" 
                : "border-blue-600 text-blue-600 hover:bg-blue-50"
            }`}
          >
            {isSaved ? "❤️ Saved" : "🤍 Save"}
          </button>
        </div>
      </div>
    </div>
  );
}
