import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { processSteps, companyInfo } from "@/lib/data";
import { MessageSquare, MapPin, PenTool, Layers, HardHat, Key, MessageCircle } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  MessageSquare: <MessageSquare className="w-7 h-7" />,
  MapPin: <MapPin className="w-7 h-7" />,
  PenTool: <PenTool className="w-7 h-7" />,
  Layers: <Layers className="w-7 h-7" />,
  HardHat: <HardHat className="w-7 h-7" />,
  Key: <Key className="w-7 h-7" />,
};

const stepDetails = [
  "We begin by listening carefully to your vision, budget, and timeline — forming a clear, detailed project brief before any work begins.",
  "Our engineers visit your site to take precise measurements and assess structural and environmental factors that shape the design.",
  "We present 2D layouts and 3D visualisations so you can see exactly what the final result will look like before execution.",
  "We help you select the finest materials, balancing aesthetics, durability, and cost to achieve the ideal outcome.",
  "Our skilled workforce takes over the site, executing the plan with rigorous precision under constant expert supervision.",
  "We conduct a thorough final quality inspection before presenting you with the keys to your pristine new space.",
];

export default function ProcessPage() {
  useEffect(() => {
    document.title = "Our Process | MIDHUNA Developers";
  }, []);

  return (
    <main className="w-full pt-28 pb-24 bg-white">

      {/* ─── HEADER ───────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mb-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="luxury-label mb-5">How We Work</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#111111] leading-tight max-w-2xl">
            The MIDHUNA Methodology
          </h1>
          <span className="block w-12 h-px bg-[#C6A75E] mt-10 mb-6" />
          <p className="text-gray-500 max-w-xl leading-relaxed">
            A structured, transparent six-step process ensuring every project is delivered on time, within budget, and beyond expectations.
          </p>
        </motion.div>
      </section>

      {/* ─── STEPS ────────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-px bg-gray-200">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
              className="bg-white p-10 md:p-12 group hover:bg-[#F8F8F8] transition-colors"
            >
              <div className="flex items-start gap-6">
                <div className="shrink-0">
                  <p className="font-serif text-5xl font-bold text-[#EBEBEB] leading-none select-none group-hover:text-[#E0E0E0] transition-colors">
                    0{i + 1}
                  </p>
                </div>
                <div>
                  <div className="text-[#C6A75E] mb-4 group-hover:scale-110 transition-transform inline-block">
                    {iconMap[step.icon]}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#111111] mb-3">{step.title}</h3>
                  <span className="block w-8 h-px bg-[#C6A75E] mb-4" />
                  <p className="text-gray-500 leading-relaxed text-sm">{stepDetails[i]}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mt-24">
        <div className="bg-[#111111] p-14 md:p-20 text-center">
          <p className="luxury-label text-[#C6A75E] mb-5">Begin the Journey</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-500 mb-10 max-w-xl mx-auto leading-relaxed">
            Reach out on WhatsApp and we'll walk you through the consultation process — no obligation, no wait.
          </p>
          <a
            href={`https://wa.me/91${companyInfo.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-10 py-4 bg-[#C6A75E] text-white text-sm font-medium tracking-wide hover:bg-[#b8963c] transition-colors"
            data-testid="process-cta-whatsapp"
          >
            <MessageCircle className="w-4 h-4" /> Book a Consultation
          </a>
        </div>
      </section>
    </main>
  );
}
