"use client";

import { useState } from "react";

const destinations = ["Paris", "Bali", "Santorini", "Tokyo", "Safari Kenya"];

export default function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("tours");

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* Animated particles / decorative elements */}
      <div className="absolute top-1/4 left-10 w-2 h-2 rounded-full bg-amber-400/60 animate-pulse" />
      <div className="absolute top-1/3 right-20 w-3 h-3 rounded-full bg-orange-400/40 animate-pulse delay-300" />
      <div className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 rounded-full bg-amber-300/50 animate-pulse delay-700" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="font-inter text-white/90 text-sm font-medium tracking-wide">
            #1 Rated Travel Agency 2025
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-playfair text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-tight mb-6">
          Your Dream
          <br />
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400">
              Journey
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              fill="none"
            >
              <path
                d="M2 8 Q75 2 150 8 Q225 14 298 8"
                stroke="url(#grad)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <defs>
                <linearGradient id="grad" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <br />
          Awaits You
        </h1>

        {/* Subtitle */}
        <p className="font-inter text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          Explore breathtaking destinations, immerse in cultures, and create
          memories that last a lifetime with DreamTour Travels.
        </p>

        {/* Search Box */}
        <div className="max-w-3xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            {["tours", "hotels", "flights"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 font-inter text-sm font-semibold capitalize tracking-wide transition-colors duration-200 ${
                  activeTab === tab
                    ? "text-amber-500 border-b-2 border-amber-500"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Fields */}
          <div className="p-4 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Where do you want to go?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl font-inter text-sm text-gray-700 placeholder-gray-400 border border-gray-200 focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
              />
            </div>
            <div className="flex-1 relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <input
                type="text"
                placeholder="When? (e.g. Aug 2025)"
                className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl font-inter text-sm text-gray-700 placeholder-gray-400 border border-gray-200 focus:outline-none focus:border-amber-400 focus:bg-white transition-colors"
              />
            </div>
            <button className="bg-gradient-to-r from-amber-400 to-orange-500 text-white font-inter font-semibold text-sm px-8 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 whitespace-nowrap">
              Search
            </button>
          </div>

          {/* Popular searches */}
          <div className="px-4 pb-4 flex items-center gap-2 flex-wrap">
            <span className="font-inter text-xs text-gray-400">Popular:</span>
            {destinations.map((dest) => (
              <button
                key={dest}
                onClick={() => setSearchQuery(dest)}
                className="font-inter text-xs text-gray-500 bg-gray-100 hover:bg-amber-50 hover:text-amber-600 px-3 py-1.5 rounded-full transition-colors duration-200"
              >
                {dest}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { value: "50K+", label: "Happy Travelers" },
            { value: "120+", label: "Destinations" },
            { value: "15+", label: "Years Experience" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-playfair text-3xl sm:text-4xl font-bold text-amber-400">
                {stat.value}
              </div>
              <div className="font-inter text-white/70 text-sm mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-inter text-white/50 text-xs tracking-widest uppercase">
          Scroll
        </span>
        <svg
          className="w-5 h-5 text-white/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}
