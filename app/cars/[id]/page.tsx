"use client";

import { useState } from "react";
import Link from "next/link";
import { carsData } from "@/lib/cars-data";
import CarCard from "@/components/CarCard";

interface CarDetailPageProps {
  params: {
    id: string;
  };
}

export default function CarDetailPage({ params }: CarDetailPageProps) {
  const car = carsData.find((c) => c.id === parseInt(params.id));
  const [isSaved, setIsSaved] = useState(false);

  if (!car) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Vehicle Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            The vehicle you are looking for does not exist.
          </p>
          <Link
            href="/cars"
            className="bg-blue-600 text-white px-8 py-3 rounded font-bold hover:bg-blue-700 transition"
          >
            Back to All Vehicles
          </Link>
        </div>
      </div>
    );
  }

  const relatedCars = carsData
    .filter((c) => c.brand === car.brand && c.id !== car.id)
    .slice(0, 3);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/cars"
          className="text-blue-600 hover:text-blue-700 font-semibold mb-6 inline-block"
        >
          ← Back to All Vehicles
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Image Section */}
          <div className="lg:col-span-2">
            <div className="mb-4 bg-gray-200 rounded-lg overflow-hidden h-96">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                About This Vehicle
              </h2>
              <p className="text-gray-700 text-lg mb-4">{car.description}</p>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Specifications
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <tbody>
                      {[
                        { label: "Brand", value: car.brand },
                        { label: "Model", value: car.name },
                        { label: "Year", value: car.year },
                        {
                          label: "Mileage",
                          value: `${car.mileage.toLocaleString()} km`,
                        },
                        { label: "Fuel Type", value: car.fuelType },
                        { label: "Transmission", value: car.transmission },
                        { label: "Color", value: car.color },
                        {
                          label: "Condition",
                          value: car.condition.toUpperCase(),
                        },
                      ].map((spec, idx) => (
                        <tr
                          key={idx}
                          className={idx % 2 === 0 ? "bg-gray-50" : ""}
                        >
                          <td className="px-4 py-3 font-semibold text-gray-900 border border-gray-200">
                            {spec.label}
                          </td>
                          <td className="px-4 py-3 text-gray-700 border border-gray-200">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Key Features
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {car.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center bg-blue-50 px-4 py-3 rounded-lg"
                    >
                      <span className="text-blue-600 text-xl mr-2">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar - Purchase Info */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-lg p-6 sticky top-24">
              <div className="mb-6">
                <p className="text-blue-100 mb-2">Starting from</p>
                <h2 className="text-5xl font-bold">
                  ${car.price.toLocaleString()}
                </h2>
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-blue-400">
                <div>
                  <p className="text-sm text-blue-100">Condition</p>
                  <p className="text-lg font-semibold">
                    {car.condition === "new" ? "🟢 New" : "🟡 Used"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-blue-100">Year</p>
                  <p className="text-lg font-semibold">{car.year}</p>
                </div>
              </div>

              <button
                onClick={() => setIsSaved(!isSaved)}
                className={`w-full py-3 rounded-lg font-bold text-lg transition mb-3 ${
                  isSaved
                    ? "bg-white text-blue-600 hover:bg-blue-50"
                    : "border-2 border-white text-white hover:bg-blue-700"
                }`}
              >
                {isSaved ? "❤️ Saved" : "🤍 Save Vehicle"}
              </button>

              <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-bold text-lg hover:bg-blue-50 transition mb-3">
                📞 Call Dealership
              </button>

              <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-bold text-lg hover:bg-blue-50 transition mb-3">
                📅 Schedule Test Drive
              </button>

              <Link
                href="/checkout"
                className="w-full bg-green-500 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-600 transition block text-center"
              >
                🛒 Add to Cart
              </Link>

              <div className="mt-6 pt-6 border-t border-blue-400 text-sm text-blue-100">
                <p className="mb-2">✓ Verified and Inspected</p>
                <p className="mb-2">✓ Warranty Included</p>
                <p>✓ Flexible Payment Options</p>
              </div>
            </div>
          </div>
        </div>

        {relatedCars.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Similar Vehicles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedCars.map((relatedCar) => (
                <CarCard key={relatedCar.id} car={relatedCar} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
