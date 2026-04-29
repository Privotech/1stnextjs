"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { carsData } from "@/lib/cars-data";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [savedCars, setSavedCars] = useState<any[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/signin");
      return;
    }
    
    setUser(JSON.parse(userData));
    
    // Load saved cars
    const savedCarIds = localStorage.getItem("savedCars") || "[]";
    const savedIds = JSON.parse(savedCarIds);
    
    // Load recent searches
    const searches = localStorage.getItem("recentSearches") || "[]";
    setRecentSearches(JSON.parse(searches));
    
    // Load car data
    const cars = carsData.filter(car => savedIds.includes(car.id));
    setSavedCars(cars);
    setIsLoading(false);
  }, [router]);

  const stats = {
    totalSaved: savedCars.length,
    totalViews: Math.floor(Math.random() * 500) + 100,
    avgPrice: savedCars.length > 0 
      ? Math.round(savedCars.reduce((sum, car) => sum + car.price, 0) / savedCars.length)
      : 0,
    daysActive: Math.floor(Math.random() * 30) + 1,
    testDrives: Math.floor(Math.random() * 5) + 1,
    messages: Math.floor(Math.random() * 10) + 1
  };

  const recommendations = [
    { id: 1, title: "Complete your profile", desc: "Add more details to get better recommendations", icon: "👤" },
    { id: 2, title: "Verify your email", desc: "Get access to exclusive features", icon: "✉️" },
    { id: 3, title: "Browse new arrivals", desc: "Check out the latest vehicles added", icon: "🚗" },
    { id: 4, title: "Set price alerts", desc: "Get notified when prices drop", icon: "🔔" }
  ];

  const recentActivity = [
    { id: 1, action: "Viewed", item: "BMW 3 Series", time: "2 hours ago", icon: "👁️" },
    { id: 2, action: "Saved", item: "Tesla Model 3", time: "5 hours ago", icon: "❤️" },
    { id: 3, action: "Searched for", item: "SUV vehicles", time: "1 day ago", icon: "🔍" },
    { id: 4, action: "Compared", item: "3 vehicles", time: "2 days ago", icon: "⚖️" }
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner w-12 h-12"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
              <p className="text-blue-100">Here's what's happening with your car search today.</p>
            </div>
            <Link
              href="/profile"
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Edit Profile
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Enhanced Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="card p-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Saved Vehicles</p>
                <p className="text-3xl font-bold text-blue-600">{stats.totalSaved}</p>
                <p className="text-xs text-green-600 mt-1">+12% this week</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <span className="text-2xl">❤️</span>
              </div>
            </div>
          </div>

          <div className="card p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Views</p>
                <p className="text-3xl font-bold text-green-600">{stats.totalViews}</p>
                <p className="text-xs text-green-600 mt-1">+8% today</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <span className="text-2xl">👁️</span>
              </div>
            </div>
          </div>

          <div className="card p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Avg Price</p>
                <p className="text-3xl font-bold text-purple-600">${stats.avgPrice.toLocaleString()}</p>
                <p className="text-xs text-orange-600 mt-1">-3% vs market</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <span className="text-2xl">💰</span>
              </div>
            </div>
          </div>

          <div className="card p-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Test Drives</p>
                <p className="text-3xl font-bold text-orange-600">{stats.testDrives || 3}</p>
                <p className="text-xs text-blue-600 mt-1">2 pending</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <span className="text-2xl">🚗</span>
              </div>
            </div>
          </div>

          <div className="card p-6 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Messages</p>
                <p className="text-3xl font-bold text-red-600">{stats.messages || 7}</p>
                <p className="text-xs text-red-600 mt-1">2 unread</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <span className="text-2xl">💬</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions & Activity Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="space-y-4">
              <Link href="/cars" className="block p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <span className="text-xl">🔍</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Browse New Cars</h3>
                    <p className="text-sm text-gray-600">Find your perfect match</p>
                  </div>
                </div>
              </Link>

              <Link href="/compare" className="block p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 p-2 rounded-lg">
                    <span className="text-xl">⚖️</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Compare Vehicles</h3>
                    <p className="text-sm text-gray-600">Side-by-side comparison</p>
                  </div>
                </div>
              </Link>

              <Link href="/saved" className="block p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <span className="text-xl">❤️</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">View Saved Cars</h3>
                    <p className="text-sm text-gray-600">Your favorites list</p>
                  </div>
                </div>
              </Link>

              <Link href="/contact" className="block p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-3">
                  <div className="bg-orange-100 p-2 rounded-lg">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Contact Dealers</h3>
                    <p className="text-sm text-gray-600">Get expert advice</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Activity</h2>
            <div className="bg-white rounded-lg shadow p-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3 pb-4 border-b">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <span className="text-sm">🚗</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-semibold">New match found!</span> BMW 3 Series matches your preferences
                    </p>
                    <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pb-4 border-b">
                  <div className="bg-green-100 p-2 rounded-full">
                    <span className="text-sm">💬</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-semibold">Message received</span> from Premium Auto Dealers
                    </p>
                    <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 pb-4 border-b">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <span className="text-sm">❤️</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-semibold">Saved vehicle</span> Mercedes-Benz C-Class
                    </p>
                    <p className="text-xs text-gray-500 mt-1">Yesterday</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-orange-100 p-2 rounded-full">
                    <span className="text-sm">📊</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      <span className="font-semibold">Price alert</span> Audi A4 price dropped by $2,000
                    </p>
                    <p className="text-xs text-gray-500 mt-1">2 days ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Saved Cars */}
            <div className="card p-6 animate-slide-up">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Saved Vehicles</h2>
                <Link href="/saved" className="text-blue-600 hover:text-blue-700 font-semibold">
                  View All
                </Link>
              </div>

              {savedCars.length > 0 ? (
                <div className="space-y-4">
                  {savedCars.slice(0, 3).map((car) => (
                    <div key={car.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-20 h-16 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{car.brand} {car.name}</h3>
                        <p className="text-gray-600">{car.year} • {car.mileage.toLocaleString()} km</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-blue-600">${car.price.toLocaleString()}</p>
                        <span className={`badge ${car.condition === 'new' ? 'badge-success' : 'badge-warning'}`}>
                          {car.condition}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600 mb-4">No saved vehicles yet</p>
                  <Link href="/cars" className="btn-primary">
                    Browse Vehicles
                  </Link>
                </div>
              )}
            </div>

            {/* Recommendations */}
            <div className="card p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recommendations for You</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recommendations.map((rec) => (
                  <div key={rec.id} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
                    <div className="text-2xl">{rec.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{rec.title}</h3>
                      <p className="text-sm text-gray-600">{rec.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Recent Activity */}
            <div className="card p-6 animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="text-xl">{activity.icon}</div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">
                        <span className="font-semibold">{activity.action}</span> {activity.item}
                      </p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card p-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <Link href="/cars" className="block w-full text-center btn-primary">
                  Browse Vehicles
                </Link>
                <Link href="/compare" className="block w-full text-center btn-outline">
                  Compare Cars
                </Link>
                <Link href="/saved" className="block w-full text-center btn-secondary">
                  View Saved
                </Link>
                <Link href="/search-history" className="block w-full text-center btn-secondary">
                  Search History
                </Link>
              </div>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="card p-6 animate-slide-up" style={{ animationDelay: "0.5s" }}>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Searches</h2>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.slice(0, 5).map((search, index) => (
                    <button
                      key={index}
                      onClick={() => router.push(`/cars?search=${encodeURIComponent(search)}`)}
                      className="badge badge-primary hover:bg-blue-200 transition"
                    >
                      {search}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
