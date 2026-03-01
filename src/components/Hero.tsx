"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Star } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1920&q=85"
          alt="African Safari Sunset"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full mb-6 uppercase tracking-widest">
            <MapPin size={12} className="text-yellow-400" />
            Houston&apos;s #1 Africa Travel Agency
          </div>

          {/* Heading */}
          <h1
            className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Cheapest Flights
            <span className="block text-yellow-400">to Africa</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg text-white/85 leading-relaxed mb-8 max-w-xl">
            Book dream travel deals to Nigeria, South Africa, Kenya, Tanzania,
            Nairobi, Dakar, and more. EST Travel connects you to Africa at the
            lowest fares — with expert guides and 24/7 support.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-6 mb-10">
            {[
              { value: "20+", label: "Years Experience" },
              { value: "50+", label: "African Destinations" },
              { value: "24/7", label: "Expert Support" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-yellow-400 font-playfair" style={{ fontFamily: "var(--font-playfair)" }}>
                  {stat.value}
                </div>
                <div className="text-white/70 text-xs uppercase tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#f5a623] hover:bg-[#e09410] text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 text-base"
            >
              Book Your Trip
              <ArrowRight size={18} />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 text-base"
            >
              Explore Services
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex items-center gap-2 mt-10">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-blue-400 to-blue-700"
                />
              ))}
            </div>
            <div className="ml-2">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-white/70 text-xs">Trusted by 5,000+ travelers</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1">
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5">
          <div
            className="w-1 h-2 bg-white/80 rounded-full"
            style={{ animation: "scrollDot 1.5s ease-in-out infinite" }}
          />
        </div>
      </div>
      <style>{`
        @keyframes scrollDot {
          0%   { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(14px); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
