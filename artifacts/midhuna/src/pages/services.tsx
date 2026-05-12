import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { services } from "@/lib/data";
import { ArrowRight, Building2, HardHat, Home, Hammer, Sofa, LayoutGrid, Sun } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-12 h-12" />,
  Sofa: <Sofa className="w-12 h-12" />,
  Home: <Home className="w-12 h-12" />,
  LayoutGrid: <LayoutGrid className="w-12 h-12" />,
  Sun: <Sun className="w-12 h-12" />,
  Hammer: <Hammer className="w-12 h-12" />,
  HardHat: <HardHat className="w-12 h-12" />,
};

export default function ServicesPage() {
  useEffect(() => {
    document.title = "Our Services | MIDHUNA Developers";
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
            Our Expertise
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Comprehensive <span className="gradient-text">Design & Build</span> Solutions
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            From groundbreaking civil construction to the finest interior details, we offer end-to-end services to bring your architectural vision to life.
          </p>
        </motion.div>
      </section>

      {/* SERVICES LIST */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="space-y-12 md:space-y-24">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`flex flex-col md:flex-row gap-8 md:gap-16 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Image side */}
              <div className="w-full md:w-1/2">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative group">
                  <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-transparent transition-colors z-10 duration-500"></div>
                  {/* Map generic image placeholders based on service index for aesthetic variety */}
                  <img 
                    src={`/portfolio/${i === 0 ? 'civil-2.png' : i === 1 ? 'interior-1.png' : i === 2 ? 'civil-1.png' : i === 3 ? 'modular-1.png' : i === 4 ? 'solar-1.png' : 'renovation-1.png'}`} 
                    alt={service.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  
                  {/* Floating Icon */}
                  <div className={`absolute ${i % 2 === 0 ? '-bottom-6 -right-6 md:left-auto md:right-auto md:-bottom-8 md:-left-8' : '-bottom-6 -left-6 md:-bottom-8 md:-right-8'} w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center text-primary border border-gray-100 z-20`}>
                    {iconMap[service.icon]}
                  </div>
                </div>
              </div>

              {/* Content side */}
              <div className="w-full md:w-1/2 space-y-6">
                <div className="text-gray-400 font-bold text-6xl md:text-8xl opacity-20 -mb-8 pointer-events-none">
                  0{i + 1}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{service.title}</h2>
                <p className="text-xl text-gray-600 font-medium">{service.description}</p>
                <div className="w-12 h-1 bg-primary rounded-full"></div>
                <p className="text-gray-600 leading-relaxed pt-2">
                  {service.detailedDescription}
                </p>
                
                <div className="pt-6">
                  <Link href="/contact" className="inline-flex items-center px-6 py-3 rounded-full gradient-bg text-white font-medium hover:shadow-lg hover:shadow-primary/30 transition-all">
                    Request Consultation <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="mt-32 bg-gray-900 py-20 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Have a specific project in mind?</h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">Whether it's a minor renovation or a major commercial complex, our team is ready to discuss your requirements.</p>
          <Link href="/contact" className="inline-block px-8 py-4 rounded-full bg-white text-gray-900 font-bold hover:bg-gray-100 transition-colors">
            Get a Free Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
