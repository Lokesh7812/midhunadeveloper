import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { companyInfo } from "@/lib/data";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Process", href: "/process" },
    { name: "Contact", href: "/contact" },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white border-b border-gray-200 py-4"
          : "bg-white/95 py-5"
      }`}
    >
      <div className="container mx-auto px-6 md:px-10 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 z-50 relative" data-testid="nav-logo">
          <img src="/midhuna-logo.png" alt="MIDHUNA Developers" className="h-9 md:h-10 w-auto" />
          <span className="font-serif font-bold text-lg md:text-xl tracking-tight text-[#111111] hidden sm:block">
            MIDHUNA <span className="font-normal text-[#C6A75E]">Developers</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors relative group ${
                location === link.href
                  ? "text-[#111111]"
                  : "text-gray-500 hover:text-[#111111]"
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-0.5 left-0 h-px bg-[#C6A75E] transition-all duration-200 ${
                location === link.href ? "w-full" : "w-0 group-hover:w-full"
              }`} />
            </Link>
          ))}
          <a
            href={`https://wa.me/91${companyInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="ml-2 px-5 py-2.5 bg-[#111111] text-white text-sm font-medium tracking-wide hover:bg-[#2a2a2a] transition-colors"
            data-testid="nav-whatsapp-cta"
          >
            Contact on WhatsApp
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden z-50 relative p-2 text-[#111111]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
          data-testid="nav-mobile-toggle"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Mobile Nav Overlay */}
        <div
          className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-center items-center gap-8 ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-2xl font-serif font-bold tracking-tight transition-colors ${
                location === link.href ? "text-[#C6A75E]" : "text-[#111111]"
              }`}
              onClick={closeMenu}
              data-testid={`mobile-nav-${link.name.toLowerCase()}`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={`https://wa.me/91${companyInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 px-8 py-3.5 bg-[#111111] text-white text-sm font-medium tracking-wide"
            onClick={closeMenu}
            data-testid="mobile-nav-whatsapp"
          >
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
