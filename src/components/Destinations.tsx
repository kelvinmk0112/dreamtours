const destinations = [
  {
    id: 1,
    name: "Maasai Mara, Kenya",
    tagline: "Wild Africa",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80",
    duration: "9 Days",
    price: 4199,
    rating: 5.0,
    reviews: 198,
    category: "Safari",
    highlight: "The Great Migration & Big Five",
  },
  {
    id: 2,
    name: "Amboseli, Kenya",
    tagline: "Elephant Paradise",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
    duration: "6 Days",
    price: 3299,
    rating: 4.9,
    reviews: 241,
    category: "Safari",
    highlight: "Elephant herds with Mt. Kilimanjaro backdrop",
  },
  {
    id: 3,
    name: "Diani Beach, Kenya",
    tagline: "Coastal Bliss",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    duration: "7 Days",
    price: 2499,
    rating: 4.8,
    reviews: 312,
    category: "Beach",
    highlight: "Pristine white sands & turquoise waters",
  },
  {
    id: 4,
    name: "Nairobi, Kenya",
    tagline: "Safari Capital",
    image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=800&q=80",
    duration: "5 Days",
    price: 1899,
    rating: 4.7,
    reviews: 405,
    category: "City",
    highlight: "Urban safaris, culture & wildlife parks",
  },
  {
    id: 5,
    name: "Lamu Island, Kenya",
    tagline: "Swahili Heritage",
    image: "https://images.unsplash.com/photo-1489493585363-d69421e0edd3?w=800&q=80",
    duration: "8 Days",
    price: 2899,
    rating: 4.9,
    reviews: 167,
    category: "Culture",
    highlight: "Ancient Swahili architecture & dhow sailing",
  },
  {
    id: 6,
    name: "Mount Kenya, Kenya",
    tagline: "Alpine Adventure",
    image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    duration: "10 Days",
    price: 3599,
    rating: 4.8,
    reviews: 134,
    category: "Adventure",
    highlight: "Summit trekking & alpine flora",
  },
  {
    id: 7,
    name: "Lake Nakuru, Kenya",
    tagline: "Flamingo Kingdom",
    image: "https://images.unsplash.com/photo-1504432842672-1a79f78e4084?w=800&q=80",
    duration: "4 Days",
    price: 1599,
    rating: 4.8,
    reviews: 278,
    category: "Safari",
    highlight: "Millions of flamingos & rhino sanctuary",
  },
  {
    id: 8,
    name: "Tsavo National Park, Kenya",
    tagline: "Red Elephant Country",
    image: "https://images.unsplash.com/photo-1551009175-15bdf9dcb580?w=800&q=80",
    duration: "7 Days",
    price: 3199,
    rating: 4.7,
    reviews: 189,
    category: "Safari",
    highlight: "Africa's largest park & red elephants",
  },
  {
    id: 9,
    name: "Samburu, Kenya",
    tagline: "Northern Frontier",
    image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=800&q=80",
    duration: "6 Days",
    price: 3899,
    rating: 4.9,
    reviews: 143,
    category: "Safari",
    highlight: "Rare Northern Special Five & Ewaso Nyiro River",
  },
  {
    id: 10,
    name: "Watamu, Kenya",
    tagline: "Marine Paradise",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80",
    duration: "6 Days",
    price: 2199,
    rating: 4.8,
    reviews: 224,
    category: "Beach",
    highlight: "Coral reefs, marine park & turtle nesting",
  },
  {
    id: 11,
    name: "Hell's Gate, Kenya",
    tagline: "Gorge & Geysers",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&q=80",
    duration: "3 Days",
    price: 999,
    rating: 4.6,
    reviews: 316,
    category: "Adventure",
    highlight: "Cycling safaris, gorge hikes & hot springs",
  },
  {
    id: 12,
    name: "Lake Turkana, Kenya",
    tagline: "Jade Sea",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&q=80",
    duration: "8 Days",
    price: 4599,
    rating: 4.9,
    reviews: 98,
    category: "Adventure",
    highlight: "World's largest desert lake & ancient cultures",
  },
];

const categoryColors: Record<string, string> = {
  Beach: "bg-cyan-100 text-cyan-700",
  Culture: "bg-purple-100 text-purple-700",
  Safari: "bg-green-100 text-green-700",
  City: "bg-blue-100 text-blue-700",
  Adventure: "bg-orange-100 text-orange-700",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${
            star <= Math.round(rating) ? "text-amber-400" : "text-gray-200"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-full px-4 py-1.5 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="font-inter text-amber-600 text-xs font-semibold uppercase tracking-widest">
              Top Picks
            </span>
          </div>
          <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Popular Destinations
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-2xl mx-auto">
            Hand-picked destinations that offer extraordinary experiences,
            authentic culture, and memories that last forever.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span
                    className={`font-inter text-xs font-semibold px-3 py-1 rounded-full ${categoryColors[dest.category]}`}
                  >
                    {dest.category}
                  </span>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="font-inter text-white text-xs font-medium">
                    {dest.duration}
                  </span>
                </div>

                {/* Name overlay */}
                <div className="absolute bottom-4 left-4">
                  <p className="font-inter text-amber-300 text-xs font-semibold uppercase tracking-widest mb-1">
                    {dest.tagline}
                  </p>
                  <h3 className="font-playfair text-xl font-bold text-white">
                    {dest.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                {/* Highlight */}
                <p className="font-inter text-gray-500 text-sm mb-4 flex items-start gap-2">
                  <svg
                    className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {dest.highlight}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-5">
                  <StarRating rating={dest.rating} />
                  <span className="font-inter text-gray-700 text-sm font-semibold">
                    {dest.rating}
                  </span>
                  <span className="font-inter text-gray-400 text-sm">
                    ({dest.reviews} reviews)
                  </span>
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-inter text-gray-400 text-xs">
                      From
                    </span>
                    <div className="font-playfair text-2xl font-bold text-gray-900">
                      ${dest.price.toLocaleString()}
                    </div>
                    <span className="font-inter text-gray-400 text-xs">
                      per person
                    </span>
                  </div>
                  <button className="bg-gradient-to-r from-amber-400 to-orange-500 text-white font-inter font-semibold text-sm px-6 py-2.5 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200">
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="group inline-flex items-center gap-3 border-2 border-amber-400 text-amber-500 font-inter font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-amber-400 hover:text-white transition-all duration-300">
            View All Destinations
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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
    </section>
  );
}
