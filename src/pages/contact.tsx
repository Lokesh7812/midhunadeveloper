import { useEffect } from "react";
import { motion } from "framer-motion";
import { companyInfo } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, MessageCircle, PhoneCall, ArrowRight } from "lucide-react";

const services = [
  "Civil Construction",
  "Interior Designing",
  "Exterior Designing",
  "Modular Works & Plywood",
  "Solar Installation",
  "Renovation & Remodeling",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.07 } }),
};

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact Us | MIDHUNA Developers";
  }, []);

  const waBase = `https://wa.me/91${companyInfo.whatsapp}`;
  const callHref = `tel:+91${companyInfo.phone}`;

  return (
    <main className="w-full pt-28 pb-24 bg-[#F8F8F8] min-h-screen">

      {/* ─── HEADER ───────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mb-20">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="luxury-label mb-5">Get in Touch</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#111111] leading-tight max-w-xl">
            Let's Build Together
          </h1>
          <span className="block w-12 h-px bg-[#C6A75E] mt-10 mb-6" />
          <p className="text-gray-500 max-w-xl leading-relaxed">
            Reach out instantly on WhatsApp or call us directly. Our experts are available Mon–Sat, 8AM–8PM.
          </p>
        </motion.div>
      </section>

      {/* ─── PRIMARY CTAs ─────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mb-20">
        <div className="grid md:grid-cols-2 gap-5">
          <motion.a
            href={waBase}
            target="_blank"
            rel="noreferrer"
            data-testid="contact-whatsapp-btn"
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center justify-center gap-5 p-14 bg-[#25D366] text-white group hover:bg-[#22c35e] transition-colors"
          >
            <div className="w-16 h-16 border border-white/30 flex items-center justify-center group-hover:border-white/60 transition-colors">
              <MessageCircle className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl font-bold mb-1">Chat on WhatsApp</p>
              <p className="text-white/70 text-sm">Instant reply · Mon–Sat, 8AM–8PM</p>
            </div>
            <span className="text-sm font-medium border-b border-white/40 pb-0.5">
              +91 {companyInfo.whatsapp}
            </span>
          </motion.a>

          <motion.a
            href={callHref}
            data-testid="contact-call-btn"
            variants={fadeUp} initial="hidden" animate="visible" custom={0.1}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center justify-center gap-5 p-14 bg-[#111111] text-white group hover:bg-[#1a1a1a] transition-colors"
          >
            <div className="w-16 h-16 border border-white/20 flex items-center justify-center group-hover:border-[#C6A75E] transition-colors">
              <PhoneCall className="w-8 h-8" />
            </div>
            <div className="text-center">
              <p className="font-serif text-2xl font-bold mb-1">Call Now</p>
              <p className="text-gray-500 text-sm">Talk to an expert immediately</p>
            </div>
            <span className="text-sm font-medium text-[#C6A75E] border-b border-[#C6A75E]/40 pb-0.5">
              +91 {companyInfo.phone}
            </span>
          </motion.a>
        </div>
      </section>

      {/* ─── ENQUIRE BY SERVICE ───────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mb-20">
        <h2 className="font-serif text-2xl font-bold text-[#111111] mb-8">Book a Consultation by Service</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
          {services.map((service, i) => (
            <motion.a
              key={service}
              href={`${waBase}?text=Hi%2C%20I%20am%20interested%20in%20${encodeURIComponent(service)}%20services.`}
              target="_blank"
              rel="noreferrer"
              data-testid={`service-whatsapp-${i}`}
              variants={fadeUp} initial="hidden" whileInView="visible" custom={i * 0.5} viewport={{ once: true }}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between gap-3 p-5 bg-white border border-gray-100 hover:border-[#C6A75E] transition-colors group"
            >
              <span className="text-sm font-medium text-[#111111] group-hover:text-[#C6A75E] transition-colors">{service}</span>
              <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#C6A75E] transition-colors shrink-0" />
            </motion.a>
          ))}
        </div>
      </section>

      {/* ─── CONTACT INFO ─────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10">
        <div className="bg-[#111111] text-white">
          <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-[#1e1e1e]">

            <div className="p-12">
              <h2 className="font-serif text-2xl font-bold mb-8">Contact Information</h2>
              <ul className="space-y-7">
                {[
                  {
                    icon: <Phone className="w-4 h-4" />,
                    label: "Call Us",
                    content: (
                      <div>
                        <a href={`tel:+91${companyInfo.phone}`} className="text-base font-medium hover:text-[#C6A75E] transition-colors block">+91 {companyInfo.phone}</a>
                        <a href={`tel:+91${companyInfo.whatsapp}`} className="text-base font-medium hover:text-[#C6A75E] transition-colors block">+91 {companyInfo.whatsapp}</a>
                      </div>
                    ),
                  },
                  {
                    icon: <Mail className="w-4 h-4" />,
                    label: "Email Us",
                    content: <a href={`mailto:${companyInfo.email}`} className="text-base font-medium hover:text-[#C6A75E] transition-colors">{companyInfo.email}</a>,
                  },
                  {
                    icon: <Clock className="w-4 h-4" />,
                    label: "Working Hours",
                    content: <p className="text-base font-medium">{companyInfo.workingHours}</p>,
                  },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <div className="w-9 h-9 border border-[#2a2a2a] flex items-center justify-center text-[#C6A75E] shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 uppercase tracking-widest mb-1.5">{item.label}</p>
                      {item.content}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-12">
              <h2 className="font-serif text-2xl font-bold mb-8">Our Offices</h2>
              <ul className="space-y-7 mb-10">
                {[
                  { label: "Head Office — Chennai", address: companyInfo.address1 },
                  { label: "Branch Office — Tiruttani", address: companyInfo.address2 },
                ].map((office) => (
                  <li key={office.label} className="flex items-start gap-4">
                    <div className="w-9 h-9 border border-[#2a2a2a] flex items-center justify-center text-[#C6A75E] shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 uppercase tracking-widest mb-1.5">{office.label}</p>
                      <p className="text-sm text-gray-400 leading-relaxed">{office.address}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3">
                <a
                  href={waBase}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="info-whatsapp-btn"
                  className="flex items-center justify-center gap-2 py-3.5 bg-[#25D366] text-white text-sm font-medium hover:bg-[#20bd5a] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <a
                  href={callHref}
                  data-testid="info-call-btn"
                  className="flex items-center justify-center gap-2 py-3.5 border border-[#2a2a2a] text-white text-sm font-medium hover:border-[#C6A75E] hover:text-[#C6A75E] transition-colors"
                >
                  <PhoneCall className="w-4 h-4" /> Talk to Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
