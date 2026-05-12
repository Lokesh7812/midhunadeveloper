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

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact Us | MIDHUNA Developers";
  }, []);

  const waBase = `https://wa.me/91${companyInfo.whatsapp}`;
  const callHref = `tel:+91${companyInfo.phone}`;

  return (
    <main className="w-full pt-28 pb-20 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <section className="container mx-auto px-4 md:px-6 mb-16 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Let's Build <span className="gradient-text">Together</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Whether you need a complete civil construction, premium interiors, or solar installation —
            reach out instantly on WhatsApp or call us directly. No forms, no wait.
          </p>
        </motion.div>
      </section>

      {/* PRIMARY CTAs */}
      <section className="container mx-auto px-4 md:px-6 max-w-4xl mb-20">
        <div className="grid md:grid-cols-2 gap-6">
          <motion.a
            href={waBase}
            target="_blank"
            rel="noreferrer"
            data-testid="contact-whatsapp-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="flex flex-col items-center justify-center gap-4 p-10 rounded-3xl bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 hover:bg-[#22c35e] transition-colors group"
          >
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <MessageCircle className="w-10 h-10" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold mb-1">Chat on WhatsApp</p>
              <p className="text-white/80 text-sm">Instant reply · Available Mon–Sat, 8AM–8PM</p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold bg-white/20 px-4 py-2 rounded-full">
              +91 {companyInfo.whatsapp} <ArrowRight className="w-4 h-4" />
            </span>
          </motion.a>

          <motion.a
            href={callHref}
            data-testid="contact-call-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="flex flex-col items-center justify-center gap-4 p-10 rounded-3xl gradient-bg text-white shadow-xl shadow-primary/30 transition-opacity hover:opacity-90 group"
          >
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <PhoneCall className="w-10 h-10" />
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold mb-1">Call Now</p>
              <p className="text-white/80 text-sm">Talk to an expert immediately</p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold bg-white/20 px-4 py-2 rounded-full">
              +91 {companyInfo.phone} <ArrowRight className="w-4 h-4" />
            </span>
          </motion.a>
        </div>
      </section>

      {/* ENQUIRE BY SERVICE */}
      <section className="container mx-auto px-4 md:px-6 max-w-4xl mb-20">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Book a Consultation by Service</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <motion.a
              key={service}
              href={`${waBase}?text=Hi%2C%20I%20am%20interested%20in%20${encodeURIComponent(service)}%20services.%20Please%20get%20in%20touch.`}
              target="_blank"
              rel="noreferrer"
              data-testid={`service-whatsapp-${i}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="flex items-center justify-between gap-3 p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group"
            >
              <span className="font-semibold text-gray-800 group-hover:text-primary transition-colors text-sm">{service}</span>
              <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
            </motion.a>
          ))}
        </div>
      </section>

      {/* CONTACT INFO */}
      <section className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="bg-gray-900 text-white rounded-3xl p-10 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid md:grid-cols-2 gap-10">
            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              <ul className="space-y-7">
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Call Us</p>
                    <a href={`tel:+91${companyInfo.phone}`} data-testid="info-phone-1" className="text-lg font-semibold hover:text-primary transition-colors block">+91 {companyInfo.phone}</a>
                    <a href={`tel:+91${companyInfo.whatsapp}`} data-testid="info-phone-2" className="text-lg font-semibold hover:text-primary transition-colors block">+91 {companyInfo.whatsapp}</a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Email Us</p>
                    <a href={`mailto:${companyInfo.email}`} data-testid="info-email" className="text-lg font-semibold hover:text-primary transition-colors">{companyInfo.email}</a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Working Hours</p>
                    <p className="text-lg font-semibold">{companyInfo.workingHours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8">Our Offices</h2>
              <ul className="space-y-7">
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Head Office — Chennai</p>
                    <p className="text-base leading-relaxed">{companyInfo.address1}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Branch Office — Tiruttani</p>
                    <p className="text-base leading-relaxed">{companyInfo.address2}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href={waBase}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="info-whatsapp-btn"
                  className="flex-1 inline-flex justify-center items-center gap-2 px-5 py-4 rounded-xl bg-[#25D366] text-white font-bold hover:bg-[#20bd5a] transition-colors"
                >
                  <MessageCircle className="w-5 h-5" /> Book on WhatsApp
                </a>
                <a
                  href={callHref}
                  data-testid="info-call-btn"
                  className="flex-1 inline-flex justify-center items-center gap-2 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-colors"
                >
                  <PhoneCall className="w-5 h-5" /> Talk to Expert
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
