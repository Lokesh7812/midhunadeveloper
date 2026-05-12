import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { projects } from "@/lib/data";
import { MapPin, ArrowRight } from "lucide-react";

const CATEGORIES = ["All", "Interiors", "Civil", "Exterior", "Modular", "Solar", "Renovation"];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    document.title = "Portfolio | MIDHUNA Developers";
  }, []);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.type.toLowerCase() === activeCategory.toLowerCase());

  return (
    <main className="w-full pt-28 pb-24 bg-[#F8F8F8] min-h-screen">

      {/* ─── HEADER ───────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mb-16">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="luxury-label mb-5">Selected Work</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#111111] leading-tight mb-10 max-w-xl">
            Our Masterworks
          </h1>

          {/* FILTER TABS */}
          <div className="flex flex-wrap gap-3">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
                  activeCategory === category
                    ? "bg-[#111111] text-white"
                    : "bg-white border border-gray-200 text-gray-500 hover:border-[#111111] hover:text-[#111111]"
                }`}
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ─── GALLERY GRID ─────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10">
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-gray-200">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="group bg-white"
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-[#111111]/50 transition-colors duration-400 flex items-center justify-center">
                    <Link
                      href={`/portfolio/${project.id}`}
                      className="px-5 py-2.5 bg-white text-[#111111] text-xs font-medium uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#C6A75E] hover:text-white"
                    >
                      View Project
                    </Link>
                  </div>
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#111111] text-white text-xs font-medium uppercase tracking-widest">
                    {project.type}
                  </div>
                </div>

                <div className="p-6 border-t border-gray-100">
                  <p className="luxury-label mb-2">
                    <MapPin className="w-3 h-3 inline mr-1" />{project.location}
                  </p>
                  <h3 className="font-serif text-xl font-bold text-[#111111]">
                    <Link href={`/portfolio/${project.id}`} className="hover:text-[#C6A75E] transition-colors inline-flex items-center gap-2 group/link">
                      {project.title} <ArrowRight className="w-4 h-4 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                    </Link>
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">{project.area}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-24">
            <p className="text-gray-400 font-serif text-lg">No projects found in this category.</p>
          </div>
        )}
      </section>
    </main>
  );
}
