import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WA_NUMBER = "919952630812";
const WA_MSG = encodeURIComponent("Hi, I want to place a bulk breakfast order.");

const Hero = () => {
  const bgRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Parallax */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0 will-change-transform"
        style={{ top: "-15%", height: "130%" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center brightness-[0.82]"
          style={{ backgroundImage: "url('/images/hero_bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 to-background/95" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-12 md:pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Logo Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 px-5 py-2 rounded-full mb-8 border border-primary/5">
              <img src="/images/logo.png" className="h-6 w-auto brightness-0" style={{ filter: "sepia(1) saturate(5) hue-rotate(-20deg) brightness(0.6)" }} />
              <span className="text-primary font-black uppercase tracking-[0.2em] text-[10px]">
                Served Fresh • 6:00 AM – 11:00 AM
              </span>
            </div>

            <h1 className="text-accent font-display font-black leading-[1.05] mb-8 lg:mb-10 text-[clamp(2.8rem,8vw,5.5rem)] tracking-tight">
              Start Your Day at <br />
              <span className="text-primary italic">Gokul Breakfast</span>
            </h1>

            <p className="text-accent/60 text-lg md:text-xl lg:text-2xl leading-relaxed max-w-xl mb-12 font-medium">
              Authentic South Indian tradition served fresh every morning — the fluffiest idlis and crispiest dosas in Pondicherry.
            </p>

            <div className="flex flex-wrap gap-5">
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="bg-primary text-white px-10 py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-primary/40 hover:shadow-primary/50 transition-all flex items-center gap-3"
                onClick={() => document.getElementById("menu").scrollIntoView({ behavior: "smooth" })}
              >
                Explore Menu <ArrowRight size={20} />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={`https://wa.me/${WA_NUMBER}?text=${WA_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-accent px-10 py-5 rounded-3xl font-black text-sm uppercase tracking-widest shadow-xl border border-accent/5 hover:bg-cream transition-all flex items-center gap-3"
              >
                 💬 Order via WhatsApp
              </motion.a>
            </div>

            <div className="inline-flex items-center gap-3 mt-12 bg-white/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/50 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-lg shadow-emerald-500/50" />
              <span className="text-xs font-black uppercase tracking-widest text-accent/50">
                Open today · All 7 days · No.75 Kamaraj Salai
              </span>
            </div>
          </motion.div>

          {/* Right side Images */}
          <div className="relative hidden lg:block h-[600px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-primary/10 rounded-full blur-[100px] animate-[pulse_4s_infinite]" />
            
            <img
              src="/images/idli.png"
              alt="Soft Idli"
              className="absolute top-0 right-0 w-[42%] h-auto animate-[floatA_5s_ease-in-out_infinite] mix-blend-multiply drop-shadow-[0_30px_50px_rgba(58,31,13,0.3)] filter contrast-[1.05]"
            />
            <img
              src="/images/dosa.png"
              alt="Crispy Dosa"
              className="absolute bottom-10 left-0 w-[55%] h-auto animate-[floatB_6s_ease-in-out_infinite] mix-blend-multiply drop-shadow-[0_30px_50px_rgba(58,31,13,0.3)] filter contrast-[1.05]"
            />
            
            {/* Price badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute right-[-5%] bottom-[30%] bg-white p-6 rounded-[2.5rem] shadow-[0_20px_60px_rgba(58,31,13,0.2)] border border-primary/5"
            >
              <div className="text-[10px] font-black uppercase tracking-widest text-accent/40 mb-1">Starting at</div>
              <div className="text-4xl font-display font-black text-primary leading-none">
                 <span className="text-xl mr-0.5">₹</span>30
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent/50">Scroll</span>
        <div className="w-1 h-12 bg-gradient-to-t from-primary to-transparent rounded-full overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-full h-1/2 bg-white"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
