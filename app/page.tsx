"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import CarCard from "@/components/CarCard";
import SearchBar from "@/components/SearchBar";
import { carsData } from "@/lib/cars-data";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [featuredCars, setFeaturedCars] = useState(carsData.slice(0, 3));

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1550359977-4b2c1b3c4c9?w=1200&h=400&fit=crop&auto=format")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <span className="inline-block bg-white bg-opacity-20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
              Premium Vehicle Marketplace
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
            Discover Your Perfect Vehicle
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Explore our curated collection of premium vehicles with detailed specifications, 
            competitive pricing, and trusted dealership partnerships
          </p>
          <div className="max-w-2xl mx-auto mb-8">
            <SearchBar />
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={user ? "/dashboard" : "/cars"}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              {user ? "Continue Exploring" : "Browse Inventory"}
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold text-lg bg-white bg-opacity-10 backdrop-blur-sm hover:bg-opacity-20 transition-all duration-300 hover:shadow-lg"
            >
              Get Expert Advice
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-8 text-blue-100">
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-14a6 6 0 100 12 6 6 0 000-12z"/>
              </svg>
              <span className="text-sm">Trusted Dealers</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span className="text-sm">Quality Assured</span>
            </div>
            <div className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span className="text-sm">Best Prices</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "10K+", label: "Cars Available" },
              { number: "50K+", label: "Happy Customers" },
              { number: "15+", label: "Years Experience" },
              { number: "24/7", label: "Customer Support" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-4xl font-bold text-blue-600">
                  {stat.number}
                </p>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            {user ? (
              <>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Welcome Back, {user.name}
                </h2>
                <p className="text-gray-600 text-lg">
                  Continue your journey with our premium vehicle services
                </p>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Why Choose CarHub?
                </h2>
                <p className="text-gray-600 text-lg">
                  Experience the best vehicle marketplace with premium features
                </p>
              </>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: "🔍",
                title: "Advanced Search",
                description: "Find exactly what you're looking for with our powerful search filters and comparison tools"
              },
              {
                icon: "🛡️",
                title: "Verified Listings",
                description: "All vehicles are verified by trusted dealerships with quality guarantees"
              },
              {
                icon: "💰",
                title: "Best Prices",
                description: "Competitive pricing with transparent fees and no hidden charges"
              },
              {
                icon: "📱",
                title: "Mobile App",
                description: "Browse and manage your vehicle search on the go with our mobile application"
              },
              {
                icon: "🎯",
                title: "Personalized Matches",
                description: "Get AI-powered recommendations based on your preferences and budget"
              },
              {
                icon: "🚗",
                title: "Test Drives",
                description: "Schedule test drives easily and get expert advice from our team"
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4 text-center">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            {user ? (
              <Link
                href="/dashboard"
                className="bg-blue-600 text-white px-8 py-3 rounded font-bold text-lg hover:bg-blue-700 transition inline-block"
              >
                Go to Dashboard
              </Link>
            ) : (
              <Link
                href="/cars"
                className="bg-blue-600 text-white px-8 py-3 rounded font-bold text-lg hover:bg-blue-700 transition inline-block"
              >
                Start Browsing
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            How It Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Browse",
                description: "Explore our wide selection of quality vehicles",
              },
              {
                step: "2",
                title: "Compare",
                description: "Compare prices, features, and specifications",
              },
              {
                step: "3",
                title: "Contact",
                description: "Reach out to schedule a test drive or inspection",
              },
              {
                step: "4",
                title: "Own",
                description: "Complete purchase and drive home in your new car",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md p-6 text-center"
              >
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  Step {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Find Your Perfect Vehicle?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Browse our extensive inventory and discover the vehicle that matches your lifestyle
          </p>
          <Link
            href={user ? "/dashboard" : "/cars"}
            className="bg-white text-blue-600 px-8 py-3 rounded font-bold text-lg hover:bg-blue-50 transition inline-block"
          >
            {user ? "Continue Exploring" : "Start Browsing"}
          </Link>
        </div>
      </section>
    </>
  );
}
