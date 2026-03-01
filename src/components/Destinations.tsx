import Image from "next/image";
import { MapPin, ArrowRight } from "lucide-react";

const destinations = [
  {
    name: "Lagos, Nigeria",
    country: "Nigeria",
    image: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=600&q=80",
    deals: "From $650",
    flag: "🇳🇬",
  },
  {
    name: "Cape Town",
    country: "South Africa",
    image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=600&q=80",
    deals: "From $780",
    flag: "🇿🇦",
  },
  {
    name: "Nairobi",
    country: "Kenya",
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80",
    deals: "From $720",
    flag: "🇰🇪",
  },
  {
    name: "Accra",
    country: "Ghana",
    image: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=600&q=80",
    deals: "From $690",
    flag: "🇬🇭",
  },
  {
    name: "Dar es Salaam",
    country: "Tanzania",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&q=80",
    deals: "From $740",
    flag: "🇹🇿",
  },
  {
    name: "Dakar",
    country: "Senegal",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&q=80",
    deals: "From $670",
    flag: "🇸🇳",
  },
];

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <span className="inline-block text-[#f5a623] text-sm font-semibold uppercase tracking-widest mb-3">
              Popular Routes
            </span>
            <h2
              className="text-4xl lg:text-5xl font-bold text-slate-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Top African
              <span className="text-[#1e5799]"> Destinations</span>
            </h2>
          </div>
          <p className="text-slate-500 max-w-sm leading-relaxed md:text-right">
            Super cheap travel tickets to the most sought-after African destinations — updated daily.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.name}
              className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-72">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin size={13} className="text-yellow-400" />
                  <span className="text-white/80 text-xs font-medium">
                    {dest.country} {dest.flag}
                  </span>
                </div>
                <h3
                  className="text-white text-xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {dest.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-400 font-bold text-lg">
                    {dest.deals}
                  </span>
                  <span className="bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs px-3 py-1.5 rounded-full group-hover:bg-[#f5a623] group-hover:border-[#f5a623] transition-all duration-300">
                    Book Now
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 border-2 border-[#1e5799] text-[#1e5799] hover:bg-[#1e5799] hover:text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 text-sm">
            View All Destinations <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
