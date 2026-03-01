import Image from "next/image";
import { ArrowRight } from "lucide-react";

const services = [
  {
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=600&q=80",
    title: "Fly With Lowest Fares Around The World",
    description:
      "EST Travel specializes in discounted airfares to Africa. We work with major carriers to bring you the lowest prices on flights to Nigeria, South Africa, Kenya, Tanzania, Nairobi, Dakar, Cameroon, and more. Call us and let our experts find you the best deal.",
    tag: "Airfare",
    color: "from-blue-600 to-blue-800",
  },
  {
    image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&q=80",
    title: "African Safari & Tour Packages",
    description:
      "Experience the magic of Africa with our curated safari and tour packages. From the Serengeti to Victoria Falls, our experienced local guides ensure you see the best of Africa with comfort, safety, and authenticity.",
    tag: "Tours",
    color: "from-green-600 to-green-800",
  },
  {
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80",
    title: "Nigeria Visa & Travel Documentation",
    description:
      "Our experienced team provides full Nigerian visa services and handles all your travel documentation needs. We simplify the process so you can focus on your trip, not the paperwork.",
    tag: "Visa Services",
    color: "from-yellow-600 to-orange-600",
  },
  {
    image: "https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=600&q=80",
    title: "Travel Insurance & 24/7 Support",
    description:
      "Travel with peace of mind. EST Travel provides comprehensive travel insurance to guarantee your comfort in case of unforeseen occurrences. Our staff is available 24/7 to assist with any situation.",
    tag: "Insurance",
    color: "from-purple-600 to-purple-800",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#f5a623] text-sm font-semibold uppercase tracking-widest mb-3">
            What We Do
          </span>
          <h2
            className="text-4xl lg:text-5xl font-bold text-slate-900"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Our Travel Services
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto leading-relaxed">
            From booking flights to organizing complete African adventures, we handle
            every detail so your journey is unforgettable.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-50`} />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wide">
                    {service.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3
                  className="text-xl font-bold text-slate-900 mb-3 leading-snug"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {service.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>
                <button className="inline-flex items-center gap-2 text-[#1e5799] font-semibold text-sm group-hover:gap-3 transition-all duration-200">
                  Learn More <ArrowRight size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
