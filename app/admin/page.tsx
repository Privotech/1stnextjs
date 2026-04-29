"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState({
    totalUsers: 1247,
    totalCars: 8,
    totalViews: 15420,
    totalSearches: 3420,
    newUsersToday: 12,
    carsViewedToday: 89,
    avgSessionDuration: "5m 23s",
    conversionRate: "3.2%"
  });
  const [recentUsers, setRecentUsers] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", joined: "2 hours ago", status: "active" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", joined: "5 hours ago", status: "active" },
    { id: 3, name: "Bob Johnson", email: "bob@example.com", joined: "1 day ago", status: "inactive" },
    { id: 4, name: "Alice Brown", email: "alice@example.com", joined: "2 days ago", status: "active" }
  ]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/signin");
      return;
    }
    
    const parsedUser = JSON.parse(userData);
    
    // Simple admin check (in real app, this would be server-side)
    if (parsedUser.email !== "admin@carhub.com") {
      router.push("/dashboard");
      return;
    }
    
    setUser(parsedUser);
    setIsLoading(false);
  }, [router]);

  const adminTabs = [
    { id: "dashboard", label: "Dashboard", icon: "📊" },
    { id: "users", label: "Users", icon: "👥" },
    { id: "cars", label: "Cars", icon: "🚗" },
    { id: "analytics", label: "Analytics", icon: "📈" },
    { id: "settings", label: "Settings", icon: "⚙️" }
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
              <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
              <p className="text-blue-100">Manage your CarHub platform</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-4">
              <nav className="space-y-2">
                {adminTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition ${
                      activeTab === tab.id
                        ? "bg-blue-50 text-blue-600 font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-xl">{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Dashboard Tab */}
            {activeTab === "dashboard" && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm">Total Users</p>
                        <p className="text-3xl font-bold text-blue-600">{stats.totalUsers.toLocaleString()}</p>
                        <p className="text-sm text-green-600">+{stats.newUsersToday} today</p>
                      </div>
                      <div className="bg-blue-100 p-3 rounded-lg">
                        <span className="text-2xl">👥</span>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm">Total Cars</p>
                        <p className="text-3xl font-bold text-green-600">{stats.totalCars}</p>
                        <p className="text-sm text-gray-500">In inventory</p>
                      </div>
                      <div className="bg-green-100 p-3 rounded-lg">
                        <span className="text-2xl">🚗</span>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm">Total Views</p>
                        <p className="text-3xl font-bold text-purple-600">{stats.totalViews.toLocaleString()}</p>
                        <p className="text-sm text-green-600">+{stats.carsViewedToday} today</p>
                      </div>
                      <div className="bg-purple-100 p-3 rounded-lg">
                        <span className="text-2xl">👁️</span>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 text-sm">Conversion Rate</p>
                        <p className="text-3xl font-bold text-orange-600">{stats.conversionRate}</p>
                        <p className="text-sm text-green-600">+0.3% this week</p>
                      </div>
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <span className="text-2xl">📈</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="card p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <span className="text-xl">👤</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">New user registered</p>
                        <p className="text-sm text-gray-600">John Doe joined 2 hours ago</p>
                      </div>
                      <span className="text-sm text-gray-500">2h ago</span>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="bg-green-100 p-2 rounded-lg">
                        <span className="text-xl">🚗</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">New car added</p>
                        <p className="text-sm text-gray-600">BMW 3 Series added to inventory</p>
                      </div>
                      <span className="text-sm text-gray-500">5h ago</span>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                      <div className="bg-purple-100 p-2 rounded-lg">
                        <span className="text-xl">💰</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900">Purchase completed</p>
                        <p className="text-sm text-gray-600">Tesla Model 3 sold for $55,000</p>
                      </div>
                      <span className="text-sm text-gray-500">1d ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Users Tab */}
            {activeTab === "users" && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                  <button className="btn-primary">Add User</button>
                </div>

                <div className="card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            User
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Email
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Joined
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {recentUsers.map((user) => (
                          <tr key={user.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                                  {user.name.charAt(0)}
                                </div>
                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {user.email}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {user.joined}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`badge ${user.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                              <button className="text-red-600 hover:text-red-900">Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Cars Tab */}
            {activeTab === "cars" && (
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-gray-900">Car Management</h2>
                  <button className="btn-primary">Add Car</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Car cards would go here */}
                  <div className="card p-6 text-center">
                    <div className="text-gray-400 mb-4">
                      <span className="text-4xl">🚗</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Car Management</h3>
                    <p className="text-gray-600 mb-4">Add, edit, and manage your vehicle inventory</p>
                    <button className="btn-primary">Add New Car</button>
                  </div>
                </div>
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === "analytics" && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-gray-900">Analytics Overview</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="card p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Traffic Overview</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Page Views</span>
                        <span className="font-semibold">15,420</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Unique Visitors</span>
                        <span className="font-semibold">3,245</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg Session Duration</span>
                        <span className="font-semibold">{stats.avgSessionDuration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Bounce Rate</span>
                        <span className="font-semibold">42.3%</span>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Popular Pages</h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Home</span>
                        <span className="font-semibold">5,234 views</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Cars</span>
                        <span className="font-semibold">3,892 views</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Compare</span>
                        <span className="font-semibold">1,234 views</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">About</span>
                        <span className="font-semibold">987 views</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold text-gray-900">Admin Settings</h2>
                
                <div className="card p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Platform Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">Maintenance Mode</p>
                        <p className="text-sm text-gray-600">Temporarily disable the platform</p>
                      </div>
                      <button className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                        Enable
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">User Registration</p>
                        <p className="text-sm text-gray-600">Allow new users to register</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">Email Notifications</p>
                        <p className="text-sm text-gray-600">Send system emails to users</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
