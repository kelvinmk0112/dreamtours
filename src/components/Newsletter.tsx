"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 bg-white">
      {/* CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl">
          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/90 to-orange-600/90" />

          {/* Decorative circles */}
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-white/5" />

          <div className="relative z-10 py-20 px-8 lg:px-16 text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-1.5 mb-6">
              <span className="font-inter text-white text-xs font-semibold uppercase tracking-widest">
                Exclusive Offers
              </span>
            </div>
            <h2 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 max-w-3xl mx-auto">
              Ready for Your Next Adventure?
            </h2>
            <p className="font-inter text-white/90 text-lg max-w-xl mx-auto mb-10">
              Subscribe to our newsletter and be the first to discover exclusive
              deals, hidden gems, and travel inspiration delivered straight to
              your inbox.
            </p>

            {/* Newsletter Form */}
            {submitted ? (
              <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-8 py-5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-inter text-white font-medium">
                  You&apos;re in! Welcome to the DreamTour family.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-5 py-4 rounded-xl font-inter text-gray-700 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50 bg-white"
                />
                <button
                  type="submit"
                  className="bg-gray-900 text-white font-inter font-semibold text-sm px-8 py-4 rounded-xl hover:bg-gray-800 transition-colors duration-200 whitespace-nowrap"
                >
                  Subscribe Free
                </button>
              </form>
            )}

            <p className="font-inter text-white/60 text-xs mt-4">
              No spam, unsubscribe anytime. Join 50,000+ subscribers.
            </p>

            {/* Perks */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[
                { icon: "🎁", text: "Exclusive member-only deals" },
                { icon: "✈️", text: "Early access to new tours" },
                { icon: "💡", text: "Expert travel tips weekly" },
              ].map((perk) => (
                <div
                  key={perk.text}
                  className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3"
                >
                  <span className="text-xl">{perk.icon}</span>
                  <span className="font-inter text-white/90 text-xs font-medium">
                    {perk.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
