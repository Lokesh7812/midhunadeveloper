import { Link } from "wouter";
import { companyInfo } from "@/lib/data";
import { Facebook, Mail, MapPin, Phone, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block bg-white p-2 rounded-lg mb-2">
              <img src="/midhuna-logo.png" alt="MIDHUNA Developers" className="h-10 w-auto" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Premium construction and interior design firm operating across Tamil Nadu, crafting luxurious and functional spaces.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href={companyInfo.social.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white" aria-label="Facebook">
                <Facebook size={18} />
              </a>
              <a href={companyInfo.social.indiamart} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors text-white font-bold text-xs" aria-label="IndiaMART">
                IM
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 gradient-bg rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {["Home", "About Studio", "Services", "Portfolio", "Our Process", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link href={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-").split("-")[0]}`} className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block transform duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Our Services
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 gradient-bg rounded-full"></span>
            </h4>
            <ul className="space-y-3">
              {["Civil Construction", "Interior Designing", "Exterior Designing", "Modular Works", "Solar Installation", "Renovation"].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block transform duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-lg mb-6 relative inline-block">
              Get in Touch
              <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 gradient-bg rounded-full"></span>
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary shrink-0 mt-1" size={18} />
                <span className="text-sm text-gray-400 leading-relaxed">{companyInfo.address1}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary shrink-0" size={18} />
                <a href={`tel:+91${companyInfo.phone}`} className="text-sm text-gray-400 hover:text-white transition-colors">+91 {companyInfo.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="text-primary shrink-0" size={18} />
                <a href={`https://wa.me/91${companyInfo.whatsapp}`} target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">+91 {companyInfo.whatsapp}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={18} />
                <a href={`mailto:${companyInfo.email}`} className="text-sm text-gray-400 hover:text-white transition-colors">{companyInfo.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Premium Spaces Across Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  );
}
