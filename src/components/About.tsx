import Image from "next/image";
import { CheckCircle, ArrowRight } from "lucide-react";

const highlights = [
  "Discounted airfares to Nigeria, South Africa, Kenya & more",
  "Nigerian visa services & full travel documentation support",
  "Experienced local guides who know Africa deeply",
  "Comprehensive travel insurance for peace of mind",
  "24/7 support — phone, email, fax, or in-office visits",
  "Decades of trusted service from our Houston, TX office",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden h-[500px] shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80"
                alt="Travel Agent helping client"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-[200px]">
              <div className="text-4xl font-bold text-[#1e5799] mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                20+
              </div>
              <div className="text-slate-600 text-sm font-medium leading-tight">
                Years Connecting Travelers to Africa
              </div>
            </div>
            {/* Accent image */}
            <div className="absolute -top-6 -left-6 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=300&q=80"
                alt="Africa"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block text-[#f5a623] text-sm font-semibold uppercase tracking-widest mb-4">
              About EST Travel
            </span>
            <h2
              className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Your Trusted Partner
              <span className="text-[#1e5799] block">for African Travel</span>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              EST Travel is a Houston-based travel agency with decades of experience
              specializing in African travel. From your very first call, email, or visit
              to our office, we connect you with the best discounted fares and curated
              tour packages across the African continent.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              Our itineraries are custom-designed to match your needs. Whether you&apos;re
              visiting family in Nigeria, planning a safari in Kenya, or exploring the
              beauty of South Africa — we handle everything so you can travel with
              confidence and joy.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-10">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={18} className="text-[#1e5799] flex-shrink-0 mt-0.5" />
                  <span className="text-slate-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#1e5799] hover:bg-[#163f73] text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Get in Touch <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
