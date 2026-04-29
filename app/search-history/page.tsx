"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SearchHistoryPage() {
  const [user, setUser] = useState<any>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/signin");
      return;
    }
    
    setUser(JSON.parse(userData));
    
    // Load search history
    const history = localStorage.getItem("searchHistory") || "[]";
    setSearchHistory(JSON.parse(history));
    
    setIsLoading(false);
  }, [router]);

  const handleSearch = (query: string) => {
    // Add to search history
    const updatedHistory = [query, ...searchHistory.filter(h => h !== query)].slice(0, 20);
    setSearchHistory(updatedHistory);
    localStorage.setItem("searchHistory", JSON.stringify(updatedHistory));
    
    // Navigate to search results
    router.push(`/cars?search=${encodeURIComponent(query)}`);
  };

  const handleDelete = (index: number) => {
    const updatedHistory = searchHistory.filter((_, i) => i !== index);
    setSearchHistory(updatedHistory);
    localStorage.setItem("searchHistory", JSON.stringify(updatedHistory));
  };

  const handleClearAll = () => {
    setSearchHistory([]);
    localStorage.setItem("searchHistory", JSON.stringify([]));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner w-12 h-12"></div>
      </div>
    );
  }

  const popularSearches = [
    "BMW 3 Series", "Tesla Model 3", "Honda Civic", "Toyota RAV4",
    "SUV", "Electric", "Automatic", "Leather seats", "Navigation", "Backup camera"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold mb-2">Search History</h1>
              <p className="text-blue-100">View and manage your previous searches</p>
            </div>
            <Link
              href="/dashboard"
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="card p-6 mb-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Recent Searches</h2>
                {searchHistory.length > 0 && (
                  <button
                    onClick={handleClearAll}
                    className="text-red-600 hover:text-red-700 font-semibold"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {searchHistory.length > 0 ? (
                <div className="space-y-3">
                  {searchHistory.map((search, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="text-gray-400">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                          </svg>
                        </div>
                        <div>
                          <button
                            onClick={() => handleSearch(search)}
                            className="font-semibold text-gray-900 hover:text-blue-600 transition"
                          >
                            {search}
                          </button>
                          <p className="text-sm text-gray-500">
                            {index === 0 ? "Just now" : `${index + 1} day${index > 0 ? 's' : ''} ago`}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDelete(index)}
                        className="text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-400 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Search History</h3>
                  <p className="text-gray-600 mb-6">Your recent searches will appear here</p>
                  <Link href="/cars" className="btn-primary">
                    Start Searching
                  </Link>
                </div>
              )}
            </div>

            {/* Search Statistics */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Search Statistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-blue-600">{searchHistory.length}</p>
                  <p className="text-gray-600">Total Searches</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-green-600">
                    {searchHistory.length > 0 ? new Set(searchHistory).size : 0}
                  </p>
                  <p className="text-gray-600">Unique Queries</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-purple-600">
                    {Math.floor(Math.random() * 50) + 10}
                  </p>
                  <p className="text-gray-600">Cars Viewed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Popular Searches */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Popular Searches</h3>
              <div className="space-y-2">
                {popularSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearch(search)}
                    className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{search}</span>
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Search Tips */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Search Tips</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600">💡</span>
                  <p className="text-sm text-gray-700">Use specific terms like "BMW 3 Series" for better results</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600">🔍</span>
                  <p className="text-sm text-gray-700">Try searching by features like "leather seats" or "navigation"</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600">📱</span>
                  <p className="text-sm text-gray-700">Filter results by price, fuel type, and more</p>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-blue-600">❤️</span>
                  <p className="text-sm text-gray-700">Save your favorite cars to compare later</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link href="/cars" className="block w-full text-center btn-primary">
                  Browse Cars
                </Link>
                <Link href="/compare" className="block w-full text-center btn-outline">
                  Compare Cars
                </Link>
                <Link href="/saved" className="block w-full text-center btn-secondary">
                  View Saved
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
