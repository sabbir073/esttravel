import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const destinations = [
  "Nigeria (Lagos & Abuja)",
  "South Africa (Cape Town)",
  "Kenya (Nairobi & Safari)",
  "Tanzania (Dar es Salaam)",
  "Ghana (Accra)",
  "Senegal (Dakar)",
  "Cameroon",
  "Zimbabwe",
];

const services = [
  "Discounted Airfares",
  "African Safari Packages",
  "Nigerian Visa Services",
  "Custom Tour Itineraries",
  "Travel Insurance",
  "24/7 Support",
  "Group Travel",
  "Honeymoon Packages",
];

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Destinations", href: "#destinations" },
  { label: "Services", href: "#services" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/logo.png"
              alt="EST Travel"
              width={140}
              height={50}
              className="h-11 w-auto object-contain mb-5 brightness-0 invert"
            />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              EST Travel is Houston&apos;s most trusted travel agency specializing in
              discounted flights and tour packages to Africa. With decades of experience,
              we make your African dream journey a seamless reality.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Instagram, href: "#" },
                { Icon: Youtube, href: "#" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#f5a623] flex items-center justify-center transition-colors duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5 pb-3 border-b border-white/10">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-[#f5a623] text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-white/30 group-hover:bg-[#f5a623] transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5 pb-3 border-b border-white/10">
              Top Destinations
            </h4>
            <ul className="space-y-2.5">
              {destinations.map((dest) => (
                <li key={dest}>
                  <span className="text-white/60 hover:text-[#f5a623] text-sm transition-colors duration-200 flex items-center gap-2 group cursor-pointer">
                    <span className="w-1 h-1 rounded-full bg-white/30 group-hover:bg-[#f5a623] transition-colors" />
                    {dest}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5 pb-3 border-b border-white/10">
              Contact Us
            </h4>
            <div className="space-y-4">
              <a
                href="tel:+17132661111"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 bg-white/10 group-hover:bg-[#f5a623] rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <Phone size={13} />
                </div>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Phone / Fax</div>
                  <div className="text-white/80 text-sm font-medium">(713) 266-1111</div>
                </div>
              </a>
              <a
                href="mailto:info@esttravel.net"
                className="flex items-start gap-3 group"
              >
                <div className="w-8 h-8 bg-white/10 group-hover:bg-[#f5a623] rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                  <Mail size={13} />
                </div>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Email</div>
                  <div className="text-white/80 text-sm font-medium">info@esttravel.net</div>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={13} />
                </div>
                <div>
                  <div className="text-white/40 text-xs mb-0.5">Office</div>
                  <div className="text-white/80 text-sm font-medium">Houston, Texas, USA</div>
                </div>
              </div>
            </div>

            {/* Services list */}
            <div className="mt-6">
              <h5 className="text-white/40 text-xs uppercase tracking-wide mb-3">Services</h5>
              <div className="flex flex-wrap gap-1.5">
                {services.slice(0, 4).map((s) => (
                  <span key={s} className="text-xs bg-white/10 text-white/70 px-2.5 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} EST Travel. All rights reserved. Houston, TX.
          </p>
          <p className="text-white/30 text-xs">
            Trusted Tour & Travel Agency | Discounted Flights to Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
