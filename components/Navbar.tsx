"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { HomeIcon, CarIcon, SearchIcon, UserIcon, SettingsIcon, MenuIcon, XIcon, LogOutIcon, CompareIcon, HeartIcon } from "./icons/IconSVG";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="flex items-center space-x-2 font-bold text-2xl"
          >
            <CarIcon width={32} height={32} className="text-blue-600" />
            <span>CarHub</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-blue-200 hover:text-white transition flex items-center">
              <HomeIcon width={20} height={20} />
              <span className="ml-2">Home</span>
            </Link>
            <Link href="/cars" className="text-blue-200 hover:text-white transition flex items-center">
              <CarIcon width={20} height={20} />
              <span className="ml-2">Browse Cars</span>
            </Link>
            <Link href="/compare" className="text-blue-200 hover:text-white transition flex items-center">
              <CompareIcon width={20} height={20} />
              <span className="ml-2">Compare</span>
            </Link>
            {user && (
              <>
                <Link href="/dashboard" className="text-blue-200 hover:text-white transition flex items-center">
                  <HomeIcon width={20} height={20} />
                  <span className="ml-2">Dashboard</span>
                </Link>
                <Link href="/saved" className="text-blue-200 hover:text-white transition flex items-center">
                  <HeartIcon width={20} height={20} />
                  <span className="ml-2">Saved</span>
                </Link>
              </>
            )}
            <Link href="/blog" className="text-blue-200 hover:text-white transition flex items-center">
              <span>Blog</span>
            </Link>
            <Link href="/about" className="text-blue-200 hover:text-white transition flex items-center">
              <span>About</span>
            </Link>
            <Link href="/contact" className="text-blue-200 hover:text-white transition flex items-center">
              <span>Contact</span>
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  href="/dashboard"
                  className="text-blue-200 hover:text-white transition"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </Link>
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-blue-200 hover:text-white transition">
                    <UserIcon width={16} height={16} />
                    <span className="text-sm ml-2">Hi, {user.name}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 invisible group-hover:visible z-50">
                    <Link href="/profile" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Profile
                    </Link>
                    <Link href="/settings" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                      Settings
                    </Link>
                    <hr className="my-2" />
                    <button 
                      onClick={() => {
                        localStorage.removeItem("user");
                        localStorage.removeItem("userProfile");
                        localStorage.removeItem("userSettings");
                        window.location.href = "/";
                      }}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link 
                href="/auth/signin"
                className="bg-white text-blue-600 px-4 py-2 rounded font-semibold hover:bg-blue-50 transition"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <Link href="/" className="flex items-center py-2 hover:text-blue-200">
              <HomeIcon width={20} height={20} />
              <span className="ml-2">Home</span>
            </Link>
            <Link href="/cars" className="flex items-center py-2 hover:text-blue-200">
              <CarIcon width={20} height={20} />
              <span className="ml-2">Browse Cars</span>
            </Link>
            <Link href="/compare" className="flex items-center py-2 hover:text-blue-200">
              <CompareIcon width={20} height={20} />
              <span className="ml-2">Compare</span>
            </Link>
            {user && (
              <>
                <Link href="/dashboard" className="flex items-center py-2 hover:text-blue-200">
                  <HomeIcon width={20} height={20} />
                  <span className="ml-2">Dashboard</span>
                </Link>
                <Link href="/saved" className="flex items-center py-2 hover:text-blue-200">
                  <HeartIcon width={20} height={20} />
                  <span className="ml-2">Saved</span>
                </Link>
                <Link href="/profile" className="flex items-center py-2 hover:text-blue-200">
                  <UserIcon width={20} height={20} />
                  <span className="ml-2">Profile</span>
                </Link>
                <Link href="/settings" className="flex items-center py-2 hover:text-blue-200">
                  <SettingsIcon width={20} height={20} />
                  <span className="ml-2">Settings</span>
                </Link>
              </>
            )}
            <Link href="/blog" className="flex items-center py-2 hover:text-blue-200">
              <span>Blog</span>
            </Link>
            <Link href="/about" className="flex items-center py-2 hover:text-blue-200">
              <span>About</span>
            </Link>
            <Link href="/contact" className="flex items-center py-2 hover:text-blue-200">
              <span>Contact</span>
            </Link>
            {user ? (
              <>
                <div className="pt-2 border-t border-blue-500">
                  <span className="block py-2 text-blue-200">Hi, {user.name}</span>
                  <button 
                    onClick={() => {
                      localStorage.removeItem("user");
                      localStorage.removeItem("userProfile");
                      localStorage.removeItem("userSettings");
                      window.location.href = "/";
                    }}
                    className="block py-2 hover:text-blue-200"
                  >
                    Sign Out
                  </button>
                </div>
              </>
            ) : (
              <Link href="/auth/signin" className="block py-2 hover:text-blue-200 border-t border-blue-500 pt-2">
                Sign In
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
