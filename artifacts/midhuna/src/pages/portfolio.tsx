import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { projects } from "@/lib/data";
import { MapPin, Maximize2 } from "lucide-react";

const CATEGORIES = ["All", "Interiors", "Civil", "Exterior", "Modular", "Solar", "Renovation"];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    document.title = "Portfolio | MIDHUNA Developers";
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.type.toLowerCase() === activeCategory.toLowerCase());

  return (
    <main className="w-full pt-28 pb-20 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <section className="container mx-auto px-4 md:px-6 mb-16 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Our <span className="gradient-text">Masterworks</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-10">
            Explore a curated selection of our finest construction, interior, and architectural projects completed across Tamil Nadu.
          </p>

          {/* FILTER TABS */}
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "gradient-bg shadow-md"
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* GALLERY GRID */}
      <section className="container mx-auto px-4 md:px-6">
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gray-900/0 group-hover:bg-gray-900/40 transition-colors duration-300 flex items-center justify-center">
                    <Link href={`/portfolio/${project.id}`} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary scale-0 group-hover:scale-100 transition-transform duration-300 shadow-xl">
                      <Maximize2 className="w-5 h-5" />
                    </Link>
                  </div>
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur text-gray-900 text-xs font-bold rounded-full uppercase tracking-wider">
                    {project.type}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-primary font-medium text-sm mb-2">
                    <MapPin className="w-4 h-4" />
                    {project.location}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    <Link href={`/portfolio/${project.id}`} className="hover:text-primary transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  <div className="flex items-center text-sm text-gray-500">
                    <span className="font-semibold text-gray-700 mr-2">Area:</span> {project.area}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No projects found in this category.</p>
          </div>
        )}
      </section>
    </main>
  );
}
