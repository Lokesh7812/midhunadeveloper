import { useEffect } from "react";
import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";
import { MessageSquare, MapPin, PenTool, Layers, HardHat, Key } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  MessageSquare: <MessageSquare className="w-8 h-8" />,
  MapPin: <MapPin className="w-8 h-8" />,
  PenTool: <PenTool className="w-8 h-8" />,
  Layers: <Layers className="w-8 h-8" />,
  HardHat: <HardHat className="w-8 h-8" />,
  Key: <Key className="w-8 h-8" />,
};

export default function ProcessPage() {
  useEffect(() => {
    document.title = "Our Process | MIDHUNA Developers";
  }, []);

  return (
    <main className="w-full pt-28 pb-20 bg-white">
      {/* HEADER */}
      <section className="container mx-auto px-4 md:px-6 mb-20 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            The MIDHUNA <span className="gradient-text">Methodology</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            We follow a structured, transparent 6-step process to ensure every project is delivered on time, within budget, and beyond expectations.
          </p>
        </motion.div>
      </section>

      {/* TIMELINE */}
      <section className="container mx-auto px-4 md:px-6 max-w-5xl relative">
        {/* Central Line */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-100 transform -translate-x-1/2"></div>

        <div className="space-y-12 md:space-y-0 relative">
          {processSteps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full border-4 border-white bg-primary text-white items-center justify-center font-bold z-10 shadow-md">
                  {i + 1}
                </div>

                {/* Content Box */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16'} text-center md:text-left`}>
                  <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-shadow duration-300 relative group">
                    {/* Mobile Number */}
                    <div className="md:hidden absolute -top-4 -left-4 w-10 h-10 rounded-full gradient-bg text-white flex items-center justify-center font-bold shadow-md">
                      {i + 1}
                    </div>
                    
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-primary mb-6 shadow-sm group-hover:scale-110 transition-transform mx-auto md:mx-0">
                      {iconMap[step.icon]}
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {step.description}. {
                        i === 0 ? "We start by listening to your needs, budget, and timeline to form a clear project brief." :
                        i === 1 ? "Our engineers visit the site to take accurate measurements and assess structural/environmental factors." :
                        i === 2 ? "We present 2D layouts and 3D visualisations so you can see exactly what the final result will look like." :
                        i === 3 ? "We help you select the best materials, balancing aesthetics, durability, and cost." :
                        i === 4 ? "Our skilled workforce takes over the site, executing the plan with precision under strict supervision." :
                        "We conduct a rigorous final quality check before handing over the keys to your pristine new space."
                      }
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
