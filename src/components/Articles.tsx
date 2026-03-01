import Image from "next/image";
import { ArrowRight, Clock, User } from "lucide-react";

const articles = [
  {
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=600&q=80",
    category: "Travel Tips",
    title: "How to Find the Cheapest Flights to Nigeria from Houston",
    excerpt:
      "Discover insider tips on booking the lowest-priced flights to Lagos, Abuja, and Port Harcourt. Learn when to buy, which airlines to watch, and how EST Travel saves you hundreds.",
    author: "EST Travel Team",
    readTime: "5 min read",
    date: "Feb 2025",
  },
  {
    image: "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=600&q=80",
    category: "Destinations",
    title: "Top 5 African Safari Experiences You Must Try in 2025",
    excerpt:
      "From the Serengeti migration to Kruger National Park, explore the most breathtaking safari experiences on the African continent with our complete guide.",
    author: "EST Travel Team",
    readTime: "7 min read",
    date: "Jan 2025",
  },
  {
    image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&q=80",
    category: "Visa Guide",
    title: "Nigerian Visa Application: Complete Step-by-Step Guide",
    excerpt:
      "Everything you need to know about applying for a Nigerian visa — from required documents to processing times. Let our experts handle it for you.",
    author: "EST Travel Team",
    readTime: "6 min read",
    date: "Dec 2024",
  },
];

export default function Articles() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#f5a623] text-sm font-semibold uppercase tracking-widest mb-3">
            Travel Resources
          </span>
          <h2
            className="text-4xl lg:text-5xl font-bold text-slate-900"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Our Latest Articles
          </h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto leading-relaxed">
            Stay informed with travel tips, destination guides, and visa updates from our experts.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <article
              key={idx}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-[#1e5799]/20 hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-[#1e5799] text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
                  <span className="flex items-center gap-1">
                    <User size={11} /> {article.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={11} /> {article.readTime}
                  </span>
                  <span>{article.date}</span>
                </div>
                <h3
                  className="text-lg font-bold text-slate-900 mb-3 leading-snug group-hover:text-[#1e5799] transition-colors"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {article.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">
                  {article.excerpt}
                </p>
                <button className="inline-flex items-center gap-2 text-[#1e5799] font-semibold text-sm group-hover:gap-3 transition-all duration-200">
                  Read More <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 border-2 border-[#1e5799] text-[#1e5799] hover:bg-[#1e5799] hover:text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-300 text-sm">
            View All Articles <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
