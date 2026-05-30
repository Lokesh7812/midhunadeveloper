import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { projects, companyInfo } from "@/lib/data";
import { ArrowLeft, MapPin, Maximize, Building, Calendar, MessageCircle, PhoneCall } from "lucide-react";
import NotFound from "./not-found";

export default function PortfolioDetailPage() {
  const params = useParams();
  const project = projects.find((p) => p.id === params.id);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Portfolio | MIDHUNA Developers`;
      window.scrollTo(0, 0);
    }
  }, [project]);

  if (!project) return <NotFound />;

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
                  { icon: <Maximize className="w-4 h-4" />, label: "Area", value: project.area },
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
    </main>
  );
}
