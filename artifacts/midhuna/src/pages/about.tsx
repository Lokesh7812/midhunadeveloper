import { useEffect } from "react";
import { motion } from "framer-motion";
import { companyInfo } from "@/lib/data";
import { Building2, Award, Users, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About Studio | MIDHUNA Developers";
  }, []);

  return (
    <main className="w-full pt-28 pb-20">
      {/* HEADER */}
      <section className="container mx-auto px-4 md:px-6 mb-20 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            About Studio
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Building Legacy Through <span className="gradient-text">Design & Craftsmanship</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            MIDHUNA Developers is a premier construction and interior design firm operating across Tamil Nadu, dedicated to transforming visions into structurally sound and aesthetically pleasing realities.
          </p>
        </motion.div>
      </section>

      {/* FOUNDER STORY */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
                <img src="/portfolio/civil-2.png" alt="Founder" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-bold">Gunasekar</h3>
                  <p className="text-gray-300">Founder & Principal Director</p>
                </div>
              </div>
              <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-white rounded-full flex items-center justify-center flex-col shadow-xl border border-gray-100 hidden md:flex">
                <span className="text-4xl font-bold gradient-text">15+</span>
                <span className="text-sm font-medium text-gray-600 text-center px-4">Years of Industry Experience</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">The Visionary Behind MIDHUNA</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Founded by Gunasekar, MIDHUNA Developers brings together a rare combination of structural expertise and aesthetic sensibility. With over 15 years in premium interiors and 5+ years in robust civil construction, the firm has established itself as a trusted name across Tamil Nadu.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  "Our philosophy is simple: Every space we build must enhance the lives of the people who inhabit it. We don't just pour concrete or install wood; we craft environments that inspire."
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-gray-200">
                <div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-1">40+</h4>
                  <p className="text-sm text-gray-500 font-medium">Major Civil Projects</p>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-1">500+</h4>
                  <p className="text-sm text-gray-500 font-medium">Interior Works</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-10 rounded-3xl bg-gray-900 text-white relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors"></div>
              <Award className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed text-lg">
                Delivering premium spaces that reflect our clients' aspirations. We are committed to uncompromising quality, timely execution, and innovative design solutions that push the boundaries of modern living and working environments.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-10 rounded-3xl gradient-bg text-white relative overflow-hidden shadow-xl"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <Building2 className="w-12 h-12 text-white mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-white/90 leading-relaxed text-lg">
                To be Tamil Nadu's most trusted and sought-after construction and interior brand, setting the benchmark for architectural excellence and customer satisfaction in the region.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-12">Why Clients Trust Us</h2>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { icon: <CheckCircle2 className="w-8 h-8" />, label: "IndiaMART Verified Supplier" },
              { icon: <Users className="w-8 h-8" />, label: "500+ Satisfied Clients" },
              { icon: <Building2 className="w-8 h-8" />, label: "All Over Tamil Nadu" }
            ].map((badge, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center max-w-[200px]"
              >
                <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center text-primary mb-4 border border-gray-100">
                  {badge.icon}
                </div>
                <p className="font-semibold text-gray-800">{badge.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
