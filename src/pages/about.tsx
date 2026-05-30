import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { companyInfo } from "@/lib/data";
import { Building2, Award, Users, CheckCircle2, MessageCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, delay: i * 0.1 } }),
};

export default function AboutPage() {
  useEffect(() => {
    document.title = "About Studio | MIDHUNA Developers";
  }, []);

  return (
    <main className="w-full pt-28 pb-20 bg-white">

      {/* ─── HEADER ───────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mb-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="luxury-label mb-5">About Studio</p>
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-[#111111] leading-[1.05] tracking-tight max-w-3xl">
            Building Legacy Through Design &amp; Craftsmanship
          </h1>
          <span className="block w-12 h-px bg-[#C6A75E] mt-10" />
        </motion.div>
      </section>

      {/* ─── FOUNDER STORY ────────────────────────────────────── */}
      <section className="bg-[#F8F8F8] py-24">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">

            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="relative"
            >
              <div className="overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <img
                  src="/portfolio/civil-2.png"
                  alt="Founder Gunasekar"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-[#111111]/40" />
                <div className="absolute bottom-8 left-8 text-white">
                  <h3 className="font-serif text-2xl font-bold">Gunasekar</h3>
                  <p className="text-gray-300 text-sm mt-1">Founder &amp; Principal Director</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white border border-gray-100 p-6 shadow-lg hidden md:block">
                <div className="border-l-4 border-[#C6A75E] pl-4">
                  <p className="font-serif text-3xl font-bold text-[#111111]">15+</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-0.5">Years of Experience</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" custom={0.2} viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <p className="luxury-label mb-4">The Visionary</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#111111] mb-6">
                  The Mind Behind MIDHUNA
                </h2>
                <p className="text-gray-600 leading-relaxed mb-5">
                  Founded by Gunasekar, MIDHUNA Developers brings together a rare combination of structural expertise and aesthetic sensibility. With over 15 years in premium interiors and 5+ years in robust civil construction, the firm has established itself as a trusted name across Tamil Nadu.
                </p>
                <p className="text-gray-600 leading-relaxed text-sm italic border-l-2 border-[#C6A75E] pl-4">
                  "Our philosophy is simple: every space we build must enhance the lives of the people who inhabit it. We don't just pour concrete or install wood — we craft environments that inspire."
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                <div className="border-l-2 border-[#C6A75E] pl-4">
                  <p className="font-serif text-3xl font-bold text-[#111111]">40+</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Major Civil Projects</p>
                </div>
                <div className="border-l-2 border-[#C6A75E] pl-4">
                  <p className="font-serif text-3xl font-bold text-[#111111]">500+</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Interior Works</p>
                </div>
              </div>

              <a
                href={`https://wa.me/91${companyInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#111111] text-white text-sm font-medium tracking-wide hover:bg-[#2a2a2a] transition-colors"
                data-testid="about-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4" /> Talk to Our Team
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── MISSION & VISION ─────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-14">
            <p className="luxury-label mb-4">Our Purpose</p>
            <h2 className="font-serif text-4xl font-bold text-[#111111]">Mission &amp; Vision</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="p-10 bg-[#111111] text-white"
            >
              <Award className="w-10 h-10 text-[#C6A75E] mb-6" />
              <h3 className="font-serif text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                Delivering premium spaces that reflect our clients' aspirations. We are committed to uncompromising quality, timely execution, and innovative design solutions that push the boundaries of modern living and working environments.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp} initial="hidden" whileInView="visible" custom={0.2} viewport={{ once: true }}
              className="p-10 bg-[#F8F8F8] border border-gray-100"
            >
              <Building2 className="w-10 h-10 text-[#C6A75E] mb-6" />
              <h3 className="font-serif text-2xl font-bold text-[#111111] mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be Tamil Nadu's most trusted and sought-after construction and interior brand, setting the benchmark for architectural excellence and client satisfaction across the region.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TRUST BADGES ─────────────────────────────────────── */}
      <section className="py-20 bg-[#F8F8F8] border-t border-gray-200">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-12">
            <p className="luxury-label mb-4">Our Credentials</p>
            <h2 className="font-serif text-3xl font-bold text-[#111111]">Why Clients Trust Us</h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-px bg-gray-200">
            {[
              { icon: <CheckCircle2 className="w-7 h-7" />, label: "IndiaMART Verified Supplier", sub: "Government recognised" },
              { icon: <Users className="w-7 h-7" />, label: "500+ Satisfied Clients", sub: "Across Tamil Nadu" },
              { icon: <Building2 className="w-7 h-7" />, label: "Serving All of Tamil Nadu", sub: "Chennai · Coimbatore · Madurai & more" },
            ].map((badge, i) => (
              <motion.div
                key={i}
                variants={fadeUp} initial="hidden" whileInView="visible" custom={i * 0.15} viewport={{ once: true }}
                className="bg-white p-10"
              >
                <div className="text-[#C6A75E] mb-5">{badge.icon}</div>
                <h4 className="font-serif text-lg font-bold text-[#111111] mb-1">{badge.label}</h4>
                <p className="text-xs text-gray-400">{badge.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
