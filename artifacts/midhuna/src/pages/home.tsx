import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { companyInfo, services, projects, processSteps, testimonials } from "@/lib/data";
import { ArrowRight, Building2, HardHat, Home, Hammer, Sofa, LayoutGrid, Sun, Star, MapPin } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-8 h-8" />,
  Sofa: <Sofa className="w-8 h-8" />,
  Home: <Home className="w-8 h-8" />,
  LayoutGrid: <LayoutGrid className="w-8 h-8" />,
  Sun: <Sun className="w-8 h-8" />,
  Hammer: <Hammer className="w-8 h-8" />,
  HardHat: <HardHat className="w-8 h-8" />,
};

export default function HomePage() {
  useEffect(() => {
    document.title = "MIDHUNA Developers | Premium Construction & Interiors in Tamil Nadu";
  }, []);

  const featuredProjects = projects.slice(0, 3);

  return (
    <main className="w-full pt-20">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-gray-50 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-secondary/5 blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-100 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <span className="text-sm font-medium text-gray-600">Premium Studio in Tamil Nadu</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-gray-900 tracking-tight">
              Crafting <span className="gradient-text">Premium Spaces</span> Across Tamil Nadu
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl">
              Elevating lifestyles through bespoke interior design, structural civil excellence, and architectural mastery. With over 15 years of legacy in shaping dreams.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`https://wa.me/91${companyInfo.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex justify-center items-center px-8 py-4 rounded-full bg-[#25D366] text-white font-semibold hover:bg-[#20bd5a] transition-all shadow-lg hover:shadow-[#25D366]/30 hover:-translate-y-1"
                data-testid="hero-whatsapp-btn"
              >
                WhatsApp Now
              </a>
              <Link 
                href="/portfolio"
                className="inline-flex justify-center items-center px-8 py-4 rounded-full border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all"
                data-testid="hero-portfolio-btn"
              >
                View Projects
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block h-[600px]"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-100 to-white rounded-3xl overflow-hidden shadow-2xl">
               <img src="/portfolio/interior-1.png" alt="Luxury Interior" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs">
               <div className="flex items-center gap-4 mb-2">
                 <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center text-white font-bold text-xl">
                   15+
                 </div>
                 <div>
                   <p className="font-bold text-gray-900">Years</p>
                   <p className="text-sm text-gray-500">Of Excellence</p>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
            {companyInfo.stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center px-4"
              >
                <p className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-sm md:text-base text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Expertise</h2>
            <p className="text-gray-600">Comprehensive construction and design solutions tailored to your unique requirements and aesthetic preferences.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  {iconMap[service.icon]}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 line-clamp-2">{service.description}</p>
                <Link href={`/services#${service.id}`} className="inline-flex items-center text-primary font-medium hover:text-secondary transition-colors">
                  Learn more <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
              <p className="text-gray-600">A glimpse into our recent masterworks across residential and commercial sectors in Tamil Nadu.</p>
            </div>
            <Link href="/portfolio" className="inline-flex items-center px-6 py-3 rounded-full border border-gray-200 text-gray-900 font-medium hover:border-primary hover:text-primary transition-colors shrink-0">
              View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <Link href={`/portfolio/${project.id}`}>
                  <div className="relative h-80 rounded-2xl overflow-hidden mb-6">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="flex items-center gap-2 text-primary font-medium text-sm mb-2">
                    <span className="uppercase tracking-wider">{project.type}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="flex items-center"><MapPin className="w-3 h-3 mr-1" />{project.location}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors">{project.title}</h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS TEASER */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('/portfolio/civil-1.png')", backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(100%)' }}></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Work</h2>
            <p className="text-gray-400">A systematic, transparent approach ensuring perfect execution from concept to handover.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {processSteps.slice(0, 4).map((step, i) => (
              <div key={step.id} className="text-center relative">
                {i < 3 && <div className="hidden md:block absolute top-8 left-[60%] w-full h-0.5 bg-gray-800" />}
                <div className="w-16 h-16 rounded-full bg-gray-800 border-2 border-gray-700 mx-auto mb-6 flex items-center justify-center text-primary relative z-10 group hover:border-primary transition-colors">
                  {iconMap[step.icon]}
                </div>
                <h4 className="text-xl font-bold mb-2">0{i+1}. {step.title}</h4>
                <p className="text-gray-400 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link href="/process" className="inline-flex items-center text-white font-medium hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1">
              See Full 6-Step Process <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Client Stories</h2>
            <p className="text-gray-600">Don't just take our word for it. Hear what our clients have to say about their experience with MIDHUNA.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0,3).map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
              >
                <div className="flex text-yellow-400 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-700 mb-8 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ready to Build Your Dream Space?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">Let's collaborate to bring your vision to life. Get a free consultation and quote from our experts.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 rounded-full bg-white text-primary font-bold hover:bg-gray-50 transition-colors shadow-xl">
               Contact Us Now
             </Link>
             <a href={`https://wa.me/91${companyInfo.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center px-8 py-4 rounded-full border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-colors">
               Chat on WhatsApp
             </a>
          </div>
        </div>
      </section>
    </main>
  );
}
