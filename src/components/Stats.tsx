import { Plane, Users, Globe, HeadphonesIcon } from "lucide-react";

const stats = [
  {
    icon: Plane,
    value: "50,000+",
    label: "Tickets Booked",
    description: "Discounted airfare to Africa booked for happy travelers",
    color: "bg-blue-50 text-blue-700",
    iconBg: "bg-blue-100",
  },
  {
    icon: Users,
    value: "5,000+",
    label: "Happy Clients",
    description: "Satisfied customers who trust EST Travel for every trip",
    color: "bg-yellow-50 text-yellow-700",
    iconBg: "bg-yellow-100",
  },
  {
    icon: Globe,
    value: "50+",
    label: "Destinations",
    description: "African destinations covered with expert local guides",
    color: "bg-green-50 text-green-700",
    iconBg: "bg-green-100",
  },
  {
    icon: HeadphonesIcon,
    value: "24/7",
    label: "Support",
    description: "Round-the-clock customer care for all your travel needs",
    color: "bg-purple-50 text-purple-700",
    iconBg: "bg-purple-100",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-white relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#f5a623] text-sm font-semibold uppercase tracking-widest mb-3">
            Why Choose Us
          </span>
          <h2
            className="text-4xl lg:text-5xl font-bold text-slate-900 leading-tight"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Africa&apos;s Most Trusted
            <span className="text-[#1e5799] block">Travel Partner</span>
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto leading-relaxed">
            With decades of expertise, we make your African dream journey a
            seamless reality — from your first call to your safe return home.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group text-center p-8 rounded-2xl border border-gray-100 hover:border-[#1e5799]/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-white"
              >
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${stat.iconBg} mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon size={26} className={stat.color.split(" ")[1]} />
                </div>
                <div
                  className="text-4xl font-bold text-slate-900 mb-1"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {stat.value}
                </div>
                <div className="text-[#1e5799] font-semibold text-sm uppercase tracking-wide mb-2">
                  {stat.label}
                </div>
                <p className="text-slate-500 text-sm leading-relaxed">{stat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
