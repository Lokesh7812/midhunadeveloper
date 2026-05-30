import { useEffect } from "react";
import { motion } from "framer-motion";
import { services, companyInfo } from "@/lib/data";
import { Building2, HardHat, Home, Hammer, Sofa, LayoutGrid, Sun, MessageCircle } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-10 h-10" />,
  Sofa: <Sofa className="w-10 h-10" />,
  Home: <Home className="w-10 h-10" />,
  LayoutGrid: <LayoutGrid className="w-10 h-10" />,
  Sun: <Sun className="w-10 h-10" />,
  Hammer: <Hammer className="w-10 h-10" />,
  HardHat: <HardHat className="w-10 h-10" />,
};

const imageMap: Record<number, string> = {
  0: "/portfolio/civil-2.png",
  1: "/portfolio/interior-1.png",
  2: "/portfolio/civil-1.png",
  3: "/portfolio/modular-1.png",
  4: "/portfolio/solar-1.png",
  5: "/portfolio/renovation-1.png",
};

export default function ServicesPage() {
  useEffect(() => {
    document.title = "Our Services | MIDHUNA Developers";
  }, []);

  return (
    <main className="w-full pt-28 pb-20">

      {/* ─── HEADER ───────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mb-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="luxury-label mb-5">Our Expertise</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#111111] leading-tight max-w-2xl">
            Comprehensive Design &amp; Build Solutions
          </h1>
          <span className="block w-12 h-px bg-[#C6A75E] mt-10" />
        </motion.div>
      </section>

      {/* ─── SERVICES LIST ────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10">
        <div className="space-y-28">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65 }}
              className={`flex flex-col md:flex-row gap-12 md:gap-20 items-center ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="overflow-hidden relative group" style={{ aspectRatio: "4/3" }}>
                  <img
                    src={imageMap[i]}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#111111]/10 group-hover:bg-[#111111]/0 transition-colors duration-500" />
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2 space-y-6">
                <p className="font-serif text-8xl font-bold text-[#F0F0F0] -mb-6 select-none leading-none">0{i + 1}</p>
                <p className="luxury-label">{service.title}</p>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#111111] leading-tight">{service.title}</h2>
                <span className="block w-10 h-px bg-[#C6A75E]" />
                <p className="text-gray-500 leading-relaxed">{service.detailedDescription}</p>
                <a
                  href={`https://wa.me/91${companyInfo.whatsapp}?text=Hi%2C%20I%20need%20a%20consultation%20for%20${encodeURIComponent(service.title)}.`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#111111] text-white text-sm font-medium tracking-wide hover:bg-[#2a2a2a] transition-colors"
                  data-testid={`service-consult-${service.id}`}
                >
                  <MessageCircle className="w-4 h-4" /> Request Consultation
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section className="mt-32 bg-[#111111] py-24">
        <div className="container mx-auto px-6 md:px-10 text-center">
          <p className="luxury-label text-[#C6A75E] mb-5">Start Your Project</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Have a Specific Project in Mind?
          </h2>
          <p className="text-gray-500 mb-12 max-w-xl mx-auto leading-relaxed">
            Whether it's a minor renovation or a major commercial complex, our team is ready to discuss your requirements.
          </p>
          <a
            href={`https://wa.me/91${companyInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 bg-[#C6A75E] text-white text-sm font-medium tracking-wide hover:bg-[#b8963c] transition-colors"
            data-testid="services-cta-whatsapp"
          >
            <MessageCircle className="w-4 h-4" /> Talk to an Expert
          </a>
        </div>
      </section>
    </main>
  );
}
