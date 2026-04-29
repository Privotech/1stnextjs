"use client";

import { useState } from "react";
import Link from "next/link";

const blogPosts = [
  {
    id: 1,
    title: "Top 10 SUVs for 2024: Complete Guide",
    excerpt: "Discover the best SUVs of 2024 with our comprehensive review covering performance, safety, and value.",
    author: "Sarah Johnson",
    date: "March 15, 2024",
    category: "Reviews",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1542362567-b07e5e58a93a?w=800&h=400&fit=crop",
    featured: true
  },
  {
    id: 2,
    title: "Electric vs Hybrid: Which is Right for You?",
    excerpt: "A detailed comparison of electric and hybrid vehicles to help you make the right choice for your needs.",
    author: "Mike Chen",
    date: "March 12, 2024",
    category: "Technology",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1560958089-b8a63dd8b50b?w=800&h=400&fit=crop",
    featured: false
  },
  {
    id: 3,
    title: "Car Maintenance Tips: Save Money in 2024",
    excerpt: "Essential maintenance tips that will help you save money and keep your vehicle running smoothly.",
    author: "Emily Davis",
    date: "March 10, 2024",
    category: "Maintenance",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
    featured: false
  },
  {
    id: 4,
    title: "The Future of Autonomous Driving",
    excerpt: "Exploring the latest developments in self-driving technology and what it means for car buyers.",
    author: "Alex Thompson",
    date: "March 8, 2024",
    category: "Technology",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1542362567-b07e5e58a93a?w=800&h=400&fit=crop",
    featured: true
  },
  {
    id: 5,
    title: "Best Family Cars Under $30,000",
    excerpt: "Affordable and reliable family vehicles that offer great value without breaking the bank.",
    author: "Lisa Wang",
    date: "March 5, 2024",
    category: "Guides",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=400&fit=crop",
    featured: false
  },
  {
    id: 6,
    title: "Understanding Car Financing Options",
    excerpt: "A complete guide to car financing, from loans to leases, and how to get the best deal.",
    author: "Robert Miller",
    date: "March 3, 2024",
    category: "Finance",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=400&fit=crop",
    featured: false
  }
];

const categories = ["All", "Reviews", "Technology", "Maintenance", "Guides", "Finance"];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">CarHub Blog</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Expert insights, reviews, and tips to help you make informed decisions about your next vehicle
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filter */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Posts */}
        {selectedCategory === "All" && !searchTerm && featuredPosts.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Articles</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <article key={post.id} className="card-interactive overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <span className="badge badge-primary">{post.category}</span>
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      <Link href={`/blog/${post.id}`} className="hover:text-blue-600 transition">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {post.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{post.author}</p>
                          <p className="text-xs text-gray-500">{post.date}</p>
                        </div>
                      </div>
                      <Link
                        href={`/blog/${post.id}`}
                        className="text-blue-600 hover:text-blue-700 font-semibold"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Regular Posts */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            {selectedCategory === "All" && !searchTerm ? "Latest Articles" : "Search Results"}
          </h2>
          
          {regularPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <article key={post.id} className="card-interactive overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="badge badge-primary">{post.category}</span>
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      <Link href={`/blog/${post.id}`} className="hover:text-blue-600 transition">
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-gray-500">
                        <p>{post.author}</p>
                        <p>{post.date}</p>
                      </div>
                      <Link
                        href={`/blog/${post.id}`}
                        className="text-blue-600 hover:text-blue-700 font-semibold"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600 mb-6">
                {searchTerm ? "Try adjusting your search terms" : "No articles in this category yet"}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchTerm("");
                }}
                className="btn-primary"
              >
                View All Articles
              </button>
            </div>
          )}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 gradient-primary rounded-lg p-8 text-white">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Get the latest car reviews, buying guides, and industry news delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
