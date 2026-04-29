"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Car, carsData } from "@/lib/cars-data";
import CarCard from "@/components/CarCard";

export default function SavedPage() {
  const [savedCars, setSavedCars] = useState<Car[]>([]);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
      // Load saved cars from localStorage
      const saved = localStorage.getItem("savedCars");
      if (saved) {
        const savedCarIds = JSON.parse(saved);
        // Use the imported cars data
        const cars = carsData.filter(car => savedCarIds.includes(car.id));
        setSavedCars(cars);
      }
    }
  }, []);

  const handleRemoveSaved = (carId: number) => {
    const updatedSavedCars = savedCars.filter(car => car.id !== carId);
    setSavedCars(updatedSavedCars);
    
    // Update localStorage
    const savedCarIds = updatedSavedCars.map(car => car.id);
    localStorage.setItem("savedCars", JSON.stringify(savedCarIds));
  };

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="bg-blue-100 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <span className="text-4xl">❤️</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Sign In Required</h1>
          <p className="text-xl text-gray-600 mb-8">
            Please sign in to view and manage your saved vehicles
          </p>
          <div className="space-y-4">
            <Link
              href="/auth/signin"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition"
            >
              Sign In
            </Link>
            <div>
              <span className="text-gray-600">Don't have an account? </span>
              <Link href="/auth/signup" className="text-blue-600 hover:text-blue-700 font-semibold">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Saved Vehicles</h1>
        <p className="text-gray-600">
          You have {savedCars.length} saved {savedCars.length === 1 ? 'vehicle' : 'vehicles'}
        </p>
      </div>

      {savedCars.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-gray-100 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <span className="text-4xl">🚗</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Saved Vehicles Yet</h2>
          <p className="text-gray-600 mb-8">
            Start browsing and save your favorite vehicles for easy comparison later
          </p>
          <Link
            href="/cars"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition"
          >
            Browse Vehicles
          </Link>
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Saved</h3>
              <p className="text-3xl font-bold text-blue-600">{savedCars.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Average Price</h3>
              <p className="text-3xl font-bold text-green-600">
                ${Math.round(savedCars.reduce((sum, car) => sum + car.price, 0) / savedCars.length).toLocaleString()}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Brands</h3>
              <p className="text-3xl font-bold text-purple-600">
                {[...new Set(savedCars.map(car => car.brand))].length}
              </p>
            </div>
          </div>

          {/* Saved Cars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {savedCars.map((car) => (
              <div key={car.id} className="relative">
                <CarCard car={car} />
                <button
                  onClick={() => handleRemoveSaved(car.id)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition z-10"
                  title="Remove from saved"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Next Steps</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/compare"
                className="bg-white text-blue-600 px-4 py-3 rounded font-semibold hover:bg-blue-50 transition text-center"
              >
                Compare Vehicles
              </Link>
              <Link
                href="/contact"
                className="bg-white text-blue-600 px-4 py-3 rounded font-semibold hover:bg-blue-50 transition text-center"
              >
                Get Expert Advice
              </Link>
              <button
                onClick={() => {
                  localStorage.removeItem("savedCars");
                  setSavedCars([]);
                }}
                className="bg-red-600 text-white px-4 py-3 rounded font-semibold hover:bg-red-700 transition text-center"
              >
                Clear All Saved
              </button>
            </div>
          </div>
        </>
      )}

      {/* User Info */}
      {user && (
        <div className="mt-12 text-center text-sm text-gray-600">
          <p>Signed in as {user.email}</p>
          <button
            onClick={() => {
              localStorage.removeItem("user");
              window.location.href = "/";
            }}
            className="text-blue-600 hover:text-blue-700 font-semibold"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
