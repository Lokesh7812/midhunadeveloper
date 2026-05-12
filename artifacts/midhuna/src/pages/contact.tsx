import { useEffect } from "react";
import { motion } from "framer-motion";
import { companyInfo } from "@/lib/data";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact Us | MIDHUNA Developers";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission visually since this is a static site
    alert("Thank you for your inquiry! Our team will contact you shortly.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <main className="w-full pt-28 pb-20 bg-gray-50 min-h-screen">
      {/* HEADER */}
      <section className="container mx-auto px-4 md:px-6 mb-16 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Let's Build <span className="gradient-text">Together</span>
          </h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Whether you need a complete civil construction, premium interiors, or solar installation, our experts are ready to assist you.
          </p>
        </motion.div>
      </section>

      <section className="container mx-auto px-4 md:px-6 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          
          {/* Contact Info Side */}
          <div className="bg-gray-900 text-white p-10 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              
              <ul className="space-y-8">
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Call Us</p>
                    <a href={`tel:+91${companyInfo.phone}`} className="text-lg font-semibold hover:text-primary transition-colors block">+91 {companyInfo.phone}</a>
                    <a href={`tel:+91${companyInfo.whatsapp}`} className="text-lg font-semibold hover:text-primary transition-colors block">+91 {companyInfo.whatsapp}</a>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Email Us</p>
                    <a href={`mailto:${companyInfo.email}`} className="text-lg font-semibold hover:text-primary transition-colors">{companyInfo.email}</a>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Head Office (Chennai)</p>
                    <p className="text-base leading-relaxed">{companyInfo.address1}</p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Branch Office (Tiruttani)</p>
                    <p className="text-base leading-relaxed">{companyInfo.address2}</p>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">Working Hours</p>
                    <p className="text-base font-semibold">{companyInfo.workingHours}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-12 pt-8 border-t border-white/10">
                <a 
                  href={`https://wa.me/91${companyInfo.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full justify-center items-center px-6 py-4 rounded-xl bg-[#25D366] text-white font-bold hover:bg-[#20bd5a] transition-colors"
                >
                  <MessageCircle className="w-5 h-5 mr-2" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-10 md:p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Send us a message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                  <input required type="text" id="firstName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                  <input type="text" id="lastName" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                <input required type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="+91 98765 43210" />
              </div>

              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-gray-700">Service Required</label>
                <select required id="service" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-gray-50 focus:bg-white appearance-none">
                  <option value="">Select a service...</option>
                  <option value="civil">Civil Construction</option>
                  <option value="interior">Interior Designing</option>
                  <option value="exterior">Exterior Designing</option>
                  <option value="modular">Modular Works</option>
                  <option value="solar">Solar Installation</option>
                  <option value="renovation">Renovation</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Project Details</label>
                <textarea required id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-gray-50 focus:bg-white resize-none" placeholder="Tell us about your requirements, location, and timeline..."></textarea>
              </div>

              <button type="submit" className="w-full py-4 rounded-xl gradient-bg text-white font-bold text-lg hover:shadow-lg hover:shadow-primary/30 transition-all transform hover:-translate-y-0.5">
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
}
