import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { locationGalleries } from "@/lib/data";
import { MapPin, X, ChevronLeft, ChevronRight, Images } from "lucide-react";

export default function PortfolioPage() {
  const [activeLocation, setActiveLocation] = useState("all");
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  useEffect(() => {
    document.title = "Portfolio | MIDHUNA Developers";
  }, []);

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
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  const displayedGalleries =
    activeLocation === "all"
      ? locationGalleries
      : locationGalleries.filter((g) => g.id === activeLocation);

  const totalImages = displayedGalleries.reduce((sum, g) => sum + g.images.length, 0);

  return (
    <main className="w-full pt-28 pb-24 bg-[#F8F8F8] min-h-screen">

      {/* ─── HEADER ─────────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10 mb-16">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="luxury-label mb-5">Our Work Across Tamil Nadu</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-[#111111] leading-tight mb-4 max-w-2xl">
            Portfolio by Location
          </h1>
          <p className="text-gray-500 text-sm mb-10 max-w-lg leading-relaxed">
            Explore our projects spanning across Tamil Nadu. Select a location to browse our work in that area.
          </p>

          {/* LOCATION FILTER TABS */}
          <div className="flex flex-wrap gap-2.5">
            <button
              key="all"
              onClick={() => setActiveLocation("all")}
              className={`flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-widest transition-all duration-200 ${
                activeLocation === "all"
                  ? "bg-[#111111] text-white shadow-lg shadow-black/10"
                  : "bg-white border border-gray-200 text-gray-500 hover:border-[#C6A75E] hover:text-[#C6A75E]"
              }`}
              data-testid="filter-all"
            >
              <Images className="w-3 h-3" />
              All Locations
              <span className={`ml-1 px-1.5 py-0.5 text-[10px] rounded-sm ${
                activeLocation === "all" ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"
              }`}>
                {locationGalleries.reduce((s, g) => s + g.images.length, 0)}
              </span>
            </button>

            {locationGalleries.map((gallery) => (
              <button
                key={gallery.id}
                onClick={() => setActiveLocation(gallery.id)}
                className={`flex items-center gap-2 px-5 py-2.5 text-xs font-medium uppercase tracking-widest transition-all duration-200 ${
                  activeLocation === gallery.id
                    ? "bg-[#111111] text-white shadow-lg shadow-black/10"
                    : "bg-white border border-gray-200 text-gray-500 hover:border-[#C6A75E] hover:text-[#C6A75E]"
                }`}
                data-testid={`filter-${gallery.id}`}
              >
                <MapPin className="w-3 h-3" />
                {gallery.label}
                <span className={`ml-1 px-1.5 py-0.5 text-[10px] rounded-sm ${
                  activeLocation === gallery.id ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"
                }`}>
                  {gallery.images.length}
                </span>
              </button>
            ))}
          </div>

          {/* Image count summary */}
          <p className="text-xs text-gray-400 mt-4 tracking-wide">
            Showing <span className="text-[#C6A75E] font-medium">{totalImages}</span> images
            {activeLocation !== "all" && (
              <> from <span className="text-[#111111] font-medium">{displayedGalleries[0]?.label}</span></>
            )}
          </p>
        </motion.div>
      </section>

      {/* ─── GALLERIES ──────────────────────────────────────────── */}
      <section className="container mx-auto px-6 md:px-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLocation}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {displayedGalleries.map((gallery) => (
              <div key={gallery.id} className="mb-20 last:mb-0">

                {/* Location heading (only shown in "All" view) */}
                {activeLocation === "all" && (
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#C6A75E]" />
                      <h2 className="font-serif text-2xl font-bold text-[#111111]">{gallery.label}</h2>
                    </div>
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-gray-400 uppercase tracking-widest">
                      {gallery.images.length} photos
                    </span>
                  </div>
                )}

                {/* Masonry-style grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1">
                  {gallery.images.map((src, imgIdx) => (
                    <motion.div
                      key={src}
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: imgIdx * 0.03 }}
                      className={`group relative overflow-hidden bg-gray-100 cursor-pointer ${
                        // Make first image of each gallery span 2 columns for visual interest
                        imgIdx === 0 ? "col-span-2 row-span-2" : ""
                      }`}
                      style={{ aspectRatio: imgIdx === 0 ? "1/1" : "4/3" }}
                      onClick={() =>
                        setLightbox({ images: gallery.images, index: imgIdx })
                      }
                      data-testid={`portfolio-img-${gallery.id}-${imgIdx}`}
                    >
                      <img
                        src={src}
                        alt={`${gallery.label} project ${imgIdx + 1}`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-[#111111]/0 group-hover:bg-[#111111]/40 transition-colors duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                          <div className="w-10 h-10 mx-auto border-2 border-white rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">+</span>
                          </div>
                        </div>
                      </div>
                      {/* Image number badge */}
                      <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/50 text-white text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                        {imgIdx + 1} / {gallery.images.length}
                      </div>
                    </motion.div>
                  ))}
                </div>

              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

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
                    setLightbox((prev) => prev ? { ...prev, index: i } : null);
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
