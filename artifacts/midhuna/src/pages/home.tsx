import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { companyInfo, services, projects, processSteps, testimonials } from "@/lib/data";
import { ArrowRight, Building2, HardHat, Home, Hammer, Sofa, LayoutGrid, Sun, Star, MapPin, MessageCircle, PhoneCall } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-7 h-7" />,
  Sofa: <Sofa className="w-7 h-7" />,
  Home: <Home className="w-7 h-7" />,
  LayoutGrid: <LayoutGrid className="w-7 h-7" />,
  Sun: <Sun className="w-7 h-7" />,
  Hammer: <Hammer className="w-7 h-7" />,
  HardHat: <HardHat className="w-7 h-7" />,
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08 } }),
};

export default function HomePage() {
  useEffect(() => {
    document.title = "MIDHUNA Developers | Premium Construction & Interiors in Tamil Nadu";
  }, []);

  const featuredProjects = projects.slice(0, 3);

  return (
    <main className="w-full pt-20">

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center bg-white overflow-hidden">
        <div className="container mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <p className="luxury-label mb-6">Tamil Nadu's Premier Studio</p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-7 text-[#111111] tracking-tight">
              Crafting Premium Spaces Across Tamil Nadu
            </h1>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">
              Elevating lifestyles through bespoke interior design, structural civil excellence, and architectural mastery. Fifteen years of shaping extraordinary spaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`https://wa.me/91${companyInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-[#25D366] text-white text-sm font-medium tracking-wide hover:bg-[#20bd5a] transition-colors"
                data-testid="hero-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
              <Link
                href="/portfolio"
                className="inline-flex justify-center items-center px-8 py-4 border border-[#111111] text-[#111111] text-sm font-medium tracking-wide hover:bg-[#111111] hover:text-white transition-colors"
                data-testid="hero-portfolio-btn"
              >
                View Projects
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative overflow-hidden" style={{ height: 580 }}>
              <img src="/portfolio/interior-1.png" alt="Luxury Interior" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-[#111111]/10" />
            </div>
            <div className="absolute -bottom-5 -left-6 bg-white border border-gray-100 p-6 shadow-xl">
              <div className="flex items-center gap-4">
                <div className="border-l-4 border-[#C6A75E] pl-4">
                  <p className="font-serif text-3xl font-bold text-[#111111]">15+</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-0.5">Years of Excellence</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── STATS ────────────────────────────────────────────── */}
      <section className="py-16 bg-[#F8F8F8] border-y border-gray-200">
        <div className="container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x divide-gray-200">
            {companyInfo.stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={i}
                viewport={{ once: true }}
                className="text-center px-8 py-6"
              >
                <p className="font-serif text-4xl md:text-5xl font-bold text-[#111111] mb-2">{stat.value}</p>
                <span className="block w-6 h-px bg-[#C6A75E] mx-auto mb-2" />
                <p className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-16">
            <p className="luxury-label mb-4">What We Do</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#111111] max-w-xl leading-tight">
              Comprehensive Design &amp; Build Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={i * 0.5}
                viewport={{ once: true }}
                className="bg-white p-10 hover:bg-[#F8F8F8] transition-colors group"
              >
                <div className="text-[#C6A75E] mb-6 group-hover:scale-110 transition-transform inline-block">
                  {iconMap[service.icon]}
                </div>
                <h3 className="font-serif text-xl font-bold text-[#111111] mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.description}</p>
                <Link
                  href={`/services#${service.id}`}
                  className="inline-flex items-center text-xs uppercase tracking-widest text-[#111111] font-medium hover:text-[#C6A75E] transition-colors"
                >
                  Learn more <ArrowRight className="ml-2 w-3.5 h-3.5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PORTFOLIO PREVIEW ────────────────────────────────── */}
      <section className="py-28 bg-[#F8F8F8]">
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
            <div>
              <p className="luxury-label mb-4">Selected Work</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#111111] leading-tight">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center text-xs uppercase tracking-widest text-[#111111] font-medium border-b border-[#111111] pb-0.5 hover:border-[#C6A75E] hover:text-[#C6A75E] transition-colors shrink-0"
            >
              View All Projects <ArrowRight className="ml-2 w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={i * 0.5}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <Link href={`/portfolio/${project.id}`}>
                  <div className="relative overflow-hidden mb-5" style={{ height: 320 }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    />
                    <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-[#111111]/30 transition-colors duration-400" />
                  </div>
                  <p className="luxury-label mb-1.5">
                    {project.type} &nbsp;·&nbsp; <span className="inline-flex items-center"><MapPin className="w-3 h-3 mr-0.5" />{project.location}</span>
                  </p>
                  <h3 className="font-serif text-2xl font-bold text-[#111111] group-hover:text-[#C6A75E] transition-colors">
                    {project.title}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS TEASER ───────────────────────────────────── */}
      <section className="py-28 bg-[#111111] text-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#C6A75E] font-medium mb-4">How We Work</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight max-w-xl">
              A Structured Approach to Every Project
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-0 border border-[#1e1e1e] divide-x divide-[#1e1e1e]">
            {processSteps.slice(0, 4).map((step, i) => (
              <div key={step.id} className="p-8">
                <p className="font-serif text-5xl font-bold text-[#1e1e1e] mb-6 select-none">0{i + 1}</p>
                <h4 className="font-serif text-lg font-bold text-white mb-3">{step.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/process"
              className="inline-flex items-center text-xs uppercase tracking-widest text-white border-b border-[#333] pb-0.5 hover:border-[#C6A75E] hover:text-[#C6A75E] transition-colors"
            >
              See Full 6-Step Process <ArrowRight className="ml-2 w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="container mx-auto px-6 md:px-10">
          <div className="mb-16">
            <p className="luxury-label mb-4">Client Stories</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#111111] leading-tight">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                custom={i * 0.5}
                viewport={{ once: true }}
                className="border border-gray-100 p-8 hover:border-[#C6A75E] transition-colors"
              >
                <div className="flex text-[#C6A75E] mb-6">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-8 text-sm leading-relaxed italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#111111] flex items-center justify-center text-white font-serif font-bold text-base">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111111] text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-gray-400">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────── */}
      <section className="py-24 bg-[#111111]">
        <div className="container mx-auto px-6 md:px-10 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C6A75E] font-medium mb-6">Start Your Project</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Ready to Build Your Dream Space?
          </h2>
          <p className="text-gray-500 text-lg mb-12 max-w-2xl mx-auto">
            Reach out instantly on WhatsApp or call us directly. Our experts are available Mon–Sat, 8AM–8PM.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={`https://wa.me/91${companyInfo.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex justify-center items-center gap-2 px-10 py-4 bg-[#25D366] text-white text-sm font-medium tracking-wide hover:bg-[#20bd5a] transition-colors"
              data-testid="cta-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4" /> Book on WhatsApp
            </a>
            <a
              href={`tel:+91${companyInfo.phone}`}
              className="inline-flex justify-center items-center gap-2 px-10 py-4 border border-[#2a2a2a] text-white text-sm font-medium tracking-wide hover:border-[#C6A75E] hover:text-[#C6A75E] transition-colors"
              data-testid="cta-call-btn"
            >
              <PhoneCall className="w-4 h-4" /> Call Us Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
