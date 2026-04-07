const tours = [
  {
    id: 1,
    title: "Kenya Safari Expedition",
    route: "Nairobi → Maasai Mara → Amboseli → Samburu",
    image: "https://images.unsplash.com/photo-1549366021-9f761d040a94?w=800&q=80",
    duration: "15 Days",
    groupSize: "Max 8",
    price: 7299,
    originalPrice: 8500,
    badge: "Best Seller",
    badgeColor: "bg-amber-400 text-white",
    includes: ["Charter Flights", "Safari Lodges", "Game Drives", "All Meals"],
  },
  {
    id: 2,
    title: "Kenya Coast & Safari",
    route: "Nairobi → Tsavo → Diani Beach → Lamu",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80",
    duration: "18 Days",
    groupSize: "Max 12",
    price: 5199,
    originalPrice: 6499,
    badge: "New",
    badgeColor: "bg-emerald-500 text-white",
    includes: ["Flights", "Beach Resorts", "Local Guide", "Breakfast"],
  },
  {
    id: 3,
    title: "Kenya Highland Adventure",
    route: "Nairobi → Mount Kenya → Aberdare → Lake Nakuru",
    image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80",
    duration: "12 Days",
    groupSize: "Max 10",
    price: 4299,
    originalPrice: 5200,
    badge: "Limited Spots",
    badgeColor: "bg-rose-500 text-white",
    includes: ["Flights", "Eco Lodges", "Guided Hikes", "All Meals"],
  },
];

export default function FeaturedTours() {
  return (
    <section id="tours" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="font-inter text-amber-600 text-xs font-semibold uppercase tracking-widest">
                Curated Packages
              </span>
            </div>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900">
              Featured Tour Packages
            </h2>
          </div>
          <p className="font-inter text-gray-500 text-base max-w-md">
            All-inclusive packages designed for the ultimate travel experience.
            Every detail is handled so you can enjoy every moment.
          </p>
        </div>

        {/* Tours */}
        <div className="space-y-8">
          {tours.map((tour, index) => (
            <div
              key={tour.id}
              className={`group flex flex-col lg:flex-row bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className="relative lg:w-2/5 h-64 lg:h-auto overflow-hidden flex-shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

                {/* Badge */}
                <span
                  className={`absolute top-5 left-5 font-inter text-xs font-bold px-3 py-1.5 rounded-full ${tour.badgeColor} shadow-md`}
                >
                  {tour.badge}
                </span>

                {/* Discount */}
                <div className="absolute bottom-5 left-5 bg-white/20 backdrop-blur-sm rounded-xl px-3 py-2">
                  <span className="font-inter text-white text-xs font-medium line-through opacity-70">
                    ${tour.originalPrice.toLocaleString()}
                  </span>
                  <div className="font-playfair text-white text-lg font-bold">
                    Save ${(tour.originalPrice - tour.price).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <svg
                      className="w-4 h-4 text-amber-400"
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
                    </svg>
                    <span className="font-inter text-gray-500 text-sm">
                      {tour.route}
                    </span>
                  </div>
                  <h3 className="font-playfair text-2xl lg:text-3xl font-bold text-gray-900 mb-5">
                    {tour.title}
                  </h3>

                  {/* Tour Meta */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-500">
                      <svg
                        className="w-4 h-4 text-amber-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="font-inter text-sm font-medium">{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500">
                      <svg
                        className="w-4 h-4 text-amber-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      <span className="font-inter text-sm font-medium">{tour.groupSize}</span>
                    </div>
                  </div>

                  {/* Includes */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {tour.includes.map((item) => (
                      <span
                        key={item}
                        className="font-inter text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-full"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price + CTA */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-gray-100">
                  <div>
                    <span className="font-inter text-gray-400 text-sm">
                      Starting from
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-playfair text-4xl font-bold text-gray-900">
                        ${tour.price.toLocaleString()}
                      </span>
                      <span className="font-inter text-gray-400 text-sm">
                        / person
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button className="font-inter text-sm font-semibold text-amber-500 border-2 border-amber-400 px-6 py-3 rounded-xl hover:bg-amber-50 transition-colors duration-200">
                      Details
                    </button>
                    <button className="font-inter text-sm font-semibold text-white bg-gradient-to-r from-amber-400 to-orange-500 px-8 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200">
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
