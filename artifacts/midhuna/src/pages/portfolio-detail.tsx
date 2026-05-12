import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { projects } from "@/lib/data";
import { ArrowLeft, MapPin, Maximize, Building, Calendar } from "lucide-react";
import NotFound from "./not-found";

export default function PortfolioDetailPage() {
  const params = useParams();
  const project = projects.find(p => p.id === params.id);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Portfolio | MIDHUNA Developers`;
      window.scrollTo(0, 0);
    }
  }, [project]);

  if (!project) return <NotFound />;

  return (
    <main className="w-full pt-20 pb-20 bg-white">
      {/* HERO IMAGE */}
      <div className="relative h-[60vh] w-full bg-gray-900">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0">
          <div className="container mx-auto px-4 md:px-6 pb-12">
            <Link href="/portfolio" className="inline-flex items-center text-white/70 hover:text-white mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Portfolio
            </Link>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full uppercase tracking-wider">
                {project.type}
              </span>
              <span className="flex items-center text-gray-300 text-sm font-medium">
                <MapPin className="w-4 h-4 mr-1" /> {project.location}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              {project.title}
            </h1>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
          
          {/* Main Description */}
          <div className="md:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Overview</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {project.description}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mt-4">
                This {project.type.toLowerCase()} project showcases MIDHUNA Developers' commitment to premium aesthetics and robust structural integrity. Every detail was meticulously planned and executed by our expert team to meet the client's exacting standards.
              </p>
            </div>

            {/* Aesthetic placeholder images for detail view */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                <img src={`/portfolio/${project.type.toLowerCase() === 'interiors' ? 'interior-2.png' : 'civil-2.png'}`} alt="Detail 1" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
                <img src={`/portfolio/${project.type.toLowerCase() === 'interiors' ? 'interior-3.png' : 'modular-1.png'}`} alt="Detail 2" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Sidebar Stats */}
          <div className="space-y-8">
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Project Details</h3>
              
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Category</p>
                    <p className="font-semibold text-gray-900">{project.type}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Maximize className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Area</p>
                    <p className="font-semibold text-gray-900">{project.area}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Location</p>
                    <p className="font-semibold text-gray-900">{project.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Status</p>
                    <p className="font-semibold text-green-600 flex items-center gap-1">Completed</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl text-white text-center">
              <h3 className="text-xl font-bold mb-4">Start Your Project</h3>
              <p className="text-gray-400 text-sm mb-6">Let's create something extraordinary together.</p>
              <Link href="/contact" className="inline-block w-full py-3 rounded-full gradient-bg font-semibold hover:shadow-lg transition-all">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
