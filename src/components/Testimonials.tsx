"use client";

import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Mitchell",
    location: "New York, USA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
    tour: "Santorini Island Escape",
    text: "DreamTour completely transformed our honeymoon into an absolute fairy tale. Every hotel, every activity, every sunset cruise was perfectly planned. The attention to detail was extraordinary — they even arranged a private dinner on the cliff edge. Absolutely breathtaking!",
    date: "March 2025",
  },
  {
    id: 2,
    name: "James Okafor",
    location: "London, UK",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    rating: 5,
    tour: "African Safari Expedition",
    text: "I've traveled with many agencies over the years, but DreamTour is on another level. Our safari guide was incredibly knowledgeable, and we witnessed the Great Migration live! The lodge they chose was stunning. Worth every penny and then some.",
    date: "January 2025",
  },
  {
    id: 3,
    name: "Yuki Tanaka",
    location: "Tokyo, Japan",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    rating: 5,
    tour: "European Grand Tour",
    text: "As someone who was nervous about solo travel, DreamTour made me feel completely safe and supported throughout my 21-day European adventure. Their 24/7 support line saved me twice! I made lifelong friends in my small group. Already planning my next trip with them.",
    date: "December 2024",
  },
  {
    id: 4,
    name: "Carlos Mendez",
    location: "Madrid, Spain",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
    tour: "Southeast Asia Adventure",
    text: "The Southeast Asia tour was an absolute dream. The blend of cultures, foods, and landscapes was curated brilliantly. Our local guides spoke English perfectly and knew everything about the history and traditions. The food tours alone were worth the entire trip price!",
    date: "February 2025",
  },
  {
    id: 5,
    name: "Emma Laurent",
    location: "Paris, France",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    rating: 5,
    tour: "Bali Wellness Retreat",
    text: "I needed a reset and DreamTour delivered something magical. The Bali retreat was a perfect blend of relaxation, yoga, healthy food, and cultural exploration. The villa they chose was beyond anything I imagined. I came back a completely different person.",
    date: "April 2025",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const active = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-amber-400/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-400/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="font-inter text-amber-400 text-xs font-semibold uppercase tracking-widest">
              Traveler Stories
            </span>
          </div>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4">
            What Our Travelers Say
          </h2>
          <p className="font-inter text-gray-400 text-lg max-w-2xl mx-auto">
            Real stories from real travelers who trusted DreamTour to create their perfect journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Featured Testimonial */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-10">
            {/* Quote Icon */}
            <svg className="w-12 h-12 text-amber-400/30 mb-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>

            {/* Stars */}
            <div className="flex gap-1 mb-5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Text */}
            <p className="font-inter text-white/90 text-lg leading-relaxed mb-8">
              &ldquo;{active.text}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.avatar}
                alt={active.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-amber-400"
              />
              <div>
                <div className="font-playfair text-white font-bold text-lg">{active.name}</div>
                <div className="font-inter text-gray-400 text-sm">{active.location}</div>
                <div className="font-inter text-amber-400 text-xs mt-0.5">
                  {active.tour} · {active.date}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div>
            {/* Navigation */}
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="font-inter text-gray-400 text-sm">
                {activeIndex + 1} / {testimonials.length}
              </span>
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Testimonial List */}
            <div className="space-y-4">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setActiveIndex(i)}
                  className={`w-full text-left flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 ${
                    i === activeIndex
                      ? "bg-white/10 border border-white/20"
                      : "hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className={`w-12 h-12 rounded-full object-cover flex-shrink-0 ${
                      i === activeIndex ? "border-2 border-amber-400" : "opacity-60"
                    }`}
                  />
                  <div className="min-w-0">
                    <div className={`font-inter font-semibold text-sm ${i === activeIndex ? "text-white" : "text-gray-400"}`}>
                      {t.name}
                    </div>
                    <div className="font-inter text-gray-500 text-xs truncate">{t.tour}</div>
                  </div>
                  {i === activeIndex && (
                    <div className="ml-auto flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-amber-400" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Overall Rating */}
            <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-playfair text-5xl font-bold text-white">4.9</div>
                  <div className="flex gap-1 mt-1">
                    {[1,2,3,4,5].map(s => (
                      <svg key={s} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="font-inter text-gray-400 text-sm mt-1">Based on 2,400+ reviews</div>
                </div>
                <div className="text-right">
                  <div className="font-inter text-white/70 text-sm mb-1">Verified on</div>
                  <div className="font-inter text-amber-400 font-semibold text-sm">TripAdvisor · Google</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
