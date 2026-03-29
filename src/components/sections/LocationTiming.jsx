import { MapPin, Clock, Phone } from "lucide-react";
import { motion } from "framer-motion";

const WA_NUMBER = "919952630812";
const MAPS_LINK = "https://maps.app.goo.gl/vYUiWQH56mAS28p56";

const LocationTiming = () => {
  return (
    <section id="location" className="py-32 bg-[#FFFDF8] relative overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-[4vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
          
          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col h-full"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-[0_40px_80px_rgba(58,31,13,0.15)] flex-grow h-[450px]">
              <iframe
                title="Gokul Breakfast Center Location"
                src="https://maps.google.com/maps?q=No.75+kamaraj+salai+poornankuppam+road+thavalakuppam+pondicherry&output=embed&z=15"
                className="w-full h-full border-0 block"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Floating watermark logo */}
              <div className="absolute top-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl">
                <img src="/images/logo.png" className="h-10 w-auto brightness-0" alt="Gokul Logo" />
              </div>
            </div>
            
            <motion.a
              whileHover={{ scale: 1.02, y: -2 }}
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-3 py-5 bg-primary text-white rounded-3xl font-black text-xs uppercase tracking-widest shadow-[0_20px_40px_rgba(244,114,11,0.3)] hover:shadow-primary/40 transition-shadow"
            >
              <MapPin size={20} /> Open in Google Maps
            </motion.a>
          </motion.div>

          {/* Details Side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center py-6"
          >
            <div className="mb-12">
              <span className="text-primary font-black tracking-[0.4em] uppercase text-[10px] mb-4 block underline underline-offset-8">Visit Our Kitchen</span>
              <h2 className="text-4xl md:text-6xl font-display font-black text-accent leading-[1.1]">
                Find Your <br />
                <span className="text-primary italic">Morning Spot</span>
              </h2>
            </div>

            <div className="space-y-10">
              {[
                {
                  icon: <MapPin size={24} />,
                  label: "Our Location",
                  value: "No.75, Kamaraj Salai, Poornankuppam Road,\nThavalakuppam, Pondicherry",
                },
                {
                  icon: <Clock size={24} />,
                  label: "Service Hours",
                  value: "6:00 AM – 11:00 AM\nFresh & Hot, Every Single Day",
                },
                {
                  icon: <Phone size={24} />,
                  label: "Call Support",
                  value: "+91 99526 30812",
                },
              ].map((item) => (
                <div key={item.label} className="group flex gap-6 items-start">
                  <div className="w-14 h-14 min-w-[3.5rem] bg-primary/5 rounded-2xl flex items-center justify-center text-primary transition-all group-hover:bg-primary group-hover:text-white group-hover:scale-110">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/40 mb-2">{item.label}</div>
                    <div className="text-lg md:text-xl text-accent font-medium leading-relaxed whitespace-pre-line tracking-tight">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 flex-wrap mt-14">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                href="tel:+919952630812"
                className="bg-accent text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-accent/20 flex items-center gap-3 transition-colors"
              >
                📞 Direct Call
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi! I'm coming to your shop. Is it open now?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-500/20 flex items-center gap-3"
              >
                💬 WhatsApp Chat
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationTiming;
