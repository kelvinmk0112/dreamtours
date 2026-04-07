const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    title: "Custom Tour Planning",
    description: "Every journey is tailored to your preferences. Our expert planners craft personalized itineraries that match your travel style, budget, and dream experiences.",
    color: "from-amber-400 to-orange-500",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
      </svg>
    ),
    title: "Luxury Flight Booking",
    description: "Access exclusive flight deals and premium cabin upgrades. We partner with leading airlines to ensure your journey begins in comfort and style.",
    color: "from-sky-400 to-blue-600",
    bg: "bg-sky-50",
    border: "border-sky-100",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Premium Hotels",
    description: "Handpicked 4 and 5-star accommodations that blend local character with world-class amenities. Wake up to stunning views and exceptional service.",
    color: "from-purple-400 to-violet-600",
    bg: "bg-purple-50",
    border: "border-purple-100",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 22V12h6v10" />
      </svg>
    ),
    title: "Cultural Experiences",
    description: "Go beyond sightseeing with immersive cultural programs — cooking classes, local festivals, guided heritage walks, and authentic culinary journeys.",
    color: "from-emerald-400 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Travel Insurance",
    description: "Travel with complete peace of mind. Our comprehensive travel protection covers medical emergencies, trip cancellations, and unexpected disruptions.",
    color: "from-rose-400 to-pink-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "24/7 Support",
    description: "Our dedicated travel concierge team is available around the clock. Whether it's an urgent change or local recommendation, we're always just a call away.",
    color: "from-yellow-400 to-amber-500",
    bg: "bg-yellow-50",
    border: "border-yellow-100",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="font-inter text-amber-600 text-xs font-semibold uppercase tracking-widest">
              What We Offer
            </span>
          </div>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            From the moment you dream it to the moment you live it — we handle
            every detail so you can focus on the adventure.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className={`group p-8 rounded-3xl border ${service.bg} ${service.border} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}
              >
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="font-playfair text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="font-inter text-gray-500 text-sm leading-relaxed">
                {service.description}
              </p>

              {/* Learn more link */}
              <div className="mt-6">
                <button className="font-inter text-sm font-semibold text-gray-700 inline-flex items-center gap-1.5 group-hover:gap-3 transition-all duration-200">
                  Learn more
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us Banner */}
        <div className="mt-20 relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
          <div
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=1600&q=80')`,
            }}
          />
          <div className="relative z-10 grid md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {[
              { icon: "🌍", label: "Global Network", value: "80+ Countries" },
              { icon: "🏆", label: "Award Winning", value: "15 Industry Awards" },
              { icon: "💳", label: "Easy Booking", value: "Flexible Payment" },
              { icon: "🔒", label: "Secure & Trusted", value: "100% Guaranteed" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center py-10 px-6 text-center"
              >
                <span className="text-4xl mb-3">{item.icon}</span>
                <div className="font-playfair text-xl font-bold text-white mb-1">
                  {item.value}
                </div>
                <div className="font-inter text-white/60 text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
