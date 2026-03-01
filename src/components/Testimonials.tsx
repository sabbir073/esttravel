"use client";
import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    location: "Houston, TX",
    rating: 5,
    text: "I have made EST Travel my go-to personally and ever since the experience was so currently personal and ever. I will be forever grateful to EST Travel. I have now full trust and full responsibility for my upcoming travel arrangements as it has been its own words. Thank you EST Travel!",
    initial: "A",
    bg: "bg-blue-500",
  },
  {
    name: "Michael Adeyemi",
    location: "Houston, TX",
    rating: 5,
    text: "EST Travel found me the cheapest flight to Lagos I've ever booked. The team was incredibly helpful and responsive — they even assisted with my Nigerian visa. I cannot recommend them enough. Best travel agency in Houston, period.",
    initial: "M",
    bg: "bg-green-500",
  },
  {
    name: "Fatima Al-Hassan",
    location: "Dallas, TX",
    rating: 5,
    text: "Outstanding service from start to finish. The EST Travel team handled my safari package to Kenya with such professionalism. The guides were knowledgeable and the entire experience was beyond my expectations. Will absolutely use them again!",
    initial: "F",
    bg: "bg-purple-500",
  },
  {
    name: "Emeka Nwosu",
    location: "Atlanta, GA",
    rating: 5,
    text: "I've been using EST Travel for over 5 years for all my Nigeria trips. They consistently find the best fares and their customer support is unmatched. They truly care about their clients. A trusted partner for African travel.",
    initial: "E",
    bg: "bg-yellow-500",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="py-24 bg-[#0f1f3d] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-blue-400 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-yellow-400 translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#f5a623] text-sm font-semibold uppercase tracking-widest mb-3">
            Client Stories
          </span>
          <h2
            className="text-4xl lg:text-5xl font-bold text-white"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What Our Travelers Say
          </h2>
          <p className="text-white/60 mt-4 max-w-xl mx-auto leading-relaxed">
            Real stories from real travelers who trusted EST Travel with their African adventures.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 text-center">
            {/* Quote icon */}
            <Quote size={40} className="text-[#f5a623] mx-auto mb-6 opacity-80" />

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
              ))}
            </div>

            {/* Text */}
            <p className="text-white/90 text-lg leading-relaxed mb-8 italic">
              &ldquo;{testimonials[current].text}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center justify-center gap-4">
              <div
                className={`w-12 h-12 ${testimonials[current].bg} rounded-full flex items-center justify-center text-white font-bold text-lg`}
              >
                {testimonials[current].initial}
              </div>
              <div className="text-left">
                <div className="text-white font-semibold">{testimonials[current].name}</div>
                <div className="text-white/50 text-sm">{testimonials[current].location}</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-[#f5a623]" : "w-2 bg-white/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
