import Image from "next/image";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50 rounded-l-[4rem] hidden lg:block" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <span className="inline-block text-[#f5a623] text-sm font-semibold uppercase tracking-widest mb-4">
              Let&apos;s Get to Work
            </span>
            <h2
              className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Ready to Book Your
              <span className="text-[#1e5799] block">African Adventure?</span>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-8">
              Contact EST Travel today. Our experienced agents are available by phone,
              email, fax, or in-person at our Houston office. We&apos;ll find you the
              best deals and create a custom itinerary tailored to your needs.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mb-10">
              <a
                href="tel:+17132661111"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-blue-50 group-hover:bg-[#1e5799] rounded-2xl flex items-center justify-center transition-colors duration-300">
                  <Phone size={18} className="text-[#1e5799] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wide font-medium">Phone / Fax</div>
                  <div className="text-slate-800 font-semibold">(713) 266-1111</div>
                </div>
              </a>
              <a
                href="mailto:info@esttravel.net"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-yellow-50 group-hover:bg-[#f5a623] rounded-2xl flex items-center justify-center transition-colors duration-300">
                  <Mail size={18} className="text-[#f5a623] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wide font-medium">Email Us</div>
                  <div className="text-slate-800 font-semibold">info@esttravel.net</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center">
                  <MapPin size={18} className="text-green-600" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wide font-medium">Office</div>
                  <div className="text-slate-800 font-semibold">Houston, Texas, USA</div>
                </div>
              </div>
            </div>

            {/* Hours note */}
            <p className="text-slate-500 text-sm bg-slate-50 rounded-2xl px-5 py-4 border border-slate-100">
              <strong className="text-slate-700">Office Hours:</strong> Our team is available 24/7 by phone and email. Visit us in person during regular business hours.
            </p>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            <h3
              className="text-2xl font-bold text-slate-900 mb-6"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Get a Free Quote
            </h3>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="John"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1e5799]/30 focus:border-[#1e5799] text-slate-800 text-sm transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Doe"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1e5799]/30 focus:border-[#1e5799] text-slate-800 text-sm transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1e5799]/30 focus:border-[#1e5799] text-slate-800 text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="(713) 000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1e5799]/30 focus:border-[#1e5799] text-slate-800 text-sm transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Destination
                </label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1e5799]/30 focus:border-[#1e5799] text-slate-800 text-sm transition-all bg-white">
                  <option value="">Select a destination</option>
                  <option>Nigeria (Lagos / Abuja)</option>
                  <option>South Africa (Cape Town)</option>
                  <option>Kenya (Nairobi / Safari)</option>
                  <option>Tanzania (Dar es Salaam)</option>
                  <option>Ghana (Accra)</option>
                  <option>Senegal (Dakar)</option>
                  <option>Cameroon</option>
                  <option>Other African Destination</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your travel plans, dates, number of travelers..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1e5799]/30 focus:border-[#1e5799] text-slate-800 text-sm transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#1e5799] hover:bg-[#163f73] text-white font-bold py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-sm"
              >
                Send My Request <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
