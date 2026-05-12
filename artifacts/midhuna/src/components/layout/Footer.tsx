import { Link } from "wouter";
import { companyInfo } from "@/lib/data";
import { Facebook, Mail, MapPin, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#111111] text-gray-400 pt-20 pb-10 border-t border-[#1e1e1e]">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="inline-block bg-white p-2 mb-1">
              <img src="/midhuna-logo.png" alt="MIDHUNA Developers" className="h-9 w-auto" />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              Premium construction and interior design firm operating across Tamil Nadu, crafting timeless and functional spaces.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href={companyInfo.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-[#2a2a2a] flex items-center justify-center text-gray-500 hover:border-[#C6A75E] hover:text-[#C6A75E] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={15} />
              </a>
              <a
                href={companyInfo.social.indiamart}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 border border-[#2a2a2a] flex items-center justify-center text-gray-500 hover:border-[#C6A75E] hover:text-[#C6A75E] transition-colors font-bold text-xs"
                aria-label="IndiaMART"
              >
                IM
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-serif font-semibold text-base mb-6 relative">
              Quick Links
              <span className="block w-8 h-px bg-[#C6A75E] mt-3"></span>
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "About Studio", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Portfolio", href: "/portfolio" },
                { label: "Our Process", href: "/process" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-500 hover:text-[#C6A75E] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-serif font-semibold text-base mb-6 relative">
              Our Services
              <span className="block w-8 h-px bg-[#C6A75E] mt-3"></span>
            </h4>
            <ul className="space-y-3">
              {["Civil Construction", "Interior Designing", "Exterior Designing", "Modular Works", "Solar Installation", "Renovation"].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-sm text-gray-500 hover:text-[#C6A75E] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-serif font-semibold text-base mb-6 relative">
              Get in Touch
              <span className="block w-8 h-px bg-[#C6A75E] mt-3"></span>
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#C6A75E] shrink-0 mt-0.5" size={15} />
                <span className="text-xs text-gray-500 leading-relaxed">{companyInfo.address1}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#C6A75E] shrink-0" size={15} />
                <a href={`tel:+91${companyInfo.phone}`} className="text-sm text-gray-500 hover:text-white transition-colors">
                  +91 {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="text-[#C6A75E] shrink-0" size={15} />
                <a href={`https://wa.me/91${companyInfo.whatsapp}`} target="_blank" rel="noreferrer" className="text-sm text-gray-500 hover:text-white transition-colors">
                  +91 {companyInfo.whatsapp}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#C6A75E] shrink-0" size={15} />
                <a href={`mailto:${companyInfo.email}`} className="text-sm text-gray-500 hover:text-white transition-colors break-all">
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1e1e1e] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved. &nbsp;|&nbsp; GST: 33BDWPG8933L1ZU
          </p>
          <p className="text-xs text-gray-600">
            Premium Spaces Across Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
