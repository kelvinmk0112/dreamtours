"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelers: "2",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="font-inter text-amber-600 text-xs font-semibold uppercase tracking-widest">
              Get In Touch
            </span>
          </div>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Plan Your Dream Trip
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            Tell us about your dream destination and our travel experts will
            craft a personalized itinerary just for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Cards */}
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                ),
                title: "Call Us",
                detail: "+1 (800) DREAMTOUR",
                sub: "Mon–Fri, 9am–8pm EST",
                color: "bg-amber-50",
                iconColor: "text-amber-500",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Email Us",
                detail: "hello@dreamtour.travel",
                sub: "Response within 2 hours",
                color: "bg-sky-50",
                iconColor: "text-sky-500",
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "Visit Us",
                detail: "850 Fifth Avenue, Suite 200",
                sub: "New York, NY 10065",
                color: "bg-emerald-50",
                iconColor: "text-emerald-500",
              },
            ].map((item) => (
              <div key={item.title} className={`flex items-start gap-5 p-6 rounded-2xl ${item.color}`}>
                <div className={`w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm ${item.iconColor}`}>
                  {item.icon}
                </div>
                <div>
                  <div className="font-inter text-gray-500 text-sm font-medium mb-0.5">{item.title}</div>
                  <div className="font-playfair text-gray-900 font-bold text-lg">{item.detail}</div>
                  <div className="font-inter text-gray-500 text-sm mt-0.5">{item.sub}</div>
                </div>
              </div>
            ))}

            {/* Trust Badges */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h4 className="font-playfair text-gray-900 font-bold text-lg mb-4">Trusted & Certified</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "IATA Certified Agency",
                  "TripAdvisor Excellence",
                  "BBB A+ Rated",
                  "ASTA Member",
                ].map((badge) => (
                  <div key={badge} className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-inter text-gray-600 text-sm">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-100">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-2">
                  Message Sent!
                </h3>
                <p className="font-inter text-gray-500">
                  Our travel experts will be in touch within 2 business hours. Get ready to start planning your dream journey!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-inter text-amber-500 text-sm font-semibold hover:text-amber-600"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-1">
                    Send Us a Message
                  </h3>
                  <p className="font-inter text-gray-400 text-sm">
                    Fill in the details below and we&apos;ll create your personalized quote.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-inter text-gray-600 text-sm font-medium mb-1.5 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 font-inter text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-inter text-gray-600 text-sm font-medium mb-1.5 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 font-inter text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-inter text-gray-600 text-sm font-medium mb-1.5 block">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 font-inter text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-inter text-gray-600 text-sm font-medium mb-1.5 block">
                      Number of Travelers
                    </label>
                    <select
                      name="travelers"
                      value={formData.travelers}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 font-inter text-sm text-gray-700 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                    >
                      {["1", "2", "3–5", "6–10", "10+"].map((n) => (
                        <option key={n} value={n}>{n} traveler{n !== "1" ? "s" : ""}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-inter text-gray-600 text-sm font-medium mb-1.5 block">
                    Dream Destination
                  </label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="e.g. Santorini, Safari Kenya, Bali..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 font-inter text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors"
                  />
                </div>

                <div>
                  <label className="font-inter text-gray-600 text-sm font-medium mb-1.5 block">
                    Tell Us More *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your ideal trip — travel dates, budget, special requests, interests..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 font-inter text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-400 to-orange-500 text-white font-inter font-semibold text-sm py-4 rounded-xl hover:shadow-xl hover:scale-[1.02] transition-all duration-200"
                >
                  Send My Travel Request
                </button>

                <p className="font-inter text-gray-400 text-xs text-center">
                  By submitting, you agree to our privacy policy. We&apos;ll never share your data.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
