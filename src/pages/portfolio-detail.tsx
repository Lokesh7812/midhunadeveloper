import { useEffect, useState, useCallback } from "react";
import { useParams, Link } from "wouter";
import { projects, companyInfo } from "@/lib/data";
import { ArrowLeft, MapPin, Maximize, Building, Calendar, MessageCircle, PhoneCall, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import NotFound from "./not-found";

export default function PortfolioDetailPage() {
  const params = useParams();
  const project = projects.find((p) => p.id === params.id);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Portfolio | MIDHUNA Developers`;
      window.scrollTo(0, 0);
    }
  }, [project]);

  // Close lightbox on Escape, navigate with arrow keys
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!lightbox) return;
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      if (e.key === "ArrowLeft")
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : null
        );
    },
    [lightbox]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightbox]);

  if (!project) return <NotFound />;

  const overallArea = (project as any).overallArea;
  const constructionArea = (project as any).constructionArea;
  const detailImages = (project as any).detailImages;

  return (
    <main className="w-full pt-20 pb-24 bg-white">

      {/* ─── HERO IMAGE ───────────────────────────────────────── */}
      <div className="relative overflow-hidden bg-[#111111]" style={{ height: "60vh" }}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-[#111111]/30" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="container mx-auto px-6 md:px-10 pb-14">
            <Link
              href="/portfolio"
              className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors text-sm"
              data-testid="back-to-portfolio"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Portfolio
            </Link>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-[#C6A75E] text-white text-xs font-medium uppercase tracking-widest">
                {project.type}
              </span>
              <span className="flex items-center text-white/70 text-sm">
                <MapPin className="w-4 h-4 mr-1" /> {project.location}
              </span>
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {project.title}
            </h1>
          </div>
        </div>
      </div>

      {/* ─── CONTENT ──────────────────────────────────────────── */}
      <div className="container mx-auto px-6 md:px-10 py-20">
        <div className="grid md:grid-cols-3 gap-16 lg:gap-24">

          {/* Main */}
          <div className="md:col-span-2 space-y-10">
            <div>
              <p className="luxury-label mb-4">Project Overview</p>
              <h2 className="font-serif text-3xl font-bold text-[#111111] mb-6">About This Project</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{project.description}</p>
              <p className="text-gray-600 leading-relaxed">
                This {project.type.toLowerCase()} project showcases MIDHUNA Developers' commitment to premium aesthetics and robust structural integrity. Every detail was meticulously planned and executed to meet the client's exacting standards.
              </p>
            </div>

            {detailImages && detailImages.length > 0 ? (
              <div className="pt-4">
                <p className="luxury-label mb-3">Project Gallery</p>
                <h3 className="font-serif text-2xl font-bold text-[#111111] mb-6">Detailed Project Images</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {detailImages.map((src: string, imgIdx: number) => (
                    <motion.div
                      key={src}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: Math.min(imgIdx * 0.02, 0.4) }}
                      className="group relative overflow-hidden bg-gray-100 cursor-pointer"
                      style={{ aspectRatio: "4/3" }}
                      onClick={() =>
                        setLightbox({ images: detailImages, index: imgIdx })
                      }
                    >
                      <img
                        src={src}
                        alt={`${project.title} detail ${imgIdx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-[#111111]/45 transition-colors duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                          <div className="w-8 h-8 mx-auto border-2 border-white rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-semibold">+</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="overflow-hidden bg-[#F8F8F8]" style={{ aspectRatio: "1/1" }}>
                  <img
                    src={project.type.toLowerCase() === "interiors" ? "/portfolio/interior-2.png" : "/portfolio/civil-2.png"}
                    alt="Detail view 1"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="overflow-hidden bg-[#F8F8F8]" style={{ aspectRatio: "1/1" }}>
                  <img
                    src={project.type.toLowerCase() === "interiors" ? "/portfolio/interior-3.png" : "/portfolio/modular-1.png"}
                    alt="Detail view 2"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="border border-gray-100 p-8">
              <h3 className="font-serif text-lg font-bold text-[#111111] mb-6 pb-4 border-b border-gray-100">
                Project Details
              </h3>
              <ul className="space-y-5">
                {[
                  { icon: <Building className="w-4 h-4" />, label: "Category", value: project.type },
                  ...(overallArea
                    ? [
                        { icon: <Maximize className="w-4 h-4" />, label: "Overall Area", value: overallArea },
                        { icon: <Maximize className="w-4 h-4" />, label: "Construction Area", value: constructionArea || "" }
                      ]
                    : [{ icon: <Maximize className="w-4 h-4" />, label: "Area", value: project.area }]
                  ),
                  { icon: <MapPin className="w-4 h-4" />, label: "Location", value: project.location },
                  { icon: <Calendar className="w-4 h-4" />, label: "Status", value: "Completed" },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <div className="text-[#C6A75E] mt-0.5 shrink-0">{item.icon}</div>
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-widest mb-0.5">{item.label}</p>
                      <p className="font-medium text-[#111111] text-sm">{item.value}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#111111] p-8">
              <h3 className="font-serif text-lg font-bold text-white mb-2">Start Your Project</h3>
              <p className="text-gray-500 text-sm mb-7 leading-relaxed">
                Interested in a similar project? Our team is ready to help.
              </p>
              <div className="space-y-3">
                <a
                  href={`https://wa.me/91${companyInfo.whatsapp}?text=Hi%2C%20I%20saw%20the%20${encodeURIComponent(project.title)}%20project%20and%20would%20like%20a%20consultation.`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white text-sm font-medium hover:bg-[#20bd5a] transition-colors"
                  data-testid="detail-whatsapp-btn"
                >
                  <MessageCircle className="w-4 h-4" /> Book on WhatsApp
                </a>
                <a
                  href={`tel:+91${companyInfo.phone}`}
                  className="flex items-center justify-center gap-2 w-full py-3 border border-[#2a2a2a] text-white text-sm font-medium hover:border-[#C6A75E] hover:text-[#C6A75E] transition-colors"
                  data-testid="detail-call-btn"
                >
                  <PhoneCall className="w-4 h-4" /> Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── LIGHTBOX ───────────────────────────────────────────── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            {/* Close button */}
            <button
              className="absolute top-5 right-5 z-10 w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors rounded-full"
              onClick={() => setLightbox(null)}
              data-testid="lightbox-close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Counter */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-white/10 text-white text-xs tracking-widest uppercase rounded-full">
              {lightbox.index + 1} / {lightbox.images.length}
            </div>

            {/* Prev button */}
            <button
              className="absolute left-4 md:left-8 z-10 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors rounded-full"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((prev) =>
                  prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null
                );
              }}
              data-testid="lightbox-prev"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.img
                key={lightbox.index}
                src={lightbox.images[lightbox.index]}
                alt={`Lightbox image ${lightbox.index + 1}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.22 }}
                className="max-w-[90vw] max-h-[85vh] object-contain shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                data-testid="lightbox-image"
              />
            </AnimatePresence>

            {/* Next button */}
            <button
              className="absolute right-4 md:right-8 z-10 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors rounded-full"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox((prev) =>
                  prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                );
              }}
              data-testid="lightbox-next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Thumbnail strip */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 px-4 overflow-x-auto">
              {lightbox.images.map((src, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox((prev) => (prev ? { ...prev, index: i } : null));
                  }}
                  className={`shrink-0 w-12 h-12 overflow-hidden transition-all duration-200 ${
                    i === lightbox.index
                      ? "ring-2 ring-[#C6A75E] ring-offset-1 ring-offset-black opacity-100"
                      : "opacity-40 hover:opacity-70"
                  }`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
